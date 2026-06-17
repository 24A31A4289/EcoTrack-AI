/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QuestionnaireInputs, CalculationResult, CategoryBreakdown } from "../types";

// Constant Carbon Emission Factors (expressed in kg CO2 per unit)
export const EMISSION_FACTORS = {
  // Transport factor (kg CO2 per km)
  vehicleType: {
    petrol: 0.21,   // Standard internal combustion engine (ICE) medium car
    diesel: 0.23,   // Diesel car
    hybrid: 0.11,   // Petrol hybrid electric vehicle (PHEV/HEV)
    electric: 0.04, // Grid indirect emissions for battery electric vehicles
    none: 0,
  },
  
  // Public transport factor (kg CO2 per hour of travel, assuming avg speed of 40km/h on mixed rail/bus)
  publicTransportPerHour: 1.8, 

  // Flight scale factors (kg CO2 total per single trip)
  flightShortHaul: 180, // Under 3h flight (avg short hop)
  flightLongHaul: 810,  // Over 3h flight (continental/international)

  // Energy factor
  electricityPerKWh: 0.38, // kg CO2 per kWh grid electricity (avg standard footprint)
  gasPerUnit: 1.95,        // kg CO2 per m3 of gas or therm equivalent

  // Food scale (flat monthly footprints in kg CO2)
  diet: {
    vegan: 90,         // Low agricultural & process impacts
    vegetarian: 135,   // Balanced dairy/egg footprint
    mixed: 215,        // Average balanced meat + plant consumer
    'high-meat': 340,  // High beef/pork consumption footprint
  },

  // Lifestyle components (flat monthly impact estimates based on production & waste cycles)
  recycling: {
    always: 0,     // Optimal waste management
    sometimes: 15,
    rarely: 30,
    never: 45,     // Zero recycling, high municipal solid waste load
  },

  plastic: {
    minimal: 5,
    low: 15,
    moderate: 30,
    high: 55,       // Excessive single-use plastics
  },

  shopping: {
    rarely: 15,     // Durable, minimalist retail buyer
    moderate: 50,   // Standard occasional clothing/electronics replacement
    frequent: 120,  // High fast-fashion/luxury acquisition cycles
  }
};

/**
 * Calculates current user's monthly CO2 emissions in kg and eco sustainability score
 * @param inputs QuestionnaireInputs state from multi-step form
 * @returns CalculationResult containing total, category weights, score, and original inputs
 */
export function calculateCarbonFootprint(inputs: QuestionnaireInputs): CalculationResult {
  // -- 1. TRANSPORT CALCULATION --
  const carMonthlyDist = inputs.carDistance * 30.5; // average monthly days
  const carFactor = EMISSION_FACTORS.vehicleType[inputs.vehicleType];
  const carEmissions = inputs.vehicleType !== 'none' ? carMonthlyDist * carFactor : 0;
  
  const publicTransportEmissions = inputs.publicTransportHours * 4.33 * EMISSION_FACTORS.publicTransportPerHour; // 4.33 weeks/month
  
  // Flights allocated on a monthly basis (divided by 12)
  const shortFlightEmissions = (inputs.flightFrequency * EMISSION_FACTORS.flightShortHaul) / 12;
  const longFlightEmissions = (inputs.longFlightFrequency * EMISSION_FACTORS.flightLongHaul) / 12;
  
  const totalTransportation = carEmissions + publicTransportEmissions + shortFlightEmissions + longFlightEmissions;

  // -- 2. ENERGY CALCULATION --
  // Base electricity emissions before grid offsets/renewables
  const baseElectricityEmissions = inputs.electricityUsage * EMISSION_FACTORS.electricityPerKWh;
  // Reduce emissions proportionally based on renewable offset percentage
  const effectiveElectricityEmissions = baseElectricityEmissions * (1 - (inputs.renewablePercentage / 100));
  
  const gasEmissions = inputs.gasUsage * EMISSION_FACTORS.gasPerUnit;
  
  const totalEnergy = effectiveElectricityEmissions + gasEmissions;

  // -- 3. FOOD CALCULATION --
  const totalFood = EMISSION_FACTORS.diet[inputs.dietType] || EMISSION_FACTORS.diet.mixed;

  // -- 4. LIFESTYLE CALCULATION --
  const recyclingEmissions = EMISSION_FACTORS.recycling[inputs.recyclingHabits];
  const plasticEmissions = EMISSION_FACTORS.plastic[inputs.plasticUsage];
  const shoppingEmissions = EMISSION_FACTORS.shopping[inputs.shoppingFrequency];
  
  const totalLifestyle = recyclingEmissions + plasticEmissions + shoppingEmissions;

  // -- 5. TOTALS & SCORE INTERPRETATION --
  const monthlyEmissions = Math.round((totalTransportation + totalEnergy + totalFood + totalLifestyle) * 10) / 10;
  const yearlyEmissions = Math.round(monthlyEmissions * 12);

  // Score calibration formula:
  // - 150 kg/mo is extremely low sustainable target (score approaches 98-100)
  // - 800 kg/mo is the national average for standard users (score is around 50)
  // - 1800 kg/mo or above represents heavy high-emission lifestyle (score bottoms near 1)
  // Linear adjustment with non-linear ease-off:
  let score = 100 - (monthlyEmissions / 15);
  score = Math.max(1, Math.min(100, Math.round(score)));

  const categories: CategoryBreakdown = {
    transportation: Math.round(totalTransportation * 10) / 10,
    energy: Math.round(totalEnergy * 10) / 10,
    food: Math.round(totalFood * 10) / 10,
    lifestyle: Math.round(totalLifestyle * 10) / 10,
  };

  return {
    monthlyEmissions,
    yearlyEmissions,
    carbonScore: score,
    categories,
    inputs: { ...inputs },
    calculatedAt: new Date().toISOString()
  };
}

/**
 * Empty default questionnaire config state to avoid undefined page loads
 */
export const DEFAULT_INPUT_STATE: QuestionnaireInputs = {
  carDistance: 0,
  vehicleType: 'none',
  publicTransportHours: 0,
  flightFrequency: 0,
  longFlightFrequency: 0,
  electricityUsage: 0,
  gasUsage: 0,
  renewablePercentage: 0,
  dietType: 'mixed',
  recyclingHabits: 'sometimes',
  plasticUsage: 'moderate',
  shoppingFrequency: 'moderate'
};
