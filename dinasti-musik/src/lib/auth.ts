import { cookies, headers } from "next/headers";
import { readDB, writeDB } from "@/lib/db";
import { Session, User } from "@/types";
import crypto, { randomUUID } from "crypto";

const SESSION_COOKIE = "dm_session";
const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const AUTH_SECRET =
  process.env.AUTH_SECRET ||
  process.env.GOOGLE_CLIENT_SECRET ||
  "dinasti-musik-secure-token-secret-2026-auth";

export type AuthUser = Omit<User, "password">;

export interface SessionTokenPayload {
  id: string;
  userId: string;
  role: "owner" | "customer";
  email: string;
  name: string;
  createdAt: string;
  expiresAt: string;
}

/**
 * Creates a tamper-proof HMAC-SHA256 signed session token
 */
export function createSignedToken(payload: SessionTokenPayload): string {
  const jsonStr = JSON.stringify(payload);
  const base64Data = Buffer.from(jsonStr).toString("base64url");
  const signature = crypto
    .createHmac("sha256", AUTH_SECRET)
    .update(base64Data)
    .digest("base64url");
  return `${base64Data}.${signature}`;
}

/**
 * Verifies the signature and expiry of a session token
 */
export function verifySessionToken(token: string): SessionTokenPayload | null {
  try {
    if (!token || !token.includes(".")) return null;
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const [base64Data, signature] = parts;
    if (!base64Data || !signature) return null;

    const expectedSig = crypto
      .createHmac("sha256", AUTH_SECRET)
      .update(base64Data)
      .digest("base64url");

    if (
      signature.length !== expectedSig.length ||
      !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSig))
    ) {
      return null;
    }

    const payload: SessionTokenPayload = JSON.parse(
      Buffer.from(base64Data, "base64url").toString("utf8")
    );

    if (new Date(payload.expiresAt).getTime() < Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

async function getIsSecure(): Promise<boolean> {
  if (process.env.NODE_ENV === "production") return true;
  if (process.env.COOKIE_SECURE === "true") return true;
  if (process.env.COOKIE_SECURE === "false") return false;
  try {
    const headerList = await headers();
    const proto = headerList.get("x-forwarded-proto");
    const referer = headerList.get("referer") || "";
    if (proto === "https" || referer.startsWith("https://")) {
      return true;
    }
  } catch {}
  return false;
}

/**
 * Creates a server-side session and sets an HttpOnly cookie with a signed stateless token.
 */
export async function createSession(
  userId: string,
  role: "owner" | "customer",
  email?: string,
  name?: string
): Promise<string> {
  const db = readDB();
  const user = (db.users || []).find((u) => u.id === userId);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_DURATION_MS);
  const sessionId = `ses_${randomUUID().slice(0, 12)}`;

  const userEmail = email || user?.email || "";
  const userName = name || user?.name || userEmail.split("@")[0] || "User";

  const tokenPayload: SessionTokenPayload = {
    id: sessionId,
    userId,
    role,
    email: userEmail,
    name: userName,
    createdAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
  };

  const signedToken = createSignedToken(tokenPayload);

  // Best-effort persistence in DB
  const session: Session = {
    id: sessionId,
    userId,
    role,
    createdAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
  };

  if (!db.sessions) db.sessions = [];
  db.sessions = db.sessions.filter((s) => s.userId !== userId);
  db.sessions.push(session);
  writeDB(db);

  const isSecure = await getIsSecure();
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, signedToken, {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  });

  cookieStore.set("dm_role", role, {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  });

  return signedToken;
}

/**
 * Handles Social Login with Google.
 * Finds or creates user, establishes session cookie automatically.
 */
export async function loginWithGoogle(profile: {
  email: string;
  name?: string;
  image?: string;
  sub?: string;
}): Promise<AuthUser> {
  const db = readDB();
  db.users = db.users || [];

  let user = db.users.find(
    (u) => u.email.toLowerCase() === profile.email.toLowerCase()
  );

  if (!user) {
    const newId = `usr_${randomUUID().slice(0, 8)}`;
    user = {
      id: newId,
      name: profile.name || profile.email.split("@")[0],
      email: profile.email.toLowerCase(),
      role: "customer",
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
    writeDB(db);
  }

  // Create session & set HttpOnly signed session cookies
  await createSession(user.id, user.role, user.email, user.name);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: _, ...userSafe } = user;
  return userSafe as AuthUser;
}

/**
 * Reads session from cookie and validates it.
 * Validates signed token first, then falls back to database lookup.
 */
export async function getSession(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE)?.value;
    if (!token) return null;

    // 1. Verify signed token (Stateless, 100% reliable across serverless lambdas)
    const tokenData = verifySessionToken(token);
    if (tokenData) {
      const db = readDB();
      const user = (db.users || []).find(
        (u) =>
          u.id === tokenData.userId ||
          u.email.toLowerCase() === tokenData.email.toLowerCase()
      );

      if (user) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password: _, ...userSafe } = user;
        return userSafe as AuthUser;
      }

      // If user is not yet loaded in this lambda's memory, return from verified token
      return {
        id: tokenData.userId,
        name: tokenData.name,
        email: tokenData.email,
        role: tokenData.role,
        createdAt: tokenData.createdAt,
      };
    }

    // 2. Fallback to legacy database session ID
    const db = readDB();
    const session = (db.sessions || []).find((s) => s.id === token);
    if (!session) return null;

    if (new Date(session.expiresAt) < new Date()) {
      db.sessions = (db.sessions || []).filter((s) => s.id !== token);
      writeDB(db);
      return null;
    }

    const user = (db.users || []).find((u) => u.id === session.userId);
    if (!user) return null;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...userSafe } = user;
    return userSafe as AuthUser;
  } catch {
    return null;
  }
}

/**
 * Requires authentication. Returns user or throws 401.
 */
export async function requireAuth(): Promise<AuthUser> {
  const user = await getSession();
  if (!user) {
    throw new AuthError("Sesi tidak valid. Silakan login kembali.", 401);
  }
  return user;
}

/**
 * Requires specific role. Returns user or throws 403.
 */
export async function requireRole(role: "owner" | "customer"): Promise<AuthUser> {
  const user = await requireAuth();
  if (user.role !== role) {
    throw new AuthError(`Akses ditolak. Diperlukan role: ${role}.`, 403);
  }
  return user;
}

/**
 * Destroys the current session.
 */
export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    const db = readDB();
    db.sessions = (db.sessions || []).filter((s) => s.id !== token);
    writeDB(db);
  }

  const isSecure = await getIsSecure();
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax",
    maxAge: 0,
    path: "/",
  });
  cookieStore.set("dm_role", "", {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax",
    maxAge: 0,
    path: "/",
  });
}

export class AuthError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}
