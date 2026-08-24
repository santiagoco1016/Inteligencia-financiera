import type { CleanTransaction, MonthlyReport, Category, CategoryExcess } from '../domain/models/transaction.js';
import { MAX_CATEGORY_PERCENTAGE_LIMIT } from '../domain/models/constants.js';

export class FinancialAnalyzer {
  public analyze(transactions: CleanTransaction[]): MonthlyReport[] {
    const groupedByMonth = this.groupByMonth(transactions);
    const reports: MonthlyReport[] = [];

    for (const [yearMonth, monthTx] of Object.entries(groupedByMonth)) {
      // 1. Sumar los Depósitos (Ingresos)
      const totalIncomeCOP = monthTx
        .filter((t) => t.type === 'Depósito')
        .reduce((sum, t) => sum + t.amountCOP, 0);

      if (totalIncomeCOP === 0) continue; // Si no hubo ingresos, no calculamos %

      // 2. Sumar los Retiros por Categoría
      const expensesByCategory: Partial<Record<Category, number>> = {};

      monthTx
        .filter((t) => t.type === 'Retiro' && t.category)
        .forEach((t) => {
          const cat = t.category!;
          expensesByCategory[cat] = (expensesByCategory[cat] || 0) + t.amountCOP;
        });

      // 3. Evaluar qué categorías superan el límite (10.5%)
      const exceededCategories: CategoryExcess[] = [];

      for (const [cat, spent] of Object.entries(expensesByCategory)) {
        const percentage = (spent / totalIncomeCOP) * 100;

        if (percentage > MAX_CATEGORY_PERCENTAGE_LIMIT) {
          exceededCategories.push({
            category: cat as Category,
            totalSpentCOP: spent,
            percentageOfIncome: parseFloat(percentage.toFixed(2)),
          });
        }
      }

      // 4. Guardar reporte del mes
      reports.push({
        yearMonth,
        totalIncomeCOP,
        exceededCategories,
      });
    }

    return reports.sort((a, b) => a.yearMonth.localeCompare(b.yearMonth));
  }

  private groupByMonth(transactions: CleanTransaction[]): Record<string, CleanTransaction[]> {
    return transactions.reduce((acc, tx) => {
        const monthList = acc[tx.yearMonth] ?? [];
        monthList.push(tx);
        acc[tx.yearMonth] = monthList;
        return acc;
    }, {} as Record<string, CleanTransaction[]>);
  }
}