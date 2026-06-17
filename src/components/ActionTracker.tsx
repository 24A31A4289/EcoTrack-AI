/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from "react";
import { LoggedAction, UserProfile } from "../types";
import { 
  Bike, 
  Trash2, 
  Trees, 
  UtensilsCrossed, 
  Plus, 
  Activity, 
  Sparkles,
  Zap
} from "lucide-react";

interface ActionTrackerProps {
  onUpdate: () => void;
}

const PRESET_ACTIONS = [
  {
    type: "cycle" as const,
    name: "Commuted via Bicycle",
    co2Saved: 2.8,
    icon: Bike,
    color: "text-sky-600 border-sky-100 bg-sky-50/50 hover:bg-sky-100/60"
  },
  {
    type: "electricity" as const,
    name: "Shut Down Inactive Electronics",
    co2Saved: 1.5,
    icon: Zap,
    color: "text-amber-600 border-amber-100 bg-amber-50/50 hover:bg-amber-100/60"
  },
  {
    type: "plastic" as const,
    name: "Avoided Single-Use Plastics",
    co2Saved: 0.9,
    icon: Trash2,
    color: "text-rose-600 border-rose-100 bg-rose-50/50 hover:bg-rose-100/60"
  },
  {
    type: "tree" as const,
    name: "Planted Herbs or Native Trees",
    co2Saved: 5.0,
    icon: Trees,
    color: "text-emerald-700 border-emerald-100 bg-emerald-50/50 hover:bg-emerald-100/60"
  },
  {
    type: "diet" as const,
    name: "Prepared Methane-Free Diet Meals",
    co2Saved: 3.1,
    icon: UtensilsCrossed,
    color: "text-indigo-600 border-indigo-100 bg-indigo-50/50 hover:bg-indigo-100/60"
  }
];

export default function ActionTracker({ onUpdate }: ActionTrackerProps) {
  const [actions, setActions] = useState<LoggedAction[]>([]);
  const [customName, setCustomName] = useState("");
  const [customCo2, setCustomCo2] = useState("1.0");
  const [customType, setCustomType] = useState<LoggedAction["actionType"]>("custom");
  const [alertText, setAlertText] = useState("Habit offsets logged in browser local storage.");

  useEffect(() => {
    loadActions();
  }, []);

  const loadActions = () => {
    const stored = localStorage.getItem("ecotrack_profile");
    if (stored) {
      try {
        const uProfile: UserProfile = JSON.parse(stored);
        setActions(uProfile.loggedActions || []);
      } catch (e) {
        // Safe fail
      }
    }
  };

  const handleLogAction = (action: { type: LoggedAction["actionType"]; name: string; co2Saved: number }) => {
    const stored = localStorage.getItem("ecotrack_profile");
    let uProfile: UserProfile = {
      calculationHistory: [],
      lastResult: null,
      loggedActions: [],
      unlockedAchievements: []
    };

    if (stored) {
      try {
        uProfile = JSON.parse(stored);
      } catch (e) {
        // ignore
      }
    }

    const newAction: LoggedAction = {
      id: "act_" + Math.random().toString(36).substring(2, 9),
      date: new Date().toISOString().split("T")[0],
      actionType: action.type,
      actionName: action.name,
      co2Saved: action.co2Saved
    };

    uProfile.loggedActions = [newAction, ...uProfile.loggedActions];

    // Gamification achievements check
    const totalSaved = uProfile.loggedActions.reduce((total, a) => total + a.co2Saved, 0);
    if (totalSaved >= 100 && !uProfile.unlockedAchievements.includes("ach_climate_champion")) {
      uProfile.unlockedAchievements.push("ach_climate_champion");
      setAlertText("Success: Unlocked 'Climate Champion' milestone!");
      setTimeout(() => setAlertText("Habit offsets logged in browser local storage."), 5000);
    } else {
      setAlertText(`Logged "${action.name}" successfully!`);
      setTimeout(() => setAlertText("Habit offsets logged in browser local storage."), 3000);
    }

    localStorage.setItem("ecotrack_profile", JSON.stringify(uProfile));
    setActions(uProfile.loggedActions);
    onUpdate();
  };

  const handleDeleteAction = (id: string) => {
    const stored = localStorage.getItem("ecotrack_profile");
    if (stored) {
      try {
        const uProfile: UserProfile = JSON.parse(stored);
        uProfile.loggedActions = (uProfile.loggedActions || []).filter((a) => a.id !== id);
        localStorage.setItem("ecotrack_profile", JSON.stringify(uProfile));
        setActions(uProfile.loggedActions);
        onUpdate();
      } catch (e) {
        // ignore
      }
    }
  };

  const handleCustomSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    handleLogAction({
      type: customType,
      name: customName,
      co2Saved: Math.max(0.1, parseFloat(customCo2) || 1.0)
    });

    setCustomName("");
    setCustomCo2("1.0");
  };

  const totalEmissionsSaved = actions.reduce((sum, item) => sum + item.co2Saved, 0);
  const goalPercent = Math.min(100, Math.round((totalEmissionsSaved / 50) * 100));

  return (
    <div className="space-y-6 font-sans">
      
      {/* Premium Emerald offset telemetry card */}
      <div className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 text-white shadow-md shadow-emerald-950/10 rounded-2xl p-6.5 relative overflow-hidden">
        <div className="absolute right-4 top-4 opacity-15">
          <Activity className="w-16 h-16" />
        </div>

        <h3 className="text-sm font-extrabold flex items-center gap-2 tracking-wide uppercase">
          <span className="inline-block w-2 h-2 bg-white rounded-full animate-pulse" />
          {alertText}
        </h3>
        
        <p className="text-xs text-emerald-100 mt-2 max-w-xl leading-relaxed">
          Log ongoing sustainability habits here to actively offset your carbon balance model. Every registered entry immediately updates your environmental scorecard and historical metrics.
        </p>

        {/* Goal bar visualization */}
        <div className="mt-6 space-y-2">
          <div className="flex justify-between text-xs font-bold text-white">
            <span className="tracking-wide">Current Monthly Mitigation Target</span>
            <span className="text-emerald-100">{totalEmissionsSaved.toFixed(1)} / 50.0 kg CO₂ ({goalPercent}%)</span>
          </div>
          <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-300"
              style={{ width: `${goalPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        
        {/* Preset selections */}
        <div className="md:col-span-3 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-extrabold text-emerald-600 tracking-wider uppercase block mb-2">PROMPTS FOR CONSERVATION</span>
            <h4 className="text-base font-extrabold text-slate-900 mb-4">Mitigation Habit Presets</h4>
            
            <div className="space-y-2.5">
              {PRESET_ACTIONS.map((preset, idx) => {
                const Icon = preset.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => handleLogAction(preset)}
                    className={`w-full flex items-center justify-between text-left p-3.5 rounded-xl border transition-all hover:scale-[1.005] active:scale-[0.99] group ${preset.color}`}
                  >
                    <div className="flex items-center space-x-3.5 min-w-0">
                      <div className="p-2 bg-white rounded-lg shadow-sm font-medium group-hover:scale-105 transition shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <h5 className="font-bold text-slate-800 text-[12.5px] leading-tight truncate">{preset.name}</h5>
                        <p className="text-[9.5px] text-slate-400 mt-0.5">Click to instantly log this saving</p>
                      </div>
                    </div>
                    
                    <div className="text-right shrink-0">
                      <span className="text-xs font-extrabold block text-slate-800">-{preset.co2Saved} kg</span>
                      <span className="text-[8.5px] font-extrabold text-slate-400 uppercase tracking-widest block mt-0.5 hover:text-emerald-600">LOG ACTION</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Custom manual log entry panel */}
        <div className="md:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <form onSubmit={handleCustomSubmit} className="space-y-4">
            <div>
              <span className="text-[10px] font-extrabold text-emerald-600 tracking-wider uppercase block mb-1">UNLISTED HABITS</span>
              <h4 className="text-base font-extrabold text-slate-900">Custom Log Entry</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Found additional carbon optimizations? Supplement your local dataset manually below.
              </p>
            </div>

            <div className="space-y-3.5 mt-4">
              <div>
                <label className="block text-[10.5px] font-extrabold text-slate-600 mb-1 uppercase">ACTION HEADING</label>
                <input
                  type="text"
                  placeholder="e.g. Switched to smart lightbulb"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full bg-white border border-slate-205 text-slate-900 rounded-xl px-3.5 py-2 text-xs.5 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/10 shadow-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-extrabold text-slate-600 mb-1 uppercase">CO₂ MITIGATED (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={customCo2}
                  onChange={(e) => setCustomCo2(e.target.value)}
                  className="w-full bg-white border border-slate-205 text-slate-900 rounded-xl px-3.5 py-2 text-xs.5 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/10 shadow-sm font-bold"
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-extrabold text-slate-600 mb-1 uppercase">CATEGORY SOURCE</label>
                <select
                  value={customType}
                  onChange={(e) => setCustomType(e.target.value as LoggedAction["actionType"])}
                  className="w-full bg-white border border-slate-205 text-slate-900 rounded-xl px-3.5 py-2 text-xs.5 focus:outline-none focus:border-emerald-500 shadow-sm"
                >
                  <option value="cycle">Transportation / Transit</option>
                  <option value="electricity">Domestic Utilities / Power</option>
                  <option value="plastic">Waste / Recyclables</option>
                  <option value="tree">Nature Restoration / Plants</option>
                  <option value="diet">Food Sourcing / Nutrition</option>
                  <option value="custom">Other Positive Actions</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full pt-3 pb-3 mt-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs tracking-wider rounded-xl shadow-md cursor-pointer transition-all active:scale-98 flex items-center justify-center space-x-2"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>LOG CUSTOM ACTION</span>
              </button>
            </div>
          </form>
        </div>

      </div>

      {/* Historical list logs */}
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[10px] font-extrabold text-emerald-600 tracking-wider uppercase block">OFFSET REGISTRATION RECORD</span>
            <h4 className="text-base font-extrabold text-slate-900 mt-0.5">Logged Action History</h4>
          </div>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">{actions.length} Total entries</span>
        </div>

        {actions.length === 0 ? (
          <div className="border border-dashed border-slate-150 p-10 rounded-xl text-center space-y-2">
            <Activity className="w-6 h-6 mx-auto text-slate-350" />
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">No logged actions recorded yet</p>
            <p className="text-[11px] text-slate-400">Log some actions using the presets or custom console above to begin building history profiles.</p>
          </div>
        ) : (
          <div className="max-h-[300px] overflow-y-auto pr-1 space-y-2.5">
            {actions.map((act) => (
              <div 
                key={act.id} 
                className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/75 border border-slate-100 rounded-xl transition"
              >
                <div className="flex items-center space-x-3.5 min-w-0">
                  <span className="text-[9.5px] font-extrabold px-2.5 py-1 rounded-full bg-white shadow-sm border border-slate-105 text-emerald-800 shrink-0 uppercase tracking-wider font-mono">
                    {act.actionType}
                  </span>
                  <p className="text-xs.5 text-slate-800 font-bold truncate max-w-[200px] sm:max-w-md">
                    {act.actionName}
                  </p>
                </div>

                <div className="flex items-center space-x-4 shrink-0">
                  <div className="text-right">
                    <span className="text-xs.5 font-extrabold text-emerald-600">-{act.co2Saved.toFixed(1)} kg CO₂</span>
                    <span className="text-[9.5px] text-slate-400 block mt-0.5">{act.date}</span>
                  </div>
                  <button
                    onClick={() => handleDeleteAction(act.id)}
                    className="p-1 px-3 text-[10px] font-bold border border-rose-100 bg-white text-rose-600 hover:bg-rose-50 active:bg-rose-100 rounded-xl transition cursor-pointer"
                    title="Remove action registration record"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
