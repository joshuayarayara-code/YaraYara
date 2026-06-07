import React, { useState } from "react";
import { 
  ShoppingCart, 
  Sparkles, 
  TrendingUp, 
  Megaphone, 
  Gavel, 
  Trash2, 
  Info,
  ChevronDown,
  Smile
} from "lucide-react";
import { AdCampaign } from "../types";

export default function ConsumerismSection() {
  const [activeAd, setActiveAd] = useState<string>("habitat");

  const ads: AdCampaign[] = [
    {
      id: "habitat",
      type: "Product",
      title: "Join thousands who've made Mars home!",
      visual: "Visual: Smiling families relaxing in brightly lit, cozy, well-furnished modular habitat domes adorned with local hydroponic plants.",
      productName: "Habitat Starter Kit",
      technique: "Bandwagon + Practical Benefit",
      strategy: "Suggests immediate popularity ('thousands') to invoke a fear of missing out and establish social conformity. Pairs it with direct practical benefits (easy modular design, zero-leak certification, automatic standard adapter links).",
      marketingTheory: "By appealing to the biological desire for standard shelter and social belonging, the ad reassures fresh pioneers that the kit is the highly trusted, default setup choice for adapting smoothly to new planet conditions."
    },
    {
      id: "mentor",
      type: "Service",
      title: "From Nervous Newcomer to Confident Colonist — Thanks to My Mentor!",
      visual: "Visual: A highly relaxed mentee sharing a warm cup of organic nutrient tea with her smiling veteran mentor in a glowing cozy community bio-lounge.",
      productName: "Mars Mentor Program",
      technique: "Personal Testimonial + Emotional Appeal",
      strategy: "Relies on a high-trust individual perspective (the testimonial) to dissolve skepticism. Leverages the deep emotional anxiety of moving across interplanetary voids, presenting comfort, safety, and friendship.",
      marketingTheory: "This addresses the psychological baseline of safety and community belonging (Maslow's Hierarchy of Needs). It transforms a potentially terrifying relocation process into a supported, community-focused experience."
    }
  ];

  return (
    <div className="space-y-12 py-4 animate-fade-in" id="consumerism-section-hub">
      {/* Intro Heading */}
      <div className="p-6 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-4">
        <span className="text-[10px] font-mono tracking-widest text-amber-500 font-extrabold uppercase block">MARKETPLACE DISTRICT</span>
        <h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
          Mindful Spending: Responsible Consumerism in a Closed Habitat
        </h2>
        <p className="text-xs text-stone-300 leading-relaxed max-w-3xl">
          On YaraYara Mars, consumerism is not a race for endless accumulation. Every plastic wrapper, discarded tool, or wasted device compromises our planet's carbon cycle. In this section, we explore how our sustainable marketplace thrives, examine marketing methods utilized to welcome immigrants, and outline the rigorous laws protecting workers and resources.
        </p>
      </div>

      {/* FEATURED ADVERTISEMENTS WITH MARKETING BREAKDOWNS */}
      <div className="space-y-4" id="marketing-analysis-terminal">
        <div className="flex items-center gap-2">
          <Megaphone className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-bold text-white uppercase tracking-tight font-mono">Marketplace Featured Advertisements</h3>
        </div>
        <p className="text-xs text-stone-400 leading-relaxed max-w-xl">
          Corporate entities publish advertisements in our domes. Click the marketing campaigns below to decode the psychological appeals and techniques taught in standard social sciences:
        </p>

        {/* Ad chooser tabs */}
        <div className="flex gap-2.5 border-b border-stone-850 pb-px" id="ad-selector-tabs">
          <button
            onClick={() => setActiveAd("habitat")}
            className={`pb-2 px-3 font-mono text-xs font-bold uppercase transition-all duration-300 relative
              ${activeAd === "habitat" ? "text-amber-400 font-black" : "text-stone-500 hover:text-stone-300"}`}
          >
            01 / Habitat Starter Kit
            {activeAd === "habitat" && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-500" />}
          </button>
          <button
            onClick={() => setActiveAd("mentor")}
            className={`pb-2 px-3 font-mono text-xs font-bold uppercase transition-all duration-300 relative
              ${activeAd === "mentor" ? "text-amber-400 font-black" : "text-stone-500 hover:text-stone-300"}`}
          >
            02 / Mars Mentor Program
            {activeAd === "mentor" && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-500" />}
          </button>
        </div>

        {/* Selected Ad Block Visual Rendering */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 items-stretch animate-fade-in" id="ad-details-layout">
          {/* Holographic Advertisement Box */}
          <div className="lg:col-span-6 p-6 rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/[0.02] to-orange-500/[0.04] relative overflow-hidden flex flex-col justify-between" id="holo-ad-box">
            {/* Mesh decor */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.05),transparent_60%)] pointer-events-none" />
            
            <div className="space-y-4 relative z-10">
              <span className="font-mono text-[9px] tracking-widest text-amber-500 font-bold uppercase block px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 max-w-max">
                DOME GRAPHICAL SPOTLIGHT
              </span>
              <h4 className="text-xl font-extrabold text-white leading-tight">
                "{ads.find(a => a.id === activeAd)?.title}"
              </h4>
              <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-850 font-sans italic text-stone-300 text-xs text-center border-l-2 border-l-amber-500">
                {ads.find(a => a.id === activeAd)?.visual}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-stone-900 font-mono text-[10px] space-y-1 relative z-10 uppercase tracking-wide">
              <p className="text-stone-500">Target Product: <span className="text-white font-bold font-sans">{ads.find(a => a.id === activeAd)?.productName}</span></p>
              <p className="text-stone-500">Core Technique: <span className="text-amber-400 font-bold">{ads.find(a => a.id === activeAd)?.technique}</span></p>
            </div>
          </div>

          {/* Social Science Breakdown Panels */}
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between" id="marketing-analysis-box">
            <div className="p-5 rounded-2xl border border-stone-850 bg-stone-950/60 space-y-4 h-full">
              <div className="flex items-center gap-1.5 text-stone-400 font-mono text-[10px] uppercase">
                <Smile className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Analytic Marketing Strategy DECODER</span>
              </div>
              
              <div className="space-y-3">
                <div className="space-y-1">
                  <span className="font-mono text-[9px] text-stone-500 uppercase font-black">Strategy Implementation</span>
                  <p className="text-xs text-stone-200 leading-relaxed">
                    {ads.find(a => a.id === activeAd)?.strategy}
                  </p>
                </div>
                
                <div className="space-y-1.5 border-t border-stone-900 pt-3">
                  <span className="font-mono text-[9px] text-amber-400 uppercase font-black block">Class Integration Theory</span>
                  <p className="text-xs text-stone-300 leading-relaxed font-sans">
                    {ads.find(a => a.id === activeAd)?.marketingTheory}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* GOVERNMENT REGULATORY NETS */}
      <div className="space-y-6" id="consumerism-regulations-portal">
        <div className="flex items-center gap-2">
          <Gavel className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-bold text-white uppercase tracking-tight font-mono">Government Control & Employee Protections</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
          {/* Environmental Stewardship Laws */}
          <div className="p-6 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-4 flex flex-col justify-between" id="env-stewardship-laws-card">
            <div className="space-y-3">
              <span className="font-mono text-[9px] text-emerald-400 font-bold block uppercase tracking-wider">ENVIRONMENTAL STEWARDSHIP LAWS</span>
              <p className="text-xs text-stone-300 leading-relaxed">
                Businesses operation on YaraYara Mars is strictly regulated. High carbon or energy resource footprints automatically trigger containment taxes, and companies must respect core circular parameters:
              </p>
              <div className="space-y-2 font-sans text-xs">
                <div className="flex flex-col p-2.5 bg-stone-950 border border-stone-850 rounded-xl">
                  <span className="font-mono text-[9px] text-stone-500 uppercase font-bold">Low-Waste Packaging Mandates</span>
                  <p className="text-[11px] text-stone-400 mt-0.5 leading-snug">Cardboard or single-use plastics are strictly prohibited. Deliveries utilize standard modular multi-use carbon canisters.</p>
                </div>
                <div className="flex flex-col p-2.5 bg-stone-950 border border-stone-850 rounded-xl">
                  <span className="font-mono text-[9px] text-stone-500 uppercase font-bold">100% Core Material Recycling</span>
                  <p className="text-[11px] text-stone-400 mt-0.5 leading-snug">Every hardware component or structural material is logged in the colony ledger and must be returned for reclamation.</p>
                </div>
              </div>
            </div>
            
            <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 text-[10px] text-stone-400 leading-relaxed flex items-start gap-2">
              <Trash2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              <span><strong>Why this exists:</strong> Our atmospheric and physical safety is fragile. Letting corporations accumulate non-recyclable landfills on the plains would threaten biological survival.</span>
            </div>
          </div>

          {/* Worker protections */}
          <div className="p-6 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-4 flex flex-col justify-between" id="worker-protections-card">
            <div className="space-y-3">
              <span className="font-mono text-[9px] text-orange-400 font-bold block uppercase tracking-wider">WORKER SAFEGUARDS & UNION RULES</span>
              <p className="text-xs text-stone-300 leading-relaxed">
                We safeguard human labor and prevent the exploitation of engineers, miners, and farmworkers:
              </p>
              <div className="space-y-1.5 font-sans text-xs leading-relaxed text-stone-350">
                <p><strong>&bull; Safe-Shift Protections:</strong> Limit pressurized shifts to 6 cumulative hours to prevent cosmic radiation fatigue.</p>
                <div className="h-px bg-stone-900" />
                <p><strong>&bull; Radiation Hazard Compensation:</strong> Out-dome exploration and vacuum tunnel tasks are rewarded with double credits.</p>
                <div className="h-px bg-stone-900" />
                <p><strong>&bull; The Worker Ombudsperson:</strong> An independent community referee office. Mediates and settles labor conflicts, audits corporation ledgers, and guarantees safe working buffers.</p>
              </div>
            </div>

            <div className="p-3.5 bg-orange-500/5 rounded-xl border border-orange-500/10 text-[10px] text-stone-400 leading-relaxed">
              <strong>Employee baseline:</strong> Worker safety is standard life safety. A fatigued technician operating an airlock or pressure scoop can lead to immediate biological decompression.
            </div>
          </div>
        </div>
      </div>

      {/* MINDFUL CONSUMERISM PRACTICES */}
      <div className="p-6 rounded-2xl border border-stone-850 bg-stone-950/40 space-y-4" id="responsible-consumerism-portal">
        <div className="flex items-center gap-2">
          <Info className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-bold text-white uppercase tracking-tight font-mono">Principles of Responsible Consumerism</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 font-sans text-xs text-stone-300">
          <div className="space-y-1.5">
            <span className="font-mono text-[9px] text-amber-500 block font-bold uppercase">Resource Sustainability</span>
            <p className="leading-relaxed">
              Every purchase decision is evaluated by weight and impact. Buying local dome hydroponics is heavily preferred over importing standard frozen Terran items.
            </p>
          </div>
          <div className="space-y-1.5 border-l border-stone-850 pl-6">
            <span className="font-mono text-[9px] text-amber-500 block font-bold uppercase">Ethical Sourcing Checks</span>
            <p className="leading-relaxed">
              Pioneers routinely audit brand records via community ledger tools to make sure small businesses pay fair trade wages and process materials ethically.
            </p>
          </div>
          <div className="space-y-1.5 border-l border-stone-850 pl-6">
            <span className="font-mono text-[9px] text-amber-500 block font-bold uppercase">Community-Driven Commerce</span>
            <p className="leading-relaxed">
              Sponsoring local resident workshops, coffee counters, and repair garages fosters organic social networks and supports independent craftsmanship.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
