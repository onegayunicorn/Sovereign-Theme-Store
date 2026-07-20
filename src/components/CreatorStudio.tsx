/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import * as Icons from 'lucide-react';
import { ThemeItem, ChatMessage, ThemeTokens } from '../types';

interface CreatorStudioProps {
  onAddCustomTheme: (newTheme: ThemeItem) => void;
  onApplyTheme: (theme: ThemeItem) => void;
  onTokenChange: (newTokens: Partial<ThemeTokens>) => void;
  activeTokens: ThemeTokens;
}

// Quick click mockup photo uploads
const SAMPLE_PHOTOS = [
  { id: 'nebula', label: 'Mystic Nebula', color: 'linear-gradient(135deg, #3b0764 0%, #1d4ed8 100%)', desc: 'Galactic stardust photo' },
  { id: 'neon', label: 'Tokyo Neon', color: 'linear-gradient(135deg, #030712 0%, #ec4899 100%)', desc: 'Vibrant city neon street' },
  { id: 'ocean', label: 'Deep Abyss', color: 'linear-gradient(135deg, #022c22 0%, #0369a1 100%)', desc: 'Bioluminescent ocean current' },
  { id: 'sakura', label: 'Sakura Garden', color: 'linear-gradient(135deg, #fdf2f8 0%, #f472b6 100%)', desc: 'Cherry blossom orchard' },
];

export const CreatorStudio: React.FC<CreatorStudioProps> = ({
  onAddCustomTheme,
  onApplyTheme,
  onTokenChange,
  activeTokens,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Greetings, Creator. I am the Sovereign AI Wallpaper Engine. Upload a photo or type a design prompt, and I will mathematically synthesize custom, high-fidelity gyro and moving wallpapers directly into your library! Try selecting one of the photo templates below or request specialized rendering shaders (Kaleidoscope, Reality Report, or Teleos).",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [userInput, setUserInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Simulated upload state
  const [selectedPhoto, setSelectedPhoto] = useState<typeof SAMPLE_PHOTOS[0] | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Live shader mode states
  const [kaleidoscope, setKaleidoscope] = useState(false);
  const [realityReport, setRealityReport] = useState(false);
  const [teleos, setTeleos] = useState(false);

  // File upload drag handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      mockPhotoUpload(file.name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      mockPhotoUpload(e.target.files[0].name);
    }
  };

  const mockPhotoUpload = (fileName: string) => {
    // Dynamically mock an uploaded template card based on the filename
    const mockPhoto = {
      id: 'uploaded_' + Date.now(),
      label: fileName,
      color: `linear-gradient(135deg, #${Math.floor(Math.random() * 16777215).toString(16)} 0%, #111 100%)`,
      desc: 'User custom photo upload',
    };
    setSelectedPhoto(mockPhoto);
    
    // Auto insert an info message
    const infoMessage: ChatMessage = {
      id: 'upload_info_' + Date.now(),
      role: 'user',
      text: `[Uploaded photo: ${fileName}] Generate a custom moving theme from this picture with dynamic gyro particles!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, infoMessage]);
  };

  const selectSamplePhoto = (photo: typeof SAMPLE_PHOTOS[0]) => {
    setSelectedPhoto(photo);
    const infoMessage: ChatMessage = {
      id: 'sample_info_' + Date.now(),
      role: 'user',
      text: `[Selected photo: ${photo.label}] Produce a matching animated live wallpaper matching these visual hues.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, infoMessage]);
  };

  // Submit AI Prompt (communicating with Server-Side Gemini API Proxy)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = userInput.trim();
    if (!prompt && !selectedPhoto) return;

    const userMsgText = prompt || `Create a theme matching the visual composition of the uploaded photo "${selectedPhoto?.label}".`;
    const userMessage: ChatMessage = {
      id: 'msg_' + Date.now(),
      role: 'user',
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setUserInput('');
    setIsGenerating(true);

    try {
      // Package query options
      const activeEffects = [];
      if (kaleidoscope) activeEffects.push('Kaleidoscope (Trig Mirrors)');
      if (realityReport) activeEffects.push('Reality Report (High-contrast glows)');
      if (teleos) activeEffects.push('Teleos (Chaos particle vector)');

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMsgText,
          selectedPhotoName: selectedPhoto?.label || '',
          effects: activeEffects,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (!response.ok) {
        throw new Error('AI Engine synthesis request failed');
      }

      const result = await response.json();
      
      // Construct a new custom theme item from the structured AI synthesis
      const synthesizedTokens: ThemeTokens = {
        wallpaper_tint: result.theme.tokens?.wallpaper_tint || activeTokens.wallpaper_tint,
        wallpaper_scroll: result.theme.tokens?.wallpaper_scroll ?? 1,
        icon_style: result.theme.tokens?.icon_style ?? 3,
        icon_size: result.theme.tokens?.icon_size ?? 48,
        icon_corner: result.theme.tokens?.icon_corner ?? 16,
        status_bar: result.theme.tokens?.status_bar || activeTokens.status_bar,
        nav_bar: result.theme.tokens?.nav_bar || activeTokens.nav_bar,
        quick_panel: result.theme.tokens?.quick_panel || activeTokens.quick_panel,
        accent_primary: result.theme.tokens?.accent_primary || '#fbbf24',
        accent_secondary: result.theme.tokens?.accent_secondary || '#ec4899',
        anim_type: result.theme.tokens?.anim_type ?? 4, // default to live shader wave
        anim_fps: 60,
        anim_loop: 1,
      };

      const newTheme: ThemeItem = {
        id: 'synthesis_' + Date.now(),
        name: result.theme.name || 'AI Synthesized Manifest',
        author: 'Sovereign AI',
        price: 0,
        isNew: true,
        isAnimated: true,
        isVideo: false,
        isFree: true,
        category: 'Abstract',
        description: result.theme.description || 'AI procedurally generated moving wallpaper.',
        thumbnailUrl: selectedPhoto?.color || 'linear-gradient(135deg, #1e1b4b 0%, #311042 100%)',
        tokens: synthesizedTokens,
      };

      // Add to main list, apply to mockup, and update chat feed
      onAddCustomTheme(newTheme);
      onApplyTheme(newTheme);

      const modelMessage: ChatMessage = {
        id: 'msg_model_' + Date.now(),
        role: 'model',
        text: result.message || `Successfully synthesized theme "${newTheme.name}"! I've loaded this into your device preview and customized the background generators.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        generatedAsset: {
          type: 'theme',
          id: newTheme.id,
          name: newTheme.name,
          thumbnailUrl: newTheme.thumbnailUrl,
          tokens: newTheme.tokens,
        },
      };

      setMessages((prev) => [...prev, modelMessage]);
      setSelectedPhoto(null); // clear upload on success

    } catch (err: any) {
      const errorMessage: ChatMessage = {
        id: 'msg_err_' + Date.now(),
        role: 'model',
        text: `Error: AI synthesis pipeline was interrupted. Make sure your GEMINI_API_KEY is configured in Settings.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full text-[#E0E0E0]">
      
      {/* LEFT SECTION: Engine Modulators & Photo Upload */}
      <div className="flex flex-col gap-5 bg-[#0A0A0B] p-6 rounded-3xl border border-[#2A2A2E] shadow-xl h-full justify-between">
        <div className="space-y-5">
          <div>
            <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase font-bold">
              ENGINE MODULATORS & INTERFACE
            </span>
            <h2 className="text-base font-extrabold tracking-tight mt-0.5 flex items-center gap-2 text-white">
              <Icons.PocketKnife size={16} className="text-indigo-400" />
              Moving & Gyro Configurator
            </h2>
          </div>

          {/* Special Shaders Panel */}
          <div className="bg-zinc-900/30 border border-[#2A2A2E] p-4 rounded-2xl space-y-4">
            <h3 className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
              <Icons.Workflow size={12} className="text-indigo-400" />
              Specialized Rendering Pipelines
            </h3>

            <div className="grid grid-cols-3 gap-2 text-xs">
              {/* Kaleidoscope */}
              <button
                onClick={() => {
                  setKaleidoscope(!kaleidoscope);
                  onTokenChange({ anim_type: 4 }); // switch to shader
                }}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-center transition-all ${
                  kaleidoscope
                    ? 'border-indigo-500 bg-indigo-600/10 text-indigo-300 shadow-[0_0_8px_rgba(99,102,241,0.2)]'
                    : 'border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:text-white'
                }`}
              >
                <Icons.Sparkles size={16} />
                <span className="font-bold text-[10px]">Kaleidoscope</span>
              </button>

              {/* Reality Report */}
              <button
                onClick={() => {
                  setRealityReport(!realityReport);
                  onTokenChange({ anim_type: 4 });
                }}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-center transition-all ${
                  realityReport
                    ? 'border-indigo-400 bg-indigo-400/10 text-indigo-300 shadow-[0_0_8px_rgba(129,140,248,0.1)]'
                    : 'border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:text-white'
                }`}
              >
                <Icons.Compass size={16} />
                <span className="font-bold text-[10px]">Reality Report</span>
              </button>

              {/* Teleos */}
              <button
                onClick={() => {
                  setTeleos(!teleos);
                  onTokenChange({ anim_type: 1 }); // switch to vector animation
                }}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-center transition-all ${
                  teleos
                    ? 'border-emerald-400 bg-emerald-400/10 text-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.1)]'
                    : 'border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:text-white'
                }`}
              >
                <Icons.Infinity size={16} />
                <span className="font-bold text-[10px]">Teleos Seed</span>
              </button>
            </div>
          </div>

          {/* Standard manual sliders */}
          <div className="space-y-3 bg-zinc-900/20 border border-zinc-900/60 p-4 rounded-2xl text-xs">
            <h3 className="text-xs font-bold text-zinc-300">Live Hardware Tweak Tokens</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                  <span>Accent Primary</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={activeTokens.accent_primary}
                    onChange={(e) => onTokenChange({ accent_primary: e.target.value })}
                    className="w-6 h-6 border-0 bg-transparent cursor-pointer rounded overflow-hidden"
                  />
                  <span className="text-[10px] font-mono text-zinc-300">{activeTokens.accent_primary}</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                  <span>Accent Secondary</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={activeTokens.accent_secondary}
                    onChange={(e) => onTokenChange({ accent_secondary: e.target.value })}
                    className="w-6 h-6 border-0 bg-transparent cursor-pointer rounded overflow-hidden"
                  />
                  <span className="text-[10px] font-mono text-zinc-300">{activeTokens.accent_secondary}</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                <span>Rendering Target Mode</span>
              </div>
              <div className="flex gap-1">
                {['Static', 'SVA Vector', 'Exo Video', 'Live GLES Shader'].map((mode, idx) => {
                  const valMap = [0, 1, 3, 4];
                  const codeVal = valMap[idx];
                  const isActive = activeTokens.anim_type === codeVal;
                  return (
                    <button
                      key={mode}
                      onClick={() => onTokenChange({ anim_type: codeVal })}
                      className={`flex-1 py-1 rounded text-[10px] font-bold border transition-all ${
                        isActive
                          ? 'bg-zinc-200 border-white text-black font-bold'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive photo selector / drag-and-drop file upload */}
          <div className="space-y-3.5">
            <h3 className="text-xs font-bold text-zinc-300 flex items-center gap-1">
              <Icons.UploadCloud size={13} className="text-zinc-400" />
              Upload Source Photo for AI Synthesis
            </h3>

            {/* Drag & Drop Frame */}
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-1.5 ${
                dragActive
                  ? 'border-indigo-500 bg-indigo-600/5 text-indigo-200'
                  : 'border-[#2A2A2E] hover:border-zinc-700 bg-zinc-900/20 hover:bg-zinc-900/30'
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              <Icons.FolderUp className="text-zinc-500 group-hover:text-zinc-400" size={22} />
              <div className="text-[11px] text-zinc-300 font-sans">
                Drag-and-drop high-res photo or <span className="text-indigo-400 font-bold hover:underline">browse files</span>
              </div>
              <p className="text-[9px] text-zinc-500 font-mono">JPG, PNG, WebP up to 12MB</p>
            </div>

            {/* Quick Photo Templates */}
            <div>
              <p className="text-[10px] text-zinc-500 font-bold uppercase mb-1.5 tracking-wider font-mono">
                Or quick-click visual photo palette:
              </p>
              <div className="grid grid-cols-4 gap-2">
                {SAMPLE_PHOTOS.map((ph) => (
                  <button
                    key={ph.id}
                    onClick={() => selectSamplePhoto(ph)}
                    className={`group border rounded-lg p-1.5 flex flex-col items-start gap-1 transition-all ${
                      selectedPhoto?.id === ph.id
                        ? 'border-indigo-500 bg-indigo-600/5'
                        : 'border-[#2A2A2E] hover:border-zinc-700 bg-zinc-900/40'
                    }`}
                  >
                    <div
                      className="w-full h-8 rounded-md transition-transform group-hover:scale-105"
                      style={{ background: ph.color }}
                    />
                    <span className="text-[9px] font-bold text-zinc-300 truncate w-full block">
                      {ph.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Selected upload file feedback info banner */}
        {selectedPhoto && (
          <div className="bg-indigo-600/10 border border-indigo-500/30 p-2.5 rounded-xl flex items-center justify-between text-xs mt-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded" style={{ background: selectedPhoto.color }} />
              <div>
                <span className="font-bold text-indigo-300 text-[11px] block">{selectedPhoto.label}</span>
                <span className="text-[9px] text-zinc-400 font-mono">Palette mapped & ready</span>
              </div>
            </div>
            <button
              onClick={() => setSelectedPhoto(null)}
              className="text-zinc-400 hover:text-white font-bold p-1 bg-zinc-900 rounded-full"
            >
              <Icons.X size={10} />
            </button>
          </div>
        )}
      </div>

      {/* RIGHT SECTION: AI Creator Chat Interface */}
      <div className="flex flex-col bg-[#0A0A0B] rounded-3xl border border-[#2A2A2E] overflow-hidden shadow-xl h-full justify-between">
        
        {/* Chat top info box */}
        <div className="px-5 py-4 border-b border-[#2A2A2E] bg-zinc-900/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-extrabold font-mono text-sm shadow">
                Ω
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-zinc-950 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xs font-bold font-sans text-white">SOVEREIGN AI ENGINE</h3>
              <p className="text-[9px] text-emerald-400 font-mono">COHERENCE ACTIVE</p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-[9px] text-zinc-400 font-mono bg-zinc-900 px-2 py-1 rounded">
            <Icons.Cpu size={10} />
            <span>gemini-3.5-flash</span>
          </div>
        </div>

        {/* Conversation Thread Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
          {messages.map((m) => {
            const isModel = m.role === 'model';
            return (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[85%] ${
                  isModel ? 'mr-auto' : 'ml-auto flex-row-reverse'
                }`}
              >
                {/* Avatar */}
                {isModel && (
                  <div className="w-6 h-6 rounded-full bg-zinc-900 border border-[#2A2A2E] flex items-center justify-center text-[10px] font-bold text-indigo-400 shrink-0 select-none">
                    AI
                  </div>
                )}

                <div className="space-y-1">
                  {/* Bubble body */}
                  <div
                    className={`p-3 rounded-2xl text-xs font-sans leading-relaxed ${
                      isModel
                        ? 'bg-[#121214] text-zinc-100 border border-[#2A2A2E] rounded-tl-none'
                        : 'bg-indigo-600 text-white font-medium rounded-tr-none shadow-md'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{m.text}</p>
                    
                    {/* Render attachment badge if model synthesized a theme download shortcut */}
                    {m.generatedAsset && (
                      <div className="mt-3 p-2.5 bg-black/60 rounded-xl border border-[#2A2A2E] flex items-center justify-between text-[11px] font-mono text-zinc-300">
                        <div className="flex items-center gap-2">
                          <Icons.Download className="text-indigo-400 animate-bounce" size={14} />
                          <div>
                            <span className="font-bold text-zinc-100 block truncate max-w-[150px]">
                              {m.generatedAsset.name}
                            </span>
                            <span className="text-[9px] text-zinc-500 block">Proceed to Apply theme</span>
                          </div>
                        </div>
                        <button
                          onClick={() => onApplyTheme(m.generatedAsset as any)}
                          className="px-2.5 py-1 bg-indigo-600 text-white font-bold rounded hover:bg-indigo-500 transition-colors text-[9px]"
                        >
                          APPLY NOW
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Timestamp details */}
                  <div className={`text-[8px] text-zinc-600 font-mono ${!isModel && 'text-right'}`}>
                    {m.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {isGenerating && (
            <div className="flex gap-3 max-w-[85%] mr-auto">
              <div className="w-6 h-6 rounded-full bg-zinc-900 border border-[#2A2A2E] flex items-center justify-center text-[10px] font-bold text-indigo-400 shrink-0 animate-spin">
                <Icons.Cpu size={12} />
              </div>
              <div className="bg-[#121214] text-zinc-400 border border-[#2A2A2E] p-3 rounded-2xl rounded-tl-none text-xs flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider font-bold">
                  Synthesizing Parallax Manifold...
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Chat input box */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-[#2A2A2E] bg-zinc-900/10 flex gap-2">
          <input
            type="text"
            placeholder={
              selectedPhoto
                ? `Explain the type of wallpaper you want from "${selectedPhoto.label}"...`
                : "Type custom wallpaper design request..."
            }
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            disabled={isGenerating}
            className="flex-1 bg-[#121214] border border-[#2A2A2E] rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isGenerating || (!userInput.trim() && !selectedPhoto)}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-colors shrink-0 flex items-center justify-center disabled:opacity-50"
          >
            <Icons.Send size={14} />
          </button>
        </form>

      </div>

    </div>
  );
};
