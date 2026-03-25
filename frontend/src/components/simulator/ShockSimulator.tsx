import { useState } from 'react';
import { Zap, Wheat } from 'lucide-react';

interface Props {
  onSimulate: (food: number, energy: number) => void;
}

export default function ShockSimulator({ onSimulate }: Props) {
  const [foodShock, setFoodShock] = useState(0);
  const [energyShock, setEnergyShock] = useState(0);

  // 1. Update the numbers visually while dragging
  const handleFoodDrag = (e: React.ChangeEvent<HTMLInputElement>) => setFoodShock(Number(e.target.value));
  const handleEnergyDrag = (e: React.ChangeEvent<HTMLInputElement>) => setEnergyShock(Number(e.target.value));

  // 2. ONLY fire the API call when the user lets go of the mouse button
  const handleRelease = () => onSimulate(foodShock, energyShock);

  return (
    <div className="glass-panel p-6 flex flex-col gap-6">
      <h3 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
        ⚡ Economic Shock Simulator
      </h3>
      
      <div>
        <label className="flex justify-between text-sm text-slate-400 mb-2">
          <span className="flex items-center gap-1"><Wheat size={16} className="text-green-500"/> Food Price Shock</span>
          <span className="text-green-400 font-mono">{foodShock > 0 ? '+' : ''}{foodShock}%</span>
        </label>
        <input 
          type="range" min="-30" max="50" value={foodShock} 
          onChange={handleFoodDrag}
          onMouseUp={handleRelease}
          onTouchEnd={handleRelease}
          className="w-full accent-green-500 cursor-pointer"
        />
      </div>

      <div>
        <label className="flex justify-between text-sm text-slate-400 mb-2">
          <span className="flex items-center gap-1"><Zap size={16} className="text-cyan-500"/> Energy Price Shock</span>
          <span className="text-cyan-400 font-mono">{energyShock > 0 ? '+' : ''}{energyShock}%</span>
        </label>
        <input 
          type="range" min="-50" max="100" value={energyShock} 
          onChange={handleEnergyDrag}
          onMouseUp={handleRelease}
          onTouchEnd={handleRelease}
          className="w-full accent-cyan-500 cursor-pointer"
        />
      </div>
    </div>
  );
}