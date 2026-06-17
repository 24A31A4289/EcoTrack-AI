/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { QuestionnaireInputs, CalculationResult, UserProfile, Recommendation } from "../types";
import { calculateCarbonFootprint } from "../utils/carbonCalculator";
import { getRecommendations } from "../services/recommendationService";
import Calculator from "../components/Calculator";
import { 
  Award, 
  ArrowRight, 
  RefreshCw, 
  BarChart3, 
  Leaf, 
  CheckCircle2, 
  ArrowUpRight,
  TrendingDown
} from "lucide-react";

interface CalculatorPageProps {
  onNavigate: (view: string) => void;
  onUpdateHistory: () => void; // Trigger root storage refresh
}

export default function CalculatorPage({ onNavigate, onUpdateHistory }: CalculatorPageProps) {
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  const handleCalculate = (inputs: QuestionnaireInputs) => {
    // 1. Calculate metrics
    const calculation = calculateCarbonFootprint(inputs);
    
    // 2. Derive recommendations
    const recs = getRecommendations(calculation);
    
    // 3. Persist to storage
    const stored = localStorage.getItem("ecotrack_profile");
    let profile: UserProfile = {
      calculationHistory: [],
      lastResult: null,
      loggedActions: [],
      unlockedAchievements: []
    };

    if (stored) {
      try {
        profile = JSON.parse(stored);
      } catch (e) {
        // ignore fallback
      }
    }

    // Append to history
    profile.calculationHistory.push(calculation);
    profile.lastResult = calculation;

    // Trigger achievement unlocking
    if (!profile.unlockedAchievements.includes("ach_beginner")) {
      profile.unlockedAchievements.push("ach_beginner");
    }

    // Save back to storage
    localStorage.setItem("ecotrack_profile", JSON.stringify(profile));

    setResult(calculation);
    setRecommendations(recs.slice(0, 3)); // present top 3 savings

    // Call callback to alert root state
    onUpdateHistory();
  };

  const resetForm = () => {
    setResult(null);
    setRecommendations([]);
  };

  // Safe division helper for percentages
  const getPercentage = (value: number, total: number) => {
    if (!total) return 0;
    return Math.round((value / total) * 100);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* If no result generated yet, show the Interactive wizard form */}
        {!result ? (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center">
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
                Carbon Sourcing & Footprint Calculator
              </h1>
              <p className="mt-3 text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
                Take the certified 4-step sustainability audit to establish your direct monthly carbon impact, eco score, and unlock hyper-personalized reduction pathways.
              </p>
            </div>
            
            <Calculator onCalculate={handleCalculate} />
          </div>
        ) : (
          /* RESULT DISPLAY MODE */
          <div className="space-y-8">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 md:p-10">
              
              {/* Submission Completed header */}
              <div className="flex flex-col md:flex-row items-center justify-between border-b border-slate-100 pb-8 gap-6">
                <div>
                  <div className="inline-flex items-center space-x-1.5 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Calculations Processed Successfully</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mt-2 tracking-tight">Your Environmental Index Breakdown</h2>
                  <p className="text-xs text-slate-500 mt-1">Calculated at: {new Date(result.calculatedAt).toLocaleString()}</p>
                </div>

                <div className="flex space-x-3 w-full md:w-auto">
                  <button
                    onClick={resetForm}
                    id="recalc-btn"
                    className="flex-1 md:flex-none inline-flex items-center justify-center space-x-1.5 px-4.5 py-2.5 rounded-xl border border-slate-250 text-slate-700 hover:bg-slate-50 font-bold text-xs.5 transition"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Recalculate</span>
                  </button>
                  <button
                    onClick={() => onNavigate("dashboard")}
                    id="view-dashboard-btn"
                    className="flex-1 md:flex-none inline-flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs.5 shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/20 hover:bg-emerald-700 transition"
                  >
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Go to Dashboard</span>
                  </button>
                </div>
              </div>

              {/* Main Score Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 items-center border-b border-slate-100">
                {/* Score Widget */}
                <div className="text-center bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col justify-center items-center h-full relative">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">ECO SCORE BALANCE</span>
                  <div className="relative flex items-center justify-center">
                    {/* Visual Score Ring approximation (or simple large circular presentation) */}
                    <div className="text-5xl font-extrabold text-slate-900 tracking-tight flex items-baseline">
                      {result.carbonScore}
                      <span className="text-sm font-semibold text-slate-400">/100</span>
                    </div>
                  </div>
                  <span className="mt-3 text-xs font-bold text-emerald-700 px-3 py-1 bg-emerald-50 rounded-full flex items-center gap-1">
                    <Leaf className="w-3.5 h-3.5" />
                    {result.carbonScore > 75 ? "Excellent Balance" : result.carbonScore > 45 ? "Standard Baseline" : "Action Critical"}
                  </span>
                </div>

                {/* Monthly Emissions summary metrics */}
                <div className="md:col-span-2 space-y-4">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">ESTIMATED CARBON INDEX</span>
                    <p className="text-3xl font-extrabold text-slate-900 mt-1 tracking-tight">
                      {result.monthlyEmissions} <span className="text-base text-slate-500 font-sans font-bold">kg CO₂ / month</span>
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      This scales to an average annual emission footprint of <span className="font-bold text-slate-800">{(result.yearlyEmissions / 1000).toFixed(1)} metric tons</span> of CO₂.
                    </p>
                  </div>

                  {/* Horizon breakdown meter bars */}
                  <div className="space-y-3.5 pt-2">
                    {/* Transportation */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                        <span className="flex items-center">Transportation</span>
                        <span>{getPercentage(result.categories.transportation, result.monthlyEmissions)}% ({result.categories.transportation} kg)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-sky-500 rounded-full" 
                          style={{ width: `${getPercentage(result.categories.transportation, result.monthlyEmissions)}%` }}
                        />
                      </div>
                    </div>

                    {/* Domestic Energy */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                        <span className="flex items-center">Residential Energy</span>
                        <span>{getPercentage(result.categories.energy, result.monthlyEmissions)}% ({result.categories.energy} kg)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-orange-500 rounded-full" 
                          style={{ width: `${getPercentage(result.categories.energy, result.monthlyEmissions)}%` }}
                        />
                      </div>
                    </div>

                    {/* Food */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                        <span>Diet Sourcing</span>
                        <span>{getPercentage(result.categories.food, result.monthlyEmissions)}% ({result.categories.food} kg)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500 rounded-full" 
                          style={{ width: `${getPercentage(result.categories.food, result.monthlyEmissions)}%` }}
                        />
                      </div>
                    </div>

                    {/* Lifestyle */}
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                        <span>Lifestyle & Municipal Waste</span>
                        <span>{getPercentage(result.categories.lifestyle, result.monthlyEmissions)}% ({result.categories.lifestyle} kg)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500 rounded-full" 
                          style={{ width: `${getPercentage(result.categories.lifestyle, result.monthlyEmissions)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant dynamic personalized recommendations header */}
              <div className="pt-8">
                <div className="flex items-center space-x-2.5 mb-6">
                  <Award className="w-5 h-5 text-amber-500" />
                  <h3 className="text-lg font-bold text-slate-900">Immediate Mitigating Steps Mapped</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {recommendations.map((rec) => (
                    <div 
                      key={rec.id} 
                      className="border border-slate-100 bg-slate-50/50 shadow-sm p-5 rounded-2xl flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                            rec.difficulty === 'easy' 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : rec.difficulty === 'medium'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}>
                            {rec.difficulty}
                          </span>
                          <span className="text-xs font-bold text-emerald-600">-{rec.co2Savings} kg CO₂</span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm mb-1">{rec.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{rec.description}</p>
                      </div>

                      <button
                        onClick={() => onNavigate("actions")}
                        className="mt-4 w-full py-2.5 text-xs font-bold bg-white hover:bg-slate-100 rounded-xl border border-slate-200 text-slate-700 transition"
                      >
                        {rec.actionLabel}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Micro gamification achievement unlocked visual */}
            <div className="bg-gradient-to-r from-emerald-500 shadow-lg shadow-emerald-500/10 to-teal-500 text-white rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white/20 rounded-2xl">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base">Achievement Unlocked: Green Beginner! 🌱</h4>
                  <p className="text-xs text-emerald-100 mt-0.5">Completed your first carbon calculations successfully. The index is active on your profile.</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate("dashboard")}
                id="cta-badges-btn"
                className="inline-flex items-center space-x-1 px-4.5 py-2.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-950 transition shrink-0"
              >
                <span>Check Badges</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
