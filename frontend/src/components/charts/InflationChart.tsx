import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { HistoricalData } from '../../types';

export default function InflationChart({ data }: { data: HistoricalData[] }) {
  // Format dates for display
  const chartData = data.map(d => ({ ...d, displayDate: new Date(d.date).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) }));

  return (
    <div className="h-[400px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis dataKey="displayDate" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
          <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} domain={['auto', 'auto']} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
            itemStyle={{ color: '#e2e8f0' }}
          />
          <Legend />
          <Line type="monotone" dataKey="cpi" name="General CPI" stroke="#f43f5e" strokeWidth={3} dot={false} style={{ filter: 'drop-shadow(0 0 8px rgba(244,63,94,0.5))' }} />
          <Line type="monotone" dataKey="energy_index" name="Energy" stroke="#06b6d4" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="food_index" name="Food" stroke="#22c55e" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}