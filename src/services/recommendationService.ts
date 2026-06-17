/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QuestionnaireInputs, Recommendation, CalculationResult } from "../types";

/**
 * Recommendation repository mapped dynamically based on user emission drivers.
 */
const BASE_RECOMMENDATIONS: Record<string, Omit<Recommendation, 'co2Savings'>> = {
  // --- TRANSPORTATION ---
  carpool: {
    id: 'rec_carpool',
    category: 'transportation',
    title: 'Start Carpooling for Commutes',
    description: 'Share your drive to work or school with friends or coworkers. This halves fuel emissions and reduces traffic burden.',
    difficulty: 'easy',
    actionLabel: 'Find a Coworker Plan',
    impactColor: 'amber'
  },
  ev_upgrade: {
    id: 'rec_ev_upgrade',
    category: 'transportation',
    title: 'Consider a Hybrid or EV Unit',
    description: 'When it is time for your next vehicle, choose an electric or hybrid alternative. Cuts direct carbon contributions by up to ~80%.',
    difficulty: 'hard',
    actionLabel: 'Research EV Incentives',
    impactColor: 'rose'
  },
  public_transit: {
    id: 'rec_public_transit',
    category: 'transportation',
    title: 'Switch to Public Transit Bins',
    description: 'Utilize rail, subway, or express bus services for at least 2 key weekly trips instead of driving single-occupancy.',
    difficulty: 'medium',
    actionLabel: 'Check Local Routes',
    impactColor: 'emerald'
  },
  reduce_flights: {
    id: 'rec_reduce_flights',
    category: 'transportation',
    title: 'Replace Local Flights with High-Speed Rail',
    description: 'Take the train or express coach for trips under 500 km, or consolidate travel plans to avoid 1 short-haul flight per year.',
    difficulty: 'medium',
    actionLabel: 'Track Rail Alternatives',
    impactColor: 'rose'
  },

  // --- ENERGY ---
  green_electricity: {
    id: 'rec_green_electricity',
    category: 'energy',
    title: 'Transition to Green Grid Program',
    description: 'Contact your utility service to opt-in to renewable sourcing (solar/wind contracts) or buy certified clean energy offsets.',
    difficulty: 'easy',
    actionLabel: 'Contact Power Provider',
    impactColor: 'emerald'
  },
  smart_thermostat: {
    id: 'rec_smart_thermostat',
    category: 'energy',
    title: 'Tune Heat & Install Smart Controls',
    description: 'Lowering your thermostat by just 1.5°C in heating season saves significant natural gas and cuts grid bills globally.',
    difficulty: 'easy',
    actionLabel: 'Adjust Thermostat Profiles',
    impactColor: 'amber'
  },
  home_insulation: {
    id: 'rec_home_insulation',
    category: 'energy',
    title: 'Seal Leaky Seals & Add Insulation',
    description: 'Draft-proof windows, seal doors, and optimize loft/crawlspace insulation to prevent heat loss and cooling seepage.',
    difficulty: 'hard',
    actionLabel: 'Audit Thermal Weakspots',
    impactColor: 'rose'
  },

  // --- FOOD ---
  plant_forward: {
    id: 'rec_plant_forward',
    category: 'food',
    title: 'Introduce Plant-Forward Days',
    description: 'Adopt "Meatless Mondays" or swap 2 beef/lamb meals weekly for legume-based options. Red meat causes high agricultural methane.',
    difficulty: 'easy',
    actionLabel: 'Browse Veggie Recipes',
    impactColor: 'emerald'
  },
  diet_shift: {
    id: 'rec_diet_shift',
    category: 'food',
    title: 'Transition to Vegetarian Diet Slices',
    description: 'Make organic vegetables, whole grains, nuts, and dairy alternatives the core focus of your nutrition regime.',
    difficulty: 'medium',
    actionLabel: 'Explore Diet Blueprints',
    impactColor: 'amber'
  },

  // --- LIFESTYLE ---
  sorting_recycling: {
    id: 'rec_sorting_recycling',
    category: 'lifestyle',
    title: 'Implement 3-Stream Source Sorting',
    description: 'Strictly split organic food waste, clean paper/cardboard recycling, and glass/plastic containers from general landfills.',
    difficulty: 'easy',
    actionLabel: 'Get Sorting Bins',
    impactColor: 'emerald'
  },
  avoid_plastic: {
    id: 'rec_avoid_plastic',
    category: 'lifestyle',
    title: 'Eradicate Single-Use Packaging Items',
    description: 'Always carry a solid metal water bottle, re-usable tote bags, and refuse excess takeout plastic cutlery during orders.',
    difficulty: 'easy',
    actionLabel: 'Set Up Eco-Carry Pack',
    impactColor: 'emerald'
  },
  minimalist_shopping: {
    id: 'rec_minimalist_shopping',
    category: 'lifestyle',
    title: 'Adopt the 30-Day Purchase Buffer',
    description: 'Delay buying non-essential clothing, gadgets, or appliances for 30 days to check if you need them. Buy vintage/refurbished.',
    difficulty: 'medium',
    actionLabel: 'Check Refurbished Options',
    impactColor: 'amber'
  }
};

/**
 * Evaluates the results of the calculation and generates prioritized climate recommendations
 * with custom calculated carbon savings based on the user's current actions.
 */
export function getRecommendations(result: CalculationResult): Recommendation[] {
  const recommendations: Recommendation[] = [];
  const inputs = result.inputs;

  // 1. Evaluate Transportation Driver recommendations
  if (inputs.vehicleType !== 'none' && inputs.carDistance > 0) {
    const currentCarMonthly = result.categories.transportation * (inputs.carDistance > 0 ? 0.75 : 0); // rough portion representing car

    if (inputs.vehicleType === 'petrol' || inputs.vehicleType === 'diesel') {
      recommendations.push({
        ...BASE_RECOMMENDATIONS.ev_upgrade,
        co2Savings: Math.round(currentCarMonthly * 0.7) // switching to EV saves ~70%
      });

      recommendations.push({
        ...BASE_RECOMMENDATIONS.carpool,
        co2Savings: Math.round(currentCarMonthly * 0.25) // carpooling 2-3 times/week cuts dev emissions by ~25%
      });
    }

    if (inputs.carDistance > 25) {
      recommendations.push({
        ...BASE_RECOMMENDATIONS.public_transit,
        co2Savings: Math.round(currentCarMonthly * 0.35) // transit substitution
      });
    }
  }

  if (inputs.flightFrequency + inputs.longFlightFrequency > 0) {
    const flightTotals = ((inputs.flightFrequency * 180) + (inputs.longFlightFrequency * 810)) / 12;
    recommendations.push({
      ...BASE_RECOMMENDATIONS.reduce_flights,
      co2Savings: Math.round(flightTotals * 0.3) // omitting 30% of flights
    });
  }

  // 2. Evaluate Energy Driver recommendations
  if (inputs.renewablePercentage < 80) {
    const electricityEmissions = (inputs.electricityUsage * 0.38);
    if (electricityEmissions > 30) {
      recommendations.push({
        ...BASE_RECOMMENDATIONS.green_electricity,
        co2Savings: Math.round(electricityEmissions * (1 - (inputs.renewablePercentage / 100))) // fully cleaning electricity grid
      });
    }
  }

  if (inputs.gasUsage > 25) {
    const gasEmissions = inputs.gasUsage * 1.95;
    recommendations.push({
      ...BASE_RECOMMENDATIONS.smart_thermostat,
      co2Savings: Math.round(gasEmissions * 0.15) // smart control saves ~15%
    });

    recommendations.push({
      ...BASE_RECOMMENDATIONS.home_insulation,
      co2Savings: Math.round(gasEmissions * 0.25) // sealing draft saves ~25% heating
    });
  }

  // 3. Evaluate Food Driver recommendations
  if (inputs.dietType === 'high-meat') {
    recommendations.push({
      ...BASE_RECOMMENDATIONS.plant_forward,
      co2Savings: 110 // high-meat 340 to mixed 215 is 125 difference, so plant-forward cuts ~110 kg
    });
    recommendations.push({
      ...BASE_RECOMMENDATIONS.diet_shift,
      co2Savings: 205 // high-meat 340 to vegetarian 135 is 205 difference
    });
  } else if (inputs.dietType === 'mixed') {
    recommendations.push({
      ...BASE_RECOMMENDATIONS.plant_forward,
      co2Savings: 50
    });
    recommendations.push({
      ...BASE_RECOMMENDATIONS.diet_shift,
      co2Savings: 80 // mixed 215 to vegetarian 135 is 80 difference
    });
  } else if (inputs.dietType === 'vegetarian') {
    // switch to vegan
    recommendations.push({
      id: 'rec_pure_vegan',
      category: 'food',
      title: 'Adopt Certified Plant-Based Foods',
      description: 'Make the final transition to a fully vegan regime. Omits greenhouse emissions of industrial dairy and egg processing.',
      co2Savings: 45, // vegetarian 135 to vegan 90
      difficulty: 'medium',
      actionLabel: 'Adopt Dairy-Free Staples',
      impactColor: 'emerald'
    });
  }

  // 4. Evaluate Lifestyle/Waste Driver recommendations
  if (inputs.recyclingHabits === 'never' || inputs.recyclingHabits === 'rarely') {
    recommendations.push({
      ...BASE_RECOMMENDATIONS.sorting_recycling,
      co2Savings: 25
    });
  }

  if (inputs.plasticUsage === 'high' || inputs.plasticUsage === 'moderate') {
    recommendations.push({
      ...BASE_RECOMMENDATIONS.avoid_plastic,
      co2Savings: inputs.plasticUsage === 'high' ? 30 : 15
    });
  }

  if (inputs.shoppingFrequency === 'frequent' || inputs.shoppingFrequency === 'moderate') {
    const savingsAmount = inputs.shoppingFrequency === 'frequent' ? 70 : 35;
    recommendations.push({
      ...BASE_RECOMMENDATIONS.minimalist_shopping,
      co2Savings: savingsAmount
    });
  }

  // Fallback if user is already highly sustainable
  if (recommendations.length === 0) {
    recommendations.push({
      id: 'rec_offset_certified',
      category: 'lifestyle',
      title: 'Sponsor Certified Carbon Removal',
      description: 'You already operate a beautifully optimized low-carbon footprint. Consider subscribing to accredited high-permanence direct-air capture projects.',
      co2Savings: 100,
      difficulty: 'easy',
      actionLabel: 'Snoop Carbon Offsetting',
      impactColor: 'emerald'
    });
  }

  // Sort: Highest carbon CO2 saving recommendations first
  return recommendations.sort((a, b) => b.co2Savings - a.co2Savings);
}
