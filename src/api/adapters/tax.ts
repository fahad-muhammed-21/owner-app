import { asRecord, extractArray, pickNumber, pickOptionalNumber, pickString } from './common';

export interface TaxSummaryData {
  outputTax: number;
  inputTax: number;
  netLiability: number;
  cgst?: number;
  sgst?: number;
  igst?: number;
}

export interface TaxSlabItem {
  id: string;
  slabName: string;
  ratePercent: number;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
}

export interface TaxDetailData {
  totalTaxable: number;
  totalTax: number;
  slabs: TaxSlabItem[];
}

export function normalizeTaxSummary(raw: unknown): TaxSummaryData {
  const rec = asRecord(raw);
  const outputTax = pickNumber(rec, ['outputTax', 'taxOut', 'salesTax', 'outputGst']);
  const inputTax = pickNumber(rec, ['inputTax', 'taxIn', 'purchaseTax', 'inputGst']);
  const netLiability = pickNumber(
    rec,
    ['netLiability', 'netTaxPayable', 'payableTax', 'netGst'],
    outputTax - inputTax
  );

  return {
    outputTax,
    inputTax,
    netLiability,
    cgst: pickOptionalNumber(rec, ['cgst', 'netCgst']),
    sgst: pickOptionalNumber(rec, ['sgst', 'netSgst']),
    igst: pickOptionalNumber(rec, ['igst', 'netIgst']),
  };
}

export function normalizeTaxDetail(raw: unknown): TaxDetailData {
  const rec = asRecord(raw);
  const rows = extractArray(raw, ['slabs', 'taxRates', 'items', 'entries']);
  const slabs: TaxSlabItem[] = rows.map((row, idx) => {
    const cgst = pickNumber(row, ['cgst', 'cgstAmount']);
    const sgst = pickNumber(row, ['sgst', 'sgstAmount']);
    const igst = pickNumber(row, ['igst', 'igstAmount']);
    return {
      id: pickString(row, ['id', 'taxId', 'slabId'], `tax-${idx}`),
      slabName: pickString(row, ['slabName', 'taxName', 'gstRateName', 'name'], 'GST Slab'),
      ratePercent: pickNumber(row, ['ratePercent', 'rate', 'taxPercent', 'gstPercent']),
      taxableAmount: pickNumber(row, ['taxableAmount', 'taxableValue', 'baseAmount']),
      cgst,
      sgst,
      igst,
      totalTax: pickNumber(row, ['totalTax', 'taxAmount', 'gstAmount', 'amount'], cgst + sgst + igst),
    };
  });

  const calcTaxable = slabs.reduce((s, r) => s + r.taxableAmount, 0);
  const calcTax = slabs.reduce((s, r) => s + r.totalTax, 0);

  return {
    totalTaxable: pickNumber(rec, ['totalTaxable', 'taxableAmount'], calcTaxable),
    totalTax: pickNumber(rec, ['totalTax', 'taxAmount'], calcTax),
    slabs,
  };
}
