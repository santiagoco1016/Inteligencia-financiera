import type { Category } from './transaction.js';

// Límite máximo permitido según los requerimientos (10.5%)
export const MAX_CATEGORY_PERCENTAGE_LIMIT = 10.5;

// TRM de referencia (USD a COP)
export const DEFAULT_USD_TO_COP_TRM = 4000;

// Mapeo para normalizar texto de categorías (quita acentos inconsistentes y espacios)
export const CATEGORY_MAP: Record<string, Category> = {
  'alimentacion': 'Alimentación',
  'alimentación': 'Alimentación',
  'vivienda': 'Vivienda',
  'transporte': 'Transporte',
  'entretenimiento': 'Entretenimiento',
  'salud': 'Salud',
  'educacion': 'Educación',
  'educación': 'Educación',
  'ropa': 'Ropa',
  'servicios públicos': 'Servicios Públicos',
  'servicios publicos': 'Servicios Públicos',
  'otros': 'Otros',
};