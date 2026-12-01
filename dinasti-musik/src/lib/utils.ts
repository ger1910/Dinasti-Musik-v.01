export function formatRupiah(number: number | string): string {
  const num = typeof number === 'string'
    ? Number(number.replace(/[^\d.-]/g, ''))
    : Number(number);
  const safeNum = Number.isFinite(num) ? Math.round(num) : 0;
  return 'Rp ' + new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(safeNum);
}

export function formatDate(dateString: string | undefined): string {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}
