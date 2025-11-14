
import React, { useState } from 'react';
import { Option, Criterion, Affinity, AffinityGrid } from '../types';
import { ArrowRightIcon } from './icons';

interface AffinityGridSetupProps {
  options: Option[];
  criteria: Criterion[];
  onComplete: (grid: AffinityGrid) => void;
}

const AffinityGridSetup: React.FC<AffinityGridSetupProps> = ({ options, criteria, onComplete }) => {
  const [grid, setGrid] = useState<AffinityGrid>(() => {
    const initialGrid: AffinityGrid = {};
    options.forEach(option => {
      initialGrid[option] = {};
      criteria.forEach(criterion => {
        initialGrid[option][criterion] = Affinity.NEUTRAL;
      });
    });
    return initialGrid;
  });

  const handleAffinityChange = (option: Option, criterion: Criterion, affinity: Affinity) => {
    setGrid(prev => ({
      ...prev,
      [option]: {
        ...prev[option],
        [criterion]: affinity,
      },
    }));
  };

  const handleSubmit = () => {
    onComplete(grid);
  };

  const affinityColors: Record<Affinity, string> = {
    [Affinity.HIGH]: 'bg-green-500/20 text-green-300 border-green-500/30',
    [Affinity.NEUTRAL]: 'bg-slate-700 text-slate-300 border-slate-600',
    [Affinity.LOW]: 'bg-red-500/10 text-red-400 border-red-500/20',
  };

  const affinityCycle: Record<Affinity, Affinity> = {
    [Affinity.NEUTRAL]: Affinity.HIGH,
    [Affinity.HIGH]: Affinity.LOW,
    [Affinity.LOW]: Affinity.NEUTRAL,
  };

  return (
    <div className="max-w-full mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Step 3: Option & Criteria Affinity</h2>
        <p className="mt-2 text-lg text-slate-400">For each option, rate its affinity with each criterion. Click a cell to cycle between High, Low, and Neutral.</p>
      </div>

      <div className="overflow-x-auto bg-transparent rounded-xl border border-slate-700 p-2">
        <table className="min-w-full border-separate" style={{borderSpacing: '0.5rem'}}>
          <thead>
            <tr>
              <th className="sticky left-0 bg-brand-dark p-4 text-left text-sm font-semibold text-white">Criteria</th>
              {options.map(option => (
                <th key={option} className="p-2 text-sm font-semibold text-white text-center">
                  {option}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {criteria.map(criterion => (
              <tr key={criterion}>
                <td className="sticky left-0 bg-brand-dark p-4 text-sm font-semibold text-slate-300 text-left align-top">{criterion}</td>
                {options.map(option => (
                  <td key={option} className="align-middle">
                    <button
                      onClick={() => handleAffinityChange(option, criterion, affinityCycle[grid[option][criterion]])}
                      className={`w-full h-20 md:h-24 p-2 text-sm font-bold rounded-lg border transition-all duration-150 ${affinityColors[grid[option][criterion]]}`}
                    >
                      {grid[option][criterion]}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleSubmit}
          className="inline-flex items-center justify-center gap-2 px-8 py-3 font-semibold text-white bg-brand-accent rounded-lg shadow-md transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent"
        >
          Save Grid & Start Ranking
          <ArrowRightIcon className="text-lg" />
        </button>
      </div>
    </div>
  );
};

export default AffinityGridSetup;
