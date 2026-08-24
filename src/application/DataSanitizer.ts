
import { CATEGORY_MAP, DEFAULT_USD_TO_COP_TRM } from '../domain/models/constants.js';
import type { RawTransaction, CleanTransaction, Category } from '../domain/models/transaction.js';

export class DataSanitizer {
  constructor(private usdTrm: number = DEFAULT_USD_TO_COP_TRM) {}

  public sanitize(rawList: RawTransaction[]): CleanTransaction[] {
    return rawList.map((item) => this.cleanItem(item));
  }

  private cleanItem(raw: RawTransaction): CleanTransaction {
    // 1. Convertir 'amount' a número de forma segura
    const amountNum = typeof raw.amount === 'string' ? parseFloat(raw.amount) : raw.amount;

    // 2. Convertir todo a moneda COP
    const amountCOP = this.convertToCOP(amountNum, raw.currency);

    // 3. Formatear la fecha a YYYY-MM
    const yearMonth = this.parseYearMonth(raw.date);

    // 4. Limpiar y normalizar la categoría
    const category = raw.category ? this.parseCategory(raw.category) : undefined;

    return {
      type: raw.type.trim() as 'Depósito' | 'Retiro',
      amountCOP,
      yearMonth,
      ... (category !== undefined && { category })
    };
  }

  private convertToCOP(amount: number, currency: string | number): number {
    // Si la moneda es USD o el código es 0 (que asumimos USD por convención)
    if (currency === 'USD' || currency === 0) {
      return amount * this.usdTrm;
    }
    // Si es COP o 1 (asumido como COP por magnitud de los montos)
    return amount;
  }

  private parseYearMonth(dateStr: string): string {
    const cleanDate = dateStr.trim().replace(/\//g, '-');
    const parts = cleanDate.split('-');
    const year = parts[0];
    const month = (parts[1] ?? '') .padStart(2, '0');
    return `${year}-${month}`;
  }

  private parseCategory(rawCat: string): Category {
    const normalizedKey = rawCat.trim().toLowerCase();
    return CATEGORY_MAP[normalizedKey] || 'Otros';
  }
}