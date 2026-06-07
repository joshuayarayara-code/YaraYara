import React, { useState } from "react";
import { 
  GitCommit, 
  Workflow, 
  UserSquare, 
  Vote, 
  CheckSquare, 
  Scale, 
  ShieldCheck, 
  ChevronRight,
  Sparkles
} from "lucide-react";

export default function GovernmentSection() {
  const [selectedBranch, setSelectedBranch] = useState<string>("executive");
  const [billStage, setBillStage] = useState<number>(0);
  const [customBill, setCustomBill] = useState({
    category: "Atmosphere",
    title: "Carbon Reclamation Act",
    author: "Resident Guild 4",
  });

  const lawSteps = [
    {
      step: "01",
      title: "Citizen Proposal",
      desc: "Any resident or guild registers a draft bill in the open Colony Forum. Promoted by a 1% constituent threshold."
    },
    {
      step: "02",
      title: "Council Consultation",
      desc: "The 21-member Delegate Council reviews scientific feasibility and analyzes resource impacts with technical advisors."
    },
    {
      step: "03",
      title: "Public Deliberation",
      desc: "A 10-day digital debate commences. Every citizen can post feedback, revisions, or suggest modifications."
    },
    {
      step: "04",
      title: "Harmony Alignment",
      desc: "The Harmony Tribunal verifies the bill does not infringe on the 5 Core Charter Rights before final voting."
    },
    {
      step: "05",
      title: "Colony-Wide Direct Vote",
      desc: "Major laws must receive a 60% supermajority in online voting; routine operational codes are ratified by the Council."
    }
  ];

  const branches = {
    executive: {
      name: "The General Coordinator",
      role: "A single rotating coordinator chosen from the Council of Delegates every 6 solar months. Avoids centralizing executive power.",
      strength: "Brings snacks list to conferences; rapid emergency crisis management.",
      checks: "Cannot dissolve the Delegate Council; decisions can be overturned by the Judicial branch."
    },
    legislative: {
      name: "Council of Delegates",
      role: "A 21-member constituent council elected annually from local dome sectors using ranked-choice ballots.",
      strength: "Formulates regulatory structures; monitors resource distribution.",
      checks: "All structural laws must pass a colony-wide direct public referendum, ensuring public accountability."
    },
    judicial: {
      name: "The Harmony Tribunal",
      role: "A bench of 3 independent Harmony Judges appointed by standard sector pools based on mediation expertise.",
      strength: "Interprets charter rights; conducts restorative circle assignments.",
      checks: "Decisions must align strictly with the constitutionally codified Colony Charter; delegates can impeach for misconduct."
    }
  };

  const politicalGroups = [
    {
      party: "Tech Commons League",
      focus: "Open-source robotics, terraforming research, highautomation infrastructure, expansion.",
      weight: "34% representation"
    },
    {
      party: "Green Habitat Alliance",
      focus: "Absolute environmental parameters, bio-dome preservation, carbon caps, safety margins.",
      weight: "28% representation"
    },
    {
      party: "Cooperative Workers Syndicate",
      focus: "Fair labor shifts, equalized wellness credits, small-business startup aid, mentoring matches.",
      weight: "38% representation"
    }
  ];

  return (
    <div className="space-y-12 py-4 animate-fade-in" id="government-section-hub">
      {/* Overview Card */}
      <div className="p-6 lg:p-8 rounded-2xl border border-orange-500/10 backdrop-blur-md bg-stone-900/35 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-3xl" />
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <span className="text-[10px] font-mono tracking-widest text-orange-400 font-extrabold uppercase">GOVERNMENT DOME</span>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-white leading-tight">
              Utopian Participatory Republic
            </h2>
            <p className="text-xs text-stone-300 leading-relaxed">
              YaraYara Mars rejects the heavy-handed bureaucratic gridlock of pre-space nations. We operate as a <strong>Utopian Participatory Republic</strong>—a civic architecture merging town-hall proximity with modern decentralization. In our colony, professional representatives exist to manage technical systems, but major legislative power is held by the residents.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs font-mono text-stone-400">
                <CheckSquare className="w-4 h-4 text-orange-500" />
                <span>Supermajority Ratification</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-stone-400">
                <CheckSquare className="w-4 h-4 text-orange-500" />
                <span>Rotating Term Limits</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-stone-400">
                <CheckSquare className="w-4 h-4 text-orange-500" />
                <span>Expert Advisors (Senate Replacement)</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-4 p-4 rounded-xl border border-stone-800 bg-stone-950/60 text-center font-mono space-y-2">
            <span className="text-[10px] text-stone-500 uppercase tracking-widest">PRO-CON METRICS</span>
            <div className="space-y-1 text-left text-[11px] leading-tight">
              <p className="text-emerald-400 font-bold">&bull; PRO: Zero lobby influence; extreme community trust; rapid adaptation.</p>
              <div className="h-0.5 bg-stone-900 my-2" />
              <p className="text-amber-500 font-bold">&bull; CON: Demands high citizen attention; potential for regional demagoguery (mitigated by code-ethics checks).</p>
            </div>
          </div>
        </div>
      </div>

      {/* INTERACTIVE BILL FORGE - Flowchart in Action */}
      <div className="space-y-4" id="interactive-bill-forge">
        <div className="flex items-center gap-2">
          <Workflow className="w-5 h-5 text-orange-400" />
          <h3 className="text-lg font-bold text-white uppercase tracking-tight font-mono">Legislative Flow & Law Forge</h3>
        </div>
        <p className="text-xs text-stone-400 leading-relaxed max-w-xl">
          Track a proposal's journey. Click the steps to forge a custom colony law through our participatory review process!
        </p>

        <div className="backdrop-blur-sm bg-stone-950/40 border border-stone-850 rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Bill Customizer Slider Side */}
          <div className="lg:col-span-5 space-y-4 border border-stone-850 bg-stone-900/25 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-white font-mono uppercase tracking-wider">CIVIC BILL CONSTRUCT</span>
            </div>
            
            <div className="space-y-2 text-xs">
              <label className="block text-stone-400 font-medium">Regulatory Sector</label>
              <select 
                value={customBill.category}
                onChange={(e) => setCustomBill({ ...customBill, category: e.target.value })}
                className="w-full bg-stone-950 border border-stone-800 text-stone-200 rounded-xl px-3 py-2 focus:outline-none focus:border-orange-500/50"
              >
                <option value="Atmosphere">Atmospheric Allocation Protection</option>
                <option value="Water">Aquifer Filtration Stewardship</option>
                <option value="Labor">Robotic Shift Safety Cap</option>
                <option value="Education">Sub-Orbital Technical Training Grants</option>
              </select>
            </div>

            <div className="space-y-2 text-xs">
              <label className="block text-stone-400 font-medium">Bill Descriptor Title</label>
              <input 
                type="text"
                value={customBill.title}
                onChange={(e) => setCustomBill({ ...customBill, title: e.target.value })}
                className="w-full bg-stone-950 border border-stone-800 text-stone-200 rounded-xl px-3 py-2 focus:outline-none focus:border-orange-500/50"
              />
            </div>

            <div className="space-y-2 text-xs">
              <label className="block text-stone-400 font-medium font-mono">Sponsoring Resident Guild</label>
              <input 
                type="text"
                value={customBill.author}
                onChange={(e) => setCustomBill({ ...customBill, author: e.target.value })}
                className="w-full bg-stone-950 border border-stone-800 text-stone-200 rounded-xl px-3 py-2 font-mono text-[11px] focus:outline-none focus:border-orange-500/50"
              />
            </div>

            <div className="bg-stone-950 p-3.5 rounded-lg border border-stone-850 font-mono text-[11px] space-y-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-8 h-8 bg-amber-500/5 rotate-45 transform"></div>
              <p className="text-orange-400 font-black uppercase tracking-wider">PROJECTED BILL REGISTRY</p>
              <p className="text-[10px] text-stone-400">ID: Y-L{(customBill.category.length + customBill.title.length + 10)}</p>
              <p className="text-white mt-1">Section: {customBill.category}</p>
              <p className="text-white font-serif italic text-xs mt-1">"Implementing rules for {customBill.title} on behalf of {customBill.author}."</p>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setBillStage(0)}
                className="flex-1 py-2 px-3 bg-stone-950 border border-stone-800 hover:border-stone-700 text-stone-300 rounded-lg text-[10px] font-mono tracking-widest uppercase transition-all"
              >
                RESET FORGE
              </button>
              <button
                onClick={() => setBillStage(prev => Math.min(lawSteps.length - 1, prev + 1))}
                className="flex-1 py-2 px-3 bg-amber-500 text-stone-950 hover:bg-orange-500 rounded-lg text-[10px] font-bold tracking-widest uppercase transition-all"
              >
                {billStage === lawSteps.length - 1 ? "FORGE COMPLETED!" : "ADVANCE STAGE"}
              </button>
            </div>
          </div>

          {/* Law Steps Process Blueprint Side */}
          <div className="lg:col-span-7 space-y-4 w-full">
            <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase font-black block">LEGISLATIVE STEPS PATHWAY</span>
            
            <div className="space-y-2 w-full">
              {lawSteps.map((step, idx) => {
                const isActive = billStage === idx;
                const isPassed = billStage > idx;

                return (
                  <button
                    key={idx}
                    onClick={() => setBillStage(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 relative flex items-start gap-4 focus:outline-none group
                      ${isActive 
                        ? "bg-stone-900 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.08)]" 
                        : isPassed 
                        ? "bg-orange-500/[0.02] border-orange-500/20 text-stone-400" 
                        : "bg-transparent border-stone-850 hover:border-stone-800"
                      }`}
                  >
                    <span className={`font-mono font-black text-xs px-2.5 py-1 rounded-md border-b-2
                      ${isActive 
                        ? "bg-amber-500 text-stone-950 border-amber-600" 
                        : isPassed 
                        ? "bg-orange-500/20 text-orange-400 border-orange-500/40" 
                        : "bg-stone-900 text-stone-600 border-stone-800"
                      }`}
                    >
                      {step.step}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5">
                        <h4 className={`text-xs font-bold ${isActive ? 'text-white' : 'text-stone-300'}`}>{step.title}</h4>
                        {isPassed && <span className="text-[8px] font-mono text-orange-500 tracking-widest uppercase font-bold">PASSED</span>}
                        {isActive && <span className="text-[8px] font-mono text-amber-400 tracking-widest uppercase font-bold animate-pulse">UNDER REVIEW</span>}
                      </div>
                      {isActive && (
                        <p className="text-[11px] text-stone-400 leading-relaxed mt-1.5 animate-fade-in">
                          {step.desc}
                        </p>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-stone-600 self-center opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* BRACHES OF GOVERNMENT & CHECKS AND BALANCES */}
      <div className="space-y-6" id="checks-and-balances-portal">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-orange-400" />
          <h3 className="text-lg font-bold text-white uppercase tracking-tight font-mono">Governing Branches & Structural Checks</h3>
        </div>

        {/* Tab Buttons */}
        <div className="flex gap-2 border-b border-stone-850 pb-px" id="branch-nav-tabs">
          {Object.keys(branches).map((branchKey) => (
            <button
              key={branchKey}
              onClick={() => setSelectedBranch(branchKey)}
              className={`pb-2.5 px-4 font-mono text-xs tracking-wider font-extrabold uppercase transition-all duration-300 relative
                ${selectedBranch === branchKey 
                  ? "text-orange-400" 
                  : "text-stone-500 hover:text-stone-300"
                }`}
            >
              {branchKey.toUpperCase()}
              {selectedBranch === branchKey && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-amber-500 to-orange-500" />
              )}
            </button>
          ))}
        </div>

        {/* Selected Branch Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2 animate-fade-in">
          {/* Detailed Role Grid */}
          <div className="lg:col-span-8 p-6 rounded-2xl border border-stone-850 bg-stone-900/10 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="font-mono text-[9px] tracking-widest text-orange-400 uppercase font-black">ROLE & SPECS</span>
              <h4 className="text-xl font-extrabold text-white">
                {branches[selectedBranch as keyof typeof branches].name}
              </h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                {branches[selectedBranch as keyof typeof branches].role}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pt-4 border-t border-stone-850/60 font-mono">
              <div className="space-y-1">
                <span className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">PRIMARY FUNCTION</span>
                <p className="text-xs text-stone-300 font-sans leading-relaxed">
                  {branches[selectedBranch as keyof typeof branches].strength}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-orange-500 font-bold uppercase tracking-wider">CONSTITUTIONAL CHECKS</span>
                <p className="text-xs text-stone-300 font-sans leading-relaxed">
                  {branches[selectedBranch as keyof typeof branches].checks}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive diagram box explaining check-flows */}
          <div className="lg:col-span-4 p-5 rounded-2xl border border-stone-850 bg-stone-950/60 flex flex-col justify-between">
            <span className="font-mono text-[9px] tracking-widest text-stone-500 uppercase font-bold block">INTER-BRANCH CHECKS DIAGRAM</span>
            
            {/* Visual representation of limits */}
            <div className="space-y-4 my-6 font-mono text-[10px]">
              <div className="p-3 bg-stone-900 border border-stone-850 rounded-xl relative">
                <span className="text-orange-400 font-bold uppercase">Executive limit:</span>
                <p className="text-stone-400 text-[9px] mt-0.5">Coordinator cannot veto laws or adjust currency systems autonomously.</p>
                <div className="absolute right-2 top-2 w-1.5 h-1.5 rounded-full bg-orange-500"></div>
              </div>
              <div className="p-3 bg-stone-900 border border-stone-850 rounded-xl relative">
                <span className="text-amber-500 font-bold uppercase">Legislative limit:</span>
                <p className="text-stone-400 text-[9px] mt-0.5">21-Delegates Council has budgets frozen if transparency targets are missed.</p>
                <div className="absolute right-2 top-2 w-1.5 h-1.5 rounded-full bg-amber-500"></div>
              </div>
              <div className="p-3 bg-stone-900 border border-stone-850 rounded-xl relative">
                <span className="text-emerald-500 font-bold uppercase">Judicial limit:</span>
                <p className="text-stone-400 text-[9px] mt-0.5">3 Harmony Judges are bound strictly to the physical text of our 5 rights.</p>
                <div className="absolute right-2 top-2 w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
              </div>
            </div>

            <div className="p-3.5 bg-orange-500/5 rounded-xl border border-orange-500/10">
              <p className="text-[10px] text-stone-400 font-sans leading-relaxed">
                <strong>Why this exists:</strong> Pre-Martian government models routinely accumulated power as agencies expanded. Here, rotating and direct public votes prevent any elite assembly from consolidating long-term authority.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ADDITIONAL SEGMENTS: ELECTIONS AND CO-HABITATION PARTICIPATION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="elections-and-participation-portal">
        <div className="p-6 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-4">
          <div className="flex items-center gap-2">
            <Vote className="w-5 h-5 text-amber-400" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Elections & Expert Advice</h4>
          </div>
          <p className="text-xs text-stone-300 leading-relaxed">
            Elections use **ranked-choice ballots** to select individual delegates, encouraging coalitions over polarized debates. There are no safe partisan districts; everyone campaigns at the community level.
          </p>
          <div className="p-4 rounded-xl bg-stone-950 border border-stone-850 space-y-2">
            <span className="text-[9px] font-mono text-orange-400 font-bold block">EXPERTS AS SENATORS REPLACEMENT</span>
            <p className="text-[11px] text-stone-400 leading-relaxed">
              We completely replaced the historical 'Senate' concept with a small, 7-member <strong>Advisory Assembly of Experts</strong>. Appointed for non-renewable 18-month terms, these engineers, physicians, and carbon specialists write impact advisories for all resource-related policies.
            </p>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-4">
          <div className="flex items-center gap-2">
            <UserSquare className="w-5 h-5 text-sky-400" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Parties, Media & Lobby Rules</h4>
          </div>
          <p className="text-xs text-stone-300 leading-relaxed">
            Political activity operates with full public exposure to protect our direct participatory ecosystem:
          </p>
          <div className="space-y-2 font-sans text-xs">
            <div className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1 flex-shrink-0"></span>
              <p className="text-stone-300"><strong>Political Parties:</strong> Exist only as active issue guilds (e.g., Green Alliance or Tech Commons) with zero institutional funding.</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1 flex-shrink-0"></span>
              <p className="text-stone-300"><strong>Free, Accountable Media:</strong> Datalinks are completely free, but media networks must publish public correction notes containing all source logs.</p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1 flex-shrink-0"></span>
              <p className="text-stone-300"><strong>Lobby Restrictions:</strong> Commercial groups cannot bribe, fund, or privately consult delegates. Meeting notes are logged inside our transparency server.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
