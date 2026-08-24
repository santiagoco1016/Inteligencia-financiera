export type TransactionType = 'Depósito' | 'Retiro';

export type Category =
  | 'Alimentación'
  | 'Vivienda'
  | 'Transporte'
  | 'Entretenimiento'
  | 'Salud'
  | 'Educación'
  | 'Ropa'
  | 'Servicios Públicos'
  | 'Otros';

// 1. Datos crudos tal como vienen en el JSON de entrada
export interface RawTransaction {
  type: string;
  category?: string;
  amount: number ;
  currency: string | number;
  date: string;
}

// 2. Datos limpios y estandarizados para trabajar en la app
export interface CleanTransaction {
  type: TransactionType;
  category?: Category;
  amountCOP: number;
  yearMonth: string; // Formato YYYY-MM
}

// 3. Resultado de categoría excedida
export interface CategoryExcess {
  category: Category ;
  totalSpentCOP: number;
  percentageOfIncome: number;
}

// 4. Reporte mensual final
export interface MonthlyReport {
  yearMonth: string;
  totalIncomeCOP: number;
  exceededCategories: CategoryExcess[];
}