import React, { useState } from "react";
import { 
  Users, 
  Globe, 
  HeartHandshake, 
  Trees, 
  Lightbulb, 
  Vote, 
  Orbit, 
  Compass, 
  MapPin,
  Cpu
} from "lucide-react";

export default function HomeSection() {
  const [activeTelemetry, setActiveTelemetry] = useState<string>("domes");

  const telemetryElements = [
    {
      id: "domes",
      title: "Biosphere Colony Domes",
      status: "STABLE",
      info: "Self-repairing carbon-graphene hyper-dome cells pressurized to 1.01 atm. Houses our pristine residential parklands and standard community forums.",
      specs: "O2: 21.4% | N2: 78.1% | Humidity: 42%"
    },
    {
      id: "solar",
      title: "Crystalline Solar Fields",
      status: "OPTIMAL",
      info: "A 45-square-kilometer organic silicon solar farm. Feeds directly into heavy-metal dry battery blocks to heat and energize the colony through the Martian night.",
      specs: "Output: 8.4 GW | Reserves: 98.2%"
    },
    {
      id: "habitats",
      title: "Pressurized Habitation Modules",
      status: "94% CAPACITY",
      info: "Modular subterranean titanium honeycomb habitats connected via thermal sky-bridges. Equipped with full micro-recyclers.",
      specs: "Units: 4,120 | Air Recyclers: Active"
    },
    {
      id: "transport",
      title: "Magnetic Megarail Lines",
      status: "NOMINAL",
      info: "High-speed vacuum tube logistics rails transporting minerals, food packs, and specialists between outlying domes and the Core Hub.",
      specs: "Velocity: 420 km/h | Frequency: Sub-5 min"
    },
    {
      id: "research",
      title: "Elysium Astro-Research Hub",
      status: "INTEGRATING",
      info: "Equipped with cryogenic atmospheric scoops and deep-field spectrometers, investigating Martian groundwater tables and terraforming biology.",
      specs: "Staff: 420 | Telescope: Connected"
    }
  ];

  const valueCards = [
    {
      title: "Democracy",
      desc: "Every pioneer has an equal, direct voice in all primary legislation, completely bypassing specialized lobby gridlocks through digital decentralized referendums.",
      icon: <Vote className="w-5 h-5 text-amber-400" />
    },
    {
      title: "Sustainability",
      desc: "Resource preservation acts as the baseline criteria for all industrial and consumer activity. No waste is permitted on our planet; circular design rules.",
      icon: <Trees className="w-5 h-5 text-emerald-400" />
    },
    {
      title: "Equality",
      desc: "Equalized access to life-critical air, clean mineralized water, healthcare, and education ensures no resident can ever fall below a proud baseline of dignity.",
      icon: <HeartHandshake className="w-5 h-5 text-fuchsia-400" />
    },
    {
      title: "Innovation",
      desc: "Private enterprises are fueled by social grants to design next-gen robotics, space equipment, and cultural arts, promoting progress without exploitation.",
      icon: <Lightbulb className="w-5 h-5 text-yellow-400" />
    },
    {
      title: "Community",
      desc: "Settlement systems value communal cohesion, mentorship matches, and local neighborhood assemblies to coordinate activities and care plans.",
      icon: <Users className="w-5 h-5 text-sky-400" />
    }
  ];

  return (
    <div className="space-y-12 py-4 animate-fade-in" id="colony-home-grid">
      {/* Immersive Martian Hero Display */}
      <div className="relative w-full rounded-2xl border border-orange-500/10 backdrop-blur-md bg-stone-950/20 overflow-hidden shadow-2xl" id="hero-martian-landscape">
        {/* Sky glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-orange-950/20 via-transparent to-stone-950/90 pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-10 relative z-10 items-center">
          {/* Headline Text Area */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-500/10 border border-orange-500/30 rounded-full">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <span className="font-mono text-[10px] tracking-widest text-orange-400 font-bold uppercase">SEC-4 MISSION PROTOCOL</span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-none">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">YaraYara Mars</span>
            </h1>
            
            <p className="text-lg font-medium text-stone-200 tracking-tight">
              Humanity's Most Advanced Cooperative Colony
            </p>

            <p className="text-sm text-stone-400 leading-relaxed max-w-md">
              YaraYara Mars is not just a scientific outpost; it is a fully functioning, self-governing civilization of 12,450 permanent residents. Established on core principles of direct democracy, absolute sustainability, and progressive social safety nets, we model the future of human society in a beautiful, cooperative planetary frontier.
            </p>

            {/* Quick Stat Banner */}
            <div className="grid grid-cols-3 gap-4 pt-2 font-mono" id="colony-quick-stats">
              <div className="border border-stone-800/60 bg-stone-900/25 rounded-xl p-3 text-center">
                <span className="block text-2xl font-bold text-orange-500">12,450</span>
                <span className="text-[9px] text-stone-500 uppercase tracking-wider">PIONEERS</span>
              </div>
              <div className="border border-stone-800/60 bg-stone-900/25 rounded-xl p-3 text-center border-t-amber-500/25">
                <span className="block text-2xl font-bold text-amber-400">1.01 atm</span>
                <span className="text-[9px] text-stone-500 uppercase tracking-wider">SHEAR PRESSURE</span>
              </div>
              <div className="border border-stone-800/60 bg-stone-900/25 rounded-xl p-3 text-center border-t-emerald-500/25">
                <span className="block text-2xl font-bold text-emerald-400">100%</span>
                <span className="text-[9px] text-stone-500 uppercase tracking-wider">CIRCULARITY</span>
              </div>
            </div>
          </div>

          {/* Interactive 3D/Blueprint Visualization Landscape */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full aspect-[4/3] max-w-[450px] relative rounded-xl border border-orange-500/15 bg-stone-950/80 p-4 shadow-inner overflow-hidden flex flex-col justify-between">
              
              {/* Grid backdrop */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.02)_1px,transparent_1px),linear-gradient(to_b,rgba(249,115,22,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

              {/* Schematic Map Title */}
              <div className="flex items-center justify-between pointer-events-none z-10 w-full mb-2">
                <span className="text-[10px] font-mono tracking-widest text-orange-400 uppercase font-black">E-PLANITIA SCHEMATIC B-74</span>
                <span className="text-[9px] font-mono text-stone-500">LIVE FEED</span>
              </div>

              {/* Martian Vector Landscape Drawing */}
              <div className="relative flex-1 flex items-center justify-center w-full min-h-[160px]">
                <svg className="w-full h-full max-h-[180px]" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
                  {/* Horizon / Rusty Hills */}
                  <path d="M 0,105 Q 40,95 80,102 T 160,92 T 200,105 L 200,120 L 0,120 Z" fill="rgba(249,115,22,0.08)" stroke="rgba(249,115,22,0.25)" strokeWidth="0.5" />
                  <path d="M 0,110 Q 50,105 100,112 T 200,110 L 200,120 L 0,120 Z" fill="rgba(217,119,6,0.12)" />

                  {/* Outlying Hills Stars / Constellations */}
                  <g className="opacity-40">
                    <circle cx="20" cy="15" r="0.2" fill="#fff" />
                    <circle cx="85" cy="22" r="0.3" fill="#fff" />
                    <circle cx="150" cy="12" r="0.2" fill="#fff" />
                    {/* Orbit lines */}
                    <path d="M 10,40 Q 100,15 190,40" fill="none" stroke="rgba(249,115,22,0.1)" strokeWidth="0.3" strokeDasharray="3 3" />
                  </g>

                  {/* Outlying Research scope (Clickable node 5) */}
                  <g 
                    className="cursor-pointer group" 
                    onClick={() => setActiveTelemetry("research")}
                  >
                    <path d="M 25,95 L 30,85 L 28,82 D 25,95 Z" fill="none" stroke={activeTelemetry === "research" ? "#fbbf24" : "rgba(249,115,22,0.6)"} strokeWidth="0.6" />
                    <circle cx="30" cy="85" r="2.5" fill="rgba(249,115,22,0.2)" stroke={activeTelemetry === "research" ? "#fbbf24" : "rgba(249,115,22,0.4)"} strokeWidth="0.5" />
                    <line x1="30" y1="85" x2="35" y2="78" stroke={activeTelemetry === "research" ? "#fbbf24" : "rgba(249,115,22,0.6)"} strokeWidth="0.5" />
                  </g>

                  {/* Solar fields (Clickable node 2) */}
                  <g 
                    className="cursor-pointer"
                    onClick={() => setActiveTelemetry("solar")}
                  >
                    {/* Polygon solar arrays */}
                    <polygon points="120,103 135,103 140,111 115,111" fill="rgba(245,158,11,0.15)" stroke={activeTelemetry === "solar" ? "#f59e0b" : "rgba(245,158,11,0.4)"} strokeWidth="0.5" />
                    <line x1="123" y1="103" x2="120" y2="111" stroke="rgba(245,158,11,0.3)" strokeWidth="0.3" />
                    <line x1="129" y1="103" x2="127" y2="111" stroke="rgba(245,158,11,0.3)" strokeWidth="0.3" />
                    <line x1="135" y1="103" x2="134" y2="111" stroke="rgba(245,158,11,0.3)" strokeWidth="0.3" />
                  </g>

                  {/* Mag-rail line and moving cargo pods (Clickable node 4) */}
                  <g 
                    className="cursor-pointer"
                    onClick={() => setActiveTelemetry("transport")}
                  >
                    <path d="M 5,113 L 195,113" stroke="rgba(249,115,22,0.2)" strokeWidth="1.2" />
                    <path d="M 5,111 L 195,111" stroke={activeTelemetry === "transport" ? "#f97316" : "rgba(249,115,22,0.4)"} strokeWidth="0.4" />
                    {/* Tiny cargo train */}
                    <rect x="75" y="108.5" width="12" height="2" rx="0.5" fill="#f97316" className="animate-[pulse_1.5s_infinite]">
                      <animate attributeName="x" from="20" to="170" dur="8s" repeatCount="indefinite" />
                    </rect>
                  </g>

                  {/* Bio Domes (Clickable node 1) */}
                  <g 
                    className="cursor-pointer"
                    onClick={() => setActiveTelemetry("domes")}
                  >
                    <path d="M 60,105 A 25,25 0 0,1 110,105 Z" fill="rgba(249,115,22,0.06)" stroke={activeTelemetry === "domes" ? "#f97316" : "rgba(249,115,22,0.5)"} strokeWidth="0.75" />
                    <path d="M 65,105 A 20,20 0 0,1 105,105 Z" fill="none" stroke="rgba(249,115,22,0.15)" strokeWidth="0.3" />
                    {/* Struct frames */}
                    <line x1="85" y1="80" x2="85" y2="105" stroke="rgba(249,115,22,0.15)" strokeWidth="0.3" />
                    <line x1="85" y1="80" x2="68" y2="95" stroke="rgba(249,115,22,0.15)" strokeWidth="0.3" />
                    <line x1="85" y1="80" x2="102" y2="95" stroke="rgba(249,115,22,0.15)" strokeWidth="0.3" />
                  </g>

                  {/* Subterranean Habitats (Clickable node 3) */}
                  <g 
                    className="cursor-pointer"
                    onClick={() => setActiveTelemetry("habitats")}
                  >
                    {/* Underground shapes under bio dome */}
                    <circle cx="85" cy="116" r="4.5" fill="rgba(168,85,247,0.1)" stroke={activeTelemetry === "habitats" ? "#a855f7" : "rgba(168,85,247,0.3)"} strokeWidth="0.5" />
                    <line x1="85" y1="105" x2="85" y2="112" stroke="rgba(168,85,247,0.4)" strokeWidth="0.4" strokeDasharray="1 1" />
                  </g>
                </svg>
              </div>

              {/* Dynamic Telemetry Box readout */}
              {(() => {
                const telemetry = telemetryElements.find(t => t.id === activeTelemetry) || telemetryElements[0];
                return (
                  <div className="border border-stone-800/80 bg-stone-900/60 rounded-xl p-3 mt-2 animate-fade-in z-10" id="hero-telemetry-box">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-white tracking-wide">{telemetry.title}</span>
                      <span className="px-2 py-0.5 rounded text-[8px] font-mono tracking-wider bg-orange-500/10 text-orange-400 border border-orange-500/20">{telemetry.status}</span>
                    </div>
                    <p className="text-[10px] text-stone-300 mt-1 leading-relaxed">
                      {telemetry.info}
                    </p>
                    <span className="block text-[8px] font-mono text-stone-500 mt-1.5 font-bold uppercase tracking-widest">{telemetry.specs}</span>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>

      {/* Core Principles Header */}
      <div className="space-y-4" id="founding-principles-portal">
        <div className="text-center max-w-xl mx-auto space-y-1.5">
          <span className="text-[10px] font-mono tracking-widest text-amber-500 font-extrabold uppercase">COOPERATIVE CIVILIZATION</span>
          <h2 className="text-2xl font-bold tracking-tight text-white">The Five Foundation Pillars of YaraYara Mars</h2>
          <p className="text-xs text-stone-400 leading-relaxed">
            Unlike Earth-based paradigms centered on individual resource control, YaraYara Mars is organized from the ground up to prevent the physical and cultural decay of Martian society.
          </p>
        </div>

        {/* Beautiful Bento / Card Deck of Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4" id="pillars-bento-deck">
          {valueCards.map((val, idx) => (
            <div 
              key={idx}
              className="backdrop-blur-md bg-stone-900/40 border border-stone-850 hover:border-orange-500/25 rounded-2xl p-5 hover:bg-stone-900/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-md"
              id={`pillar-card-${val.title.toLowerCase()}`}
            >
              <div className="space-y-3">
                <span className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 inline-block shadow-inner">
                  {val.icon}
                </span>
                <h3 className="text-sm font-bold text-white">{val.title}</h3>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  {val.desc}
                </p>
              </div>
              <div className="h-0.5 bg-gradient-to-r from-orange-500/15 to-transparent mt-4" />
            </div>
          ))}
        </div>
      </div>

      {/* Narrative Section linking to class concepts */}
      <div className="p-6 rounded-2xl border border-stone-800/80 bg-stone-900/20 grid grid-cols-1 md:grid-cols-12 gap-8 items-center" id="civilization-roots">
        <div className="md:col-span-4 justify-center flex">
          <div className="p-4 rounded-full bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center animate-pulse">
            <Globe className="w-16 h-16 text-emerald-500/60" />
          </div>
        </div>
        <div className="md:col-span-8 space-y-3">
          <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-bold uppercase">SOCIOLOGICAL BLUEPRINT</span>
          <h3 className="text-lg font-bold text-white">Why YaraYara Represents a Completely Unified System</h3>
          <p className="text-xs text-stone-300 leading-relaxed">
            On Mars, a leak in a single valve or a break in the farming supply is not merely a corporate inconvenience—it threatens the physical survival of all settlers. Consequently, YaraYara operates on a <strong>complete, interdependent social and economic ecosystem</strong>.
          </p>
          <p className="text-xs text-stone-400 leading-relaxed">
            By analyzing this portal, you will see how our <strong>Participatory Government</strong> guarantees safety and citizen engagement, while our <strong>Sacred Charter of Rights</strong> establishes clear borders of human dignity. Our <strong>Immigration Pathway</strong> attracts specialists who are granted complete shelter, which is backed by a <strong>Mixed Cooperative Market</strong> designed to plan around Martian resource limits. Our <strong>Restorative Justice Tribunal</strong> ensures that even when errors or infractions happen, we focus on rebuilding and rehabilitating citizens rather than throwing expertise into standard punitive confinement.
          </p>
        </div>
      </div>
    </div>
  );
}
