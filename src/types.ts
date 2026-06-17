/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Questionnaire state inputs containing user metrics
export interface QuestionnaireInputs {
  // Transportation
  carDistance: number; // km per day
  vehicleType: 'petrol' | 'diesel' | 'hybrid' | 'electric' | 'none';
  publicTransportHours: number; // hours per week
  flightFrequency: number; // short-haul flights per year (under 3 hours)
  longFlightFrequency: number; // long-haul flights per year (over 3 hours)

  // Energy
  electricityUsage: number; // kWh per month (average)
  gasUsage: number; // therms or m3 per month (average)
  renewablePercentage: number; // 0 to 100%

  // Food
  dietType: 'vegan' | 'vegetarian' | 'mixed' | 'high-meat';

  // Lifestyle
  recyclingHabits: 'always' | 'sometimes' | 'rarely' | 'never';
  plasticUsage: 'minimal' | 'low' | 'moderate' | 'high';
  shoppingFrequency: 'rarely' | 'moderate' | 'frequent';
}

// Category breakdown of CO2 emissions in kg CO2 per month
export interface CategoryBreakdown {
  transportation: number;
  energy: number;
  food: number;
  lifestyle: number;
}

// Calculated emission outputs
export interface CalculationResult {
  monthlyEmissions: number; // Total kg CO2 per month
  yearlyEmissions: number; // Estimated kg CO2 per year
  carbonScore: number; // Normalized eco efficiency index (0 to 100, where 100 is cleanest)
  categories: CategoryBreakdown;
  inputs: QuestionnaireInputs;
  calculatedAt: string; // ISO string date
}

// Action Log structure for tracking daily climate saving acts
export interface LoggedAction {
  id: string;
  date: string; // YYYY-MM-DD
  actionType: 'cycle' | 'electricity' | 'plastic' | 'tree' | 'diet' | 'custom';
  actionName: string;
  co2Saved: number; // kg of CO2 saved
  quantity?: number;
  notes?: string;
}

// Achievement structure for engagement
export interface Achievement {
  id: string;
  title: string;
  description: string;
  badgeIcon: string; // name of Lucide icon
  requirementType: 'calculation' | 'action-count' | 'co2-saved' | 'eco-score';
  requirementValue: number;
  unlocked: boolean;
  unlockedAt?: string;
}

// Full user session profile stored in localStorage
export interface UserProfile {
  calculationHistory: CalculationResult[];
  lastResult: CalculationResult | null;
  loggedActions: LoggedAction[];
  unlockedAchievements: string[]; // achievement IDs
}

// Personalized recommendation structure
export interface Recommendation {
  id: string;
  category: 'transportation' | 'energy' | 'food' | 'lifestyle';
  title: string;
  description: string;
  co2Savings: number; // Estimated kg CO2 reduction per month
  difficulty: 'easy' | 'medium' | 'hard';
  actionLabel: string;
  impactColor: 'emerald' | 'amber' | 'rose';
}
