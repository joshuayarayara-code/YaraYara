import React, { useState } from "react";
import { 
  Briefcase, 
  Coins, 
  HelpCircle, 
  ShoppingBag, 
  TrendingUp, 
  ShieldAlert, 
  Sliders, 
  Cpu,
  BookmarkCheck
} from "lucide-react";

export default function EconomySection() {
  const [activeQuestion, setActiveQuestion] = useState<string>("what");

  const coreQuestions = [
    {
      id: "what",
      q: "What is produced?",
      ans: "Atmospheric gases, purified ice melt, basic standard carbohydrate proteins, sub-surface domes, modular space electronics, and vibrant cultural media.",
      mechanic: "Essentials are calculated annually based on colony growth projections; luxury items (gourmet pods, specialized apparel, gaming engines) are responsive to community demand."
    },
    {
      id: "how",
      q: "How is it produced?",
      ans: "By worker-owned cooperatives, fully circular recycling systems, automated drone arrays, and zero-carbon carbon capture processors.",
      mechanic: "Regulated by the Resource Stewardship Office to ensure zero resource leakage; dangerous ore mining tasks are entirely handled by automated crawlers."
    },
    {
      id: "who",
      q: "Who receives it?",
      ans: "Every resident receives clean air, water, core health treatment, and secure housing slots as basic rights; luxuries are purchased with credits on the marketplace.",
      mechanic: "Basic resources are allocated evenly via automatic registry blocks; luxury spending is governed by standard credit accounts."
    }
  ];

  return (
    <div className="space-y-12 py-4 animate-fade-in" id="economy-section-hub">
      {/* Introduction Card */}
      <div className="p-6 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-4">
        <span className="text-[10px] font-mono tracking-widest text-sky-400 font-extrabold uppercase block">ECONOMIC NEXUS</span>
        <h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
          A Balanced Market: The Mixed Cooperative Economy
        </h2>
        <p className="text-xs text-stone-300 leading-relaxed max-w-3xl">
          On Mars, absolute laissez-faire capitalism would be lethal—leaving air filtration systems in the hands of the highest bidder. However, state communism crushes the creativity and individual incentives required to solve unpredictable planetary problems. YaraYara Mars bridges both via a <strong>Mixed Cooperative Market Economy</strong>.
        </p>
      </div>

      {/* THREE FUNDAMENTAL ECONOMIC QUESTIONS */}
      <div className="space-y-4" id="fundamental-economic-questions-selector">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-sky-400" />
          <h3 className="text-lg font-bold text-white uppercase tracking-tight font-mono">The Three Core Economic Questions</h3>
        </div>
        <p className="text-xs text-stone-400 leading-relaxed max-w-xl">
          Every human civilization must answer these baseline queries. Click each question to view how YaraYara manages these questions under Mars constraints:
        </p>

        {/* Question selectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2" id="economic-questions-deck">
          {coreQuestions.map((cq) => (
            <button
              key={cq.id}
              onClick={() => setActiveQuestion(cq.id)}
              className={`text-left p-5 rounded-2xl border transition-all duration-300 relative focus:outline-none flex flex-col justify-between h-36 cursor-pointer
                ${activeQuestion === cq.id 
                  ? "bg-stone-905 border-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.12)]" 
                  : "bg-transparent border-stone-850 hover:border-stone-800"
                }`}
              id={`econ-q-${cq.id}`}
            >
              <div className="flex items-center justify-between w-full">
                <span className={`text-[9px] font-mono font-black py-0.5 px-2 rounded
                  ${activeQuestion === cq.id ? "bg-sky-400 text-stone-950" : "bg-stone-900 text-stone-500"}`}
                >
                  QUESTION
                </span>
                <HelpCircle className={`w-4 h-4 ${activeQuestion === cq.id ? "text-sky-450 animate-pulse" : "text-stone-600"}`} />
              </div>
              <p className={`text-sm font-extrabold leading-tight ${activeQuestion === cq.id ? 'text-white' : 'text-stone-300'}`}>
                {cq.q}
              </p>
              <span className="text-[10px] text-stone-500 font-mono">YARA MODEL CODIFIED</span>
            </button>
          ))}
        </div>

        {/* Content Viewer */}
        {(() => {
          const activeQ = coreQuestions.find(q => q.id === activeQuestion) || coreQuestions[0];
          return (
            <div className="p-5 rounded-2xl border border-stone-850 bg-stone-950/65 animate-fade-in" id="economic-questions-content-box">
              <span className="font-mono text-[9px] tracking-widest text-sky-400 font-bold uppercase">ALIGNED MODEL RESPONSE</span>
              <h4 className="text-md font-bold text-white mt-1 leading-snug">{activeQ.q}</h4>
              <p className="text-xs text-stone-200 mt-2 leading-relaxed">
                <strong className="text-stone-400">Resolution:</strong> {activeQ.ans}
              </p>
              <p className="text-xs text-stone-400 mt-2.5 leading-relaxed border-t border-stone-900 pt-2.5">
                <strong className="text-sky-450 font-mono text-[10px] uppercase block mb-1">Operational Mechanism</strong>
                {activeQ.mechanic}
              </p>
            </div>
          );
        })()}
      </div>

      {/* PUBLIC VS PRIVATE DIVISION */}
      <div className="space-y-4" id="public-private-split-grid">
        <span className="font-mono text-[10px] tracking-wider text-stone-500 uppercase font-black block">Division of Public and Private Sectors</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Public lifelines */}
          <div className="p-6 rounded-2xl border border-dashed border-sky-500/20 bg-stone-900/10 space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-sky-400 animate-pulse" />
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Public Cooperatives (Lifelines)</h4>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed">
              These sectors regulate resource pools where commercial profit motives could directly compromise lives. Monopolization of these vital supplies is strictly forbidden:
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-stone-950 border border-stone-850 rounded-xl">
                <span className="font-mono text-[9px] text-sky-400 font-bold block">Atmospheric grids</span>
                <p className="text-stone-400 text-[10px] mt-0.5 leading-tight">Manages dome ventilation, carbon capture, oxygen production, and pressure.</p>
              </div>
              <div className="p-3 bg-stone-950 border border-stone-850 rounded-xl">
                <span className="font-mono text-[9px] text-sky-400 font-bold block">Water Allocations</span>
                <p className="text-stone-400 text-[10px] mt-0.5 leading-tight">Extracts polar ice layers, processes meltwater, conducts standard testing.</p>
              </div>
              <div className="p-3 bg-stone-950 border border-stone-850 rounded-xl col-span-2">
                <span className="font-mono text-[9px] text-sky-400 font-bold block">Consolidated Power Grid & Standard Housing Modules</span>
                <p className="text-stone-400 text-[10px] mt-0.5 leading-tight">Directs solar fields back into central thermal battery bays, ensuring pressurized residential pods stay standard and secure for all families.</p>
              </div>
            </div>
          </div>

          {/* Private Market */}
          <div className="p-6 rounded-2xl border border-dashed border-amber-500/20 bg-stone-900/10 space-y-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">The Vibrant Private Market</h4>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed">
              Private enterprise is highly celebrated and actively supported! Pioneers can launch individual or collective shops to provide creative and luxury items:
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-stone-950 border border-stone-850 rounded-xl">
                <span className="font-mono text-[9px] text-amber-400 font-bold block">Martian Cafes & Cuisine</span>
                <p className="text-stone-400 text-[10px] mt-0.5 leading-tight">Independent micro-hydro operators serve organic teas, custom crop cookies, and meals.</p>
              </div>
              <div className="p-3 bg-stone-950 border border-stone-850 rounded-xl">
                <span className="font-mono text-[9px] text-amber-400 font-bold block">Apparel & Hardware Tech</span>
                <p className="text-stone-400 text-[10px] mt-0.5 leading-tight">Designing stylish, localized pressure-gear, synthetic suits, or customized tools.</p>
              </div>
              <div className="p-3 bg-stone-950 border border-stone-850 rounded-xl col-span-2">
                <span className="font-mono text-[9px] text-amber-400 font-bold block">Software, Graphics & Performance</span>
                <p className="text-stone-400 text-[10px] mt-0.5 leading-tight">Develops digital modules for local communications networks, organizes dome spectacles, or conducts musical performances.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TAXATION AND SOCIAL INFRASTRUCTURE */}
      <div className="p-6 rounded-2xl border border-stone-850 bg-stone-950/40 grid grid-cols-1 md:grid-cols-12 gap-8 items-center" id="economy-taxes-bay">
        <div className="md:col-span-8 space-y-3">
          <span className="font-mono text-[10px] tracking-widest text-sky-400 font-bold uppercase">TAXATION LOGICS</span>
          <h4 className="text-lg font-bold text-white">How Progressive Taxes & Goods Fees Fund Our Civilization</h4>
          <p className="text-xs text-stone-300 leading-relaxed">
            YaraYara Mars utilizes a modest, highly transparent <strong>Progressive Income Tax system</strong> (ranging from 10% on baseline earnings to 25% on luxury-credit accumulators) combined with a small **Service Access Fee** on non-essential consumer activity. This directly finances our robust social safety nets:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-sans text-xs pt-1.5">
            <p className="text-stone-400"><strong className="text-sky-400 font-mono">[01]</strong> Universal Healthcare allocations including psychological decompression bays.</p>
            <p className="text-stone-450"><strong className="text-sky-400 font-mono">[02]</strong> Guaranteed pressurized apartments and water-filtration grids.</p>
            <p className="text-stone-400"><strong className="text-sky-400 font-mono">[03]</strong> Advanced Technical education grants and research scopes.</p>
            <p className="text-stone-450"><strong className="text-sky-400 font-mono">[04]</strong> Start-up loans and safety buffer funds for local entrepreneurs.</p>
          </div>
        </div>
        <div className="md:col-span-4 p-4 rounded-xl border border-stone-850 bg-stone-900 text-center space-y-1.5 font-mono text-[11px]" id="scarcity-intervention">
          <span className="text-orange-400 font-extrabold tracking-wide uppercase">RESOURCES IN CHECK</span>
          <p className="text-stone-400 leading-snug">
            Scarcity is managed under dynamic planning. During ice-shelf supply crunches, the <strong>Resource Stewardship Office</strong> executes automated rationing on non-essential water usage, combined with carbon-tax offsets.
          </p>
        </div>
      </div>

      {/* BALANCED STRUCTURAL SWOT ANALYSIS */}
      <div className="space-y-4" id="economy-balanced-analysis">
        <div className="flex items-center gap-2">
          <BookmarkCheck className="w-5 h-5 text-sky-450 font-bold" />
          <h3 className="text-md font-bold text-white uppercase tracking-tight font-mono">Socio-Economic Balanced Analysis</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" id="economy-swot-board">
          {/* Strengths (Pros) */}
          <div className="p-5 rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.01] space-y-3">
            <span className="font-mono text-[9px] text-emerald-400 font-black tracking-widest block uppercase">01 / STRENGTHS (PROS)</span>
            <p className="text-xs text-stone-200 leading-relaxed font-sans">
              <strong>Guaranteed Survival:</strong> Complete freedom from survival anxiety (oxygen, water, essential shelter) fosters immense resident loyalty and a robust psychological foundation.
            </p>
          </div>

          {/* Weaknesses (Cons) */}
          <div className="p-5 rounded-2xl border border-rose-500/10 bg-rose-500/[0.01] space-y-3">
            <span className="font-mono text-[9px] text-rose-400 font-black tracking-widest block uppercase">02 / WEAKNESSES (CONS)</span>
            <p className="text-xs text-stone-200 leading-relaxed font-sans">
              <strong>Complex Allocations:</strong> Balancing private credit motives with public resource stewardship limits is structurally tedious and demands constant transparency checks.
            </p>
          </div>

          {/* Challenges */}
          <div className="p-5 rounded-2xl border border-amber-500/10 bg-amber-500/[0.01] space-y-3">
            <span className="font-mono text-[9px] text-amber-500 font-black tracking-widest block uppercase">03 / CRITICAL CHALLENGES</span>
            <p className="text-xs text-stone-200 leading-relaxed font-sans">
              <strong>Environmental Shocks:</strong> Unforeseen physical storms or ice-well collapses could freeze luxury enterprise credits to prioritize core survival pools.
            </p>
          </div>

          {/* Opportunities */}
          <div className="p-5 rounded-2xl border border-sky-500/10 bg-sky-500/[0.01] space-y-3">
            <span className="font-mono text-[9px] text-sky-400 font-black tracking-widest block uppercase">04 / INTERACTIVE FUTURES</span>
            <p className="text-xs text-stone-200 leading-relaxed font-sans">
              <strong>Terraforming Trade:</strong> Expanding mineral logistics and groundwater scopes offers opportunities to transition from a survival baseline into a regional trade powerhouse.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
