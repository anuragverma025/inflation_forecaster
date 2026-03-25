import { ModelMetrics } from '../../types';

export default function MetricsPanel({ metrics }: { metrics: ModelMetrics | null }) {
  if (!metrics) return null;
  return (
    <div className="glass-panel p-6">
      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Model Performance (Random Forest)</h3>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
          <p className="text-slate-400 text-xs">Accuracy (R²)</p>
          <p className="text-2xl font-mono text-indigo-400">{metrics.metrics.r2.toFixed(2)}</p>
        </div>
        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
          <p className="text-slate-400 text-xs">RMSE Error</p>
          <p className="text-2xl font-mono text-slate-200">{metrics.metrics.rmse.toFixed(2)}</p>
        </div>
        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
          <p className="text-slate-400 text-xs">MAE</p>
          <p className="text-2xl font-mono text-slate-200">{metrics.metrics.mae.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}