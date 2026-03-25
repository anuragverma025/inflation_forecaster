import { useForecast } from '../hooks/useForecast';
import InflationChart from './charts/InflationChart';
import ShockSimulator from './simulator/ShockSimulator';
import MetricsPanel from './panels/MetricsPanel';
import { Activity } from 'lucide-react';

export default function Dashboard() {
  const { data, metrics, prediction, simulateShock } = useForecast();

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <header className="flex items-center gap-3 border-b border-slate-800 pb-6">
        <div className="p-3 bg-indigo-500/20 rounded-xl border border-indigo-500/30">
          <Activity className="text-indigo-400" size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">MacroSight AI</h1>
          <p className="text-slate-400 text-sm mt-1">Predictive Inflation Intelligence Dashboard</p>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: UI Controls & KPIs */}
        <div className="space-y-6">
          <MetricsPanel metrics={metrics} />
          
          <ShockSimulator onSimulate={simulateShock} />

          {prediction && (
            <div className="glass-panel p-6 border-rose-500/30 bg-rose-950/20">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Forecasted CPI Impact</h3>
              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-mono font-bold text-rose-400">
                  {prediction.predicted_cpi.toFixed(1)}
                </span>
                <span className={`text-lg font-mono ${prediction.delta >= 0 ? 'text-red-400' : 'text-green-400'}`}>
                  {prediction.delta > 0 ? '▲' : '▼'} {Math.abs(prediction.delta).toFixed(2)} pts
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Visualization */}
        <div className="lg:col-span-2 glass-panel p-6">
          <h2 className="text-xl font-semibold mb-2">Historical vs Forecast Trends</h2>
          <p className="text-sm text-slate-400 mb-6">Tracking CPI lag correlation against Food and Energy base indices.</p>
          {data.length > 0 ? <InflationChart data={data} /> : <div className="h-[400px] flex items-center justify-center animate-pulse text-slate-500">Loading Datasets...</div>}
        </div>

      </div>
    </div>
  );
}