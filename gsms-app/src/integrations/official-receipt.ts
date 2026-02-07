/**
 * Digital Official Receipt (OR) integration.
 * Mandatory: generate and store OR per payment.
 */

export interface GenerateORParams {
  paymentId: string;
  amount: number;
  payorName: string;
  purpose: string;
  orSeries?: string;
}

export interface GenerateORResult {
  success: boolean;
  orNumber?: string;
  pdfUrl?: string;
  error?: string;
}

/**
 * Generate Digital OR and store PDF.
 * Replace with actual OR generation service (e.g. LGU treasury system, PDF generator).
 */
export async function generateOfficialReceipt(params: GenerateORParams): Promise<GenerateORResult> {
  // TODO: integrate with treasury OR system; generate PDF and upload to Supabase Storage
  const { paymentId, amount, payorName, purpose } = params;
  console.info("[OR] generate", { paymentId, amount, payorName, purpose });
  const orNumber = `OR-${Date.now()}-${paymentId.slice(0, 8)}`;
  return {
    success: true,
    orNumber,
    pdfUrl: undefined,
  };
}
