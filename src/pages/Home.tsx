/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  TrendingDown, 
  BarChart3, 
  CheckSquare, 
  Award, 
  ChevronRight, 
  ShieldCheck, 
  Cpu, 
  Zap, 
  Globe, 
  Bike,
  Flame,
  Utensils
} from "lucide-react";

interface HomeProps {
  onNavigate: (view: string) => void;
  hasCalculated: boolean;
  score: number | null;
}

export default function Home({ onNavigate, hasCalculated, score }: HomeProps) {
  return (
    <div className="bg-slate-50/50 flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-white pt-20 pb-16 md:pt-32 md:pb-24 border-b border-slate-100">
        {/* Subtle background environmental vector rings */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-50/40 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-teal-50/30 rounded-full blur-2xl -z-10 -translate-x-1/2 translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-emerald-50 px-3 py-1.5 rounded-full mb-6 border border-emerald-100/60"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-bold text-emerald-800 tracking-wider uppercase">
              Now Seeding: Carbon Balance Protocol 2.0
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto"
          >
            Calculate, Track & Reduce Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500">Environmental Impact</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            Empower your sustainable journey. EcoTrack AI uses localized calculators, real-time action boards, and hyper-customized metrics to guide your individual road to net-zero.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <button
              id="hero-primary-cta"
              onClick={() => onNavigate("calculator")}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 active:scale-98 transition duration-150 text-base"
            >
              Calculate My Footprint
              <ChevronRight className="w-5 h-5 ml-1.5" />
            </button>

            {hasCalculated ? (
              <button
                id="hero-secondary-cta-dashboard"
                onClick={() => onNavigate("dashboard")}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-white border border-slate-250 hover:bg-slate-50 text-slate-800 font-bold rounded-2xl shadow-sm transition duration-150 text-base"
              >
                Go to My Dashboard ({score}/100)
              </button>
            ) : (
              <button
                id="hero-secondary-cta-actions"
                onClick={() => onNavigate("actions")}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-2xl shadow-sm transition duration-150 text-base"
              >
                Log Sustainable Acts
              </button>
            )}
          </motion.div>

          <div className="mt-14 flex items-center justify-center space-x-8 text-xs text-slate-400 font-medium">
            <span className="flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Strict Client-side Confidentiality</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1.5">
              <Cpu className="w-4 h-4 text-teal-500" />
              <span>Durable LocalStorage Log</span>
            </span>
          </div>
        </div>
      </section>

      {/* 2. CORE CAPABILITIES (Card Grid) */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive Carbon Auditing System
          </h2>
          <p className="text-sm text-slate-500 mt-2 max-w-lg mx-auto">
            Everything you need mapped directly within your browser cache to establish lifestyle calibration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Carbon Calculator */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition duration-200 group">
            <div>
              <div className="p-3.5 bg-emerald-50 text-emerald-600 rounded-2xl w-fit mb-6">
                <TrendingDown className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">High-Fidelity Calculator</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Take an interactive multi-step questionnaire mapping transport patterns, home grid offsets, diet segments, and recycling habits to formulate real CO₂ kilograms.
              </p>
            </div>
            <button
              onClick={() => onNavigate("calculator")}
              className="mt-6 inline-flex items-center text-sm font-bold text-emerald-600 group-hover:text-emerald-700 hover:underline"
            >
              Analyze Sourcing <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Card 2: Insight Dashboard */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition duration-200 group">
            <div>
              <div className="p-3.5 bg-teal-50 text-teal-600 rounded-2xl w-fit mb-6">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Progress Analytics Dashboard</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Unlock structured summaries with line charts showing historical change, and breakdown pie charts exposing which lifestyle segment causes top greenhouse friction.
              </p>
            </div>
            <button
              onClick={() => onNavigate("dashboard")}
              className="mt-6 inline-flex items-center text-sm font-bold text-teal-600 group-hover:text-teal-700 hover:underline"
            >
              Inspect Analytics <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Card 3: Action Tracker */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition duration-200 group">
            <div>
              <div className="p-3.5 bg-amber-50 text-amber-600 rounded-2xl w-fit mb-6">
                <CheckSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Direct Carbon Action Log</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Actively submit daily carbon counters like cycling commutes, grid energy savings, or tree planting to watch direct CO₂ reductions logged on your overall score.
              </p>
            </div>
            <button
              onClick={() => onNavigate("actions")}
              className="mt-6 inline-flex items-center text-sm font-bold text-amber-600 group-hover:text-amber-700 hover:underline"
            >
              Log Real Acts <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="bg-slate-900 text-slate-100 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Simplified 3-Step Environmental Roadmap
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Transforming climate concerns into structured habits with robust calculations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="relative text-center md:text-left">
              <div className="text-emerald-500 font-extrabold text-6xl tracking-tight opacity-20 mb-4 font-mono">01_</div>
              <h3 className="text-lg font-bold text-white mb-2">Measure Your Base</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Provide essential data across your vehicle, domestic thermal utilities, aviation commutes, and food supply lines to model a accurate greenhouse standard.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative text-center md:text-left">
              <div className="text-emerald-500 font-extrabold text-6xl tracking-tight opacity-20 mb-4 font-mono">02_</div>
              <h3 className="text-lg font-bold text-white mb-2">Understand Driver Contribution</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Study the interactive segments. Is your weekly short-haul travel generating more atmospheric volume than your gas furnace? Knowledge is the critical pivot point.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative text-center md:text-left">
              <div className="text-emerald-500 font-extrabold text-6xl tracking-tight opacity-20 mb-4 font-mono">03_</div>
              <h3 className="text-lg font-bold text-white mb-2">Mitigate Real Kilograms</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Implement recommendations curated exactly to your hotspots, logs active saves daily, and unlock progress badges as you drive closer to planetary equilibrium.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLINICAL SUSTAINABILITY BENEFITS SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Side 1: Benefit Text descriptions */}
            <div>
              <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase bg-emerald-50 px-3 py-1.5 rounded-full">
                Accredited Science-Based Sourcing
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-4 leading-tight">
                Aligning Daily Choice With Global Ecological Goals
              </h2>
              <p className="text-sm text-slate-500 mt-4 leading-relaxed">
                Individual habit transitions constitute up to 35% of overall nationwide carbon reduction requirements. EcoTrack AI enables a direct line of sight between local lifestyle modifications and verified climate action targets.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start">
                  <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg mr-4 mt-0.5">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Domestic Energy Optimization</h4>
                    <p className="text-xs text-slate-500 mt-1">Smart thermostats and switching to renewable providers are the highest leverage home alterations, reducing energy sector CO2 spikes immediately.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-2 bg-teal-100 text-teal-700 rounded-lg mr-4 mt-0.5">
                    <Bike className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Passive Commute Trimming</h4>
                    <p className="text-xs text-slate-500 mt-1">Replacing short single-occupant motor trips with utility cycling saves approx 210g of carbon per kilometer directly.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-2 bg-amber-100 text-amber-750 rounded-lg mr-4 mt-0.5">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Plant-Forward Nutrition Leverage</h4>
                    <p className="text-xs text-slate-500 mt-1">Industrial red meat farming generates high-intensity methane loops. Small diet shifts yield huge climate savings with low friction.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Side 2: Visual Preview Card depicting carbon balance */}
            <div className="bg-slate-50 border border-slate-100 p-6 md:p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-2 right-2 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl" />
              
              <h3 className="font-bold text-slate-900 text-lg mb-6">Carbon Footprint Breakdown Example</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                    <span className="flex items-center"><Bike className="w-3.5 h-3.5 mr-1 text-sky-500" /> Transportation</span>
                    <span>45% (330 kg)</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div className="w-[45%] h-full bg-sky-500 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                    <span className="flex items-center"><Flame className="w-3.5 h-3.5 mr-1 text-orange-500" /> Utility Energy</span>
                    <span>35% (256 kg)</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div className="w-[35%] h-full bg-orange-500 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                    <span className="flex items-center"><Utensils className="w-3.5 h-3.5 mr-1 text-emerald-500" /> Food Supply Chain</span>
                    <span>20% (146 kg)</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div className="w-[20%] h-full bg-emerald-500 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Dynamic Quote Box */}
              <div className="mt-8 pt-6 border-t border-slate-200/60 bg-emerald-500/5 -mx-6 -mb-6 md:-mx-8 md:-mb-8 p-6 flex items-start space-x-3.5">
                <Award className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wide">Calculated Target Met: Green Beginner</h5>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">Reducing your transportation by carpooling 3 days per week reduces total footprint indicators to a healthy 72 score.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. FINAL CALL TO ACTION (CTA) SECTION */}
      <section className="bg-emerald-600 text-white py-16 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Discover Your Sustainability Baseline?
          </h2>
          <p className="mt-4 text-base text-emerald-100 max-w-xl mx-auto leading-relaxed">
            Take the 2-minute carbon footprint review. Log custom carbon reductions locally and observe your impact curve drop downwards over time. 
          </p>
          <div className="mt-8 flex justify-center">
            <button
              id="final-cta-btn"
              onClick={() => onNavigate("calculator")}
              className="px-8 py-4 bg-white text-emerald-700 font-bold hover:bg-slate-50 active:scale-95 transition-all duration-200 rounded-2xl shadow-lg leading-none"
            >
              Analyze My Impact Free
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
