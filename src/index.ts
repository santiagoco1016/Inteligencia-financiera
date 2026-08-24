import { RAW_DATASET } from './infrastructure/rawData.js';
import { DataSanitizer } from './application/DataSanitizer.js';
import { FinancialAnalyzer } from './application/FinancialAnalyzer.js';

function main() {
  console.log('=== SISTEMA DE INTELIGENCIA FINANCIERA ===\n');

  const sanitizer = new DataSanitizer(4000); // TRM USD/COP
  const analyzer = new FinancialAnalyzer();

  // 1. Limpieza y normalización de datos
  const cleanTransactions = sanitizer.sanitize(RAW_DATASET);

  // 2. Análisis financiero
  const report = analyzer.analyze(cleanTransactions);

  // 3. Imprimir el resultado de forma tabular y legible
  console.log('Categorías que superan el límite del 10.5% por mes:\n');

  report.forEach((month) => {
    console.log(`\n📅 MES: ${month.yearMonth} | Ingresos Totales: $${month.totalIncomeCOP.toLocaleString('es-CO')} COP`);
    console.table(
      month.exceededCategories.map((c) => ({
        Categoría: c.category,
        'Gasto Total (COP)': `$${c.totalSpentCOP.toLocaleString('es-CO')}`,
        '% del Ingreso': `${c.percentageOfIncome}%`,
      }))
    );
  });
}

main();