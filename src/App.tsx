import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ActiveSection, 
  ColonyValue 
} from "./types";
import { 
  Building2, 
  Scale, 
  Coins, 
  Fingerprint, 
  Compass, 
  Radio, 
  Map, 
  Activity, 
  Bot, 
  Clock, 
  UserSquare, 
  ChevronRight,
  LifeBuoy
} from "lucide-react";

// Components imports
import AudioEngine from "./components/AudioEngine";
import MapNavigation from "./components/MapNavigation";
import HomeSection from "./components/HomeSection";
import GovernmentSection from "./components/GovernmentSection";
import RightsSection from "./components/RightsSection";
import ImmigrationSection from "./components/ImmigrationSection";
import EconomySection from "./components/EconomySection";
import ConsumerismSection from "./components/ConsumerismSection";
import JusticeSection from "./components/JusticeSection";

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>("home");
  const [clockTime, setClockTime] = useState<string>("");
  const [solCount, setSolCount] = useState<number>(420);

  // Time metrics calculations
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setClockTime(now.getUTCHours().toString().padStart(2, "0") + 
                   ":" + 
                   now.getUTCMinutes().toString().padStart(2, "0") + 
                   ":" + 
                   now.getUTCSeconds().toString().padStart(2, "0") + " UTC");
    }, 1000);

    const solTimer = setInterval(() => {
      setSolCount(prev => prev + 1);
    }, 180000); // Progress Sol fraction slowly

    return () => {
      clearInterval(timer);
      clearInterval(solTimer);
    };
  }, []);

  const tabConfigs = [
    { id: "home", label: "HOME DOMES" },
    { id: "government", label: "GOVERNMENT" },
    { id: "rights", label: "RIGHTS CHARTER" },
    { id: "immigration", label: "IMMIGRATION" },
    { id: "economy", label: "MIXED ECONOMY" },
    { id: "consumerism", label: "MARKETPLACE" },
    { id: "justice", label: "REHAB JUSTICE" },
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col relative font-sans selection:bg-orange-500/30 selection:text-white antialiased overflow-x-hidden" id="master-portal">
      
      {/* Deep Space Atmosphere Orbits background (Decorative) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full border border-orange-500/[0.02] animate-[spin_100s_linear_infinite]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] rounded-full border border-dashed border-amber-500/[0.03] animate-[spin_70s_linear_infinite]" />
        <div className="absolute -top-40 right-20 w-96 h-96 bg-orange-500/[0.02] rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-amber-500/[0.01] rounded-full blur-[100px]" />
      </div>

      {/* PRIMARY MASTER NAVIGATION HEADER */}
      <header className="relative z-10 border-b border-stone-900 bg-stone-950/80 backdrop-blur-md px-4 py-3 sm:px-6 md:px-8 shadow-sm" id="portal-header">
        <div className="max-w-7xl mx-auto flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          
          {/* Brand/NASA Identity */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-stone-900 border border-orange-500/20 shadow-inner group cursor-pointer" onClick={() => setActiveSection("home")}>
              <div className="absolute inset-1 rounded-lg border border-dashed border-orange-500/5 animate-[spin_20s_linear_infinite]" />
              <Compass className="w-5 h-5 text-orange-500 group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[9px] font-black tracking-[0.25em] text-orange-500">ELYSIUM SECTOR</span>
                <span className="px-1 py-0.2 rounded text-[7px] font-mono bg-orange-500/10 text-orange-400 border border-orange-500/20 font-bold uppercase">SEC-CIV-4</span>
              </div>
              <h1 className="text-xl font-black text-white leading-tight tracking-tight">YaraYara Mars</h1>
            </div>
          </div>

          {/* Environmental Telemetry Metrics Bar */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono" id="ambient-telemetry-bar">
            {/* Ambient Synthesizer audio engine */}
            <AudioEngine />
            
            {/* Sol & Clock widget */}
            <div className="flex items-center gap-3 px-3.5 py-1.5 rounded-xl bg-stone-900/40 border border-stone-850/60 shadow-sm text-[11px] text-stone-300">
              <div className="flex items-center gap-1.5 border-r border-stone-800 pr-3">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-stone-400">SOL:</span> 
                <span className="text-white font-bold">{solCount}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-stone-400">CLOCK:</span>
                <span className="text-white font-bold tracking-widest">{clockTime || "LOADING..."}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* HORIZONTAL GLASSMORPHIC SUB TABS */}
      <nav className="relative z-10 border-b border-stone-900/60 bg-stone-950/40 px-4 py-2" id="section-segmented-bar">
        <div className="max-w-7xl mx-auto flex items-center overflow-x-auto gap-2 scrollbar-none py-1">
          {tabConfigs.map((tab) => {
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as ActiveSection)}
                className={`px-4 py-2 rounded-xl text-[10px] font-bold font-mono tracking-widest uppercase transition-all duration-305 focus:outline-none whitespace-nowrap cursor-pointer
                  ${isActive 
                    ? "bg-stone-900 border border-orange-500/30 text-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.06)]" 
                    : "bg-transparent border border-transparent text-stone-400 hover:text-stone-200"
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* CORE PORTAL MAIN VIEWPORT */}
      <main className="flex-1 relative z-10 w-full max-w-7xl mx-auto px-4 py-8 sm:px-6 md:px-8" id="master-viewport">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="w-full relative"
          >
            {/* Show primary vector map in the Home hub to link divisions */}
            {activeSection === "home" && (
              <div className="mb-12" id="home-map-container">
                <MapNavigation activeSection={activeSection} onNavigate={setActiveSection} />
              </div>
            )}

            {/* Minor contextual map header top right on subpages */}
            {activeSection !== "home" && (
              <div className="flex items-center justify-between mb-8 pb-3 border-b border-stone-900" id="subpage-context-header">
                <button
                  onClick={() => setActiveSection("home")}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-orange-400 hover:text-white transition-all group"
                >
                  <Map className="w-3.5 h-3.5 group-hover:rotate-12 transition" />
                  <span>&larr; EXPAND PLANETARY BLUEPRINT MAP</span>
                </button>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-stone-500 uppercase tracking-widest font-black">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                  <span>{activeSection} telemetries synchronized</span>
                </div>
              </div>
            )}

            {/* Domes Layout Router Switch */}
            <div id="sector-viewport-container">
              {activeSection === "home" && <HomeSection />}
              {activeSection === "government" && <GovernmentSection />}
              {activeSection === "rights" && <RightsSection />}
              {activeSection === "immigration" && <ImmigrationSection />}
              {activeSection === "economy" && <EconomySection />}
              {activeSection === "consumerism" && <ConsumerismSection />}
              {activeSection === "justice" && <JusticeSection />}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER METRICS */}
      <footer className="relative z-10 border-t border-stone-900 bg-stone-950 py-6 px-4 text-center text-xs font-mono text-stone-600 space-y-2 mt-12" id="master-footer">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p>&copy; 2084 YaraYara Mars Colony Cooperative Division. All rights, cycles, and resources shared.</p>
          <div className="flex justify-center gap-6 text-[10px]">
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-green-500" />
              <span>COLONY SHEAR SHIELD: 100%</span>
            </span>
            <span className="flex items-center gap-1">
              <LifeBuoy className="w-3.5 h-3.5 text-orange-500" />
              <span>STABILITY INTEGRITY: STABLE</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
