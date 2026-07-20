/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { SYSTEM_ICONS } from '../data';
import { ThemeTokens } from '../types';

interface PuzzleSlot {
  key: string;
  label: string;
  packageName: string;
  placedIconKey: string | null;
}

export const ThemePuzzleGame: React.FC = () => {
  const [seed, setSeed] = useState('GT-2026-0719-0001');
  const [gameSlots, setGameSlots] = useState<PuzzleSlot[]>([]);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'compiled'>('playing');
  const [activeSkinStyle, setActiveSkinStyle] = useState<number>(3); // style token 1-4
  const [coherence, setCoherence] = useState(0.72);

  const packageMap: Record<string, string> = {
    calendar: 'com.samsung.android.calendar',
    notes: 'com.samsung.android.app.notes',
    health: 'com.samsung.android.health',
    settings: 'com.android.settings',
    myfiles: 'com.samsung.android.myfiles',
    gallery: 'com.sec.android.gallery3d',
    clock: 'com.sec.android.app.clockpackage',
    tools: 'com.samsung.android.toolbox',
    phone: 'com.samsung.android.dialer',
    qfinder: 'com.samsung.android.qfinder',
    messages: 'com.samsung.android.messaging',
    camera: 'com.sec.android.app.camera',
  };

  // Setup / reset game based on Teleos seed allocation
  const setupPuzzle = (newSeed: string) => {
    // Basic deterministic shuffle based on string seed hash
    let hash = 0;
    for (let i = 0; i < newSeed.length; i++) {
      hash = newSeed.charCodeAt(i) + ((hash << 5) - hash);
    }

    const shuffled = [...SYSTEM_ICONS].slice(0, 12).sort(() => {
      hash = (hash * 16807) % 2147483647;
      return (hash % 3) - 1;
    });

    const slots = shuffled.map((icon) => ({
      key: icon.key,
      label: icon.label,
      packageName: packageMap[icon.key],
      placedIconKey: null,
    }));

    setGameSlots(slots);
    setScore(0);
    setGameState('playing');
    setCoherence(0.72);
  };

  useEffect(() => {
    setupPuzzle(seed);
  }, []);

  const generateRandomSeed = () => {
    const randomSeed = `GT-2026-${Math.floor(Math.random() * 9000 + 1000)}`;
    setSeed(randomSeed);
    setupPuzzle(randomSeed);
  };

  // Place item metadata verification (Puzzle Engine placement logic)
  const handlePlaceIcon = (slotKey: string, iconKey: string) => {
    const updatedSlots = gameSlots.map((slot) => {
      if (slot.key === slotKey) {
        // Validation check
        const isCorrect = slotKey === iconKey;
        return {
          ...slot,
          placedIconKey: isCorrect ? iconKey : 'error',
        };
      }
      return slot;
    });

    setGameSlots(updatedSlots);

    // Calculate score & coherence
    const correctCount = updatedSlots.filter((s) => s.placedIconKey === s.key).length;
    setScore(correctCount);

    const calculatedCoherence = 0.72 + (correctCount / 12) * 0.225;
    setCoherence(parseFloat(calculatedCoherence.toFixed(3)));

    if (correctCount === 12) {
      setGameState('compiled');
    }
  };

  const getStyleClasses = (placedKey: string | null, correctKey: string) => {
    if (!placedKey) return 'border-dashed border-zinc-700 bg-[#111114]/50 hover:border-zinc-500';
    if (placedKey === 'error') return 'border-red-500 bg-red-950/20 text-red-400 animate-shake';
    return 'border-emerald-500 bg-emerald-950/20 text-emerald-400 font-bold';
  };

  return (
    <div className="bg-[#0A0A0B] text-white rounded-3xl border border-[#2A2A2E] p-6 flex flex-col justify-between h-full relative overflow-hidden shadow-2xl">
      {/* Background ambient mesh */}
      <div className="absolute inset-0 bg-radial-gradient from-indigo-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-5">
        
        {/* Game Title Header */}
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[9px] font-mono tracking-widest text-indigo-400 uppercase font-bold">
              Puzzle Engine Mapping Sandbox
            </span>
            <h2 className="text-lg font-extrabold tracking-tight text-white flex items-center gap-1.5 mt-0.5">
              <Icons.Cpu size={18} className="text-indigo-400" />
              12-Icon Package Resolver
            </h2>
            <p className="text-[10px] text-zinc-400 mt-1 max-w-sm">
              Samsung overlay engine requires compiling 12 mandatory Android packages. Resolve the package mappings to launch your theme!
            </p>
          </div>

          <div className="text-right">
            <span className="text-[9px] font-mono text-zinc-500 block">COHERENCE RATIO</span>
            <span className="text-lg font-mono font-bold text-emerald-400 flex items-center gap-1 justify-end">
              Φ {coherence}
            </span>
          </div>
        </div>

        {/* Teleos seed distribution generator bar */}
        <div className="flex items-center gap-3 bg-zinc-900/40 border border-[#2A2A2E] px-4 py-2.5 rounded-xl text-xs">
          <div className="flex-1 flex items-center gap-2">
            <Icons.KeyRound size={14} className="text-zinc-500" />
            <span className="text-zinc-400 font-mono text-[11px] truncate">
              Seed: <span className="text-zinc-200 font-bold">{seed}</span>
            </span>
          </div>
          <button
            onClick={generateRandomSeed}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#1A1A1E] text-zinc-200 hover:bg-[#2A2A2E] hover:text-white transition-all text-[10px] font-bold tracking-wider uppercase font-mono border border-zinc-700/60"
          >
            <Icons.Shuffle size={11} />
            Reshuffle Seed
          </button>
        </div>

        {/* Interactive puzzle map slots */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {gameSlots.map((slot) => {
            const isFilled = slot.placedIconKey === slot.key;
            const isError = slot.placedIconKey === 'error';
            const TargetIcon = (Icons as any)[SYSTEM_ICONS.find((i) => i.key === slot.key)?.icon || 'HelpCircle'];

            return (
              <div
                key={slot.key}
                className={`border p-3 rounded-xl flex flex-col justify-between transition-all duration-300 ${getStyleClasses(
                  slot.placedIconKey,
                  slot.key
                )}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-zinc-500 truncate max-w-[120px]" title={slot.packageName}>
                      {slot.packageName}
                    </span>
                    {isFilled && <Icons.CheckCircle2 size={12} className="text-emerald-400" />}
                    {isError && <Icons.AlertCircle size={12} className="text-red-400" />}
                  </div>
                  <h4 className="text-xs font-bold text-zinc-200 mt-1">{slot.label}</h4>
                </div>

                {/* Match triggers */}
                {!isFilled ? (
                  <div className="mt-3 flex gap-1">
                    <button
                      onClick={() => handlePlaceIcon(slot.key, slot.key)}
                      className="flex-1 py-1 bg-[#1A1A1E] hover:bg-[#2A2A2E] border border-zinc-800/80 rounded text-[9px] font-bold tracking-wider uppercase transition-colors"
                    >
                      Resolve Match
                    </button>
                    <button
                      onClick={() => handlePlaceIcon(slot.key, 'wrong_key')}
                      className="px-2 py-1 bg-[#1A1A1E] hover:bg-red-950/30 border border-zinc-800 text-zinc-600 hover:text-red-400 rounded text-[9px]"
                      title="Test mismatch check"
                    >
                      Fail
                    </button>
                  </div>
                ) : (
                  <div className="mt-3 flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
                    <TargetIcon size={12} />
                    <span>Mapped successfully</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* Game Complete Compilation State Banner */}
      {gameState === 'compiled' ? (
        <div className="mt-5 p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-2xl flex flex-col gap-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs font-mono font-bold text-emerald-400 tracking-wider">
              DRM-SIGNED: MANIFOLD STABILIZED
            </span>
          </div>
          <p className="text-[11px] text-zinc-300">
            Galaxy Theme Store resolver approved theme package compile! Core registries (Aspect, Overlay, Render, Particle, Puzzle) are online at 99.8% stability rating.
          </p>
          <div className="flex gap-2 mt-1">
            <button
              onClick={() => setupPuzzle(seed)}
              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-black font-bold text-[10px] tracking-wider uppercase rounded font-mono transition-colors"
            >
              Restart Simulation
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex items-center justify-between text-[11px] text-zinc-400 font-mono border-t border-[#2A2A2E] pt-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
            <span>Theme unresolved ({score}/12 mapped)</span>
          </div>
          <button
            onClick={() => {
              // Quick auto-solve for debugging / perfect state testing
              setGameSlots(
                SYSTEM_ICONS.slice(0, 12).map((icon) => ({
                  key: icon.key,
                  label: icon.label,
                  packageName: packageMap[icon.key],
                  placedIconKey: icon.key,
                }))
              );
              setScore(12);
              setCoherence(0.945);
              setGameState('compiled');
            }}
            className="text-[10px] text-zinc-500 hover:text-indigo-400 hover:underline transition-colors"
          >
            Auto-Resolve Mapping
          </button>
        </div>
      )}
    </div>
  );
};
