/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from "react";

interface ProgressCardProps {
  title: string;
  value: string | number;
  subtext?: string;
  icon: ReactNode;
  trend?: {
    value: string;
    isGood: boolean; // True if reduction or green increment is beneficial
  };
  className?: string;
}

export default function ProgressCard({
  title,
  value,
  subtext,
  icon,
  trend,
  className = "",
}: ProgressCardProps) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-100 p-5.5 shadow-sm hover:shadow-md transition duration-200 relative overflow-hidden flex flex-col justify-between ${className}`}>
      {/* Decorative subtle background circle */}
      <div className="absolute -top-3 -right-3 w-16 h-16 bg-slate-50 rounded-full -z-10" />

      <div>
        <div className="flex items-center justify-between mb-4.5">
          <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
            {title}
          </span>
          <div className="p-2.5 rounded-xl bg-slate-50 text-slate-600">
            {icon}
          </div>
        </div>

        <div className="flex items-baseline space-x-2">
          <span className="text-2xl font-black text-slate-800 tracking-tight">
            {value}
          </span>
          {trend && (
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
              trend.isGood 
                ? "bg-emerald-50 text-emerald-700" 
                : "bg-amber-50 text-amber-700"
            }`}>
              {trend.value}
            </span>
          )}
        </div>
      </div>

      {subtext && (
        <p className="text-xs text-slate-450 mt-3 leading-relaxed border-t border-slate-50 pt-2.5">
          {subtext}
        </p>
      )}
    </div>
  );
}
