// Arayüzde para birimi, tarih, rol ve silinmiş fatura gösterimi için yardımcı fonksiyonlar

/**
 * Sayısal tutarı Türkçe para birimi formatına çevirir.
 * Örnek: 12500 -> "12.500,00 ₺"
 */
export function formatCurrencyTR(amount: number | null | undefined): string {
  const safeAmount = typeof amount === 'number' && !Number.isNaN(amount) ? amount : 0;
  const formatted = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeAmount);
  return `${formatted} ₺`;
}

/**
 * ISO tarih değerini Türkçe kısa tarih formatına çevirir (GG.AA.YYYY).
 */
export function formatDateTR(dateValue?: string | null): string {
  if (!dateValue) return '-';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

/**
 * ISO tarih değerini Türkçe tarih ve saat formatına çevirir (GG.AA.YYYY SS:DD).
 */
export function formatDateTimeTR(dateValue?: string | null): string {
  if (!dateValue) return '-';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Soft Delete ile işaretlenmiş (DELETED veya SİLİNDİ önekli) faturaları tespit eder.
 * Backend verisini değiştirmez, yalnızca görsel durum kontrolü yapar.
 */
export function isDeletedInvoice(invoiceNumber?: string | null): boolean {
  if (!invoiceNumber) return false;
  const normalized = invoiceNumber.trim().toUpperCase();
  return normalized.startsWith('DELETED') || normalized.startsWith('SİLİNDİ');
}

/**
 * Ekranda gösterim için baştaki DELETED / SİLİNDİ önekini temizler.
 * Orijinal invoiceNumber verisine dokunulmaz.
 */
export function getDisplayInvoiceNumber(invoiceNumber?: string | null): string {
  if (!invoiceNumber) return '-';
  const cleaned = invoiceNumber.replace(/^(DELETED|SİLİNDİ)\s*-?\s*/i, '').trim();
  return cleaned || invoiceNumber;
}

/**
 * Backend rol değerini Türkçe kullanıcı dostu etikete çevirir.
 */
export function getRoleLabel(role?: string | null): string {
  if (!role) return 'Kullanıcı';
  const normalized = role.trim().toUpperCase();
  if (normalized === 'ADMIN') return 'Yönetici';
  if (normalized === 'USER') return 'Kullanıcı';
  return role;
}
