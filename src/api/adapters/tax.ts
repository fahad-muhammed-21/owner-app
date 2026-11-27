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
  const outputTax = pickNumber(rec, ['output_tax', 'outputTax', 'tax_out', 'sales_tax', 'total_tax_out']);
  const inputTax = pickNumber(rec, ['input_tax', 'inputTax', 'tax_in', 'purchase_tax', 'total_tax_in']);
  const netLiability = pickNumber(
    rec,
    ['net_liability', 'netLiability', 'net_tax_payable', 'payable_tax'],
    outputTax - inputTax
  );

  return {
    outputTax,
    inputTax,
    netLiability,
    cgst: pickOptionalNumber(rec, ['cgst', 'net_cgst']),
    sgst: pickOptionalNumber(rec, ['sgst', 'net_sgst']),
    igst: pickOptionalNumber(rec, ['igst', 'net_igst']),
  };
}

export function normalizeTaxDetail(raw: unknown): TaxDetailData {
  const rec = asRecord(raw);
  const rows = extractArray(raw, ['slabs', 'tax_rates', 'taxRates', 'items', 'entries']);
  const slabs: TaxSlabItem[] = rows.map((row, idx) => {
    const cgst = pickNumber(row, ['cgst', 'cgst_amount', 'cgstAmount']);
    const sgst = pickNumber(row, ['sgst', 'sgst_amount', 'sgstAmount']);
    const igst = pickNumber(row, ['igst', 'igst_amount', 'igstAmount']);
    return {
      id: pickString(row, ['id', 'tax_id', 'taxId', 'slab_id'], `tax-${idx}`),
      slabName: pickString(row, ['slab_name', 'slabName', 'tax_name', 'title', 'name'], 'GST Slab'),
      ratePercent: pickNumber(row, ['rate_percent', 'ratePercent', 'rate', 'tax_percent']),
      taxableAmount: pickNumber(row, ['taxable_amount', 'taxableAmount', 'taxable_value', 'base_amount']),
      cgst,
      sgst,
      igst,
      totalTax: pickNumber(row, ['total_tax', 'totalTax', 'tax_amount', 'gst_amount', 'amount'], cgst + sgst + igst),
    };
  });

  const calcTaxable = slabs.reduce((s, r) => s + r.taxableAmount, 0);
  const calcTax = slabs.reduce((s, r) => s + r.totalTax, 0);

  return {
    totalTaxable: pickNumber(rec, ['total_taxable', 'totalTaxable', 'taxable_amount'], calcTaxable),
    totalTax: pickNumber(rec, ['total_tax', 'totalTax', 'tax_amount'], calcTax),
    slabs,
  };
}
