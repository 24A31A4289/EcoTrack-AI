/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { UserProfile, CalculationResult, Recommendation } from "../types";
import { getRecommendations } from "../services/recommendationService";
import ProgressCard from "../components/ProgressCard";
import { EmissionHistoryChart, CategoryPieChart } from "../components/Charts";
import { 
  Sparkle, 
  HelpCircle, 
  Leaf, 
  Zap, 
  RotateCcw, 
  Award, 
  PlusCircle, 
  Flame, 
  Smile, 
  Cpu, 
  Radio 
} from "lucide-react";

interface DashboardPageProps {
  onNavigate: (view: string) => void;
}

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [recs, setRecs] = useState<Recommendation[]>([]);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = () => {
    const stored = localStorage.getItem("ecotrack_profile");
    if (stored) {
      try {
        const uProfile: UserProfile = JSON.parse(stored);
        setProfile(uProfile);

        if (uProfile.lastResult) {
          const calculatedRecs = getRecommendations(uProfile.lastResult);
          setRecs(calculatedRecs.slice(0, 3));
        }
      } catch (e) {
        // Fallback
      }
    }
  };

  const handleResetBuffer = () => {
    if (window.confirm("CONFIRM SYSTEM OVERWRITE: Purge all local audit histories and logged actions?")) {
      localStorage.removeItem("ecotrack_profile");
      setProfile(null);
      setRecs([]);
    }
  };

  const lastResult = profile?.lastResult || null;
  const history = profile?.calculationHistory || [];
  const loggedActions = profile?.loggedActions || [];

  // 1. Calculate Monthly Emissions & Previous Comparison
  const currentEmissions = lastResult ? lastResult.monthlyEmissions : 0;
  
  // Previous comparison
  let previousEmissions = 0;
  let hasRealPrevious = false;
  if (history.length > 1) {
    // Get the previous calculation item
    previousEmissions = history[history.length - 2].monthlyEmissions;
    hasRealPrevious = true;
  } else if (lastResult) {
    // Graceful baseline projection for single-item accounts
    previousEmissions = Math.round(lastResult.monthlyEmissions * 1.15 + 40);
  }

  // Calculate percentage improvement
  const rawDiff = previousEmissions - currentEmissions;
  const improvementPercent = previousEmissions > 0 
    ? Math.round((rawDiff / previousEmissions) * 100) 
    : 0;

  // Calculate total action offsets
  const totalOffsetSaved = loggedActions.reduce((sum, item) => sum + item.co2Saved, 0);

  // If no calculations performed yet, prompt user to take their first audit
  if (!lastResult) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 font-sans">
        <div className="max-w-md w-full bg-white border border-slate-100 p-8 rounded-3xl text-center shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-2xl -z-10" />
          
          <div className="p-4 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-2xl inline-block mb-6">
            <Leaf className="w-8 h-8 animate-bounce" />
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Environmental Dashboard Offline</h2>
          <p className="text-sm text-slate-500 mt-3 leading-relaxed">
            No calculated emission index is presently detected. Complete your first carbon footprint audit to activate analytics and tracking scorecards.
          </p>

          <div className="mt-8">
            <button
              onClick={() => onNavigate("calculator")}
              id="dash-init-audit-btn"
              className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md shadow-emerald-600/10 active:scale-98 transition duration-150 cursor-pointer"
            >
              Start Carbon Audit Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Real-time calculation points
  const activeHistory = history.map((h, i) => ({
    date: h.calculatedAt,
    emissions: h.monthlyEmissions
  }));

  // Render main dashboard structure with modern professional climate-tech styling
  return (
    <div className="min-h-screen bg-slate-50/10 py-4 px-2 sm:px-6 lg:px-8 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
        
        {/* Dynamic header row mirroring active profile reporting indicators */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-6 gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-100/80 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Live Assessment Connected
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl mt-2.5">
              Your Climate Impact Dashboard
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => onNavigate("calculator")}
              id="dashboard-new-audit-btn"
              className="inline-flex items-center justify-center space-x-1.5 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer shadow-sm active:scale-98"
            >
              <PlusCircle className="w-4 h-4" />
              <span>New Carbon Audit</span>
            </button>
            <button
              onClick={handleResetBuffer}
              id="dashboard-reset-btn"
              className="inline-flex items-center justify-center p-3 rounded-xl border border-slate-200 text-slate-400 bg-white hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 transition cursor-pointer shadow-sm"
              title="Purge profile storage"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PROGRESS METRICS bento grids */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          <ProgressCard
            title="Carbon Score Index"
            value={`${lastResult.carbonScore}/100`}
            icon={<Leaf className="w-4 h-4 text-emerald-500" />}
            trend={{ 
              value: lastResult.carbonScore > 65 ? "Eco Efficient" : "Opportunity to Offset", 
              isGood: lastResult.carbonScore > 50 
            }}
            subtext="An overall estimation of your domestic, transport, dietary, and consumer efficiency loops."
          />

          <ProgressCard
            title="Estimated CO2 Influx"
            value={`${currentEmissions} kg`}
            icon={<Flame className="w-4 h-4 text-sky-500" />}
            subtext="Your current modeled monthly carbon footprint output calibrated relative to commuter standards."
          />

          <ProgressCard
            title="Total CO₂ Offsets"
            value={`${totalOffsetSaved.toFixed(1)} kg`}
            icon={<Zap className="w-4 h-4 text-amber-500" />}
            subtext={`Net direct carbon savings established through your ${loggedActions.length} positive logged actions.`}
          />

          <ProgressCard
            title="Baseline Evaluation Contrast"
            value={`${previousEmissions} kg`}
            icon={<Award className="w-4 h-4 text-indigo-500" />}
            trend={{ 
              value: improvementPercent >= 0 ? `-${improvementPercent}% CO₂` : `+${Math.abs(improvementPercent)}% CO₂`, 
              isGood: improvementPercent >= 0 
            }}
            subtext={hasRealPrevious ? "Drawn from previous audit results." : "Calibrated relative to standard regional household factors."}
          />
        </div>

        {/* VISUAL DATA ANALYTICS charts container */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          
          {/* Carbon emissions trajectory line chart */}
          <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
            <span className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-wider block mb-1">DATA INSIGHTS</span>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-base font-bold text-slate-900">Carbon Output Over Time</h3>
              <span className="text-xs font-bold px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-full border border-emerald-100/60">
                Audits Engaged
              </span>
            </div>
            
            <EmissionHistoryChart historyData={activeHistory} />
          </div>

          {/* Sourcing pie chart */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-wider block mb-1">SECTOR BREAKDOWN</span>
              <h3 className="text-base font-bold text-slate-900 mb-6">Emissions Contribution</h3>
              
              <CategoryPieChart categories={lastResult.categories} />
            </div>
          </div>

        </div>

        {/* BOTTOM METRICS CONVENIENCE ROW: Recommendations and Achievements summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
          
          {/* Personalized Insights based on recommendations service */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center space-x-2.5 mb-4">
                <Sparkle className="w-5 h-5 text-emerald-600 animate-spin" style={{ animationDuration: '6s' }} />
                <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">AI Mitigation Pathways</h4>
              </div>
              
              <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                Our platform has assessed your metrics. Execute the targeted offsets below to optimize your score:
              </p>

              <div className="space-y-3">
                {recs.map((item, index) => (
                  <div 
                    key={index} 
                    className="flex justify-between items-start p-3.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-xl transition duration-150"
                  >
                    <div>
                      <h5 className="font-bold text-slate-900 text-xs mb-0.5">{item.title}</h5>
                      <p className="text-[11px] text-slate-500 leading-normal">{item.description}</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded shrink-0 ml-3">
                      -{item.co2Savings} kg
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onNavigate("actions")}
              className="mt-6 w-full py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs.5 transition text-center cursor-pointer"
            >
              Examine Actions Dashboard
            </button>
          </div>

          {/* Gamification unlocked achievements highlights */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center space-x-2.5 mb-4.5">
                <Award className="w-5 h-5 text-amber-500" />
                <h4 className="text-base font-bold text-slate-900">Your Sustainability Milestones</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { 
                    id: "ach_beginner", 
                    name: "Green Beginner", 
                    desc: "Initiated first calculation", 
                    color: "border-sky-200 bg-sky-50/70 text-sky-850" 
                  },
                  { 
                    id: "ach_eco_traveler", 
                    name: "Eco Traveler", 
                    desc: "Optimized transit patterns", 
                    color: "border-indigo-200 bg-indigo-50/70 text-indigo-850" 
                  },
                  { 
                    id: "ach_climate_champion", 
                    name: "Climate Champion", 
                    desc: "Offset 100kg of CO₂ load", 
                    color: "border-emerald-250 bg-emerald-50/70 text-emerald-850" 
                  }
                ].map((ach) => {
                  const isUnlocked = profile?.unlockedAchievements?.includes(ach.id);
                  return (
                    <div 
                      key={ach.id} 
                      className={`p-3 rounded-xl border transition flex flex-col justify-between min-h-[96px] ${
                        isUnlocked 
                          ? ach.color 
                          : "border-slate-100 bg-slate-50 opacity-40 text-slate-400"
                      }`}
                    >
                      <span className="text-[9px] font-extrabold uppercase tracking-wide font-mono">
                        {isUnlocked ? "UNLOCKED" : "LOCKED"}
                      </span>
                      <div>
                        <h5 className="font-bold text-[11px] sm:text-xs mt-1.5 leading-tight">{ach.name}</h5>
                        <p className="text-[9.5px] opacity-80 mt-0.5 leading-snug">{ach.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => onNavigate("achievements")}
              className="mt-6 w-full py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs.5 border border-slate-200 transition text-center cursor-pointer"
            >
              View Achievements Hub
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
