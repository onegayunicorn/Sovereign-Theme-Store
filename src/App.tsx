/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { DevicePreview } from './components/DevicePreview';
import { ThemeGrid } from './components/ThemeGrid';
import { CreatorStudio } from './components/CreatorStudio';
import { ThemePuzzleGame } from './components/ThemePuzzleGame';
import { CommanderTab } from './components/CommanderTab';
import { EXTRACTED_THEMES, DEFAULT_TOKENS } from './data';
import { ThemeItem, ThemeTokens } from './types';

export default function App() {
  const [themes, setThemes] = useState<ThemeItem[]>(EXTRACTED_THEMES);
  const [activeTheme, setActiveTheme] = useState<ThemeItem>(EXTRACTED_THEMES[0]);
  const [customTokens, setCustomTokens] = useState<Partial<ThemeTokens>>({});
  const [selectedApp, setSelectedApp] = useState<string>('settings');

  // Bottom Nav Bar Tab state (Themes | Wallpapers | Icons | Creator Suite | Commander)
  const [activeTab, setActiveTab] = useState<'themes' | 'wallpapers' | 'icons' | 'creator' | 'commander'>('themes');

  // Kaleidoscope state
  const [isKaleidoscopeActive, setIsKaleidoscopeActive] = useState(false);
  const [kaleidoscopeFacets, setKaleidoscopeFacets] = useState(8);
  const [kaleidoscopeSpeed, setKaleidoscopeSpeed] = useState(1);

  // Sliding puzzle state
  const [isSlidingPuzzleActive, setIsSlidingPuzzleActive] = useState(false);
  const [slidingPuzzleGridSize, setSlidingPuzzleGridSize] = useState(3);
  const [puzzleBoard, setPuzzleBoard] = useState<number[]>([]);
  const [puzzleMoves, setPuzzleMoves] = useState(0);
  const [puzzleSolved, setPuzzleSolved] = useState(false);

  const initializePuzzle = (size: number) => {
    const count = size * size;
    let board = Array.from({ length: count }, (_, i) => i);
    let emptyIdx = count - 1;
    
    // Perform a valid sequence of slides to ensure solvability
    for (let i = 0; i < 60; i++) {
      const validMoves: number[] = [];
      const row = Math.floor(emptyIdx / size);
      const col = emptyIdx % size;
      
      if (row > 0) validMoves.push(emptyIdx - size);
      if (row < size - 1) validMoves.push(emptyIdx + size);
      if (col > 0) validMoves.push(emptyIdx - 1);
      if (col < size - 1) validMoves.push(emptyIdx + 1);
      
      const move = validMoves[Math.floor(Math.random() * validMoves.length)];
      board[emptyIdx] = board[move];
      board[move] = count - 1;
      emptyIdx = move;
    }
    setPuzzleBoard(board);
    setPuzzleMoves(0);
    setPuzzleSolved(false);
  };

  const handlePuzzleTileClick = (index: number) => {
    if (puzzleSolved) return;
    const size = slidingPuzzleGridSize;
    const emptyVal = size * size - 1;
    const emptyIdx = puzzleBoard.indexOf(emptyVal);
    
    const tileRow = Math.floor(index / size);
    const tileCol = index % size;
    const emptyRow = Math.floor(emptyIdx / size);
    const emptyCol = emptyIdx % size;
    
    const isAdjacent = (Math.abs(tileRow - emptyRow) + Math.abs(tileCol - emptyCol)) === 1;
    
    if (isAdjacent) {
      const newBoard = [...puzzleBoard];
      newBoard[emptyIdx] = puzzleBoard[index];
      newBoard[index] = emptyVal;
      setPuzzleBoard(newBoard);
      setPuzzleMoves((m) => m + 1);
      
      const isSolved = newBoard.every((val, idx) => val === idx);
      if (isSolved) {
        setPuzzleSolved(true);
      }
    }
  };

  const handleAutoSolvePuzzle = () => {
    const size = slidingPuzzleGridSize;
    const solvedBoard = Array.from({ length: size * size }, (_, i) => i);
    setPuzzleBoard(solvedBoard);
    setPuzzleSolved(true);
  };

  useEffect(() => {
    initializePuzzle(slidingPuzzleGridSize);
  }, [slidingPuzzleGridSize, activeTheme.id]);

  const handleSelectItem = (item: ThemeItem) => {
    setActiveTheme(item);
    setCustomTokens({}); // reset manual overrides when a new packaged theme is selected
  };

  const handleTokenChange = (newTokens: Partial<ThemeTokens>) => {
    setCustomTokens((prev) => ({ ...prev, ...newTokens }));
  };

  const handleAddCustomTheme = (newTheme: ThemeItem) => {
    setThemes((prev) => [newTheme, ...prev]);
  };

  const handleAppClick = (appKey: string) => {
    setSelectedApp(appKey);
  };

  const handleApplyThemeDirectly = (theme: ThemeItem) => {
    setActiveTheme(theme);
    setCustomTokens(theme.tokens);
  };

  const activeMergedTokens = { ...activeTheme.tokens, ...customTokens };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#E0E0E0] flex flex-col font-sans select-none overflow-x-hidden">
      
      {/* Background radial glowing gradients for professional tech theme look */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />

      {/* HEADER SECTION */}
      <header className="border-b border-[#2A2A2E] bg-[#111114] backdrop-blur-xl px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-extrabold font-mono text-lg shadow-lg">
            Ω
          </div>
          <div>
            <h1 className="text-sm font-black tracking-wider uppercase bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 to-zinc-400">
              Sovereign Theme Store
            </h1>
            <p className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase">
              NEXUS CORE ACTIVE // COHERENCE Φ 0.945
            </p>
          </div>
        </div>

        {/* Live system state metrics */}
        <div className="hidden sm:flex items-center gap-5 text-[10px] font-mono text-zinc-400 bg-black/40 border border-[#2A2A2E] px-4 py-1.5 rounded-full">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
            <span>Aspect Engine: 9:19.5 Normalized</span>
          </div>
          <div className="w-px h-3 bg-[#2A2A2E]" />
          <div className="flex items-center gap-1.5">
            <span className="text-indigo-400 font-bold">12-Icon Package Resolver</span>
          </div>
        </div>
      </header>

      {/* CORE SPLIT WORKSPACE */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT COLUMN (LG: 5 spans) - Real-time Live Bezel Simulator */}
        <section className="lg:col-span-5 flex flex-col items-center justify-center bg-[#0F0F12] border border-[#2A2A2E] rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute top-3 left-4 text-[9px] font-mono tracking-widest text-gray-500 uppercase">
            FLAGSHIP HARDWARE EMULATOR
          </div>

          <DevicePreview
            activeTheme={activeTheme}
            customTokens={customTokens}
            onTokenChange={handleTokenChange}
            selectedApp={selectedApp}
            onAppClick={handleAppClick}
            isKaleidoscopeActive={isKaleidoscopeActive}
            kaleidoscopeFacets={kaleidoscopeFacets}
            kaleidoscopeSpeed={kaleidoscopeSpeed}
            isSlidingPuzzleActive={isSlidingPuzzleActive}
            slidingPuzzleGridSize={slidingPuzzleGridSize}
            puzzleBoard={puzzleBoard}
            handlePuzzleTileClick={handlePuzzleTileClick}
            puzzleSolved={puzzleSolved}
            initializePuzzle={initializePuzzle}
          />

          <div className="mt-4 text-center max-w-xs">
            <span className="text-[10px] text-gray-500 font-mono">
              * Move cursor inside screen to simulate gyroscope tilt. Tap top status bar to pull down Quick settings.
            </span>
          </div>
        </section>

        {/* RIGHT COLUMN (LG: 7 spans) - Glassmorphic Workspace Tabs */}
        <section className="lg:col-span-7 flex flex-col justify-between bg-[#0F0F12] border border-[#2A2A2E] rounded-3xl overflow-hidden min-h-[500px]">
          
          {/* Main workspace section rendering active page */}
          <div className="flex-1 p-1 overflow-hidden">
            {activeTab === 'themes' && (
              <ThemeGrid
                items={themes}
                selectedItemId={activeTheme.id}
                onSelectItem={handleSelectItem}
              />
            )}

            {activeTab === 'wallpapers' && (
              <div className="bg-[#0A0A0B] text-[#E0E0E0] rounded-3xl border border-[#2A2A2E] p-6 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase font-bold">
                      Active Background Pipelines
                    </span>
                    <h2 className="text-base font-extrabold tracking-tight text-white flex items-center gap-1.5 mt-0.5">
                      <Icons.Video size={16} className="text-indigo-400" />
                      Wallpaper & Shader Engine
                    </h2>
                    <p className="text-[10px] text-gray-400 mt-1">
                      Instantly change and modulate backgrounds with native hardware execution loops. Toggle render modes to preview video loops, particle fields, or live GLES fragment shaders.
                    </p>
                  </div>

                  {/* Active theme parameters card */}
                  <div className="bg-[#16161A] border border-[#2A2A2E] rounded-2xl p-4 flex gap-4 items-center">
                    <div
                      className="w-14 h-24 rounded-lg shadow-md border border-[#2A2A2E]"
                      style={{ background: activeTheme.thumbnailUrl }}
                    />
                    <div className="space-y-1">
                      <span className="text-[9px] bg-indigo-600 text-white px-1.5 py-0.5 rounded font-mono font-bold uppercase">
                        Active Style
                      </span>
                      <h3 className="text-xs font-bold text-zinc-100">{activeTheme.name}</h3>
                      <p className="text-[10px] text-gray-400">{activeTheme.description}</p>
                      <div className="text-[9px] text-gray-500 font-mono mt-1">
                        Author: {activeTheme.author} | Price: {activeTheme.isFree ? 'Free' : `$${activeTheme.price}`}
                      </div>
                    </div>
                  </div>

                  {/* Render preset grid */}
                  <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
                    <div
                      onClick={() => handleTokenChange({ anim_type: 0 })}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        activeMergedTokens.anim_type === 0 && !isKaleidoscopeActive
                          ? 'border-indigo-500 bg-[#1A1A1E]'
                          : 'border-[#2A2A2E] bg-black/40 hover:border-[#333]'
                      }`}
                    >
                      <h4 className="font-bold text-zinc-200">Static Composite</h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">Renders base static wallpaper color gradient.</p>
                    </div>

                    <div
                      onClick={() => handleTokenChange({ anim_type: 1 })}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        activeMergedTokens.anim_type === 1 && !isKaleidoscopeActive
                          ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400'
                          : 'border-[#2A2A2E] bg-black/40 hover:border-[#333]'
                      }`}
                    >
                      <h4 className="font-bold">SVA Vector Loop</h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">60fps responsive particle constellation physics fields.</p>
                    </div>

                    <div
                      onClick={() => handleTokenChange({ anim_type: 3 })}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        activeMergedTokens.anim_type === 3 && !isKaleidoscopeActive
                          ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400'
                          : 'border-[#2A2A2E] bg-black/40 hover:border-[#333]'
                      }`}
                    >
                      <h4 className="font-bold">Exo Video Theme</h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">Silent hardware looping cyberwave grid animation.</p>
                    </div>

                    <div
                      onClick={() => handleTokenChange({ anim_type: 4 })}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        activeMergedTokens.anim_type === 4 && !isKaleidoscopeActive
                          ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400'
                          : 'border-[#2A2A2E] bg-black/40 hover:border-[#333]'
                      }`}
                    >
                      <h4 className="font-bold">Live GLES Shader</h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">Real-time mathematics fluid waves and plasma simulations.</p>
                    </div>
                  </div>

                  {/* Symmetrical Kaleidoscope Controls */}
                  <div className="bg-[#111114] border border-[#2A2A2E] rounded-2xl p-4 space-y-3 mt-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icons.Sparkles className="text-indigo-400 animate-pulse" size={16} />
                        <h3 className="text-xs font-bold text-zinc-100">Symmetrical Kaleidoscope Engine</h3>
                      </div>
                      <button
                        onClick={() => setIsKaleidoscopeActive(!isKaleidoscopeActive)}
                        className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider font-mono transition-all ${
                          isKaleidoscopeActive
                            ? 'bg-indigo-600 text-white shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                            : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {isKaleidoscopeActive ? 'Active' : 'Disabled'}
                      </button>
                    </div>
                    <p className="text-[10px] text-gray-400">
                      Splits the active background pipeline into reflective, symmetrical triangular facets to form a living crystal mandala.
                    </p>

                    {isKaleidoscopeActive && (
                      <div className="space-y-3 pt-2 border-t border-zinc-800 text-xs">
                        <div>
                          <div className="flex justify-between text-[11px] text-gray-400 mb-1 font-mono">
                            <span>Symmetry Facets (Wedges): {kaleidoscopeFacets}</span>
                          </div>
                          <input
                            type="range"
                            min="4"
                            max="16"
                            step="2"
                            value={kaleidoscopeFacets}
                            onChange={(e) => setKaleidoscopeFacets(parseInt(e.target.value))}
                            className="w-full accent-indigo-500 bg-zinc-800 h-1 rounded-lg cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] text-gray-400 mb-1 font-mono">
                            <span>Wedge Rotation Speed: {kaleidoscopeSpeed}x</span>
                          </div>
                          <input
                            type="range"
                            min="0.2"
                            max="3"
                            step="0.2"
                            value={kaleidoscopeSpeed}
                            onChange={(e) => setKaleidoscopeSpeed(parseFloat(e.target.value))}
                            className="w-full accent-indigo-500 bg-zinc-800 h-1 rounded-lg cursor-pointer"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-[#2A2A2E] pt-3 flex items-center justify-between text-[10px] text-gray-500 font-mono mt-4">
                  <span>Renderer pipeline: {isKaleidoscopeActive ? 'Kaleidoscope Mirror' : (['Static', 'SVA Vector', 'SVA', 'Exo Video', 'Live Shader'][activeMergedTokens.anim_type] || 'Unresolved')}</span>
                  <span>VSync locked 60 FPS</span>
                </div>
              </div>
            )}

            {activeTab === 'icons' && (
              <div className="bg-[#0A0A0B] text-[#E0E0E0] rounded-3xl border border-[#2A2A2E] p-6 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase font-bold">
                      Icon Pack Registry
                    </span>
                    <h2 className="text-base font-extrabold tracking-tight text-white flex items-center gap-1.5 mt-0.5">
                      <Icons.Component size={16} className="text-indigo-400" />
                      Pack Customizer & Tokens
                    </h2>
                    <p className="text-[10px] text-gray-400 mt-1">
                      Apply customizable styles to standard system packages. Toggle styles to apply outline minimalistic skins, filled glassmorphism, glowing gradients, or extruded 3D glossy shapes.
                    </p>
                  </div>

                  {/* Icon Styles selection */}
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    {[
                      { id: 1, label: 'Minimal Default', icon: 'Sun', desc: 'Sleek white outlines' },
                      { id: 2, label: 'Glassmorphism', icon: 'Layers', desc: 'Frosted backplates' },
                      { id: 3, label: 'Gradient Glow', icon: 'Sparkles', desc: 'Accent neon hues' },
                      { id: 4, label: '3D Glossy Shape', icon: 'Shapes', desc: 'Extruded high-gloss' },
                    ].map((st) => (
                      <button
                        key={st.id}
                        onClick={() => handleTokenChange({ icon_style: st.id })}
                        className={`p-3 rounded-xl border flex flex-col items-center text-center gap-1.5 transition-all ${
                          activeMergedTokens.icon_style === st.id
                            ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                            : 'border-[#2A2A2E] bg-black/40 text-gray-400 hover:text-white'
                        }`}
                      >
                        <span className="font-extrabold text-[11px] block">{st.label}</span>
                        <span className="text-[8px] text-gray-500 block leading-tight">{st.desc}</span>
                      </button>
                    ))}
                  </div>

                  {/* Icon details slider */}
                  <div className="space-y-3 bg-black/20 border border-[#2A2A2E] p-4 rounded-xl text-xs mt-4">
                    <h3 className="text-xs font-bold text-gray-300">Dimension Tokens</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex justify-between text-[11px] text-gray-400 mb-1">
                          <span>Icon Size: {activeMergedTokens.icon_size}px</span>
                        </div>
                        <input
                          type="range"
                          min="36"
                          max="56"
                          value={activeMergedTokens.icon_size}
                          onChange={(e) => handleTokenChange({ icon_size: parseInt(e.target.value) })}
                          className="w-full accent-indigo-500 bg-zinc-850 h-1 rounded-lg cursor-pointer"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-[11px] text-gray-400 mb-1">
                          <span>Corner Radius: {activeMergedTokens.icon_corner}px</span>
                        </div>
                        <input
                          type="range"
                          min="4"
                          max="24"
                          value={activeMergedTokens.icon_corner}
                          onChange={(e) => handleTokenChange({ icon_corner: parseInt(e.target.value) })}
                          className="w-full accent-indigo-500 bg-zinc-850 h-1 rounded-lg cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#2A2A2E] pt-3 flex items-center justify-between text-[10px] text-gray-500 font-mono mt-4">
                  <span>Icon Style Active: Style #{activeMergedTokens.icon_style}</span>
                  <span>90+ App Packages Themed</span>
                </div>
              </div>
            )}

            {activeTab === 'creator' && (
              <div className="h-full flex flex-col justify-between">
                <CreatorStudio
                  onAddCustomTheme={handleAddCustomTheme}
                  onApplyTheme={handleApplyThemeDirectly}
                  onTokenChange={handleTokenChange}
                  activeTokens={activeMergedTokens}
                />
              </div>
            )}

            {activeTab === 'commander' && (
              <CommanderTab
                activeTheme={activeTheme}
                onApplyTheme={handleApplyThemeDirectly}
                onAddCustomTheme={handleAddCustomTheme}
                onTokenChange={handleTokenChange}
                activeTokens={activeMergedTokens}
              />
            )}
          </div>

          {/* Tab switching or secondary panels (like Puzzle engine game) */}
          {activeTab === 'wallpapers' && (
            <div className="px-4 pb-4">
              <ThemePuzzleGame
                activeTheme={activeTheme}
                isSlidingPuzzleActive={isSlidingPuzzleActive}
                setIsSlidingPuzzleActive={setIsSlidingPuzzleActive}
                slidingPuzzleGridSize={slidingPuzzleGridSize}
                setSlidingPuzzleGridSize={setSlidingPuzzleGridSize}
                puzzleBoard={puzzleBoard}
                puzzleMoves={puzzleMoves}
                puzzleSolved={puzzleSolved}
                handlePuzzleTileClick={handlePuzzleTileClick}
                initializePuzzle={initializePuzzle}
                handleAutoSolvePuzzle={handleAutoSolvePuzzle}
              />
            </div>
          )}

          {/* 4. PIXEL-PERFECT GLASSMORPHIC BOTTOM FLOATING NAVIGATION BAR */}
          <div className="px-4 py-3 border-t border-[#2A2A2E] bg-[#111114] backdrop-blur-xl flex items-center justify-around rounded-b-3xl">
            <button
              onClick={() => setActiveTab('themes')}
              className={`flex-1 py-2 flex flex-col items-center gap-1 text-xs transition-colors ${
                activeTab === 'themes' ? 'text-indigo-400 font-bold' : 'text-gray-400 hover:text-white'
              }`}
              id="nav-tab-themes"
            >
              <Icons.Palette size={18} />
              <span>Themes</span>
            </button>

            <button
              onClick={() => setActiveTab('wallpapers')}
              className={`flex-1 py-2 flex flex-col items-center gap-1 text-xs transition-colors ${
                activeTab === 'wallpapers' ? 'text-indigo-400 font-bold' : 'text-gray-400 hover:text-white'
              }`}
              id="nav-tab-wallpapers"
            >
              <Icons.Tv size={18} />
              <span>Wallpapers</span>
            </button>

            <button
              onClick={() => setActiveTab('icons')}
              className={`flex-1 py-2 flex flex-col items-center gap-1 text-xs transition-colors ${
                activeTab === 'icons' ? 'text-indigo-400 font-bold' : 'text-gray-400 hover:text-white'
              }`}
              id="nav-tab-icons"
            >
              <Icons.Shapes size={18} />
              <span>Icons</span>
            </button>

            <button
              onClick={() => setActiveTab('creator')}
              className={`flex-1 py-2 flex flex-col items-center gap-1 text-xs transition-colors ${
                activeTab === 'creator' ? 'text-indigo-400 font-bold' : 'text-gray-400 hover:text-white'
              }`}
              id="nav-tab-creator"
            >
              <Icons.Cpu size={18} />
              <span>Creator Studio</span>
            </button>

            <button
              onClick={() => setActiveTab('commander')}
              className={`flex-1 py-2 flex flex-col items-center gap-1 text-xs transition-colors ${
                activeTab === 'commander' ? 'text-indigo-400 font-bold' : 'text-gray-400 hover:text-white'
              }`}
              id="nav-tab-commander"
            >
              <Icons.Terminal size={18} />
              <span>Commander</span>
            </button>
          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#2A2A2E] bg-black/40 py-4 px-6 text-center text-xs text-gray-500 font-mono mt-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        <p>© 2026 Sovereign Theme Store. All rights reserved.</p>
        <p className="text-[10px] text-gray-500">
          Powered by Gemini 3.5 & Vulkan-Accelerated Rendering Pipeline
        </p>
      </footer>
    </div>
  );
}
