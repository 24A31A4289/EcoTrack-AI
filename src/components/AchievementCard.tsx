/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, Compass, Sparkles, Check, Lock } from "lucide-react";

export interface AchievementItem {
  id: string;
  title: string;
  desc: string;
  iconName: "beginner" | "traveler" | "champion";
  targetValue: number;
  currentValue: number;
  unit: string;
}

interface AchievementCardProps {
  achievement: AchievementItem;
  isUnlocked: boolean;
}

export default function AchievementCard({ achievement, isUnlocked }: AchievementCardProps) {
  const percent = Math.min(100, Math.round((achievement.currentValue / achievement.targetValue) * 100));

  // Icon mapping
  const renderIcon = () => {
    switch (achievement.iconName) {
      case "beginner":
        return <Compass className="w-5 h-5 shrink-0" />;
      case "traveler":
        return <Award className="w-5 h-5 shrink-0" />;
      case "champion":
        return <Sparkles className="w-5 h-5 shrink-0 animate-pulse" />;
      default:
        return <Award className="w-5 h-5 shrink-0" />;
    }
  };

  return (
    <div 
      className={`border rounded-2xl p-6 transition-all hover:scale-[1.01] flex flex-col justify-between h-56 bg-white shadow-sm ${
        isUnlocked 
          ? "border-emerald-100/80 shadow-emerald-600/5" 
          : "border-slate-100/90 bg-slate-50/40 opacity-70"
      }`}
      role="article"
      aria-label={`Achievement status: ${achievement.title}. ${isUnlocked ? "Unlocked" : "Locked"}`}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className={`p-2.5 rounded-xl border ${
            isUnlocked 
              ? "bg-emerald-50 text-emerald-600 border-emerald-100" 
              : "bg-slate-100 text-slate-400 border-slate-200"
          }`}>
            {renderIcon()}
          </div>
          
          <div className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
            isUnlocked 
              ? "bg-emerald-100 text-emerald-800" 
              : "bg-slate-100 text-slate-400"
          }`}>
            {isUnlocked ? "UNLOCKED" : "LOCKED"}
          </div>
        </div>

        <h4 className={`font-extrabold text-sm tracking-tight flex items-center gap-1.5 ${
          isUnlocked ? "text-slate-950" : "text-slate-400"
        }`}>
          {achievement.title}
          {isUnlocked && <Check className="w-3.5 h-3.5 text-emerald-600" />}
        </h4>
        
        <p className="text-xs text-slate-500 leading-relaxed mt-1.5 min-h-[36px]">
          {achievement.desc}
        </p>
      </div>

      {/* Sustainable Progress Bar */}
      <div className="space-y-2 mt-4">
        <div className="flex justify-between text-[11px] font-bold text-slate-700">
          <span className={isUnlocked ? "text-emerald-700 font-semibold" : "text-slate-400"}>
            Progress: {achievement.currentValue} / {achievement.targetValue} {achievement.unit}
          </span>
          <span>{percent}%</span>
        </div>
        
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${
              isUnlocked ? "bg-gradient-to-r from-emerald-500 to-teal-500" : "bg-slate-300"
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

    </div>
  );
}
