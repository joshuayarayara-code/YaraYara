import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Radio, Wind, Cpu } from "lucide-react";

export default function AudioEngine() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.2); // 20% by default
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);

  // Audio nodes refs to modify active properties
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  
  // Custom synth generators
  const cabinHumOscRef = useRef<OscillatorNode | null>(null);
  const windNoiseRef = useRef<AudioWorkletNode | ScriptProcessorNode | null>(null);
  const telemetryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.linearRampToValueAtTime(volume, audioCtxRef.current.currentTime + 0.1);
    }
  }, [volume]);

  const startAudio = async () => {
    try {
      // Create or resume context
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Master Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume, ctx.currentTime);
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      // 1. Synthesize Cabin / Shield Hum (Low frequency sine & triangle)
      const humOsc1 = ctx.createOscillator();
      const humOsc2 = ctx.createOscillator();
      const humGain = ctx.createGain();
      
      humOsc1.type = "sine";
      humOsc1.frequency.setValueAtTime(60, ctx.currentTime); // 60Hz hum
      humOsc2.type = "triangle";
      humOsc2.frequency.setValueAtTime(121, ctx.currentTime); // Harmonic 121Hz

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(150, ctx.currentTime);

      humGain.gain.setValueAtTime(0.4, ctx.currentTime);

      humOsc1.connect(filter);
      humOsc2.connect(filter);
      filter.connect(humGain);
      humGain.connect(masterGain);

      humOsc1.start();
      humOsc2.start();
      cabinHumOscRef.current = humOsc1; // Store one as a marker

      // 2. Synthesize Wind (White noise filtered with dynamic frequency shifts)
      // Since AudioWorklets can be tricky to load with single assets, we use standard ScriptProcessor
      const bufferSize = 4096;
      const whiteNoiseNode = ctx.createScriptProcessor(bufferSize, 1, 1);
      
      whiteNoiseNode.onaudioprocess = (e) => {
        const output = e.outputBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }
      };

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = "bandpass";
      windFilter.frequency.setValueAtTime(350, ctx.currentTime);
      windFilter.Q.setValueAtTime(2.0, ctx.currentTime);

      const windGain = ctx.createGain();
      windGain.gain.setValueAtTime(0.12, ctx.currentTime);

      whiteNoiseNode.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(masterGain);
      windNoiseRef.current = whiteNoiseNode;

      // Automate Martian Wind Gusts
      let baseFreq = 300;
      const windAnimator = setInterval(() => {
        if (ctx.state === "closed") {
          clearInterval(windAnimator);
          return;
        }
        const currentGust = Math.random() * 150 - 75;
        const targetFreq = baseFreq + currentGust;
        windFilter.frequency.exponentialRampToValueAtTime(
          Math.max(100, targetFreq),
          ctx.currentTime + 2.0
        );
      }, 3000);

      // 3. Random telemetry beeps
      const playTelemetry = () => {
        if (!ctx || ctx.state === "closed" || ctx.state === "suspended") return;
        const osc = ctx.createOscillator();
        const telemetryGain = ctx.createGain();

        osc.type = "sine";
        // futuristic microtonal blip
        osc.frequency.setValueAtTime(Math.random() * 800 + 1200, ctx.currentTime);
        
        telemetryGain.gain.setValueAtTime(0.008, ctx.currentTime);
        telemetryGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);

        osc.connect(telemetryGain);
        telemetryGain.connect(masterGain);
        
        osc.start();
        osc.stop(ctx.currentTime + 0.2);

        // Schedule next play
        const delay = Math.random() * 8000 + 4000;
        telemetryTimerRef.current = window.setTimeout(playTelemetry, delay);
      };

      // Start Telemetry
      playTelemetry();

      setIsPlaying(true);
      setIsSynthesizing(true);
    } catch (e) {
      console.error("Audio Synthesis error:", e);
    }
  };

  const stopAudio = () => {
    if (telemetryTimerRef.current) {
      clearTimeout(telemetryTimerRef.current);
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
    }
    audioCtxRef.current = null;
    masterGainRef.current = null;
    cabinHumOscRef.current = null;
    windNoiseRef.current = null;
    setIsPlaying(false);
    setIsSynthesizing(false);
  };

  const handleToggle = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  return (
    <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl backdrop-blur-md bg-stone-900/60 border border-amber-500/20 shadow-sm" id="ambient-audio-engine">
      <div className="flex items-center gap-2 text-xs font-mono text-amber-500/80">
        <Radio className={`w-3.5 h-3.5 ${isPlaying ? 'animate-pulse text-orange-500' : ''}`} />
        <span className="hidden sm:inline">COLONY AUDIO STREAMS</span>
      </div>

      <button
        onClick={handleToggle}
        className={`p-1.5 rounded-lg border transition-all duration-300 flex items-center justify-center 
          ${isPlaying 
            ? "bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 border-transparent shadow-[0_0_12px_rgba(249,115,22,0.4)]" 
            : "bg-stone-950/40 text-stone-400 border-stone-800 hover:border-amber-500/40"
          }`}
        title={isPlaying ? "Mute Ambient Sinks" : "Unmute Mars Ambience"}
        id="audio-toggle-btn"
      >
        {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
      </button>

      {isPlaying && (
        <div className="flex items-center gap-1.5">
          <input
            type="range"
            min="0"
            max="0.5"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-16 h-1 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
            title="Sinks Volume"
            id="audio-volume-slider"
          />
          <span className="text-[10px] font-mono text-stone-500 w-5 text-right">{Math.round(volume * 200)}%</span>
        </div>
      )}
    </div>
  );
}
