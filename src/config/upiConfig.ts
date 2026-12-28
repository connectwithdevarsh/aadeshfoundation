import officialUpiQr from '../assets/official-upi-qr.png';

export interface UpiConfig {
  upiId: string;
  payeeName: string;
  currency: 'INR';
  supportedApps: readonly ('Google Pay' | 'PhonePe' | 'Paytm' | 'BHIM / Other UPI')[];
  officialQrImage: string;
  isUpiActive: boolean;
}

/**
 * Standard NPCI UPI URI encoded into the official scannable QR code.
 */
export const OFFICIAL_UPI_QR_URI =
  'upi://pay?pa=8200350514@ptyes&pn=Aadesh%20Foundation&cu=INR';

export const UPI_CONFIG: UpiConfig = {
  upiId: '8200350514@ptyes',
  payeeName: 'Aadesh Foundation',
  currency: 'INR',
  supportedApps: ['Google Pay', 'PhonePe', 'Paytm', 'BHIM / Other UPI'],
  officialQrImage: officialUpiQr,
  isUpiActive: true,
};

export function sanitizeAmount(raw: string | number | null | undefined): string {
  if (raw === null || raw === undefined) return '';
  const num = typeof raw === 'number' ? raw : Number(String(raw).trim());
  if (!Number.isFinite(num) || num < 1 || num > 500000) return '';
  return Number.isInteger(num) ? String(num) : num.toFixed(2);
}

/**
 * Generates an NPCI-compatible `upi://pay` deep link internally for Donate button intents.
 */
export function buildUpiIntentUrl(options: {
  amount?: string | number | null;
  note?: string;
}): string {
  if (!UPI_CONFIG.isUpiActive || !UPI_CONFIG.upiId) return '';

  const pairs: string[] = [
    `pa=${UPI_CONFIG.upiId}`,
    `pn=${encodeURIComponent(UPI_CONFIG.payeeName)}`,
  ];

  const validAmount = sanitizeAmount(options.amount);
  if (validAmount) {
    pairs.push(`am=${encodeURIComponent(validAmount)}`);
  }

  pairs.push(`cu=${encodeURIComponent(UPI_CONFIG.currency)}`);

  if (options.note && options.note.trim()) {
    pairs.push(`tn=${encodeURIComponent(options.note.trim().slice(0, 60))}`);
  }

  return `upi://pay?${pairs.join('&')}`;
}
