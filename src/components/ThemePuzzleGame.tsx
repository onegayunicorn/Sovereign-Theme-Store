/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  KeyRound, 
  Shuffle, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Tv, 
  RefreshCw, 
  Trophy,
  Sliders
} from 'lucide-react';
import { SYSTEM_ICONS } from '../data';
import { ThemeItem } from '../types';

interface PuzzleSlot {
  key: string;
  label: string;
  packageName: string;
  placedIconKey: string | null;
}

interface ThemePuzzleGameProps {
  activeTheme?: ThemeItem;
  isSlidingPuzzleActive?: boolean;
  setIsSlidingPuzzleActive?: (val: boolean) => void;
  slidingPuzzleGridSize?: number;
  setSlidingPuzzleGridSize?: (val: number) => void;
  puzzleBoard?: number[];
  puzzleMoves?: number;
  puzzleSolved?: boolean;
  handlePuzzleTileClick?: (idx: number) => void;
  initializePuzzle?: (size: number) => void;
  handleAutoSolvePuzzle?: () => void;
}

export const ThemePuzzleGame: React.FC<ThemePuzzleGameProps> = ({
  activeTheme,
  isSlidingPuzzleActive = false,
  setIsSlidingPuzzleActive,
  slidingPuzzleGridSize = 3,
  setSlidingPuzzleGridSize,
  puzzleBoard = [],
  puzzleMoves = 0,
  puzzleSolved = false,
  handlePuzzleTileClick,
  initializePuzzle,
  handleAutoSolvePuzzle,
}) => {
  // Game Tab State: 'icons' | 'sliding'
  const [activeGameTab, setActiveGameTab] = useState<'icons' | 'sliding'>('sliding');

  // Icon package resolver state
  const [seed, setSeed] = useState('GT-2026-0719-0001');
  const [gameSlots, setGameSlots] = useState<PuzzleSlot[]>([]);
  const [iconScore, setIconScore] = useState(0);
  const [iconGameState, setIconGameState] = useState<'playing' | 'compiled'>('playing');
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

  const setupIconPuzzle = (newSeed: string) => {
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
      packageName: packageMap[icon.key] || `com.android.${icon.key}`,
      placedIconKey: null,
    }));

    setGameSlots(slots);
    setIconScore(0);
    setIconGameState('playing');
    setCoherence(0.72);
  };

  useEffect(() => {
    setupIconPuzzle(seed);
  }, []);

  const generateRandomSeed = () => {
    const randomSeed = `GT-2026-${Math.floor(Math.random() * 9000 + 1000)}`;
    setSeed(randomSeed);
    setupIconPuzzle(randomSeed);
  };

  const handlePlaceIcon = (slotKey: string, iconKey: string) => {
    const updatedSlots = gameSlots.map((slot) => {
      if (slot.key === slotKey) {
        const isCorrect = slotKey === iconKey;
        return {
          ...slot,
          placedIconKey: isCorrect ? iconKey : 'error',
        };
      }
      return slot;
    });

    setGameSlots(updatedSlots);

    const correctCount = updatedSlots.filter((s) => s.placedIconKey === s.key).length;
    setIconScore(correctCount);

    const calculatedCoherence = 0.72 + (correctCount / 12) * 0.225;
    setCoherence(parseFloat(calculatedCoherence.toFixed(3)));

    if (correctCount === 12) {
      setIconGameState('compiled');
    }
  };

  const getStyleClasses = (placedKey: string | null) => {
    if (!placedKey) return 'border-dashed border-zinc-700 bg-[#111114]/50 hover:border-zinc-500';
    if (placedKey === 'error') return 'border-red-500 bg-red-950/20 text-red-400 animate-shake';
    return 'border-emerald-500 bg-emerald-950/20 text-emerald-400 font-bold';
  };

  return (
    <div className="bg-[#0A0A0B] text-white rounded-3xl border border-[#2A2A2E] p-6 flex flex-col justify-between h-full relative overflow-hidden shadow-2xl">
      <div className="absolute inset-0 bg-radial-gradient from-indigo-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-4">
        
        {/* Game Title Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2A2A2E] pb-4">
          <div>
            <span className="text-[9px] font-mono tracking-widest text-indigo-400 uppercase font-bold">
              Procedural Sandbox Simulator
            </span>
            <h2 className="text-base font-extrabold tracking-tight text-white flex items-center gap-2 mt-0.5">
              <Cpu size={18} className="text-indigo-400" />
              Sovereign Playgrounds & Diagnostics
            </h2>
          </div>

          {/* Tab Selection */}
          <div className="flex bg-[#121214] border border-[#2A2A2E] p-1 rounded-xl self-start sm:self-center">
            <button
              onClick={() => setActiveGameTab('sliding')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                activeGameTab === 'sliding'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Tv size={13} />
              Sliding Wallpaper Puzzle
            </button>
            <button
              onClick={() => setActiveGameTab('icons')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                activeGameTab === 'icons'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Sliders size={13} />
              12-Icon Package Resolver
            </button>
          </div>
        </div>

        {/* ==================== TAB 1: SLIDING WALLPAPER PUZZLE ==================== */}
        {activeGameTab === 'sliding' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#111114]/40 border border-[#2A2A2E] p-3 rounded-2xl text-xs">
              <p className="text-zinc-400 leading-relaxed max-w-md">
                Slide the tiles to reconstruct the active background. Enabling <span className="text-indigo-400 font-bold">"Interactive Wallpaper Mode"</span> overlays the playable puzzle right over the phone home screen!
              </p>
              
              <button
                onClick={() => setIsSlidingPuzzleActive?.(!isSlidingPuzzleActive)}
                className={`px-3 py-1.5 rounded-lg font-bold tracking-wide uppercase text-[10px] transition-all flex items-center gap-1.5 shrink-0 ${
                  isSlidingPuzzleActive
                    ? 'bg-indigo-500/20 border border-indigo-500 text-indigo-300 shadow-[0_0_12px_rgba(99,102,241,0.25)]'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                <Tv size={12} />
                {isSlidingPuzzleActive ? 'Puzzle Wallpaper: On' : 'Puzzle Wallpaper: Off'}
              </button>
            </div>

            {/* Game Parameters and Level Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1A1A1E] pb-3">
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 block">GRID SIZE</span>
                  <div className="flex bg-[#111114] p-0.5 rounded-lg border border-zinc-800 mt-1">
                    {[3, 4].map((size) => (
                      <button
                        key={size}
                        onClick={() => setSlidingPuzzleGridSize?.(size)}
                        className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                          slidingPuzzleGridSize === size
                            ? 'bg-zinc-850 text-white'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {size}x{size}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[9px] font-mono text-zinc-500 block">MOVE COUNT</span>
                  <span className="text-sm font-mono font-bold text-zinc-200 block mt-1">{puzzleMoves} moves</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => initializePuzzle?.(slidingPuzzleGridSize)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 text-zinc-300 hover:text-white transition-all text-[10px] font-bold tracking-wider uppercase font-mono"
                >
                  <RefreshCw size={11} />
                  Reshuffle
                </button>
                <button
                  onClick={handleAutoSolvePuzzle}
                  className="flex items-center gap-1 px-3 py-1.5 rounded bg-[#1C1917] border border-orange-800/30 text-orange-400 hover:bg-orange-950/20 hover:text-orange-300 transition-all text-[10px] font-bold tracking-wider uppercase font-mono"
                  title="Instantly solve the sliding puzzle"
                >
                  <Trophy size={11} />
                  Cheat Solve
                </button>
              </div>
            </div>

            {/* The Sliders Playboard Grid */}
            <div className="max-w-[320px] mx-auto w-full aspect-square bg-[#121214]/60 p-4 rounded-3xl border border-[#2A2A2E] relative overflow-hidden flex items-center justify-center">
              <div
                className="w-full h-full"
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${slidingPuzzleGridSize}, minmax(0, 1fr))`,
                  gap: '6px',
                }}
              >
                {puzzleBoard.map((tileVal, idx) => {
                  const isCorrect = tileVal === idx;
                  const size = slidingPuzzleGridSize;
                  const emptyTileVal = size * size - 1;
                  const isEmpty = tileVal === emptyTileVal;

                  if (isEmpty && !puzzleSolved) {
                    return <div key={idx} className="bg-black/40 rounded-xl border border-dashed border-zinc-800" />;
                  }

                  const row = Math.floor(tileVal / size);
                  const col = tileVal % size;
                  const percentStep = 100 / (size - 1 || 1);
                  const posX = col * percentStep;
                  const posY = row * percentStep;

                  const isMinimal = activeTheme?.id === 'minimal-dark';
                  const isLuxury = activeTheme?.id === 'luxury-black-gold';
                  const isGeometric = activeTheme?.id === 'modern-geometric';
                  
                  let backgroundStyle = activeTheme?.thumbnailUrl || 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)';
                  if (isMinimal) {
                    backgroundStyle = 'linear-gradient(135deg, #09090b 0%, #18181b 100%)';
                  } else if (isLuxury) {
                    backgroundStyle = 'linear-gradient(135deg, #111111 0%, #050505 100%)';
                  } else if (isGeometric) {
                    backgroundStyle = 'linear-gradient(135deg, #fed7aa 0%, #c7d2fe 100%)';
                  }

                  return (
                    <div
                      key={idx}
                      onClick={() => handlePuzzleTileClick?.(idx)}
                      className={`relative rounded-xl overflow-hidden border cursor-pointer transition-all hover:scale-[1.02] active:scale-95 duration-200 ${
                        isCorrect && !puzzleSolved
                          ? 'border-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.25)]'
                          : 'border-white/10 hover:border-white/25'
                      }`}
                      style={{
                        aspectRatio: '1',
                        background: backgroundStyle,
                        backgroundSize: `${size * 100}% ${size * 100}%`,
                        backgroundPosition: `${posX}% ${posY}%`,
                      }}
                    >
                      <span className="absolute bottom-1 right-2 text-[9px] font-mono text-white/50 bg-black/45 px-1 rounded">
                        {tileVal + 1}
                      </span>
                    </div>
                  );
                })}
              </div>

              {puzzleSolved && (
                <div className="absolute inset-0 bg-[#0A0A0B]/95 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 rounded-3xl z-20 border border-emerald-500/30">
                  <Sparkles className="text-emerald-400 animate-bounce" size={32} />
                  <h4 className="text-sm font-bold text-white mt-3 font-mono">CONGRATULATIONS!</h4>
                  <p className="text-[11px] text-zinc-400 mt-1.5 max-w-[220px]">
                    You successfully aligned the background pixels! Background pipeline stabilized.
                  </p>
                  <button
                    onClick={() => initializePuzzle?.(slidingPuzzleGridSize)}
                    className="mt-4 px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-black font-extrabold text-[10px] tracking-wider uppercase rounded-lg font-mono transition-colors"
                  >
                    Play Again
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: 12-ICON PACKAGE RESOLVER ==================== */}
        {activeGameTab === 'icons' && (
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <p className="text-[10px] text-zinc-400 max-w-md">
                Samsung overlay engine requires compiling 12 mandatory Android packages. Resolve the package mappings to launch your theme!
              </p>

              <div className="text-right shrink-0">
                <span className="text-[9px] font-mono text-zinc-500 block">COHERENCE RATIO</span>
                <span className="text-base font-mono font-bold text-emerald-400 flex items-center gap-1 justify-end">
                  Φ {coherence}
                </span>
              </div>
            </div>

            {/* Teleos seed distribution generator bar */}
            <div className="flex items-center gap-3 bg-zinc-900/40 border border-[#2A2A2E] px-4 py-2.5 rounded-xl text-xs">
              <div className="flex-1 flex items-center gap-2">
                <KeyRound size={14} className="text-zinc-500" />
                <span className="text-zinc-400 font-mono text-[11px] truncate">
                  Seed: <span className="text-zinc-200 font-bold">{seed}</span>
                </span>
              </div>
              <button
                onClick={generateRandomSeed}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#1A1A1E] text-zinc-200 hover:bg-[#2A2A2E] hover:text-white transition-all text-[10px] font-bold tracking-wider uppercase font-mono border border-zinc-700/60"
              >
                <Shuffle size={11} />
                Reshuffle Seed
              </button>
            </div>

            {/* Interactive puzzle map slots */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {gameSlots.map((slot) => {
                const isFilled = slot.placedIconKey === slot.key;
                const isError = slot.placedIconKey === 'error';

                return (
                  <div
                    key={slot.key}
                    className={`border p-3 rounded-xl flex flex-col justify-between transition-all duration-300 ${getStyleClasses(
                      slot.placedIconKey
                    )}`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono text-zinc-500 truncate max-w-[120px]" title={slot.packageName}>
                          {slot.packageName}
                        </span>
                        {isFilled && <CheckCircle2 size={12} className="text-emerald-400" />}
                        {isError && <AlertCircle size={12} className="text-red-400" />}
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
                        <CheckCircle2 size={12} />
                        <span>Mapped successfully</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Game Complete Compilation State Banner */}
            {iconGameState === 'compiled' ? (
              <div className="mt-2 p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-2xl flex flex-col gap-2 relative overflow-hidden">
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
                    onClick={() => setupIconPuzzle(seed)}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-black font-bold text-[10px] tracking-wider uppercase rounded font-mono transition-colors"
                  >
                    Restart Simulation
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-400 font-mono border-t border-[#2A2A2E] pt-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                  <span>Theme unresolved ({iconScore}/12 mapped)</span>
                </div>
                <button
                  onClick={() => {
                    setGameSlots(
                      SYSTEM_ICONS.slice(0, 12).map((icon) => ({
                        key: icon.key,
                        label: icon.label,
                        packageName: packageMap[icon.key] || `com.android.${icon.key}`,
                        placedIconKey: icon.key,
                      }))
                    );
                    setIconScore(12);
                    setCoherence(0.945);
                    setIconGameState('compiled');
                  }}
                  className="text-[10px] text-zinc-500 hover:text-indigo-400 hover:underline transition-colors"
                >
                  Auto-Resolve Mapping
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
