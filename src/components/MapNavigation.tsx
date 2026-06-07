import React, { useState } from "react";
import { ActiveSection } from "../types";
import { 
  Building2, 
  Scale, 
  MapPin, 
  Coins, 
  ShoppingCart, 
  FileText,
  UserPlus
} from "lucide-react";

interface MapNavigationProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
}

interface Dome {
  id: ActiveSection;
  label: string;
  desc: string;
  x: number; // Percent on SVG
  y: number; // Percent on SVG
  icon: React.ReactNode;
  accent: string;
  pulseColor: string;
}

export default function MapNavigation({ activeSection, onNavigate }: MapNavigationProps) {
  const [hoveredDome, setHoveredDome] = useState<ActiveSection | null>(null);

  const domes: Dome[] = [
    {
      id: "government",
      label: "Government Dome",
      desc: "Deliberation Hall & Participatory Republic Forum",
      x: 50,
      y: 25,
      icon: <Building2 className="w-5 h-5" />,
      accent: "from-amber-400 to-orange-500",
      pulseColor: "bg-amber-400",
    },
    {
      id: "rights",
      label: "Charter Hall",
      desc: "Sacred Safeguards & The 5 Colony Rights",
      x: 23,
      y: 42,
      icon: <FileText className="w-5 h-5" />,
      accent: "from-teal-400 to-emerald-500",
      pulseColor: "bg-emerald-400",
    },
    {
      id: "immigration",
      label: "Mars Arrival Center",
      desc: "Settler Admissions & Integrated Pathway Systems",
      x: 77,
      y: 42,
      icon: <UserPlus className="w-5 h-5" />,
      accent: "from-fuchsia-400 to-purple-500",
      pulseColor: "bg-fuchsia-400",
    },
    {
      id: "economy",
      label: "Economic Nexus",
      desc: "Cooperative Resource Planning & Mixed Capital Controls",
      x: 35,
      y: 72,
      icon: <Coins className="w-5 h-5" />,
      accent: "from-sky-400 to-indigo-500",
      pulseColor: "bg-indigo-400",
    },
    {
      id: "consumerism",
      label: "Marketplace District",
      desc: "Fair Trade Domes & Environmental Stewardship Retail",
      x: 65,
      y: 72,
      icon: <ShoppingCart className="w-5 h-5" />,
      accent: "from-yellow-400 to-orange-500",
      pulseColor: "bg-yellow-400",
    },
    {
      id: "justice",
      label: "Harmony Tribunal",
      desc: "Rehabilitation Circles & Youth Restore Programs",
      x: 50,
      y: 88,
      icon: <Scale className="w-5 h-5" />,
      accent: "from-red-400 to-rose-500",
      pulseColor: "bg-rose-400",
    },
  ];

  return (
    <div className="w-full flex flex-col md:grid md:grid-cols-12 gap-6 items-center" id="colony-navigation-system">
      {/* Dynamic Telemetry Info Panel */}
      <div className="col-span-12 md:col-span-4 flex flex-col justify-center h-full order-2 md:order-1" id="telemetry-info-panel">
        <div className="backdrop-blur-md bg-stone-900/45 border border-orange-500/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl"></div>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
            <span className="font-mono text-xs tracking-widest text-orange-400/80 uppercase">TACTICAL COLONY TELEMETRY</span>
          </div>

          <h3 className="text-xl font-bold text-white tracking-tight leading-6 mb-1">
            YaraYara Coordinates
          </h3>
          <p className="font-mono text-[10px] text-stone-500 mb-4 uppercase">
            Location: Elysium Planitia Core / Sector 4-B
          </p>

          <div className="h-px bg-gradient-to-r from-orange-500/30 to-transparent mb-5" />

          {/* Prompt Selection Instruction */}
          {(!hoveredDome && activeSection === 'home') ? (
            <div className="space-y-3 animate-fade-in">
              <p className="text-sm text-stone-300 leading-relaxed">
                Click on any of the core **Holographic Sectors** on the central mapping matrix to teleport your interface directly to that dome.
              </p>
              <div className="p-3.5 rounded-xl bg-orange-500/5 border border-orange-500/10">
                <span className="text-xs text-orange-400/90 font-medium">Map Teleport:</span>
                <p className="text-[11px] text-stone-400 mt-1">
                  Each district forms a vital organ of our complete cooperative society, integrating democratic, restorative, and cooperative structures.
                </p>
              </div>
            </div>
          ) : (
            (() => {
              const selectedId = hoveredDome || activeSection;
              const currentDome = domes.find(d => d.id === selectedId) || domes[0];
              return (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center gap-3">
                    <span className={`p-2.5 rounded-xl bg-gradient-to-br ${currentDome.accent} text-stone-950 shadow-md`}>
                      {currentDome.icon}
                    </span>
                    <div>
                      <h4 className="text-lg font-bold text-white leading-tight">{currentDome.label}</h4>
                      <span className="font-mono text-[10px] text-orange-400 tracking-wider">SECTOR ACTIVE</span>
                    </div>
                  </div>
                  <p className="text-sm text-stone-300 leading-relaxed">
                    {currentDome.desc}
                  </p>
                  <button
                    onClick={() => onNavigate(currentDome.id)}
                    className="w-full mt-2 py-2 px-4 rounded-xl font-mono text-xs font-semibold tracking-wider text-center border text-orange-400 border-orange-500/30 bg-orange-500/5 hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-500 hover:text-stone-950 hover:border-transparent transition-all duration-300 shadow-sm"
                  >
                    ENTER SECTOR CONTROLLER &rarr;
                  </button>
                </div>
              );
            })()
          )}
        </div>
      </div>

      {/* SVG Interactive Blueprint Matrix */}
      <div className="col-span-12 md:col-span-8 flex justify-center items-center relative order-1 md:order-2 w-full" id="colony-interactive-svg">
        <div id="blueprint-lens" className="aspect-square w-full max-w-[450px] relative backdrop-blur-sm bg-stone-950/40 border border-orange-500/15 rounded-full p-4 overflow-hidden shadow-2xl flex items-center justify-center">
          
          {/* Compass Rings & Tech Circles */}
          <div className="absolute inset-2 border border-dashed border-orange-500/5 rounded-full animate-[spin_120s_linear_infinite]" />
          <div className="absolute inset-8 border border-orange-500/5 rounded-full" />
          <div className="absolute inset-24 border border-dashed border-amber-500/10 rounded-full animate-[spin_80s_linear_infinite]" />
          
          {/* Martian Grid Lines */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <div className="w-full h-[1px] bg-orange-500/20" />
            <div className="h-full w-[1px] bg-orange-500/20 absolute" />
            <div className="w-[85%] h-[85%] border border-dotted border-orange-500/30 rounded-full absolute" />
            <div className="w-[50%] h-[50%] border border-dotted border-orange-500/30 rounded-full absolute" />
          </div>

          {/* SVG Map Lines / Connections link the systems together */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
            {/* Government connected to Rights & Immigration */}
            <line x1="50" y1="25" x2="23" y2="42" stroke="rgba(249,115,22,0.25)" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
            <line x1="50" y1="25" x2="77" y2="42" stroke="rgba(249,115,22,0.25)" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
            
            {/* Rights and Immigration to Economy and Consumerism */}
            <line x1="23" y1="42" x2="35" y2="72" stroke="rgba(249,115,22,0.25)" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
            <line x1="77" y1="42" x2="65" y2="72" stroke="rgba(249,115,22,0.25)" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
            
            {/* Central hub pipelines */}
            <line x1="50" y1="25" x2="50" y2="88" stroke="rgba(249,115,22,0.25)" strokeWidth="0.5" />
            <line x1="35" y1="72" x2="65" y2="72" stroke="rgba(249,115,22,0.25)" strokeWidth="0.5" />
            <line x1="23" y1="42" x2="77" y2="42" stroke="rgba(249,115,22,0.2)" strokeWidth="0.3" />

            {/* Economy to Justice, Consumerism to Justice */}
            <line x1="35" y1="72" x2="50" y2="88" stroke="rgba(249,115,22,0.25)" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
            <line x1="65" y1="72" x2="50" y2="88" stroke="rgba(249,115,22,0.25)" strokeWidth="0.4" strokeDasharray="1.5 1.5" />

            {/* Central Core Circle */}
            <circle cx="50" cy="55" r="16" fill="rgba(249,115,22,0.02)" stroke="rgba(249,115,22,0.15)" strokeWidth="0.4" strokeDasharray="2 2" />
          </svg>

          {/* Central Reactor Core Icon placeholder representing YaraYara HQ */}
          <div className="absolute w-12 h-12 bg-orange-950/60 border border-orange-500/20 rounded-full flex items-center justify-center shadow-lg" style={{ top: '55%', left: '50%', transform: 'translate(-50%, -50%)' }}>
            <span className="text-[10px] font-mono tracking-tighter text-orange-400 font-bold">YARA</span>
          </div>

          {/* Render Domes */}
          {domes.map((dome) => {
            const isTargeted = activeSection === dome.id;
            const isHovered = hoveredDome === dome.id;
            return (
              <button
                key={dome.id}
                onClick={() => onNavigate(dome.id)}
                onMouseEnter={() => setHoveredDome(dome.id)}
                onMouseLeave={() => setHoveredDome(null)}
                className="absolute p-0 border-0 focus:outline-none transition-all duration-300 select-none group"
                style={{
                  left: `${dome.x}%`,
                  top: `${dome.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
                id={`map-node-${dome.id}`}
              >
                {/* Glowing pulse rings */}
                <span className={`absolute -inset-4 rounded-full transition-all duration-500 scale-75 opacity-0 group-hover:scale-105 group-hover:opacity-100 ${
                  isTargeted ? "opacity-40 bg-orange-500/10 pointer-events-none scale-100" : ""
                }`} />

                {/* Blinking telemetric pinpoint indicator */}
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dome.pulseColor}`} />
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${dome.pulseColor}`} />
                </span>

                {/* Main Node Shape */}
                <div className={`relative flex items-center justify-center w-12 h-12 rounded-2xl border transition-all duration-500 shadow-lg backdrop-blur-md
                  ${isTargeted 
                    ? `bg-gradient-to-br ${dome.accent} text-stone-950 border-transparent shadow-[0_0_20px_rgba(249,115,22,0.4)] scale-110` 
                    : isHovered 
                    ? `bg-stone-900 text-white border-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.2)] scale-105` 
                    : "bg-stone-950/85 text-orange-500/80 border-orange-500/20"
                  }`}
                >
                  {dome.icon}
                </div>

                {/* Interactive Tooltip Card on visual nodes */}
                <div className={`absolute left-1/2 -bottom-10 -translate-x-1/2 min-w-[120px] pointer-events-none py-1 px-2 rounded-lg bg-stone-950 border border-stone-800 text-center shadow-md transition-all duration-300 scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100 group-hover:-translate-y-1 z-20`}>
                  <p className="text-[10px] font-bold text-white whitespace-nowrap">{dome.label}</p>
                  <p className="text-[8px] font-mono tracking-widest text-orange-400 mt-0.5">STATUS ACTIVE</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
