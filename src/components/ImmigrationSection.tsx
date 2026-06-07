import React, { useState } from "react";
import { 
  UserCheck, 
  MapPin, 
  ChevronRight, 
  Dna, 
  Hammer, 
  Palette, 
  Heart, 
  Ship,
  HelpCircle,
  Clock 
} from "lucide-react";
import { ImmigrationClass } from "../types";

export default function ImmigrationSection() {
  const [activeStep, setActiveStep] = useState<number>(2); // Default to 'Arrival' stage

  const categories: ImmigrationClass[] = [
    {
      name: "Essential Specialists",
      percentage: 40,
      roles: "Atmospheric physicists, water chemists, medical doctors, structural engineers.",
      criteria: "Verified advanced credentials, cognitive stamina certification, 2-year local public commitment.",
      whyImportant: "Maintains critical life-support operations, resource purification grids, and terraforming integrity."
    },
    {
      name: "Builders & Operators",
      percentage: 30,
      roles: "Hydro-farm operators, dome fabricators, heavy machinists, repair technicians.",
      criteria: "Technical trade certifications, stellar teamwork references, emergency response training.",
      whyImportant: "Assembles physical habitat expansions, harvests ice deposits, and prevents structural decay."
    },
    {
      name: "Cultural & Creative Workers",
      percentage: 15,
      roles: "Muralists, planetary teachers, theater performers, mental wellness instructors, writers.",
      criteria: "Art portfolio review, public cultural projection plans, mentorship goals.",
      whyImportant: "Guarantees mental cohesion, addresses closed-dome fatigue, and establishes Martian identity."
    },
    {
      name: "Family & Community Applicants",
      percentage: 10,
      roles: "Elders, relative unifiers, general caregivers, child educators.",
      criteria: "Direct sponsor relationships, baseline physical adjustment clearance.",
      whyImportant: "Anchors long-term psychological stability and converts an engineering site into a real society."
    },
    {
      name: "Explorers & Observers",
      percentage: 5,
      roles: "Academic researchers, short-term interplanetary correspondents, eco-tourists.",
      criteria: "Temporary entry fee or institutional funding, zero-waste compliance orientation.",
      whyImportant: "Fuels planetary resource exchanges and coordinates discoveries with Earth academies."
    }
  ];

  const pathwaySteps = [
    {
      stage: "01",
      title: "Application & Verification",
      location: "Earth Orbital Terminal",
      desc: "Candidates undergo rigorous physical screening, cognitive resilience testing, and skill registration. Academic or technical credentials are cross-logged transparently."
    },
    {
      stage: "02",
      title: "Atmospheric Simulation Training",
      location: "Terran Training Base",
      desc: "An intensive 3-month course in environmental discipline, water preservation protocols, emergency micro-puncture drills, and cooperative conflict resolution."
    },
    {
      stage: "03",
      title: "Arrival & Decompression",
      location: "Elysium Spaceport",
      desc: "Settlers arrive at YaraYara Mars. Undergo 72 hours of isolation decompression for pathogen sweep, and receive their Welcome Package."
    },
    {
      stage: "04",
      title: "Colony Residency Period",
      location: "Assigned Habitat Dome",
      desc: "A required 3 Solar Years of local work assignment. Settlers are assigned a mentor (Mars Mentor Program) and a custom micro-apartment block."
    },
    {
      stage: "05",
      title: "Civic Community Service",
      location: "Integrated Sectors",
      desc: "Commitment to local assemblies, volunteering in carbon capture sweeps, or tutoring young pioneers. Establishes cultural integration and cooperation."
    },
    {
      stage: "06",
      title: "Citizen Naturalization Oath",
      location: "Charter Grand Hall",
      desc: "The candidate takes the oath to protect YaraYara's 5 Rights and ecological parameters, earning full voting blocks and public office eligibility."
    }
  ];

  const iconForClass = (name: string) => {
    if (name.includes("Specialist")) return <Dna className="w-5 h-5 text-amber-400" />;
    if (name.includes("Builder")) return <Hammer className="w-5 h-5 text-fuchsia-400" />;
    if (name.includes("Cultural")) return <Palette className="w-5 h-5 text-sky-400" />;
    if (name.includes("Family")) return <Heart className="w-5 h-5 text-emerald-400" />;
    return <Ship className="w-5 h-5 text-orange-400" />;
  };

  return (
    <div className="space-y-12 py-4 animate-fade-in" id="immigration-section-hub">
      {/* Narrative Section */}
      <div className="p-6 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-4">
        <span className="text-[10px] font-mono tracking-widest text-fuchsia-400 font-extrabold uppercase block">MARS ARRIVAL CENTER</span>
        <h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
          Pioneering Inclusion: Seamless Settlement Pipelines
        </h2>
        <p className="text-xs text-stone-300 leading-relaxed max-w-3xl">
          Elysium Planitia is an unforgiving desert. We do not view new settlers merely as carbon loads, but as indispensable assets. YaraYara Mars has designed an advanced immigration pipeline that balances technical requirements with social inclusion. By integrating newcomers with housing guarantees and direct mentoring from day one, we completely avoid the stratification common in historical Earth outposts.
        </p>
      </div>

      {/* Interactive Pathway Progress Bar */}
      <div className="space-y-4" id="citizenship-pathway-module">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-fuchsia-400" />
          <h3 className="text-lg font-bold text-white uppercase tracking-tight font-mono">The 3-Year Citizenship Pathway</h3>
        </div>
        <p className="text-xs text-stone-400 leading-relaxed max-w-xl">
          Earn full democratic voting weight. Select any stage on the dynamic pipeline timeline grid below:
        </p>

        {/* Visual Timeline Bar */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 pt-2" id="pathway-timeline-nodes">
          {pathwaySteps.map((step, idx) => {
            const isActive = activeStep === idx;
            const isFinished = activeStep > idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`text-left p-3.5 rounded-xl border transition-all duration-300 relative focus:outline-none flex flex-col justify-between h-28 cursor-pointer
                  ${isActive 
                    ? "bg-stone-900 border-fuchsia-400 shadow-[0_0_15px_rgba(232,121,249,0.12)]" 
                    : isFinished 
                    ? "bg-fuchsia-500/[0.02] border-fuchsia-500/20 text-stone-400" 
                    : "bg-stone-950/40 border-stone-850 hover:border-stone-800"
                  }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`text-[9px] font-mono font-black py-0.5 px-1.5 rounded
                    ${isActive 
                      ? "bg-fuchsia-400 text-stone-950" 
                      : isFinished 
                      ? "bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/10" 
                      : "bg-stone-900 text-stone-500"
                    }`}
                  >
                    STAGE {step.stage}
                  </span>
                  {isFinished && <span className="text-[7px] font-mono text-fuchsia-400 uppercase font-bold">COMPLETED</span>}
                  {isActive && <span className="text-[7px] font-mono text-amber-400 uppercase font-bold animate-pulse">ACTIVE STAGE</span>}
                </div>
                
                <p className={`text-[10px] font-bold leading-tight mt-2 ${isActive ? 'text-white' : 'text-stone-300'}`}>
                  {step.title}
                </p>
                <p className="text-[9px] font-mono text-stone-500 mt-1 uppercase tracking-tight">{step.location}</p>
              </button>
            );
          })}
        </div>

        {/* Expanded Timeline stage block readout */}
        <div className="p-5 rounded-2xl border border-stone-850 bg-stone-950/60 animate-fade-in" id="timeline-stage-reader">
          <span className="font-mono text-[9px] tracking-widest text-fuchsia-400 font-extrabold uppercase">DETAILED PROTOCOL LOG</span>
          <h4 className="text-md font-bold text-white mt-1">
            {pathwaySteps[activeStep].title} &mdash; <span className="text-stone-400 font-normal font-sans text-xs">{pathwaySteps[activeStep].location}</span>
          </h4>
          <p className="text-xs text-stone-300 mt-2.5 leading-relaxed">
            {pathwaySteps[activeStep].desc}
          </p>
        </div>
      </div>

      {/* Quotas & Classes donut representation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="quota-comparisons-grid">
        {/* SVG/CSS Custom Visual Donut Panel */}
        <div className="lg:col-span-4 p-5 rounded-2xl border border-stone-850 bg-stone-950/40 text-center flex flex-col justify-between select-none">
          <span className="font-mono text-[9px] text-stone-500 uppercase tracking-widest block mb-4">Quota Allocation Schema</span>
          
          <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
            {/* Custom SVG Donut representation */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 42 42">
              {/* Outer tracks */}
              <circle cx="21" cy="21" r="15.8" fill="transparent" stroke="rgba(249,115,22,0.02)" strokeWidth="3" />
              {/* Essential Specialists (40%: Dash 40, Offset 0) */}
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#fbbf24" strokeWidth="4" strokeDasharray="40 60" strokeDashoffset="0" />
              {/* Builders (30%: Dash 30, Offset -40) */}
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#e879f9" strokeWidth="4" strokeDasharray="30 70" strokeDashoffset="-40" />
              {/* Creatives (15%: Dash 15, Offset -70) */}
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#38bdf8" strokeWidth="4" strokeDasharray="15 85" strokeDashoffset="-70" />
              {/* Family (10%: Dash 10, Offset -85) */}
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#34d399" strokeWidth="4" strokeDasharray="10 90" strokeDashoffset="-85" />
              {/* Explorers (5%: Dash 5, Offset -95) */}
              <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#f97316" strokeWidth="4" strokeDasharray="5 95" strokeDashoffset="-95" />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-2xl font-bold text-white font-mono">100%</span>
              <span className="text-[8px] font-mono text-stone-500 uppercase tracking-wider">ANNUAL QUOTA</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-1.5 text-[8px] font-semibold tracking-wider text-stone-400 font-mono">
            <div className="flex flex-col items-center"><span className="w-2 h-2 rounded bg-amber-400 mb-1" />SPEC (40%)</div>
            <div className="flex flex-col items-center"><span className="w-2 h-2 rounded bg-fuchsia-400 mb-1" />OP (30%)</div>
            <div className="flex flex-col items-center"><span className="w-2 h-2 rounded bg-sky-400 mb-1" />CRE (15%)</div>
            <div className="flex flex-col items-center"><span className="w-2 h-2 rounded bg-emerald-400 mb-1" />FAM (10%)</div>
            <div className="flex flex-col items-center"><span className="w-2 h-2 rounded bg-orange-500 mb-1" />EXPL (5%)</div>
          </div>
        </div>

        {/* Categories Details Lists */}
        <div className="lg:col-span-8 space-y-3" id="quota-details-list">
          <span className="font-mono text-[10px] tracking-wider text-stone-500 uppercase font-black block">Immigration Quotas and Criteria</span>
          {categories.map((cat, idx) => (
            <div key={idx} className="p-4 border border-stone-850 bg-stone-900/10 rounded-xl space-y-2 relative" id={`imm-cat-${idx}`}>
              <div className="flex items-center gap-2.5">
                {iconForClass(cat.name)}
                <h4 className="text-xs font-bold text-white">{cat.name} 
                  <span className="ml-2 font-mono text-[10px] text-fuchsia-400 font-normal">({cat.percentage}% allocation)</span>
                </h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-[11px] text-stone-400 leading-tight">
                <p className="md:col-span-4"><strong className="text-stone-300">Roles:</strong> {cat.roles}</p>
                <div className="md:col-span-4 border-l border-stone-850 pl-3"><strong className="text-stone-300">Registry Criteria:</strong> {cat.criteria}</div>
                <div className="md:col-span-4 border-l border-stone-850 pl-3"><strong className="text-fuchsia-400">Cooperative Value:</strong> {cat.whyImportant}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* COMPARATIVE SYSTEM PANEL - RESIDENTS VS FULL CITIZENS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="immigrant-rights-comparison">
        <div className="p-5 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-3">
          <span className="font-mono text-[9px] text-fuchsia-400 font-black tracking-widest block uppercase">IMMEDIATE RESIDENT PRIVILEGES</span>
          <p className="text-xs text-stone-300 leading-relaxed">
            Upon successfully landing, even before earning naturalized citizenship, settlers are granted <strong>immediate baseline protections</strong>:
          </p>
          <div className="space-y-1.5 font-sans text-xs">
            <div className="flex items-center gap-2 font-bold text-white">✓ Guaranteed Pressurized Housing & Bio-Grub allocations.</div>
            <div className="flex items-center gap-2 font-bold text-white">✓ Universal healthcare access for cellular/adaptation shocks.</div>
            <div className="flex items-center gap-2 font-bold text-white">✓ Employment matches including local work rights.</div>
            <div className="flex items-center gap-2 font-bold text-stone-400">✗ Cannot vote in sovereign structural referenda.</div>
            <div className="flex items-center gap-2 font-bold text-stone-400">✗ Cannot rotate as General Coordinator.</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-4">
          <span className="font-mono text-[9px] text-orange-400 font-black tracking-widest block uppercase">SETTLEMENT INTEGRATION & ASSIST</span>
          <p className="text-xs text-stone-300 leading-relaxed">
            To make sure our pioneers adapt smoothly to Mars, we provide:
          </p>
          <div className="space-y-3 text-xs leading-relaxed">
            <p className="text-stone-300"><strong className="text-amber-400 uppercase font-mono text-[10px]">Welcome Suite Package:</strong> A starter pod container, micro-cooker, high-grade solar filter wear, and 500 planetary credits to get started.</p>
            <p className="text-stone-300"><strong className="text-sky-450 uppercase font-mono text-[10px]">Mars Mentor Program:</strong> Fresh arrivals are matched with 2-year veterans who offer counseling, help navigate localized recycling ports, and introduce them to neighborhood forums.</p>
            <p className="text-stone-300"><strong className="text-emerald-400 uppercase font-mono text-[10px]">Entrepreneurial Incentives:</strong> First-year start-up tax breaks and free robotic kit vouchers to kickstart innovative neighborhood shops (e.g. coffee bars, tool shops).</p>
          </div>
        </div>
      </div>
    </div>
  );
}
