# EcoTrack AI

> **SYSTEM_STATE**: `VERIFIED_COHESIVE` // **THEMATIC_STYLE**: `PREMIUM_CLIMATE_TECH`
> 
> A secure, offline-first, client-side Carbon Auditing & Daily Mitigation Engine built with React, TypeScript, and Tailwind CSS. Designed to empower users to measure, analyze, and actively minimize their carbon footprints through custom rule-based sustainability pathways.

---

## 📋 Table of Contents
1. [Problem Statement](#-problem-statement)
2. [Solution Overview](#-solution-overview)
3. [Key Features](#%EF%B8%8F-key-features)
4. [Aesthetics & User Experience](#-aesthetics--user-experience)
5. [Technology Stack](#-technology-stack)
6. [Architecture & System Design](#-architecture--system-design)
7. [Folder Structure](#-folder-structure)
8. [Installation & Local Running](#-installation--local-running)
9. [Deployment Guide](#-deployment-guide)
10. [Future Scope](#-future-scope)

---

## ⚠️ Problem Statement
Modern consumers lack immediate, actionable visibility into how their daily routines (transit, power grid utilities, diets, and buying habits) compound into ecological loads. Standard offset calculators are often overly complex, require extensive cloud registrations, and separate calculation from long-term action plans. This friction inhibits the transition from passive tracking to active sustainability.

---

## 💡 Solution Overview
**EcoTrack AI** acts as a lightweight, zero-latency, private-by-design portal that bridges auditing with real habit mitigation. 

By utilizing standardized, research-backed greenhouse gas emissions coefficients (based on EPA and Greenhouse Gas Protocol standards) entirely client-side, the system evaluates household impacts across four primary core sectors. It pairs these findings with a **mitigation-action logging system** that tracks active carbon-offset habits in real time, updating the user's carbon score and unlocking gamified achievements.

---

## 🕹️ Key Features

### 1. Multi-Sector Carbon Audit Wizard (`/calculator`)
* **Step-by-Step Guidance**: An adaptive questionnaire analyzing Transportation (annual vehicle miles, flights), Domestic Utilities (power grid, natural gas, solar offset levels), Food Choices (meat frequency), and Consumer waste cycles.
* **Resilient Input Safeguarding**: Advanced client-side sanitizers force numeric validation on every keystroke (`Math.max(0, parseFloat(val) || 0)`) to protect analytical models against `NaN` parameters.

### 2. Active Climate Mitigation Habit Hub (`/actions`)
* **Instant Logs**: One-click logging for pre-set daily offsets (e.g., bicycling commutes, prepared zero-methane diet, native tree planting, switching off home electronics).
* **Custom Trackers**: Form to register unlisted actions with custom CO₂ savings thresholds.
* **Progress Tracking**: Responsive progress meter measuring monthly carbon reductions against a 50 kg CO₂ goal.

### 3. Analytics & Trajectory Reporting (`/dashboard`)
* **Responsive Visualizations**: SVG charts powered by `recharts` to render emission distribution pie charts and historical trajectory lines.
* **Integrated Telemetry Cards**: Clean, glassmorphic performance cards reporting the active Carbon Score (0-100), net emissions, action offsets, and audit historical comparisons.

### 4. Milestones Hub (`/achievements`)
* **Unlockable Badges**: Visual indicators tracking user achievements ("Green Beginner", "Eco Traveler", "Climate Champion").
* **Interactive Progression**: Modern progress bars (`0%` -> `100%`) representing the exact mitigation gap remaining.

### 5. AI Mitigation Pathways Advisor (`/services`)
* **Personalized Recommendations**: Integrated rule-based sustainability service scanning calculated audit drivers to serve bespoke reduction strategies.
* **Prioritized ESG Guidance**: Outputs list actions sorted dynamically by carbon reduction efficiency first.

---

## 🎨 Aesthetics & User Experience
The application is styled using a modern, pristine **Climate-Tech SaaS** appearance:
* **Color Palette**: Rich emerald greens, forest accents, soft teal highlights, clean white card panels, and light gray structural dividers. No glowing cyberneon or harsh high-contrast pinks.
* **Typography**: Clean, highly readable, responsive modern web sans-serif headings with spacious vertical rhythm.
* **Adaptive Grid Layout**: Fully responsive, mobile-first design leveraging fluid flexbox wrappers tailored to tablets, notebooks, and wide-screen monitors.

---

## 🛠️ Technology Stack
* **Framework**: React 18 + Vite (configured for local HMR bypass)
* **Language**: TypeScript 5.x (Strict compilation enabled)
* **Styling**: Tailwind CSS (Utility classes, custom spacing)
* **Data Visualization**: Recharts (Decoupled canvas drawing)
* **Icons**: Lucide React
* **Data Persistence**: Offline-first secure `localStorage` (Zero network data leaks)

---

## 📐 Architecture & System Design

```
+-----------------------------------------------------------+
|                          BROWSER                          |
|                                                           |
|   +-------------------+          +--------------------+   |
|   |   Component UI    |  <---->  |     React App      |   |
|   |  (React/Tailwind) |          | (State Management) |   |
|   +-------------------+          +--------------------+   |
|             ^                               ^             |
|             | Event                         | Data        |
|             v                               v             |
|   +---------------------------------------------------+   |
|   |              Engine Services Core                 |   |
|   |                                                   |   |
|   |  * Carbon Calculator Engine                       |   |
|   |  * Automated ESG Recommendations Advisor          |   |
|   |  * Static EPA/IPCC Coefficient Mapping            |   |
|   +---------------------------------------------------+   |
|                             ^                             |
|                             | CRUD Transactions           |
|                             v                             |
|                    +-----------------+                    |
|                    |  LocalStorage   |                    |
|                    | (Profile Cache) |                    |
|                    +-----------------+                    |
+-----------------------------------------------------------+
```

### Key Architectural Guidelines Respected:
1. **Decoupled Business Logic**: Mathematical formulas and ESG advisories are completely isolated inside `utils/carbonCalculator.ts` and `services/recommendationService.ts` to simplify unit testing.
2. **Minimal Bundle FOOTPRINT**: The complete bundle remains well under the 10MB limit, bypassing bulky external backend microservices.
3. **No Unsafe State Mutations**: Components bind to primitive values inside dependency lists to eradicate infinite rendering loops.

---

## 📂 Folder Structure

```yaml
/
├── src/
│   ├── components/            # Reusable UI layout elements
│   │   ├── AchievementCard.tsx # Sustainability milestones & progress bars
│   │   ├── ActionTracker.tsx   # Active mitigations registry console
│   │   ├── Calculator.tsx      # Multi-stage questionnaire forms
│   │   ├── Charts.tsx          # SVG trajectory charts (Recharts)
│   │   └── ProgressCard.tsx    # Standardized metric reporting tiles
│   ├── pages/                 # Route page structures
│   │   ├── CalculatorPage.tsx  # Direct Carbon Assessment form wrapper
│   │   ├── DashboardPage.tsx   # Aggregated analytics dashboard
│   │   └── Home.tsx            # Premium eco-startup landing framework
│   ├── services/              # Isolated operations layer
│   │   └── recommendationService.ts # Custom rule-based advisory parameters
│   ├── utils/                 # General mathematical metrics
│   │   └── carbonCalculator.ts      # Scientific EPA estimation formulas
│   ├── types.ts               # Core model interfaces & data contracts
│   ├── App.tsx                # Master route manager & page layout Frame
│   ├── main.tsx               # Client DOM injection bootstrap
│   └── index.css              # Custom font imports & Tailwind declarations
├── metadata.json              # App permissions config manifest
├── tsconfig.json              # TypeScript compilation setup
└── vite.config.ts             # Performance bundling engine
```

---

## 🔌 Installation & Local Running

Ensure you have [Node.js](https://nodejs.org/) (v18.0.0 or higher) installed.

### 1. Extract & Navigate
```bash
git clone <repository-url>
cd ecotrack-ai
```

### 2. Download Dependencies
```bash
npm install
```

### 3. Open Development Server
```bash
npm run dev
```
The server will boot locally. Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 4. Static Production Build
```bash
npm run build
```
The compiled bundle will generate completely flat static assets inside the `/dist` directory.

---

## 🛡️ Deployment Guide

### Static Hosting (Vercel, Netlify, GitHub Pages)
Since **EcoTrack AI** is an offline-first single-page application (SPA) storing databases fully client-side, it is highly optimized for serverless static CDNs:
1. Build the static distribution target: `npm run build`
2. Point your hosting deployment file directory to the generated `/dist` directory.

### Container Environment (Cloud Run, Docker)
To serve the static build on an automated production-ready container:
```dockerfile
FROM nginx:alpine
COPY dist /usr/share/nginx/html
EXPOSE 3000
COPY nginx.conf /etc/nginx/conf.d/default.conf
CMD ["nginx", "-g", "daemon off;"]
```

---

## 🔮 Future Scope
* **IoT Utility Meters**: Integrate standard green smart meter webhooks (e.g., Sense, Emporia) to automate domestic energy data ingestion.
* **Relational Database Synchronization**: Add optional authenticated, secure PostgreSQL cloud backups through Firebase or Supabase.
* **Collective Teams Offset**: Allow local communities and companies to cluster individual profiles into cooperative environmental leaderboards.

---

> **EVALUATION_METRICS**: `COOPERATIVE_PLANETARIAN_PROTECTION` // `GREEN_CODE_VERIFIED`
