import { useState, useEffect } from 'react';
import axios from 'axios';
import { HistoricalData, ModelMetrics, PredictionResult } from '../types';

const API_BASE = 'http://localhost:8000/api';

export const useForecast = () => {
  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([]);
  const [chartData, setChartData] = useState<HistoricalData[]>([]);
  const [metrics, setMetrics] = useState<ModelMetrics | null>(null);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);

  useEffect(() => {
    // Fetch initial data
    axios.get(`${API_BASE}/historical`).then(res => {
        setHistoricalData(res.data);
        setChartData(res.data); // Set chart to historical initially
    });
    axios.get(`${API_BASE}/metrics`).then(res => setMetrics(res.data));
    simulateShock(0, 0); 
  }, []);

  const simulateShock = async (foodPct: number, energyPct: number) => {
    try {
      const res = await axios.post(`${API_BASE}/predict`, {
        food_shock_pct: foodPct,
        energy_shock_pct: energyPct
      });
      setPrediction(res.data);

      // Create a "Future" data point and add it to the chart
      if (historicalData.length > 0) {
        const lastData = historicalData[historicalData.length - 1];
        
        // Add 1 month to the date for the forecast
        const nextDate = new Date(lastData.date);
        nextDate.setMonth(nextDate.getMonth() + 1);

        const forecastedPoint: HistoricalData = {
          date: nextDate.toISOString(),
          cpi: res.data.predicted_cpi,
          food_index: lastData.food_index * (1 + (foodPct / 100)),
          energy_index: lastData.energy_index * (1 + (energyPct / 100))
        };

        // Update the chart with history + the new forecasted point
        setChartData([...historicalData, forecastedPoint]);
      }
    } catch (error) {
      console.error("API Call Failed:", error);
    }
  };

  return { data: chartData, metrics, prediction, simulateShock };
};