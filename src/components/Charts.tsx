/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts";
import { CategoryBreakdown } from "../types";

interface ChartsProps {
  historyData: Array<{
    date: string;
    emissions: number;
  }>;
  categories: CategoryBreakdown;
}

export function EmissionHistoryChart({ historyData }: { historyData: ChartsProps["historyData"] }) {
  // If we have very little data, let's make it look pristine
  const formattedData = historyData.map((item) => {
    const d = new Date(item.date);
    return {
      name: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      CO2: item.emissions,
    };
  });

  return (
    <div className="w-full h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={formattedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis 
            dataKey="name" 
            tick={{ fill: '#64748b', fontSize: 11, fontWeight: 500 }} 
            stroke="#cbd5e1" 
          />
          <YAxis 
            tick={{ fill: '#64748b', fontSize: 11, fontWeight: 500 }} 
            stroke="#cbd5e1"
            unit="kg" 
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#0f172a', 
              borderRadius: '12px', 
              border: 'none', 
              color: '#f8fafc',
              fontSize: '12px',
              fontWeight: 600,
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
            }}
            labelStyle={{ color: '#94a3b8', fontSize: '11px', marginBottom: '4px' }}
          />
          <Line 
            type="monotone" 
            dataKey="CO2" 
            stroke="#059669" 
            strokeWidth={3} 
            activeDot={{ r: 6 }} 
            dot={{ r: 4, stroke: '#059669', strokeWidth: 2, fill: '#fff' }}
            name="CO2 Emissions"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CategoryPieChart({ categories }: { categories: CategoryBreakdown }) {
  const data = [
    { name: "Transportation", value: categories.transportation, color: "#38bdf8" },
    { name: "Utilities", value: categories.energy, color: "#f97316" },
    { name: "Diet", value: categories.food, color: "#10b981" },
    { name: "Lifestyle", value: categories.lifestyle, color: "#6366f1" },
  ].filter(item => item.value > 0);

  const totalValue = data.reduce((acc, curr) => acc + curr.value, 0);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const pct = totalValue > 0 ? ((data.value / totalValue) * 100).toFixed(1) : "0";
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-lg border border-slate-800 text-xs font-semibold">
          <p className="text-slate-300 text-[10px] uppercase font-sans tracking-wider">{data.name}</p>
          <p className="mt-1 text-sm font-extrabold text-white">{data.value} kg CO₂ ({pct}%)</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 min-h-[220px]">
      <div className="w-[180px] h-[180px] relative shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={75}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Absolute center layout exhibiting main metric */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-sans">TOTAL</span>
          <span className="text-xl font-extrabold text-slate-800 tracking-tight">{Math.round(totalValue)}</span>
          <span className="text-[10px] font-semibold text-slate-400 font-sans">kg CO₂</span>
        </div>
      </div>

      {/* Structured Legend labels column */}
      <div className="space-y-3.5 w-full max-w-[200px]">
        {data.map((item, index) => {
          const pct = totalValue > 0 ? ((item.value / totalValue) * 100).toFixed(1) : "0";
          return (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-xs font-semibold text-slate-700">{item.name}</span>
              </div>
              <span className="text-xs font-bold text-slate-500">{pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
