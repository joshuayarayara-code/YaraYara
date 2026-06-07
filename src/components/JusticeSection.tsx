import React, { useState } from "react";
import { 
  Scale, 
  Sparkles, 
  ShieldAlert, 
  Users, 
  HelpCircle, 
  FileText, 
  Newspaper, 
  Download, 
  CornerDownRight, 
  Award,
  BookOpen,
  CheckCircle,
  FileSignature,
  Maximize2,
  Minimize2,
  Terminal,
  Grid
} from "lucide-react";

// Types for case study presets
interface CasePreset {
  title: string;
  canadian: string;
  martian: string;
  vocab: string[];
}

export default function JusticeSection() {
  // Input fields for student case study
  const [canadianCase, setCanadianCase] = useState<string>(
    "Under Canada's Youth Criminal Justice Act (YCJA), a young person who vandalized community property undergoes a restorative conferencing circle with local indigenous elders, avoiding a permanent carceral record."
  );
  const [martianCase, setMartianCase] = useState<string>(
    "A junior hydroponics technician, suffering from dark-cycle circadian fatigue, repeatedly neglected pressure venting valves inside Sector 3, causing localized oxygen drops and triggering dome-wide alarms."
  );
  
  const [selectedVocab, setSelectedVocab] = useState<string[]>([
    "Rehabilitation", 
    "Restitution", 
    "Restorative Justice"
  ]);
  const [studentArticle, setStudentArticle] = useState<string>("");
  const [generationTriggered, setGenerationTriggered] = useState<boolean>(true); // Pre-generated
  
  // Custom theme option for the generated newspaper display
  const [newspaperTheme, setNewspaperTheme] = useState<"newsprint" | "hologram">("newsprint");
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  // Vocabulary words mapping with descriptive explanations
  const vocabWords = [
    { word: "Rehabilitation", desc: "The interactive restoration of an offender to safety-compatible civic duties through therapy and skill-retraining." },
    { word: "Restitution", desc: "Direct compensation or physical labor supplied by the offender to repair localized system damage." },
    { word: "Restorative Justice", desc: "A civic paradigm focused on repairing relationships with victims and domes rather than punitive isolation." },
    { word: "Recidivism", desc: "The statistical percentage rate of repeat offenses, significantly mitigated by YaraYara's support circles." },
    { word: "Public Safety Limits", desc: "Proportionate physical boundaries applied in atmospheric sectors to protect the broader collective life-support." },
    { word: "Peacemaking Circles", desc: "Traditional group mediations bringing neighbors, engineers, and mediators together to foster healing." },
    { word: "Social Cohesion", desc: "The strength of cooperative relationships and mutual safety bonds within high-stress closed habitats." }
  ];

  // Quick preset cases for educational exploration
  const casePresets: CasePreset[] = [
    {
      title: "Case study 01: Resource Failure & Negligence",
      canadian: "Under Canada's standard legal parameters, a mining company technician neglecting equipment safety checks gets fined or suspended under provincial codes without systemic rehabilitation.",
      martian: "A junior hydroponics technician, suffering from dark-cycle circadian fatigue, repeatedly neglected pressure venting valves inside Sector 3, causing localized oxygen drops and triggering dome-wide alarms.",
      vocab: ["Rehabilitation", "Restitution", "Peacemaking Circles"]
    },
    {
      title: "Case study 02: Underage Sector Entry",
      canadian: "Canada's Youth Criminal Justice Act (YCJA) places major barriers against conventional incarceration for non-violent youth, diverting them to community-based educational and monitoring programs.",
      martian: "A pioneer child entered the high-voltage atmospheric control grid in Sector 1 to retrieve a robotic pet, breaching biological quarantine doors and causing minor power brownouts.",
      vocab: ["Restorative Justice", "Recidivism", "Social Cohesion"]
    },
    {
      title: "Case study 03: Minor Material Scarcity Dispute",
      canadian: "Standard civil property disputes in terrestrial courts result in lengthy litigations, financial damages, or small claims judgements that frequently break long-term business partnerships.",
      martian: "Two local machine craft workers argued over priority allocation of recycled titanium bars. One individual hoarded the bars inside a personal modular container, halting life-support repairs.",
      vocab: ["Restitution", "Public Safety Limits", "Social Cohesion"]
    }
  ];

  const toggleVocab = (word: string) => {
    if (selectedVocab.includes(word)) {
      setSelectedVocab(selectedVocab.filter(w => w !== word));
    } else {
      setSelectedVocab([...selectedVocab, word]);
    }
  };

  const loadPreset = (preset: CasePreset) => {
    setCanadianCase(preset.canadian);
    setMartianCase(preset.martian);
    setSelectedVocab(preset.vocab);
    setGenerationTriggered(true);
  };

  const handleDownload = () => {
    const todayStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const content = `
========================================================================
             YARAYARA INTERPLANETARY OBSERVER (EST. 2081)
                     SOL SPECIAL PRINT ARCHIVE
========================================================================
Issue Reference: Volume IV, Sol 420-Y
Authentication: Harmony Academy Student Assignment
Date of Retrieval: ${todayStr}

[HEADLINE: THE DUAL ARCS OF COMMUNITY REINTEGRATION]
Sub-bulletin: Groundbreaking sociological comparison on planetary ethics

------------------------------------------------------------------------
PART I: CANADIAN CHARTER PARADIGM (Terrestrial Roots)
------------------------------------------------------------------------
Case Focus:
${canadianCase}

------------------------------------------------------------------------
PART II: YARAYARA STRUCTURAL ACTION (Martian Frontier)
------------------------------------------------------------------------
Incident Log:
${martianCase}

------------------------------------------------------------------------
PART III: INTERPLANETARY SOCIOLOGICAL INTEGRATION
------------------------------------------------------------------------
Key Terminology Selected:
${selectedVocab.map(v => ` - [${v}]: ${vocabWords.find(w => w.word === v)?.desc || ""}`).join("\n")}

Synthesis & Critical Analysis:
The contrast between terrestrial Canadian legal codes and YaraYara Mars' 
engineered restorative justice illustrates a fundamental cosmic shift. 

Earthly societies, with bountiful breathing space, often deploy punitive 
exclusionary sentences. On Mars, where every human resource maintains direct 
life-support pipelines, carceral isolation represents an existential threat 
to the collective safety. By prioritizing ${selectedVocab.includes("Rehabilitation") ? "REHABILITATION" : "rehabilitation"} and active ${selectedVocab.includes("Restitution") ? "RESTITUTION" : "restitution"}, YaraYara Mars avoids decaying skills. 

Using structured ${selectedVocab.includes("Peacemaking Circles") ? "PEACEMAKING CIRCLES" : "peacemaking circles"}, our citizens heal physical damage, support mental equilibrium under circadian fatigue, and ensure absolute public safety boundaries without compromising the colony's fragile atmospheric margins.

------------------------------------------------------------------------
STATUS: APPROVED & SUBMITTED TO THE HARMONY TRIBUNAL REGISTRY OFFICE
========================================================================
    `;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `YaraYara_Observer_Sol_420.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Check if a word is selected and should be highlighted
  const isHighlighted = (word: string) => selectedVocab.includes(word);

  // Highlighting wrapper in textual print
  const renderHighlight = (word: string, label: string) => {
    if (isHighlighted(word)) {
      return (
        <span 
          className={`px-1 py-0.5 rounded transition-all duration-300 font-bold outline-dashed outline-1 cursor-help
            ${newspaperTheme === "newsprint"
              ? "bg-red-100 text-red-900 outline-red-400 decoration-red-500"
              : "bg-amber-500/20 text-amber-300 outline-amber-500/50"
            }`}
          title={`Vocabulary concept: ${word}`}
        >
          {label}
        </span>
      );
    }
    return <span className="font-semibold">{label}</span>;
  };

  return (
    <div className="space-y-12 py-4 animate-fade-in text-stone-100" id="justice-section-hub">
      
      {/* Narrative Section Intro */}
      <div className="p-6 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-4">
        <span className="text-[10px] font-mono tracking-widest text-red-400 font-extrabold uppercase block">HARMONY TRIBUNAL</span>
        <h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
          Restoring Harmony: Rehabilitation Before Punishment
        </h2>
        <p className="text-xs text-stone-300 leading-relaxed max-w-3xl">
          On YaraYara Mars, locking residents in solitary cells is viewed as a systemic failure. Human capital is our most precious asset. If a trained technician, agricultural operator, or oxygen valve engineer commits an infraction, throwing them in standard confinement harms the survival margins of the entire colony. The <strong>Harmony Tribunal</strong> focuses on restorative reconciliation and thorough mental rehabilitation over retributive punishment.
        </p>
      </div>

      {/* THREE INTERACTIVE COLUMN SCHEMES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch" id="justice-rehab-split">
        
        {/* Crime Prevention card */}
        <div className="p-6 rounded-2xl border border-dashed border-red-500/10 bg-stone-950/40 space-y-4 flex flex-col justify-between" id="crime-prevention-card">
          <div className="space-y-3">
            <span className="font-mono text-[9px] text-red-400 font-bold block uppercase tracking-wider">CRIME PREVENTION PROTOCOLS</span>
            <p className="text-xs text-stone-300 leading-relaxed font-sans font-normal">
              Criminal behavior usually stems from systemic failure, mental fatigue, or deep-seated isolation. We neutralize infractions long before they manifest:
            </p>
            <div className="space-y-2 font-sans text-xs">
              <div className="p-3 bg-stone-900 border border-stone-850 rounded-xl">
                <span className="font-mono text-[9px] text-stone-500 uppercase font-black block">Bi-Weekly Sensory Decompression</span>
                <p className="text-[10px] text-stone-400 mt-0.5 leading-snug">Residents working in closed metal ducts receive high-lux lighting therapy and sensory audio sweeps in recreational parks.</p>
              </div>
              <div className="p-3 bg-stone-900 border border-stone-850 rounded-xl">
                <span className="font-mono text-[9px] text-stone-500 uppercase font-black block">Active Sector Mediation Circles</span>
                <p className="text-[10px] text-stone-400 mt-0.5 leading-snug">Neighborhood blocks are paired with certified mediators to resolve domestic or commercial disputes before friction escalates.</p>
              </div>
            </div>
          </div>
          
          <div className="p-3 bg-red-500/5 rounded-xl border border-red-500/10 font-mono text-[10px] text-stone-400">
            <strong>Prevention Goal:</strong> Maintains absolute stability index, keeping civilian surveillance indicators fully passive and decentralized.
          </div>
        </div>

        {/* Handling Offences card */}
        <div className="p-6 rounded-2xl border border-stone-850 bg-stone-900/10 space-y-4 flex flex-col justify-between" id="offences-consequences-card">
          <div className="space-y-3">
            <span className="font-mono text-[9px] text-red-500 font-bold block uppercase tracking-wider">RESPONSES TO ACTIVE OFFENCES</span>
            <p className="text-xs text-stone-300 leading-relaxed">
              When crimes occur, consequences are directly proportionate, balancing public safety limits with healing circles:
            </p>
            <div className="space-y-3 text-xs">
              <div className="border-l-2 border-l-amber-500 pl-3.5 space-y-1">
                <h5 className="font-bold text-white leading-tight">01 / Resource Hoarding & Scarcity Infractions</h5>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  If an individual hoards raw recycling blocks or tech supplies, their consequence focuses on **direct community restitution**. They perform targeted task blocks to restore standard materials to neighborhood reserves.
                </p>
              </div>
              <div className="border-l-2 border-l-red-500 pl-3.5 space-y-1">
                <h5 className="font-bold text-white leading-tight">02 / Sector-Critical Negligence</h5>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Compromising life-support mechanisms requires specialized containment. Safe boundaries are applied, isolating the pioneer gently in tech custody coupled with clinical circadian therapy and psychological care, leading to monitored reintegration.
                </p>
              </div>
            </div>
          </div>

          <div className="p-3 bg-red-500/5 rounded-xl border border-red-200/10 text-[10px] text-stone-400 font-sans leading-relaxed">
            <strong>Youth Legal Shield:</strong> Underage citizens are exempt from conventional tribunals. Our <strong>Youth Harmony Program</strong> centers peer restoration panels, dynamic guidance mentors, and academic mediation instead of record labels.
          </div>
        </div>
      </div>

      {/* CRITICISMS BOX */}
      <div className="p-6 rounded-2xl border border-stone-850 bg-stone-950/40 space-y-4 font-sans" id="justice-criticisms-box">
        <span className="font-mono text-[9px] text-stone-500 uppercase tracking-widest block font-bold">BALANCED CONTROVERSY MATRIX</span>
        <h4 className="text-sm font-bold text-white font-mono uppercase tracking-tight">Debating leniency on the Frontier</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 text-xs">
          <div className="p-4 rounded-xl bg-stone-900 border border-stone-850 space-y-1.5 border-t-red-500/20">
            <span className="text-red-400 font-bold uppercase tracking-wider font-mono text-[10px]">THE CRITICISM</span>
            <p className="text-stone-300 leading-relaxed italic">
              "Without traditional locks, prisons, and permanent records, malicious offenders might view YaraYara as soft, creating safety blind spots in critical life-support sectors."
            </p>
          </div>
          <div className="p-4 rounded-xl bg-stone-900 border border-stone-850 space-y-1.5 border-t-emerald-500/20">
            <span className="text-emerald-400 font-bold uppercase tracking-wider font-mono text-[10px]">THE RESPONSE</span>
            <p className="text-stone-300 leading-relaxed italic">
              "Isolation cells degrade mental stability and double recidivism rates. Extensive statistics confirm rehabilitation keeps specialist skills active, reduces relapse behavior, and builds a supportive social fabric."
            </p>
          </div>
        </div>
      </div>

      {/* WORKSPACE PRESETS AND CONTROLS */}
      <div className="space-y-4" id="student-presets-section">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-red-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-tight font-mono">STEP 1: Select or Customize Case Study Workspace</h3>
        </div>
        <p className="text-xs text-stone-400 leading-relaxed max-w-xl">
          Quickly populate standard situations by clicking an academic school file below, or type your own case parameters directly in the textboxes to analyze in real-time:
        </p>

        {/* Preset Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3" id="presets-container">
          {casePresets.map((preset, index) => (
            <button
              key={index}
              onClick={() => loadPreset(preset)}
              className="text-left p-3.5 rounded-xl border border-stone-850 bg-stone-950/60 hover:bg-stone-900/60 hover:border-red-500/30 transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-2 group"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[9px] font-mono font-bold text-red-400 uppercase tracking-wider group-hover:text-red-300">
                  FILE 00{index + 1}
                </span>
                <span className="text-[8px] font-mono text-stone-500 group-hover:text-stone-400">LOAD SCHEMA &rarr;</span>
              </div>
              <h4 className="text-xs font-bold text-stone-200 leading-tight block">
                {preset.title.split(":")[1]}
              </h4>
              <p className="text-[10px] text-stone-400 line-clamp-2 leading-snug font-sans">
                {preset.martian}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* STUDENT INPUT AND TEXT AREA WORKSPACE */}
      <div className="backdrop-blur-sm bg-stone-950/20 border border-stone-850 rounded-2xl p-6 space-y-6" id="student-case-workspace">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Earthbound Canadian inputs */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <label className="block text-stone-300 font-bold font-mono uppercase tracking-wide text-[10px]">
                1. Canadian Legal Paradigm (Earth-grounded baseline)
              </label>
              <span className="text-[9px] text-stone-500 font-mono">YCJA Conferencing Circles</span>
            </div>
            <textarea
              value={canadianCase}
              onChange={(e) => setCanadianCase(e.target.value)}
              rows={4}
              className="w-full bg-stone-950 border border-stone-800 text-stone-300 rounded-xl p-3 focus:outline-none focus:border-red-500/50 text-xs leading-relaxed"
              placeholder="Describe terrestrial Canadian justice roots..."
            />
          </div>

          {/* Martian Incident inputs */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <label className="block text-stone-200 font-bold font-mono uppercase tracking-wide text-[10px]">
                2. YaraYara Incident Details (Martian Frontier case)
              </label>
              <span className="text-[9px] text-stone-500 font-mono">Elysium Sector Incident</span>
            </div>
            <textarea
              value={martianCase}
              onChange={(e) => setMartianCase(e.target.value)}
              rows={4}
              className="w-full bg-stone-950 border border-stone-800 text-stone-300 rounded-xl p-3 focus:outline-none focus:border-red-500/50 text-xs leading-relaxed"
              placeholder="Describe Martian case details (errors, issues, parameters)..."
            />
          </div>

        </div>

        {/* Vocabulary Multi-selector Tag row */}
        <div className="space-y-3 border-t border-stone-900 pt-5">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-2">
            <div>
              <span className="text-xs text-stone-200 block font-bold font-mono uppercase tracking-wide text-[10px]">
                3. Select Sociological Vocabulary to Highlight
              </span>
              <p className="text-[10px] text-stone-400">
                Selected words will illuminate dynamically inside the generated newspaper article columns below.
              </p>
            </div>
            <span className="text-[9px] text-stone-500 font-mono">
              {selectedVocab.length} active tags selected
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {vocabWords.map((v) => {
              const selected = selectedVocab.includes(v.word);
              return (
                <button
                  key={v.word}
                  onClick={() => toggleVocab(v.word)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-mono tracking-wider transition-all duration-200 border cursor-pointer text-left flex flex-col justify-start max-w-xs group relative
                    ${selected 
                      ? "bg-red-500/10 text-red-400 border-red-500/35 shadow-[0_0_8px_rgba(239,68,68,0.06)]" 
                      : "bg-stone-900/40 text-stone-400 border-stone-850 hover:border-stone-800 hover:text-stone-300"
                    }`}
                  title={v.desc}
                >
                  <span className="font-bold flex items-center justify-between w-full">
                    <span>{v.word}</span>
                    {selected && <CheckCircle className="w-2.5 h-2.5 ml-2 text-red-450 flex-shrink-0" />}
                  </span>
                  <span className="text-[8px] text-stone-500 group-hover:text-stone-400 leading-tight mt-0.5 line-clamp-1">
                    {v.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => setGenerationTriggered(true)}
            className="flex-1 py-3 px-4 rounded-xl text-xs tracking-widest font-extrabold transition-all duration-300 uppercase bg-gradient-to-r from-red-500 to-rose-500 text-stone-950 font-sans hover:from-white hover:to-orange-100 cursor-pointer text-center outline-none shadow-md"
          >
            Generate Newspaper Article Frontpage
          </button>
        </div>
      </div>

      {/* HIGH-FIDELITY NEWSPAPER COLUMN VISUAL VIEWPORTS */}
      {generationTriggered && (
        <div className="space-y-4 animate-fade-in" id="newspaper-container">
          
          {/* Controls Bar for Newspaper */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-stone-900/60 border border-stone-850 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-lg bg-red-400/10 border border-red-500/20">
                <Newspaper className="w-5 h-5 text-red-400" />
              </span>
              <div>
                <h4 className="text-xs font-semibold text-white font-mono">YaraYara Interplanetary Observer Frontpage</h4>
                <p className="text-[10px] text-stone-400">Dynamically generated peer educational newsletter matrix</p>
              </div>
            </div>

            {/* Config controls */}
            <div className="flex items-center gap-2">
              
              {/* Theme selectors */}
              <div className="flex rounded-lg bg-stone-950 p-1 border border-stone-850 text-[10px] font-mono">
                <button
                  onClick={() => setNewspaperTheme("newsprint")}
                  className={`px-3 py-1 rounded-md transition cursor-pointer font-bold uppercase ${
                    newspaperTheme === "newsprint"
                      ? "bg-white text-stone-950 shadow-sm"
                      : "text-stone-400 hover:text-white"
                  }`}
                >
                  Newsprint Book
                </button>
                <button
                  onClick={() => setNewspaperTheme("hologram")}
                  className={`px-3 py-1 rounded-md transition cursor-pointer font-bold uppercase ${
                    newspaperTheme === "hologram"
                      ? "bg-red-500/20 text-red-400 border border-red-500/10 shadow-sm"
                      : "text-stone-400 hover:text-white"
                  }`}
                >
                  HUD Hologram
                </button>
              </div>

              {/* Expansion triggers */}
              <button
                onClick={() => setIsZoomed(!isZoomed)}
                title={isZoomed ? "Compress Screen width" : "Expand Screen width"}
                className="p-1 px-2.5 rounded-lg bg-stone-950 border border-stone-855 text-stone-400 hover:text-white hover:border-stone-800 text-[10px] uppercase font-mono flex items-center gap-1 cursor-pointer transition"
              >
                {isZoomed ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>

              {/* Download archive triggers */}
              <button
                onClick={handleDownload}
                className="py-1.5 px-3.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-stone-950 text-[10px] font-mono tracking-wider uppercase flex items-center gap-1.5 cursor-pointer font-bold transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Print File</span>
              </button>

            </div>
          </div>

          {/* PHYSICAL PAPER CONTAINER VIEWPORT */}
          <div 
            className={`transition-all duration-300 relative rounded-2xl overflow-hidden border
              ${isZoomed ? "w-full" : "max-w-4xl mx-auto"}
              ${newspaperTheme === "newsprint" 
                ? "bg-[#faf8f4] text-stone-900 border-[#eae4d5] shadow-2xl" 
                : "bg-stone-950 text-stone-200 border-red-550/30 shadow-[0_0_30px_rgba(239,68,68,0.06)]"
              }`}
            id="martian-newspaper-frontpage"
          >
            {/* Paper textured dust or overlay */}
            {newspaperTheme === "newsprint" && (
              <div className="absolute inset-0 bg-[#faf8f4] opacity-15 pointer-events-none noise bg-[url('https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=10&w=200')] bg-repeat" />
            )}

            {/* Dynamic Banner Header (The Newsprint Head Box) */}
            <div className={`p-6 sm:p-8 text-center select-none relative z-10 border-b-2
              ${newspaperTheme === "newsprint" ? "border-stone-900" : "border-red-950"}`}
            >
              
              {/* Meta top links */}
              <div className={`flex flex-wrap justify-between items-center text-[9px] font-mono font-bold tracking-widest uppercase mb-4
                ${newspaperTheme === "newsprint" ? "text-stone-500" : "text-red-400"}`}
              >
                <span>MARS GROUND TELEMETRY RECONSTRUCTION</span>
                <span>SOLSOL 420-Y COOPERATIVE SPECIAL</span>
                <span>PRICE: 0.05 PL-Credits</span>
              </div>

              {/* Massive Bold Classic Masthead */}
              <h1 className={`text-3xl sm:text-5xl md:text-6xl font-serif tracking-tight font-black uppercase text-center
                ${newspaperTheme === "newsprint" ? "text-stone-900 selection:bg-stone-200" : "text-white text-glow-red"}`}
                style={{ fontFamily: "'Playfair Display', serif, Georgia" }}
              >
                YaraYara Observer
              </h1>

              {/* Tag lines box */}
              <p className={`text-[10px] font-mono italic mt-2 uppercase tracking-widest
                ${newspaperTheme === "newsprint" ? "text-stone-600" : "text-stone-400"}`}
              >
                "Where Every Breath is Shared, Every Right Safeguarded"
              </p>

              {/* Rigid Boundary double-lines layout decoration */}
              <div className={`h-1.5 border-t border-b mt-4 flex items-center justify-between px-2 text-[9px] font-mono font-bold uppercase
                ${newspaperTheme === "newsprint" 
                  ? "border-stone-900 text-stone-600" 
                  : "border-red-500/30 text-red-400"
                }`}
              >
                <span>VOL. IV &mdash; NO. 420</span>
                <span>ELYSIUM PLANITIA INTEL FORUM</span>
                <span>DOME SENSORS SYNC: OPTIMAL</span>
              </div>

            </div>

            {/* THE NEWSPAPER BODY READOUT: MULTI-COLUMN DESIGN LAYOUT */}
            <div className="p-6 sm:p-8 relative z-10 space-y-6">
              
              {/* Dynamic Headline Box */}
              <div className="space-y-2 border-b pb-4 border-stone-200 dark:border-stone-900">
                <span className={`text-[10px] font-mono tracking-widest font-black uppercase block
                  ${newspaperTheme === "newsprint" ? "text-red-600" : "text-red-400"}`}
                >
                  SOCIOLOGICAL FRONTIER SCHOLARS CASE FILE
                </span>
                <h2 className={`font-serif text-2xl sm:text-3xl font-black tracking-tight leading-snug
                  ${newspaperTheme === "newsprint" ? "text-stone-900" : "text-stone-50"}`}
                  style={{ fontFamily: "'Playfair Display', serif, Georgia" }}
                >
                  The Dual Curves of Restorative Healing: Grounding Terrestrial Codes to Closed Martian Spheres
                </h2>
                
                <div className="flex items-center gap-3 pt-1 text-xs text-stone-500 font-mono">
                  <span>Compiled by Harmony Academy Class 12-B</span>
                  <span>&bull;</span>
                  <span>Sol 420-Y Special Bulletin Report</span>
                </div>
              </div>

              {/* Newspaper columns structure */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                
                {/* Column 1: Earthbound Roots (Canada) */}
                <div className="space-y-4 font-sans text-xs sm:text-[13px] leading-relaxed text-justify">
                  <div className={`p-1.5 rounded uppercase font-mono text-[9px] font-black border tracking-wider block text-center max-w-max mb-1
                    ${newspaperTheme === "newsprint" 
                      ? "bg-stone-100 text-stone-700 border-stone-300" 
                      : "bg-stone-900 text-red-400 border-stone-800"}`}
                  >
                    Column I: Terrestrial Paradigm
                  </div>
                  
                  <p className="first-letter:text-4xl first-letter:float-left first-letter:font-serif first-letter:font-black first-letter:mr-2">
                    In Canada's extensive judicial history, the {renderHighlight("Restorative Justice", "Restorative Justice")} framework is deeply integrated into pieces of crucial legislation such as Section 19 of the **Youth Criminal Justice Act (YCJA)**. This statutory path represents a dynamic effort to move away from rigid, retributive incarceration pipelines.
                  </p>
                  
                  <blockquote className={`pl-4 border-l-2 p-2 italic my-3 text-[12px]
                    ${newspaperTheme === "newsprint" 
                      ? "border-stone-400 bg-stone-50 text-stone-600" 
                      : "border-red-500/40 bg-stone-900/40 text-stone-400"}`}
                  >
                    "{canadianCase}"
                  </blockquote>

                  <p>
                    By centering local community circles, Canadian practitioners invite the perspectives of indigenous elders and local families to hold young offenders responsible without permanently severing their societal roots or inducing high rates of criminal {renderHighlight("Recidivism", "Recidivism")}. Under terrestrial warmth where biological support is free, this method relies on ethical choice.
                  </p>
                </div>

                {/* Column 2: YaraYara Mars Actions */}
                <div className="space-y-3 font-sans text-xs sm:text-[13px] leading-relaxed text-justify">
                  <div className={`p-1.5 rounded uppercase font-mono text-[9px] font-black border tracking-wider block text-center max-w-max mb-1
                    ${newspaperTheme === "newsprint" 
                      ? "bg-stone-100 text-stone-700 border-stone-300" 
                      : "bg-stone-900 text-red-400 border-stone-800"}`}
                  >
                    Column II: Martian Physics
                  </div>

                  <p>
                    On Mars, however, the physics of our closed domes convert moral philosophy into absolute hardware parameters. Life is bounded. If a technician, operator, or neighbor fails their environmental duties, the system breaks instantly.
                  </p>

                  <div className={`p-3 border rounded-xl my-3 text-xs font-mono space-y-1.5
                    ${newspaperTheme === "newsprint" 
                      ? "bg-[#faf6eb] border-[#ebdcb3]" 
                      : "bg-red-950/20 border-red-900/30 text-stone-300"}`}
                  >
                    <span className="text-[9px] text-orange-500 font-extrabold uppercase tracking-widest block font-sans">
                      DOME INCIDENT REGISTER #581
                    </span>
                    <p className="leading-snug">"{martianCase}"</p>
                  </div>

                  <p>
                    Because we operate within absolute {renderHighlight("Public Safety Limits", "Public Safety Limits")}, throwing an active, highly specialized life-support engineer or food tech into a sterile cell represents a biological tax. Solitary holding bays rot valuable scientific skills, which compromises our collective oxygen safety.
                  </p>
                </div>

                {/* Column 3: Analytical Synthesis */}
                <div className="space-y-4 font-sans text-xs sm:text-[13px] leading-relaxed text-justify">
                  <div className={`p-1.5 rounded uppercase font-mono text-[9px] font-black border tracking-wider block text-center max-w-max mb-1
                    ${newspaperTheme === "newsprint" 
                      ? "bg-stone-100 text-stone-700 border-stone-300" 
                      : "bg-stone-900 text-red-400 border-stone-800"}`}
                  >
                    Column III: Aligned Analysis
                  </div>

                  <p>
                    Under YaraYara's legal code, {renderHighlight("Rehabilitation", "Rehabilitation")} is structurally hardcoded. The apprentice who neglected Sector 3's ventilation valves doesn't face isolation cells. Instead, they engage in a directed Martian {renderHighlight("Peacemaking Circles", "Peacemaking Circle")}, surrounded by atmospheric physicists and affected families.
                  </p>

                  <p>
                    The outcome? Proportional {renderHighlight("Restitution", "Restitution")}. The offender undergoes clinical circadian resetting while performing supervised grid maintenance, correcting their error with their own hands.
                  </p>

                  <p>
                    Through this synthesis of accountability, YaraYara preserves standard human capital, reinforces {renderHighlight("Social Cohesion", "Social Cohesion")}, and verifies that justice is an act of restoration, preserving the delicate balance of our engineered environment.
                  </p>
                </div>

              </div>

              {/* MIDDLE ILLUSTRATION PANEL WITH PHOTO-LIKE RETRO GRAPHIC */}
              <div className={`p-4 rounded-xl border border-dashed my-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center
                ${newspaperTheme === "newsprint"
                  ? "bg-stone-100/50 border-stone-300"
                  : "bg-stone-900/40 border-red-500/20"
                }`}
              >
                <div className="md:col-span-4 max-w-xs mx-auto self-center">
                  {/* Schematic box representing circular mediator circle */}
                  <div className={`aspect-video rounded-lg relative overflow-hidden flex flex-col justify-between p-3 select-none text-center
                    ${newspaperTheme === "newsprint" 
                      ? "bg-stone-300 text-stone-800 border-stone-400" 
                      : "bg-red-500/10 text-red-400 border-red-500/20"
                    }`}
                  >
                    <div className="font-mono text-[8px] font-bold uppercase tracking-widest text-center mt-1">
                      MED-CIRCLE COORDINATION Blueprint
                    </div>
                    
                    {/* Circle diagram visually */}
                    <div className="relative w-16 h-16 mx-auto flex items-center justify-center my-1.5">
                      <div className={`w-16 h-16 rounded-full border-2 border-dashed animate-[spin_50s_linear_infinite]
                        ${newspaperTheme === "newsprint" ? "border-stone-600" : "border-red-500"}`} />
                      <div className="absolute flex flex-col items-center">
                        <span className="text-[10px] font-bold uppercase tracking-wider font-mono">SOLSOL</span>
                        <span className="text-[8px] font-semibold">420</span>
                      </div>
                      <div className="absolute top-0 w-2 h-2 rounded-full bg-red-500 hover:scale-150 transition" title="Offender slot" />
                      <div className="absolute right-0 w-2 h-2 rounded-full bg-blue-500 hover:scale-150 transition" title="Mediator Slot" />
                      <div className="absolute left-0 w-2 h-2 rounded-full bg-green-500 hover:scale-150 transition" title="Pioneer Delegate" />
                      <div className="absolute bottom-0 w-2 h-2 rounded-full bg-amber-500 hover:scale-150 transition" title="Advisor Delegate" />
                    </div>

                    <span className="font-mono text-[7px] block tracking-wide">DIAGRAM 4.0: Restoring Harmony parameters</span>
                  </div>
                </div>

                <div className="md:col-span-8 space-y-2">
                  <span className={`font-mono text-[9px] block font-black uppercase
                    ${newspaperTheme === "newsprint" ? "text-stone-500" : "text-red-400"}`}
                  >
                    SOCIOLOGY BLUEPRINT INSIGHT
                  </span>
                  <h4 className="text-xs font-bold leading-tight">Authentic Restitution over Retraction codes</h4>
                  <p className="text-[11px] leading-relaxed text-stone-500 italic">
                    Figure 4.0 illustrates YaraYara Mars' Peacemaking mediation circles. Under Martian conditions, active counseling structures and communal coordination grids replace archaic Earth carceral locks. Society moves as a singular organism; a crack in the arm-chamber destroys the oxygen level of all sections equally.
                  </p>
                </div>
              </div>

              {/* Dynamic Legend explaining selected concepts */}
              <div className={`p-4 rounded-xl border border-dashed text-xs space-y-2
                ${newspaperTheme === "newsprint"
                  ? "bg-[#faf6eb] border-stone-300"
                  : "bg-red-500/[0.02] border-red-500/20"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <FileSignature className="w-4 h-4 text-orange-500" />
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-wide">
                    INTEGRATED STUDENT VOCABULARY REFERENCE
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1 text-[11px] font-sans">
                  {vocabWords.map((v) => {
                    const selected = selectedVocab.includes(v.word);
                    return (
                      <div 
                        key={v.word} 
                        className={`p-2 rounded-lg border transition-all duration-300
                          ${selected 
                            ? newspaperTheme === "newsprint"
                              ? "bg-red-50 border-red-200 text-stone-900" 
                              : "bg-red-500/10 border-red-500/20 text-stone-200"
                            : "opacity-40 bg-transparent border-transparent"
                          }`}
                      >
                        <strong className="block text-[11px] font-bold uppercase tracking-tight">{v.word}</strong>
                        <p className="text-[10px] text-stone-500 mt-0.5 leading-tight">{v.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Retro Bottom Info (Acknowledge and Mock Sign-off Stamps) */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-stone-200 dark:border-stone-900 leading-tight">
                
                <div className="flex items-center gap-2 text-[10px] font-mono text-stone-500">
                  <Terminal className="w-3.5 h-3.5 text-red-500" />
                  <span>Verified submitted Sol-420 by Harmony Academy Office.</span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Mock Signature stamp */}
                  <div className={`py-1 px-3 rounded border text-[9px] font-mono uppercase tracking-widest font-black flex items-center gap-1.5
                    ${newspaperTheme === "newsprint" 
                      ? "border-red-600 text-red-600 bg-red-100/10" 
                      : "border-green-500 text-green-400 bg-green-500/15"}`}>
                    <Award className="w-3 h-3 text-current-color" />
                    <span>APPROVED REHAB ARTICLE</span>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
