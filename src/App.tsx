import { useState, useEffect } from "react";
import { 
  Leaf, 
  Award, 
  BarChart3, 
  Activity, 
  Zap, 
  Globe,
  Home as HomeIcon
} from "lucide-react";
import Home from "./pages/Home";
import CalculatorPage from "./pages/CalculatorPage";
import DashboardPage from "./pages/DashboardPage";
import ActionTracker from "./components/ActionTracker";
import AchievementCard, { AchievementItem } from "./components/AchievementCard";
import { UserProfile } from "./types";

export default function App() {
  const [view, setView] = useState<string>("home");
  const [updateTrigger, setUpdateTrigger] = useState(0);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    loadProfile();
  }, [updateTrigger]);

  const loadProfile = () => {
    const stored = localStorage.getItem("ecotrack_profile");
    if (stored) {
      try {
        setProfile(JSON.parse(stored));
      } catch (e) {
        // Safe fail
      }
    }
  };

  const handleUpdate = () => {
    setUpdateTrigger((prev) => prev + 1);
  };

  // Dynamic profile persistence handle

  // --- DYNAMIC MILESTONE/ACHIEVEMENT PROCESSING ENGINE ---
  const history = profile?.calculationHistory || [];
  const loggedActions = profile?.loggedActions || [];

  // 1. Green Beginner (Complete first carbon calculation)
  const isBeginnerCompleted = history.length >= 1;
  const beginnerCount = history.length;

  // 2. Eco Traveler (Reduce transportation emissions or run fully green/hybrid/none)
  let isTravelerCompleted = false;
  let transportScoreCurrent = 0;
  if (isBeginnerCompleted && profile?.lastResult) {
    const lastResult = profile.lastResult;
    const initialResult = history[0];
    
    const isCarOptimized = lastResult.inputs.vehicleType === "electric" || 
                           lastResult.inputs.vehicleType === "hybrid" || 
                           lastResult.inputs.vehicleType === "none";
    const hasLoggedTransitShift = loggedActions.some(act => act.actionType === "cycle");
    const hasReducedOutput = history.length > 1 && lastResult.categories.transportation < initialResult.categories.transportation;

    if (isCarOptimized || hasLoggedTransitShift || hasReducedOutput) {
      isTravelerCompleted = true;
      transportScoreCurrent = 1;
    }
  }

  // 3. Climate Champion (Save 100kg CO2)
  const totalLoggedActionSavings = loggedActions.reduce((acc, current) => acc + current.co2Saved, 0);
  // Also reward user for calculated audit decreases
  let historyDecreaseSavings = 0;
  if (history.length > 1 && profile?.lastResult) {
    const initialSum = history[0].monthlyEmissions;
    const currentSum = profile.lastResult.monthlyEmissions;
    if (currentSum < initialSum) {
      historyDecreaseSavings = initialSum - currentSum;
    }
  }
  const calculatedSavedTotal = Math.round((totalLoggedActionSavings + historyDecreaseSavings) * 10) / 10;
  const isChampionCompleted = calculatedSavedTotal >= 100;

  // Sync state mutations to storage array safely
  useEffect(() => {
    if (!profile) return;
    const existing = profile.unlockedAchievements || [];
    const updatedList = [...existing];
    let isDirty = false;

    if (isBeginnerCompleted && !updatedList.includes("ach_beginner")) {
      updatedList.push("ach_beginner");
      isDirty = true;
    }
    if (isTravelerCompleted && !updatedList.includes("ach_eco_traveler")) {
      updatedList.push("ach_eco_traveler");
      isDirty = true;
    }
    if (isChampionCompleted && !updatedList.includes("ach_climate_champion")) {
      updatedList.push("ach_climate_champion");
      isDirty = true;
    }

    if (isDirty) {
      const savedProfile = { ...profile, unlockedAchievements: updatedList };
      localStorage.setItem("ecotrack_profile", JSON.stringify(savedProfile));
      setProfile(savedProfile);
    }
  }, [profile, isBeginnerCompleted, isTravelerCompleted, isChampionCompleted]);

  // Map objects for the clean view
  const beginnerItem: AchievementItem = {
    id: "ach_beginner",
    title: "Green Beginner",
    desc: "Launch your initial eco journey by completing your first sustainability audit report.",
    iconName: "beginner",
    targetValue: 1,
    currentValue: beginnerCount,
    unit: "Audits"
  };

  const travelerItem: AchievementItem = {
    id: "ach_eco_traveler",
    title: "Eco Traveler",
    desc: "Minimize transportation impact by driving green vehicles, cycling, or reducing transit emissions.",
    iconName: "traveler",
    targetValue: 1,
    currentValue: transportScoreCurrent,
    unit: "Modes"
  };

  const championItem: AchievementItem = {
    id: "ach_climate_champion",
    title: "Climate Champion",
    desc: "Perform comprehensive systemic mitigations to offset 100kg of active CO₂ load.",
    iconName: "champion",
    targetValue: 100,
    currentValue: calculatedSavedTotal,
    unit: "kg CO₂"
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col justify-between selection:bg-emerald-500 selection:text-white relative overflow-hidden">
      
      {/* Premium organic subtle background grid */}
      <div className="absolute inset-0 bg-grid-organic opacity-45 pointer-events-none" />

      {/* Modern Climate-Tech Header */}
      <header className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          
          {/* Logo with high professional styling */}
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => setView("home")}>
            <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl">
              <Leaf className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="font-extrabold text-lg sm:text-xl font-sans tracking-tight text-slate-900 flex items-center">
              EcoTrack <span className="text-emerald-600 font-medium ml-1">AI</span>
            </span>
          </div>

          {/* SaaS Navigation Links */}
          <nav className="flex items-center space-x-1.5 text-xs font-bold font-sans">
            {[
              { id: "home", label: "Home", icon: HomeIcon },
              { id: "dashboard", label: "Dashboard", icon: BarChart3 },
              { id: "calculator", label: "Calculator", icon: Leaf },
              { id: "actions", label: "Actions Log", icon: Zap },
              { id: "achievements", label: "Milestones", icon: Award },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = view === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  onClick={() => setView(tab.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl transition ${
                    isActive 
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/10"
                      : "text-slate-600 hover:text-emerald-700 hover:bg-emerald-50/50"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline-block tracking-wide">{tab.label}</span>
                </button>
              );
            })}
          </nav>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 relative">
        
        {/* Render Home Landing Page */}
        {view === "home" && (
          <Home onNavigate={setView} hasCalculated={isBeginnerCompleted} score={profile?.lastResult?.score || null} />
        )}

        {/* Render Dashboard */}
        {view === "dashboard" && (
          <DashboardPage onNavigate={setView} />
        )}

        {/* Render Calculator page */}
        {view === "calculator" && (
          <CalculatorPage onNavigate={setView} onUpdateHistory={handleUpdate} />
        )}

        {/* Render Action Log Tracker */}
        {view === "actions" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center py-4">
              <span className="text-[10px] text-emerald-750 bg-emerald-50 border border-emerald-100/80 px-3 py-1.5 rounded-full uppercase tracking-wider font-extrabold inline-block mb-3">
                DAILY HABIT OPTIMIZATION
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Track Your Sustainability Actions</h2>
              <p className="text-sm text-slate-500 max-w-lg mx-auto mt-2 leading-relaxed">
                Log real climate-mitigation decisions. Your ecological saves will instantly increment your live progress meter.
              </p>
            </div>
            <ActionTracker onUpdate={handleUpdate} />
          </div>
        )}

        {/* Render Achievements Badges Details screen */}
        {view === "achievements" && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center py-4">
              <span className="text-[10px] text-emerald-750 bg-emerald-50 border border-emerald-100/80 px-3 py-1.5 rounded-full uppercase tracking-wider font-extrabold inline-block mb-3">
                MILITARY OF METRICS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Your Sustainability Badges</h2>
              <p className="text-sm text-slate-500 max-w-md mx-auto mt-2 leading-relaxed">
                Earn real milestone achievements as you take active steps to audit and diminish carbon outputs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <AchievementCard 
                achievement={beginnerItem} 
                isUnlocked={isBeginnerCompleted} 
              />
              <AchievementCard 
                achievement={travelerItem} 
                isUnlocked={isTravelerCompleted} 
              />
              <AchievementCard 
                achievement={championItem} 
                isUnlocked={isChampionCompleted} 
              />
            </div>
          </div>
        )}

      </main>

      {/* SaaS Product Footer */}
      <footer className="border-t border-slate-100 bg-white py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 font-sans">
          <p>© 2026 EcoTrack AI. Empowering grassroots climate preservation.</p>
          <div className="flex space-x-5 font-semibold text-slate-400">
            <span className="text-emerald-600">CLIENT-SIDE SECURE</span>
            <span>•</span>
            <span className="text-emerald-600">ZERO DATA LEAKAGE</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
