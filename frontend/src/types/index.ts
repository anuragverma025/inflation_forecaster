export interface HistoricalData {
  date: string;
  food_index: number;
  energy_index: number;
  cpi: number;
}

export interface ModelMetrics {
  metrics: { mae: number; rmse: number; r2: number };
  feature_importance: Record<string, number>;
}

export interface PredictionResult {
  base_cpi: number;
  predicted_cpi: number;
  delta: number;
}