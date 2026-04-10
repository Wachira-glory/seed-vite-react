export function normalizeKenyanMsisdn(value: string): string | null {
  const digits = value.replace(/\D/g, '')
  if (!digits) return null
  if (/^2547\d{8}$/.test(digits)) return digits
  if (/^07\d{8}$/.test(digits)) return `254${digits.slice(1)}`
  if (/^7\d{8}$/.test(digits)) return `254${digits}`
  return null
}

