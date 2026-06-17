/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { QuestionnaireInputs } from "../types";
import { DEFAULT_INPUT_STATE } from "../utils/carbonCalculator";
import { 
  Car, 
  Flame, 
  Utensils, 
  Trash2, 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  Percent, 
  Plane, 
  Tv, 
  Smile 
} from "lucide-react";

interface CalculatorProps {
  onCalculate: (inputs: QuestionnaireInputs) => void;
}

export default function Calculator({ onCalculate }: CalculatorProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<QuestionnaireInputs>(DEFAULT_INPUT_STATE);

  const handleInputChange = (field: keyof QuestionnaireInputs, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onCalculate(formData);
  };

  const progressPct = ((step - 1) / 3) * 100;

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden max-w-2xl w-full mx-auto">
      {/* Header with gradient bar and stepped micro progress */}
      <div className="h-2 bg-slate-100 w-full relative">
        <div 
          className="h-full bg-emerald-500 transition-all duration-300 ease-out" 
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="p-6 md:p-10">
        {/* Step Numbers Indicators */}
        <div className="flex justify-between items-center mb-8">
          {[
            { num: 1, label: "Transport", icon: Car },
            { num: 2, label: "Utilities", icon: Flame },
            { num: 3, label: "Diet", icon: Utensils },
            { num: 4, label: "Lifestyle", icon: Trash2 },
          ].map((item) => {
            const Icon = item.icon;
            const isCompleted = step > item.num;
            const isActive = step === item.num;
            return (
              <div key={item.num} className="flex flex-col items-center flex-1 relative">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    isCompleted 
                      ? "bg-emerald-600 text-white" 
                      : isActive 
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20 scale-105" 
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {isCompleted ? <Sparkles className="w-4 h-4 text-emerald-100" /> : <Icon className="w-5 h-5" />}
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-slate-500 mt-2 tracking-wide uppercase">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Dynamic form container */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* STEP 1: TRANSPORTATION */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold text-slate-900">Transportation Audit</h3>
                <p className="text-xs text-slate-500 mt-1">Vehicle fuel cycles and flight mileage produce the largest individual carbon drivers.</p>
              </div>

              {/* Vehicle Type selection */}
              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">Primary Vehicle Fuel Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {[
                    { id: 'petrol', label: 'Petrol' },
                    { id: 'diesel', label: 'Diesel' },
                    { id: 'hybrid', label: 'Hybrid' },
                    { id: 'electric', label: 'EV Unit' },
                    { id: 'none', label: 'No Car' }
                  ].map((car) => (
                    <button
                      key={car.id}
                      type="button"
                      id={`veh-btn-${car.id}`}
                      onClick={() => handleInputChange('vehicleType', car.id)}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border transition duration-150 ${
                        formData.vehicleType === car.id
                          ? "bg-emerald-50 text-emerald-800 border-emerald-500/60 shadow-sm"
                          : "border-slate-200 text-slate-650 hover:bg-slate-50"
                      }`}
                    >
                      {car.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Car Daily Distance with Slider */}
              {formData.vehicleType !== 'none' && (
                <div>
                  <div className="flex justify-between text-sm font-bold text-slate-800 mb-1">
                    <span>Daily Car Travel Distance</span>
                    <span className="text-emerald-700 font-mono font-bold">{formData.carDistance} km</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="180"
                    step="5"
                    value={formData.carDistance}
                    onChange={(e) => handleInputChange('carDistance', parseInt(e.target.value))}
                    className="w-full accent-emerald-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>Minimal commutes</span>
                    <span>90 km avg</span>
                    <span>180+ km expert</span>
                  </div>
                </div>
              )}

              {/* Public Transport */}
              <div>
                <div className="flex justify-between text-sm font-bold text-slate-800 mb-1">
                  <span>Weekly Public Transit (Bus/Train)</span>
                  <span className="text-emerald-700 font-mono font-bold">{formData.publicTransportHours} Hours</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  value={formData.publicTransportHours}
                  onChange={(e) => handleInputChange('publicTransportHours', parseInt(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>Zero (Walking)</span>
                  <span>20h standard commute</span>
                  <span>40h heavy transit</span>
                </div>
              </div>

              {/* Flights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5 flex items-center">
                    <Plane className="w-4 h-4 text-slate-400 mr-1.5" />
                    Short Flights / year
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    id="input-flight-short"
                    value={formData.flightFrequency}
                    onChange={(e) => handleInputChange('flightFrequency', Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white outline-none rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">Short European/local hops (&lt; 3h)</span>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5 flex items-center">
                    <Plane className="w-4 h-4 text-emerald-600 mr-1.5" />
                    Long Flights / year
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    id="input-flight-long"
                    value={formData.longFlightFrequency}
                    onChange={(e) => handleInputChange('longFlightFrequency', Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white outline-none rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">Continental/International hops (&gt; 3h)</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: ENERGY & UTILITIES */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold text-slate-900">Domestic Utilities Audit</h3>
                <p className="text-xs text-slate-500 mt-1">Standard residential electricity grids and natural gas furnaces produce continuous carbon metrics.</p>
              </div>

              {/* Electricity with input slider */}
              <div>
                <div className="flex justify-between text-sm font-bold text-slate-800 mb-1">
                  <span>Electricity Consumption</span>
                  <span className="text-emerald-700 font-mono font-bold">{formData.electricityUsage} kWh / Month</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1200"
                  step="25"
                  value={formData.electricityUsage}
                  onChange={(e) => handleInputChange('electricityUsage', parseInt(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>Minimum Off-grid</span>
                  <span>450 kWh standard house</span>
                  <span>1200+ kWh heavy estate</span>
                </div>
              </div>

              {/* Natural Gas Usage */}
              <div>
                <div className="flex justify-between text-sm font-bold text-slate-800 mb-1">
                  <span>Natural Gas / Heating Usage</span>
                  <span className="text-emerald-700 font-mono font-bold">{formData.gasUsage} Therms or m³ / Month</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="300"
                  step="10"
                  value={formData.gasUsage}
                  onChange={(e) => handleInputChange('gasUsage', parseInt(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-100 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>Zero (Electric Heatpump)</span>
                  <span>110 m³ average heating</span>
                  <span>300+ m³ absolute drafty</span>
                </div>
              </div>

              {/* Renewable percentage */}
              <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4.5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-850 flex items-center">
                    <Percent className="w-4 h-4 text-emerald-600 mr-2" />
                    Renewable/Green Energy Sourcing
                  </span>
                  <span className="text-sm font-bold text-emerald-800">{formData.renewablePercentage}%</span>
                </div>
                <p className="text-xs text-slate-500">
                  What percentage of your household energy budget is sourced through green power contracts, rooftop solar arrays, or wind farm utility allocations?
                </p>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="10"
                  value={formData.renewablePercentage}
                  onChange={(e) => handleInputChange('renewablePercentage', parseInt(e.target.value))}
                  className="w-full accent-emerald-600 h-1.5 bg-slate-200/50 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* STEP 3: FOOD NUTRITION REGIME */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold text-slate-900">Food Supply Chain Footprint</h3>
                <p className="text-xs text-slate-500 mt-1">Agricultural methane cycles and meat processing methods generate different ecological load levels.</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-3">Primary Nutrition Intake Style</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { 
                      id: 'vegan', 
                      label: 'Pure Plant-Based (Vegan)', 
                      desc: 'Excludes all animal-sourced foodstuffs. Lowest possible greenhouse footprint.',
                      accent: 'border-emerald-500/20 hover:bg-emerald-50/20'
                    },
                    { 
                      id: 'vegetarian', 
                      label: 'Dairy / Egg Egg (Vegetarian)', 
                      desc: 'Includes cheese, milk, eggs, but neglects red meat and fish products.',
                      accent: 'border-teal-500/20 hover:bg-teal-50/20'
                    },
                    { 
                      id: 'mixed', 
                      label: 'Average Balanced Diet (Mixed)', 
                      desc: 'Standard intake of poultry, occasional red meat, processed fish, and carbs.',
                      accent: 'border-indigo-500/20 hover:bg-indigo-50/20'
                    },
                    { 
                      id: 'high-meat', 
                      label: 'Meat-Intense Nutritional Focus', 
                      desc: 'High regular consumption of red meats, processed steak, and pork items.',
                      accent: 'border-rose-500/20 hover:bg-rose-50/20'
                    }
                  ].map((diet) => (
                    <button
                      key={diet.id}
                      type="button"
                      id={`diet-btn-${diet.id}`}
                      onClick={() => handleInputChange('dietType', diet.id)}
                      className={`text-left p-5 rounded-2xl border-2 transition duration-150 relative ${
                        formData.dietType === diet.id
                          ? "bg-white border-emerald-500 ring-2 ring-emerald-500/20 shadow-md"
                          : `border-slate-100 ${diet.accent} bg-white text-slate-700`
                      }`}
                    >
                      <h4 className="font-bold text-slate-900 text-sm flex items-center justify-between">
                        {diet.label}
                        {formData.dietType === diet.id && (
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                        )}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{diet.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: LIFESTYLE & PERSONAL WASTES */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold text-slate-900">Lifestyle & Municipal Waste Habits</h3>
                <p className="text-xs text-slate-500 mt-1">Landfill degradation and high consumer retail chains add secondary indirect carbon weights.</p>
              </div>

              {/* Recycling Habits */}
              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">Recycling Integrity</label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'always', label: 'Always' },
                    { id: 'sometimes', label: 'Sometimes' },
                    { id: 'rarely', label: 'Rarely' },
                    { id: 'never', label: 'Never' }
                  ].map((hab) => (
                    <button
                      key={hab.id}
                      type="button"
                      id={`rec-btn-${hab.id}`}
                      onClick={() => handleInputChange('recyclingHabits', hab.id)}
                      className={`py-3.5 px-1 rounded-xl text-xs font-bold border transition duration-150 text-center ${
                        formData.recyclingHabits === hab.id
                          ? "bg-slate-900 text-white border-slate-900"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {hab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Plastic Usage */}
              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">Plastic Consumption Footprint</label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'minimal', label: 'Minimal' },
                    { id: 'low', label: 'Low Scale' },
                    { id: 'moderate', label: 'Moderate' },
                    { id: 'high', label: 'High Bulk' }
                  ].map((plas) => (
                    <button
                      key={plas.id}
                      type="button"
                      id={`plas-btn-${plas.id}`}
                      onClick={() => handleInputChange('plasticUsage', plas.id)}
                      className={`py-3.5 px-1 rounded-xl text-xs font-bold border transition duration-150 text-center ${
                        formData.plasticUsage === plas.id
                          ? "bg-slate-900 text-white border-slate-900"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {plas.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shopping frequency */}
              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">Retail Acquisition (Clothing/Gear) Frequency</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'rarely', label: 'Bare Essential' },
                    { id: 'moderate', label: 'Occasional Replacements' },
                    { id: 'frequent', label: 'Frequent Buyer' }
                  ].map((shop) => (
                    <button
                      key={shop.id}
                      type="button"
                      id={`shop-btn-${shop.id}`}
                      onClick={() => handleInputChange('shoppingFrequency', shop.id)}
                      className={`py-3.5 px-2 rounded-xl text-xs font-bold border transition duration-150 text-center ${
                        formData.shoppingFrequency === shop.id
                          ? "bg-slate-900 text-white border-slate-900"
                          : "border-slate-200 text-slate-750 hover:bg-slate-50"
                      }`}
                    >
                      {shop.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* NAV CONTROLS SECTION */}
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                id="calc-prev-btn"
                onClick={prevStep}
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl border border-slate-300 text-slate-650 hover:bg-slate-50 font-bold text-sm transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Prev Step</span>
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                id="calc-next-btn"
                onClick={nextStep}
                className="inline-flex items-center space-x-2 px-7 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/10 transition"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                id="calc-submit-btn"
                className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-750 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:scale-101"
              >
                <Sparkles className="w-4 h-4 text-emerald-100" />
                <span>Compile Audit Results</span>
              </button>
            )}
          </div>

        </form>
      </div>
    </div>
  );
}
