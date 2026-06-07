import React, { useState } from "react";
import { 
  FileText, 
  Sparkles, 
  Wind, 
  MessageSquare, 
  Plane, 
  Home, 
  Globe2, 
  Layers,
  ChevronDown,
  Info 
} from "lucide-react";
import { ColonyRight } from "../types";

export default function RightsSection() {
  const [activeRight, setActiveRight] = useState<number>(1);

  const rightsData: ColonyRight[] = [
    {
      number: 1,
      title: "Right to Clean Air and Water",
      description: "Every resident is guaranteed standard volumetric allocations of medical-grade oxygen and clean mineralized water drawn from subterranean ice deposits.",
      purpose: "Secures biological survival in an atmosphere that is naturally lethal, preventing corporations from monetizing life itself.",
      advantages: [
        "Prevents monopolies on atmospheric supplies.",
        "Guarantees standard baseline survival conditions for every pioneer, regardless of income."
      ],
      limitations: [
        "Private usage of heavy oxygen (water parks, massive saunas) is heavily tax-penalized to protect collective reserves.",
        "System leakage requires immediate containment protocols, including local ration limits during emergencies."
      ],
      realWorldComparison: "Unlike Canada, where health laws guarantee access to municipal services but clean drinking water can undergo supply shortages (e.g. in remote Indigenous communities), YaraYara Mars treats life-support as an absolute, mechanically prioritized, constitutionally protected biological right."
    },
    {
      number: 2,
      title: "Freedom of Expression with Limits for Safety",
      description: "Pioneers have the right to speak, debate, research, publish, and express ideas without fear of government censorship.",
      purpose: "Encourages the creative engineering, scientific debate, and political action required to steer an experimental society.",
      advantages: [
        "Ensures transparency and lets citizens expose technical or social defects safely.",
        "Fosters a rich cultural scene of digital art, drama, and Martian philosophy."
      ],
      limitations: [
        "Strictly excludes statements that provoke panic, life-support sabotage, or hate speech toward minority language groups.",
        "Requires debates to follow verified colony community standards in general channels to prevent toxic disinformation."
      ],
      realWorldComparison: "This directly mirrors Section 2(b) of the Canadian Charter of Rights and Freedoms, but incorporates a higher standard of liability because false scientific information (like claiming an air-lock has failed) can induce deadly colony-wide stampedes in closed environments."
    },
    {
      number: 3,
      title: "Mobility with Environmental Stewardship",
      description: "Absolute freedom of transit between colony domes, recreational subterranean vaults, and shared habitats.",
      purpose: "Avoids long-term confinement claustrophobia and supports fluid community participation.",
      advantages: [
        "Settlers can seek work, social groups, or recreation across any sector of Elysium Planitia.",
        "Reduces stress and mental fatigue by ensuring open access to leisure dome modules."
      ],
      limitations: [
        "Venturing into the un-terraformed Martian outdoors requires certified pressure training, stewardship permits, and real-time GPS beacon logging.",
        "Quarantine buffers restrict travel if biological outbreaks occur in agricultural modules."
      ],
      realWorldComparison: "Similar to Section 6 of Canada's Charter (Mobility Rights), yet fundamentally tied to environmental duty. On Mars, moving implies carrying resource footprints; thus, transit requires cleaning and recycling tasks at destination dome terminals."
    },
    {
      number: 4,
      title: "Right to Secure Housing and Healthcare",
      description: "Constitutional guarantee of a pressurized habitat slot and top-tier cellular and psychological therapy.",
      purpose: "Locks in physical security, shielding residents from homelessness or crippling debt due to life-support requirements.",
      advantages: [
        "Eliminates standard unhoused populations.",
        "Provides dynamic mental care, addressing space-travel stress, homesickness for Earth, and dark-cycle fatigue."
      ],
      limitations: [
        "Individual apartments are standardized in size to conserve oxygen grids; luxury footprints require collective approval.",
        "Certain plastic surgeries or aesthetic biophysics are not prioritized within standard health allocations."
      ],
      realWorldComparison: "Canada provides universal healthcare via provincial codes (like OHIP), but secure shelter is not currently a protected constitutional right. YaraYara Mars combines both into a single life-protecting right, as housing and health are mechanically connected under Mars' atmospheric dome."
    },
    {
      number: 5,
      title: "Collective Cultural and Representative Rights",
      description: "Guarantees specific language preservation for cultural minorities and representation in government.",
      purpose: "Prevents a single large culture from homogenizing minority delegates, preserving multicultural origins.",
      advantages: [
        "Encourages minority language journals, global culinary preservation, and cultural celebrations.",
        "Establishes dedicated representative seats on the Council of Delegates."
      ],
      limitations: [
        "Balancing specific cultural exceptions with standard common codes sometimes requires exhaustive tribunal mediation."
      ],
      realWorldComparison: "Reflects Section 27 (Multicultural Heritage) and Section 23 (Minority Language Educational Rights) of Canada's Charter, but expands these rights significantly. On Mars, minority groups are legally granted seats on ruling committees to prevent assimilation."
    }
  ];

  const iconMap = (num: number) => {
    switch(num) {
      case 1: return <Wind className="w-5 h-5 text-emerald-400" />;
      case 2: return <MessageSquare className="w-5 h-5 text-amber-400" />;
      case 3: return <Plane className="w-5 h-5 text-cyan-400" />;
      case 4: return <Home className="w-5 h-5 text-fuchsia-400" />;
      case 5: return <Globe2 className="w-5 h-5 text-sky-400" />;
      default: return <FileText className="w-5 h-5 text-orange-400" />;
    }
  };

  return (
    <div className="space-y-12 py-4 animate-fade-in" id="rights-section-hub">
      {/* Narrative Intro */}
      <div className="p-6 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-4">
        <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-extrabold uppercase block">CHARTER HALL</span>
        <h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
          The YaraYara Colony Charter: A Constitutional Shield
        </h2>
        <p className="text-xs text-stone-300 leading-relaxed max-w-3xl">
          On Mars, rights are not merely conceptual philosophies—they are operational parameters defined inside our core life-support software. The YaraYara Charter is our highest legal document, inspired by the high standard of individual freedom in Canada's Charter of Rights and Freedoms, but restructured to meet the physics of a shared-dome ecosystem on an un-terraformed planet.
        </p>
        <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-xs text-stone-400 leading-relaxed">
          <strong>Why do rights exist?</strong> In our society, rights serve as the absolute boundary. They protect the individual from tyrannical collectives, while tying physical freedom with civic environmental responsibility. On Mars, failing your environmental duty directly compromises your neighbor's rights.
        </div>
      </div>

      {/* The 5 rights split pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="charter-interaction-grid">
        {/* Expanded detail box */}
        <div className="lg:col-span-8 space-y-6 order-2 lg:order-1" id="expanded-charter-detail">
          {(() => {
            const currentRight = rightsData.find(r => r.number === activeRight) || rightsData[0];
            return (
              <div className="p-6 rounded-2xl border border-emerald-500/20 backdrop-blur-md bg-stone-950/75 space-y-6 shadow-xl relative overflow-hidden animate-fade-in">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
                
                {/* Header */}
                <div className="flex items-center gap-4">
                  <span className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 inline-block shadow-inner">
                    {iconMap(currentRight.number)}
                  </span>
                  <div>
                    <span className="font-mono text-[9px] tracking-widest text-emerald-400 font-bold">CHARTER CODEX SECTION {currentRight.number}</span>
                    <h3 className="text-xl font-bold text-white">{currentRight.title}</h3>
                  </div>
                </div>

                <div className="h-px bg-gradient-to-r from-emerald-500/20 to-transparent" />

                {/* Description and Purpose */}
                <div className="space-y-4">
                  <div>
                    <span className="font-mono text-[9px] text-stone-500 block uppercase font-bold">Constitutional Right codified</span>
                    <p className="text-sm text-stone-200 leading-relaxed mt-1">{currentRight.description}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-stone-500 block uppercase font-bold">Socio-Survival Purpose</span>
                    <p className="text-xs text-stone-300 leading-relaxed mt-1 italic">"{currentRight.purpose}"</p>
                  </div>
                </div>

                {/* Advantages vs Limitations Split Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-emerald-500/[0.02] border border-emerald-500/10 space-y-2">
                    <span className="font-mono text-[9px] text-emerald-400 font-bold block uppercase tracking-wide">Advantages</span>
                    <ul className="space-y-1.5 text-[11px] text-stone-300 flex flex-col">
                      {currentRight.advantages.map((adv, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                          <span className="text-emerald-400 font-bold">&bull;</span>
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-orange-500/[0.02] border border-orange-500/10 space-y-2">
                    <span className="font-mono text-[9px] text-orange-400 font-bold block uppercase tracking-wide">Stewardship Limitations</span>
                    <ul className="space-y-1.5 text-[11px] text-stone-300 flex flex-col">
                      {currentRight.limitations.map((lim, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                          <span className="text-orange-400 font-bold">&bull;</span>
                          <span>{lim}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Canadian Comparison Card */}
                <div className="p-4 rounded-xl bg-stone-900 border border-stone-850 space-y-2">
                  <div className="flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-orange-400" />
                    <span className="font-mono text-[9px] text-orange-400 font-bold tracking-widest uppercase">Real-World Roots: Canadian Society Connection</span>
                  </div>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    {currentRight.realWorldComparison}
                  </p>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Vertical selector bar */}
        <div className="lg:col-span-4 space-y-2.5 order-1 lg:order-2" id="charter-selector-deck">
          <span className="font-mono text-[10px] tracking-wider text-stone-500 uppercase font-black block">SELECT CHARTER ACT</span>
          {rightsData.map((right) => (
            <button
              key={right.number}
              onClick={() => setActiveRight(right.number)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between focus:outline-none group
                ${activeRight === right.number 
                  ? "bg-stone-900 border-emerald-500/40 text-white shadow-[0_0_15px_rgba(16,185,129,0.06)]" 
                  : "bg-transparent border-stone-850 hover:border-stone-800 text-stone-400"
                }`}
            >
              <div className="flex items-center gap-3">
                <span className={`p-2 rounded-lg text-xs leading-none font-mono font-black border
                  ${activeRight === right.number 
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                    : "bg-stone-950 text-stone-600 border-stone-850 group-hover:text-stone-300"
                  }`}
                >
                  0{right.number}
                </span>
                <span className={`text-xs font-bold leading-tight ${activeRight === right.number ? 'text-white' : 'text-stone-400 group-hover:text-stone-300'}`}>
                  {right.title.split("with")[0]}
                </span>
              </div>
              <ChevronDown className={`w-4 h-4 text-stone-600 transition-transform duration-300 group-hover:text-stone-400 ${activeRight === right.number ? '-rotate-90 text-emerald-400' : ''}`} />
            </button>
          ))}
        </div>
      </div>

      {/* PROTECTED COMMUNITIES DECODER */}
      <div className="p-6 rounded-2xl border border-stone-850 bg-stone-950/40 space-y-4" id="protected-communities-portal">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-bold text-white uppercase tracking-tight font-mono">Protected Minority Communities</h3>
        </div>
        <p className="text-xs text-stone-300 leading-relaxed max-w-3xl">
          On YaraYara Mars, protecting minority populations is key to maintaining peace and preserving standard human heritage. We have developed rigorous constitutional safety valves to ensure minority groups remain protected:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 font-sans text-xs">
          <div className="p-4 border border-stone-850 bg-stone-900/20 rounded-xl space-y-2">
            <span className="font-mono text-[9px] text-emerald-400 block font-bold uppercase">Language Preservation</span>
            <p className="text-stone-300 leading-relaxed">
              Any linguistic group composing &gt;2% of the population receives full local translation infrastructure. In Elysium, warning logs, educational boards, and coordinate maps are bi-lingual.
            </p>
          </div>
          <div className="p-4 border border-stone-850 bg-stone-900/20 rounded-xl space-y-2">
            <span className="font-mono text-[9px] text-emerald-400 block font-bold uppercase">Cultural Sanctuaries</span>
            <p className="text-stone-300 leading-relaxed">
              We allocate closed structural sectors to accommodate specific cultural, secular, or heritage architectural modules, maintaining direct links with Earth-based roots.
            </p>
          </div>
          <div className="p-4 border border-stone-850 bg-stone-900/20 rounded-xl space-y-2">
            <span className="font-mono text-[9px] text-emerald-400 block font-bold uppercase">Representative Valves</span>
            <p className="text-stone-300 leading-relaxed">
              Constitutional codes guarantee that minority groups retain representative seats on the Council of Delegates, preventing dominant cultural clusters from running over minority assemblies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
