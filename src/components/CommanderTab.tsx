/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, 
  Cpu, 
  Sparkles, 
  Workflow, 
  Play, 
  RotateCcw, 
  Radio, 
  Zap, 
  ShieldCheck, 
  Trophy, 
  Compass, 
  Waves,
  Heart,
  ChevronRight,
  Send,
  Code,
  Gauge,
  Layers,
  Database
} from 'lucide-react';
import { ThemeItem, ThemeTokens } from '../types';

interface CommanderTabProps {
  activeTheme: ThemeItem;
  onApplyTheme: (theme: ThemeItem) => void;
  onAddCustomTheme: (theme: ThemeItem) => void;
  onTokenChange: (newTokens: Partial<ThemeTokens>) => void;
  activeTokens: ThemeTokens;
}

interface NarrativeNode {
  id: string;
  story: string;
  choices: {
    text: string;
    nextNodeId: string;
    coherenceDelta: number;
    sovereignAIPanel: string;
    nexusAIPanel: string;
    tokensOverride?: Partial<ThemeTokens>;
  }[];
  isEnding?: boolean;
  unlockedTheme?: {
    id: string;
    name: string;
    desc: string;
    category: string;
    accentPrimary: string;
    accentSecondary: string;
    animType: number;
    thumbnailUrl: string;
  };
}

// 4x4 Matrix cells for the Puzzle Matrix Algorithm
interface MatrixCell {
  row: number;
  col: number;
  label: string;
  mappedPackage: string;
  status: 'idle' | 'resolving' | 'synced' | 'error';
  coherenceWeight: number;
}

export const CommanderTab: React.FC<CommanderTabProps> = ({
  activeTheme,
  onApplyTheme,
  onAddCustomTheme,
  onTokenChange,
  activeTokens,
}) => {
  // Telemetry real-time numbers
  const [coherence, setCoherence] = useState(0.72);
  const [gpuLoad, setGpuLoad] = useState(24);
  const [frameDelta, setFrameDelta] = useState(16.4);
  const [teleosSeed, setTeleosSeed] = useState('0xAE8F-9:19.5');
  const [isCompiling, setIsCompiling] = useState(false);

  // Free Tier Slot constraint state
  const [freeSlotLimitReached, setFreeSlotLimitReached] = useState(false);
  const [premiumCollection, setPremiumCollection] = useState<string[]>([]);

  // Narrative Protocol State
  const [currentNodeId, setCurrentNodeId] = useState<'intro' | string>('intro');
  const [narrativeHistory, setNarrativeHistory] = useState<string[]>([]);
  const [sovereignAIPrompt, setSovereignAIPrompt] = useState(
    'Awaiting directive sequence. Let us construct something breathtaking.'
  );
  const [nexusAICode, setNexusAICode] = useState(
    '// Ω-Engine awaiting initialization\n#version 300 es\nvoid main() {\n  outColor = vec4(0.0);\n}'
  );

  // Sovereign State Memory (SSM) persistent state
  const [coherenceHistory, setCoherenceHistory] = useState<number[]>([0.720, 0.745, 0.790, 0.840, 0.910]);
  const [completedQuests, setCompletedQuests] = useState<string[]>(['Ocean Abyss Discovery', 'Chrono Restore Quest']);
  const [preferredShader, setPreferredShader] = useState<string>('GLES 3.0 Bioluminescent Wave');
  const [iconAffinity, setIconAffinity] = useState({ metal: 45, neon: 35, minimal: 20 });
  const [motionTolerance, setMotionTolerance] = useState<number>(75);
  const [aiAlignment, setAiAlignment] = useState<number>(50); // Balance scale: 0-100 (50 is balanced)

  // Side effect to dynamically append coherence history
  useEffect(() => {
    setCoherenceHistory((prev) => {
      if (prev[prev.length - 1] === coherence) return prev;
      const next = [...prev, coherence];
      if (next.length > 7) next.shift();
      return next;
    });
  }, [coherence]);

  // Handler for Glass Bloom Ritual (Overlay Engine + Render Engine)
  const handleGlassBloomRitual = () => {
    if (isCompiling) return;
    setIsCompiling(true);
    
    // Set shader state in SSM
    setPreferredShader('GLES 3.2 Glass Bloom Plasma');
    setAiAlignment((prev) => Math.max(15, prev - 12)); // Aesthetic bias fuchsia
    setGpuLoad(88);
    setFrameDelta(15.9);

    setSovereignAIPrompt(
      'Glass Bloom Ritual active! Synthesizing translucent pink-amethyst overlays and coupling them into the native GLES Render Engine wave cycle.'
    );
    setNexusAICode(
      '#version 320 es\n// GLASS BLOOM ACTIVE\nprecision highp float;\nout vec4 color;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / vec2(1440, 3088);\n  float wave = sin(uv.x * 12.0 + u_time * 2.5);\n  color = vec4(0.85, 0.27, 0.94, 0.25) * (0.5 + 0.5 * wave);\n}'
    );

    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatLog((prev) => [
      ...prev,
      {
        role: 'nexus',
        text: '[RITUAL-START] Glass Bloom Ritual initiated! Overlay Engine (glass alpha + base tint) coupling with GLES Render Engine wave parameters...',
        time: timeNow
      }
    ]);

    setTimeout(() => {
      // Trigger token override
      onTokenChange({
        wallpaper_tint: 'rgba(217, 70, 239, 0.25)', // fuchsia glassmorphic glow tint
        status_bar: 'rgba(15, 23, 42, 0.85)',
        quick_panel: 'rgba(30, 41, 59, 0.95)',
        accent_primary: '#ec4899', // Fuchsia hot
        accent_secondary: '#a855f7' // Purple velvet
      });

      // Boost coherence ratio
      setCoherence((old) => Math.min(1.0, parseFloat((old + 0.05).toFixed(3))));

      setChatLog((prev) => [
        ...prev,
        {
          role: 'sovereign',
          text: 'Ritual Complete. Successfully fused Liquid Glass translucency loops into the active wave-plasma background shader. Coherence increased!',
          time: timeNow
        }
      ]);
      setIsCompiling(false);
    }, 1200);
  };

  // Handler for Particle Memory Ritual (Particle Engine + Creator Studio)
  const handleParticleMemoryRitual = () => {
    if (isCompiling) return;
    setIsCompiling(true);

    // Update SSM parameters
    setMotionTolerance(95);
    setAiAlignment((prev) => Math.min(85, prev + 15)); // Technical bias cyan
    setGpuLoad(94);
    setFrameDelta(14.2);

    setSovereignAIPrompt(
      'Particle Memory Ritual active. Merging Vulkan particle physics vectors with AI prompt-synthesis weight layers.'
    );
    setNexusAICode(
      '#version 300 es\n// VULKAN PARTICLE BUFFER EXTREME\nuniform vec3 u_forces;\nvoid main() {\n  vec3 vel = get_particle_velocity(gl_VertexID);\n  vec3 next_vel = vel * 0.98 + u_forces * dT;\n  write_back(next_vel, 8192/*sparkles*/);\n}'
    );

    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatLog((prev) => [
      ...prev,
      {
        role: 'sovereign',
        text: '[RITUAL-START] Particle Memory Ritual active. Merging Vulkan particle physics vectors with AI prompt-synthesis weight layers...',
        time: timeNow
      }
    ]);

    setTimeout(() => {
      // Override tokens for high particles
      onTokenChange({
        anim_fps: 60,
        wallpaper_scroll: 1, // Full parallax flow
        accent_primary: '#06b6d4', // Cyan electric
        accent_secondary: '#10b981' // Emerald pulse
      });

      // Boost coherence
      setCoherence((old) => Math.min(1.0, parseFloat((old + 0.04).toFixed(3))));

      setChatLog((prev) => [
        ...prev,
        {
          role: 'nexus',
          text: 'Vulkan particle buffer upgraded to 8192 active responsive embers. Parallax vector feedback loops bound to accelerometer layers.',
          time: timeNow
        }
      ]);
      setIsCompiling(false);
    }, 1200);
  };

  // Handler for Icon Chrono-Restoration (Puzzle Engine + Icons Mapper)
  const handleChronoRestorationRitual = () => {
    if (isCompiling) return;
    setIsCompiling(true);

    // Update SSM
    setIconAffinity({ metal: 65, neon: 15, minimal: 20 });
    setGpuLoad(72);
    setFrameDelta(16.1);

    setSovereignAIPrompt(
      'Chrono-Restoration activated! Forcing complete GLES-level package mapping synchronization across the active matrix.'
    );
    setNexusAICode(
      '// CHRONO-RESTORATION ACTIVE\nimport com.samsung.android.calendar;\nimport com.android.settings;\nvoid main() {\n  sync_package_assets(MANDATORY_12_MAP);\n  lock_coherence_factor(0.945);\n}'
    );

    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatLog((prev) => [
      ...prev,
      {
        role: 'nexus',
        text: '[RITUAL-START] Icon Chrono-Restoration sequence engaged. Enforcing package-level alignment with Puzzle Matrix golden ratio keys...',
        time: timeNow
      }
    ]);

    // Animate matrix resolution
    setTimeout(() => {
      setMatrixCells((prev) => prev.map((cell) => ({ ...cell, status: 'synced' })));
      setCoherence(0.945); // Set to Target locked ratio!

      onTokenChange({
        icon_style: 4, // 3D/Premium chrome style
        icon_corner: 20, // Rounded luxury corners
        icon_size: 52 // High-density grid display scale
      });

      // Track completed quest
      setCompletedQuests(prev => prev.includes('Chrono restoration') ? prev : [...prev, 'Chrono restoration']);

      setChatLog((prev) => [
        ...prev,
        {
          role: 'sovereign',
          text: 'Chrono-Restoration complete. Resolved all 12 system icon coordinate nodes, bypassing previous compilation constraints. Theme coherence locked at Φ 0.945!',
          time: timeNow
        }
      ]);
      setIsCompiling(false);
    }, 1500);
  };

  // Puzzle Matrix Algorithm (4x4 Grid representation of the 12-Icon System Mapper + 4 Core Engines)
  const [matrixCells, setMatrixCells] = useState<MatrixCell[]>([]);
  const [activeCellIndex, setActiveCellIndex] = useState<number | null>(null);

  // Initialize Matrix Cells
  useEffect(() => {
    const initialCells: MatrixCell[] = [
      { row: 0, col: 0, label: 'Calendar icon', mappedPackage: 'com.samsung.android.calendar', status: 'idle', coherenceWeight: 0.02 },
      { row: 0, col: 1, label: 'Notes icon', mappedPackage: 'com.samsung.android.app.notes', status: 'idle', coherenceWeight: 0.02 },
      { row: 0, col: 2, label: 'Health icon', mappedPackage: 'com.samsung.android.health', status: 'idle', coherenceWeight: 0.02 },
      { row: 0, col: 3, label: 'My Files icon', mappedPackage: 'com.samsung.android.myfiles', status: 'idle', coherenceWeight: 0.02 },
      
      { row: 1, col: 0, label: 'Gallery icon', mappedPackage: 'com.sec.android.gallery3d', status: 'idle', coherenceWeight: 0.02 },
      { row: 1, col: 1, label: 'Messages icon', mappedPackage: 'com.samsung.android.messaging', status: 'idle', coherenceWeight: 0.02 },
      { row: 1, col: 2, label: 'Q Finder utility', mappedPackage: 'com.samsung.android.qfinder', status: 'idle', coherenceWeight: 0.02 },
      { row: 1, col: 3, label: 'Settings app', mappedPackage: 'com.android.settings', status: 'idle', coherenceWeight: 0.02 },
      
      { row: 2, col: 0, label: 'Camera utility', mappedPackage: 'com.sec.android.app.camera', status: 'idle', coherenceWeight: 0.02 },
      { row: 2, col: 1, label: 'Phone dialer', mappedPackage: 'com.samsung.android.dialer', status: 'idle', coherenceWeight: 0.02 },
      { row: 2, col: 2, label: 'Clock package', mappedPackage: 'com.sec.android.app.clockpackage', status: 'idle', coherenceWeight: 0.02 },
      { row: 2, col: 3, label: 'Tools bundle', mappedPackage: 'com.samsung.android.toolbox', status: 'idle', coherenceWeight: 0.02 },
      
      { row: 3, col: 0, label: 'Aspect Engine', mappedPackage: '9:19.5 fluid aspect ratio', status: 'idle', coherenceWeight: 0.04 },
      { row: 3, col: 1, label: 'Overlay Manager', mappedPackage: '.samsungtheme DRM compiler', status: 'idle', coherenceWeight: 0.04 },
      { row: 3, col: 2, label: 'Particle Loop', mappedPackage: 'Vulkan physics particle loop', status: 'idle', coherenceWeight: 0.04 },
      { row: 3, col: 3, label: 'Render Pipeline', mappedPackage: 'GLES 3.0 Fragment Shader', status: 'idle', coherenceWeight: 0.04 },
    ];
    setMatrixCells(initialCells);
  }, []);

  // Fluctuating Telemetry simulator
  useEffect(() => {
    const telemetryInterval = setInterval(() => {
      // GPU Load slight fluctuations around base
      setGpuLoad((prev) => {
        const base = isCompiling ? 78 : 28;
        const change = (Math.random() - 0.5) * 4;
        return Math.max(10, Math.min(99, Math.round(base + change)));
      });

      // Frame delta strictly <= 16.66ms for 60fps
      setFrameDelta((prev) => {
        const target = isCompiling ? 15.8 : 16.3;
        const change = (Math.random() - 0.5) * 0.4;
        return parseFloat(Math.max(12.1, Math.min(16.66, target + change)).toFixed(2));
      });
    }, 1200);

    return () => clearInterval(telemetryInterval);
  }, [isCompiling]);

  // Dynamic Prompt Submission (Creative Sandbox Mode)
  const [customPrompt, setCustomPrompt] = useState('');
  const [chatLog, setChatLog] = useState<{ role: 'user' | 'sovereign' | 'nexus'; text: string; time: string }[]>([
    { role: 'sovereign', text: 'I have mapped the Teleos stream. State your design prompt to procedurally build your Sovereign single-slot sandbox.', time: '01:58' },
    { role: 'nexus', text: 'Aspect check locked at 9:19.5 (1440x3088 px). DRM sign pipeline initialized. Awaiting compile signal.', time: '01:58' }
  ]);

  const handleSendPrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;

    const userText = customPrompt.trim();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setChatLog((prev) => [...prev, { role: 'user', text: userText, time: timeNow }]);
    setCustomPrompt('');
    setIsCompiling(true);

    // Simulate AI synthesis process
    setTimeout(() => {
      // Update telemetry
      const newCoherence = Math.min(0.985, parseFloat((0.72 + Math.random() * 0.22).toFixed(3)));
      setCoherence(newCoherence);

      // Sovereign AI response
      const randomSeed = '0x' + Math.floor(Math.random() * 65535).toString(16).toUpperCase() + '-9:19.5';
      setTeleosSeed(randomSeed);

      // Modify active tokens on simulator
      onTokenChange({
        accent_primary: '#8b5cf6',
        accent_secondary: '#3b82f6',
        wallpaper_tint: 'rgba(99, 102, 241, 0.15)',
        anim_type: 4, // Live GLES shader wave
      });

      setChatLog((prev) => [
        ...prev,
        {
          role: 'sovereign',
          text: `Creative directive accepted! Synthesized custom aspect-ratio tokens based on "${userText}". Proposed Stochastic Seed: ${randomSeed}. I have calibrated the purple-blue bioluminescent glow overlay.`,
          time: timeNow
        },
        {
          role: 'nexus',
          text: `Vulkan Renderer v4 updated with compiled shader program. Aspect check passed. Coherence Φ increased to ${newCoherence}. Ready to commit!`,
          time: timeNow
        }
      ]);
      setIsCompiling(false);
      setFreeSlotLimitReached(true); // User used their 1 single slot creation limit!
    }, 1500);
  };

  // Puzzle Matrix cell solver click
  const resolveMatrixCell = (index: number) => {
    setMatrixCells((prev) => {
      const updated = [...prev];
      const cell = updated[index];
      if (cell.status === 'synced') return updated;

      cell.status = 'synced';
      
      // Update coherence ratio
      setCoherence((old) => {
        const val = parseFloat((old + cell.coherenceWeight).toFixed(3));
        return Math.min(1.0, val);
      });

      return updated;
    });
  };

  const autoResolveAllCells = () => {
    setMatrixCells((prev) => prev.map(c => ({ ...c, status: 'synced' })));
    setCoherence(0.945); // Target coherence locked!
  };

  const handleDeployTheme = () => {
    if (isCompiling) return;
    setIsCompiling(true);
    
    setTimeout(() => {
      setIsCompiling(false);
      // Construct a new item
      const compiledTheme: ThemeItem = {
        id: 'commander_compiled_' + Date.now(),
        name: 'Sovereign Core Sandbox',
        author: 'Sovereign AI + Nexus AI',
        price: 0,
        isNew: true,
        isAnimated: true,
        isVideo: false,
        isFree: true,
        category: 'Abstract',
        description: `Procedurally compiled custom wallpaper using seed ${teleosSeed} under aspect constraint Φ 0.945.`,
        thumbnailUrl: 'linear-gradient(135deg, #1e1b4b 0%, #311042 100%)',
        tokens: {
          ...activeTokens,
          accent_primary: '#8b5cf6',
          accent_secondary: '#3b82f6',
          anim_type: 4,
        }
      };

      onAddCustomTheme(compiledTheme);
      onApplyTheme(compiledTheme);

      alert(`THEME LAUNCHED! committed and deployed compiled theme package "Sovereign Core Sandbox" through Samsung Renderer v4 DRM controller.`);
    }, 1800);
  };

  // Branching Stories Database for Narrative Synthesis Protocol (Premium Tier)
  const NARRATIVE_TREE: Record<string, NarrativeNode> = {
    intro: {
      id: 'intro',
      story: 'The Teleos Stream hums as you open the Narrative Synthesis chamber. You are about to initiate an operational directive with the dual-AI system to construct premium, persistent system overlays. Sovereign AI awaits your core command path. Choose your destination expedition.',
      choices: [
        {
          text: 'Initiate "Deep Sea Abyss Expedition" (Abyss Flux style)',
          nextNodeId: 'abyss_start',
          coherenceDelta: 0.05,
          sovereignAIPanel: 'Fascinating. We will plunge into the twilight ocean layer. Envision bio-luminescent neon glass panels that offset under fluid pressure. Deep Emerald and Royal Cyan accents.',
          nexusAIPanel: 'Initializing GLES ocean wave fragment shader. Injecting glass_overlay token (#01182280) for 80% frosted glass backplate thickness.',
          tokensOverride: { accent_primary: '#06b6d4', accent_secondary: '#0284c7', wallpaper_tint: 'rgba(2, 44, 34, 0.2)' }
        },
        {
          text: 'Initiate "Quantum Particle Mesh Synthesis" (Nexus Ω style)',
          nextNodeId: 'quantum_start',
          coherenceDelta: 0.08,
          sovereignAIPanel: 'An impeccable choice. Quantum Magenta (#FF00FF) colliding with Neon Teal (#008080). We will map dynamic Voronoi crystal tessellation inside the sandbox.',
          nexusAIPanel: 'Aspect ratio constraint checked. Initializing Vulkan physics particle buffer. Spawning stochastic cell generators for structural grid alignment.',
          tokensOverride: { accent_primary: '#d946ef', accent_secondary: '#14b8a6', wallpaper_tint: 'rgba(0, 0, 0, 0.4)' }
        },
        {
          text: 'Initiate "Ancient Ruin Chrono-Restoration" (Yggdrasil style)',
          nextNodeId: 'ruin_start',
          coherenceDelta: 0.03,
          sovereignAIPanel: 'We go backward in time to restore bronze Celtic filigree and soft glowing amber floral veins. Earthy deep golds and warm, blooming emerald tones.',
          nexusAIPanel: 'Loading botanical noise function. Compiling parametric golden-ratio spiral shader. Frame rate targets steady at 60fps.',
          tokensOverride: { accent_primary: '#eab308', accent_secondary: '#10b981', wallpaper_tint: 'rgba(20, 10, 5, 0.3)' }
        }
      ]
    },

    // --- ABYSS BRANCH ---
    abyss_start: {
      id: 'abyss_start',
      story: 'You descend to 4,000 meters. The viewport is pure black, except for flickering organic sparks. Sovereign AI wants to activate the glassmorphic backplate blur. Nexus AI warns of GPU compute limits.',
      choices: [
        {
          text: 'Enable 100% Glassmorphic Frosted backplate with high blur',
          nextNodeId: 'abyss_deep',
          coherenceDelta: 0.08,
          sovereignAIPanel: 'Perfect. The interface now feels like heavy quartz crystals submerged in the depth. High-end aesthetic is achieved.',
          nexusAIPanel: 'Injecting backdrop-filter: blur(24px). Compiling multipass gaussian shader. Frame delta bumped to 15.9ms. Coherence increased!',
          tokensOverride: { icon_corner: 24, icon_style: 2 } // Glassmorphism icons
        },
        {
          text: 'Keep it minimalist dark cobalt to conserve rendering power',
          nextNodeId: 'abyss_minimal',
          coherenceDelta: 0.04,
          sovereignAIPanel: 'A conservative choice. It is clean and cold, emphasizing the starkness of the deep ocean void.',
          nexusAIPanel: 'Vulkan pass optimized. Frame delta optimized to 13.5ms. Custom cobalt minimal theme generated.',
          tokensOverride: { icon_corner: 12, icon_style: 1 }
        }
      ]
    },
    abyss_deep: {
      id: 'abyss_deep',
      story: 'Suddenly, a colossal bio-luminescent creature passes, casting vibrant neon turquoise rays through the fluid. The Coherence rises! Sovereign AI suggests compiling the final Premium "Abyss Flux" theme package.',
      choices: [
        {
          text: 'Deploy Premium Abyss Flux theme!',
          nextNodeId: 'abyss_complete',
          coherenceDelta: 0.12,
          sovereignAIPanel: 'Magnificent! The design is locked. We have synthesized deep ocean fluid motion and glass-molded layout.',
          nexusAIPanel: 'Committing git branch. Signing .samsungtheme DRM bundle. Quantum Coherence stabilized at Φ 0.945!',
        }
      ],
      isEnding: true,
      unlockedTheme: {
        id: 'abyss-flux-premium',
        name: 'Abyss Flux (Premium)',
        desc: 'Twilight ocean layer with high-contrast bio-luminescent glassmorphic panels and dynamic ocean wave shader.',
        category: 'Glassmorphism',
        accentPrimary: '#06b6d4',
        accentSecondary: '#0f766e',
        animType: 4,
        thumbnailUrl: 'linear-gradient(135deg, #011822 0%, #0369a1 50%, #083344 100%)'
      }
    },
    abyss_minimal: {
      id: 'abyss_minimal',
      story: 'The deep void stays dark. We lock the theme as the "Cobalt Minimalist" free slot layout. Sovereign sandbox updated.',
      choices: [
        {
          text: 'Complete Sandbox calibration',
          nextNodeId: 'intro',
          coherenceDelta: 0.01,
          sovereignAIPanel: 'Sandbox compiled. You can edit this slot anytime.',
          nexusAIPanel: 'Saved current tokens to single-slot config database.',
        }
      ],
      isEnding: true
    },

    // --- QUANTUM BRANCH ---
    quantum_start: {
      id: 'quantum_start',
      story: 'Quantum particles spin rapidly. Nexus AI has mapped the 12 system package targets, but the "Calendar" and "My Files" mappings are experiencing phase noise. Sovereign AI recommends injecting Magenta pulse triggers.',
      choices: [
        {
          text: 'Inject high-voltage Magenta quantum triggers into the grid',
          nextNodeId: 'quantum_coherent',
          coherenceDelta: 0.12,
          sovereignAIPanel: 'The color values are brilliant! The sparks now form a perfect Voronoi pattern resembling a crystalline digital rose.',
          nexusAIPanel: 'Phase noise neutralized! Calendar and My Files mapping locked successfully. Coherence ratio stabilized!',
          tokensOverride: { accent_primary: '#ff007f', accent_secondary: '#00f0ff', anim_type: 4 }
        },
        {
          text: 'Let Nexus AI run iterative low-noise neural calibration',
          nextNodeId: 'quantum_calibrated',
          coherenceDelta: 0.05,
          sovereignAIPanel: 'Slower, but the lines become extremely clean and mathematically precise. Soft lilac and cyan mesh.',
          nexusAIPanel: 'Running recursive neural fits. Mapping validated. Aspect fit correct. Theme store package ready.',
          tokensOverride: { accent_primary: '#a855f7', accent_secondary: '#06b6d4', anim_type: 1 }
        }
      ]
    },
    quantum_coherent: {
      id: 'quantum_coherent',
      story: 'Coherence leaps! The Ω-Engine is in a superposed state, completely synchronized with your phone aspect layout. The Dual-AIs are ready to forge the Ultra Premium "Quantum Mesh" Theme.',
      choices: [
        {
          text: 'Compile & Forge Premium Quantum Mesh Theme!',
          nextNodeId: 'quantum_complete',
          coherenceDelta: 0.15,
          sovereignAIPanel: 'Stunning! This is the peak of generative tech-art. The digital canvas is fully alive!',
          nexusAIPanel: 'Vulkan shader pipeline compiled. aspect ratio 9:19.5 lock confirmed. DRM-signed, publishing to Premium vault.',
        }
      ],
      isEnding: true,
      unlockedTheme: {
        id: 'quantum-mesh-premium',
        name: 'Quantum Mesh (Ultra Premium)',
        desc: 'Interactive Voronoi-based mosaic background with quantum magenta sparkles and high-performance Vulkan particle engine.',
        category: 'Quantum Mesh',
        accentPrimary: '#ff00ff',
        accentSecondary: '#008080',
        animType: 4,
        thumbnailUrl: 'linear-gradient(135deg, #0f051d 0%, #2e1065 50%, #0c0a0f 100%)'
      }
    },
    quantum_calibrated: {
      id: 'quantum_calibrated',
      story: 'The calibration is complete. A beautiful neon mesh is resolved. Forge premium theme?',
      choices: [
        {
          text: 'Deploy calibrated Quantum Mesh!',
          nextNodeId: 'quantum_complete',
          coherenceDelta: 0.10,
          sovereignAIPanel: 'Excellent calibration outcome.',
          nexusAIPanel: 'Aspect ratio verified. Publishing theme.',
        }
      ],
      isEnding: true,
      unlockedTheme: {
        id: 'quantum-mesh-calibrated',
        name: 'Quantum Mesh Lite',
        desc: 'Clean mathematically optimized cyan and magenta mesh background with real-time particle tracker.',
        category: 'Quantum Mesh',
        accentPrimary: '#a855f7',
        accentSecondary: '#06b6d4',
        animType: 1,
        thumbnailUrl: 'linear-gradient(135deg, #09090b 0%, #1e1b4b 100%)'
      }
    },

    // --- RUIN BRANCH ---
    ruin_start: {
      id: 'ruin_start',
      story: 'You arrive at the cyber-botanical ruins of Yggdrasil. The ancient stone columns are glowing with soft green moss. Sovereign AI asks you to seed the Teleos Stream with botanical growth algorithms.',
      choices: [
        {
          text: 'Seed with Celtic Oak spiral growth algorithm',
          nextNodeId: 'ruin_growth',
          coherenceDelta: 0.08,
          sovereignAIPanel: 'The gold patterns are gorgeous! Elegant geometric vines wrap around the system icons like modern organic armor.',
          nexusAIPanel: 'Stochastic seed calibrated. Spawning recursive golden-ratio branch vectors. Aspect checked.',
          tokensOverride: { accent_primary: '#fbbf24', accent_secondary: '#10b981', icon_corner: 18 }
        },
        {
          text: 'Select Neon Glowing Bloom algorithm',
          nextNodeId: 'ruin_bloom',
          coherenceDelta: 0.10,
          sovereignAIPanel: 'Neon Glowing Floral bloom! Emerald and amethyst floral bursts that expand softly outwards on touch.',
          nexusAIPanel: 'Outer bloom glow shader active. accent_primary glowing neon values deployed. Frame delta: 16.2ms.',
          tokensOverride: { accent_primary: '#f43f5e', accent_secondary: '#10b981', anim_type: 4 }
        }
      ]
    },
    ruin_growth: {
      id: 'ruin_growth',
      story: 'The organic patterns mesh perfectly. Sovereign AI indicates the "Yggdrasil Life Tree" premium theme is ready for deployment.',
      choices: [
        {
          text: 'Deploy Premium Yggdrasil Life Tree theme!',
          nextNodeId: 'ruin_complete',
          coherenceDelta: 0.12,
          sovereignAIPanel: 'Perfect synthesis of organic cyber-botany. Your slot limit has been bypassed!',
          nexusAIPanel: 'Committing code branch. DRM signature locked. Coherence locked at Φ 0.945.',
        }
      ],
      isEnding: true,
      unlockedTheme: {
        id: 'yggdrasil-life-premium',
        name: 'Yggdrasil Life Tree (Premium)',
        desc: 'Cyber-botanical ancient golden oak filigree with soft green glowing moss particle shaders.',
        category: 'Bloom',
        accentPrimary: '#fbbf24',
        accentSecondary: '#10b981',
        animType: 4,
        thumbnailUrl: 'linear-gradient(135deg, #1c1917 0%, #064e3b 50%, #0f172a 100%)'
      }
    },
    ruin_bloom: {
      id: 'ruin_bloom',
      story: 'Vibrant neon petals burst across the display grid. The "Pastel Floral Burst" premium theme is ready to compile.',
      choices: [
        {
          text: 'Deploy Premium Pastel Floral Burst Theme!',
          nextNodeId: 'ruin_complete',
          coherenceDelta: 0.11,
          sovereignAIPanel: 'A beautiful pastel bloom. Your wallpaper grid is fully alive!',
          nexusAIPanel: 'Glow buffer initialized. Compiled Voronoi outer glow shader sequence. Coherence verified.',
        }
      ],
      isEnding: true,
      unlockedTheme: {
        id: 'pastel-bloom-premium',
        name: 'Pastel Floral Burst (Premium)',
        desc: 'Vibrant blooming floral petals with outer glow bloom shader and touch physics emitters.',
        category: 'Bloom',
        accentPrimary: '#f43f5e',
        accentSecondary: '#10b981',
        animType: 4,
        thumbnailUrl: 'linear-gradient(135deg, #0f051d 0%, #4c0519 50%, #1c1917 100%)'
      }
    }
  };

  const handleNarrativeChoice = (choice: typeof NARRATIVE_TREE['intro']['choices'][0]) => {
    // Add choice to history
    setNarrativeHistory((prev) => [...prev, choice.text]);

    // Apply token overrides to simulation live preview
    if (choice.tokensOverride) {
      onTokenChange(choice.tokensOverride);
    }

    // Update Sovereign AI & Nexus AI text panels
    setSovereignAIPrompt(choice.sovereignAIPanel);
    setNexusAICode(choice.nexusAIPanel);

    // Apply coherence delta
    setCoherence((old) => {
      const val = parseFloat((old + choice.coherenceDelta).toFixed(3));
      return Math.min(1.0, val);
    });

    const targetNodeId = choice.nextNodeId;
    const targetNode = NARRATIVE_TREE[targetNodeId] || NARRATIVE_TREE[targetNodeId + '_complete'] || null;

    if (targetNode) {
      setCurrentNodeId(targetNodeId);
    } else {
      // Check if it is a completed node
      if (targetNodeId.endsWith('_complete')) {
        // Unlock premium theme!
        const currentNode = NARRATIVE_TREE[currentNodeId];
        if (currentNode?.unlockedTheme) {
          const uTheme = currentNode.unlockedTheme;
          
          const newPremiumTheme: ThemeItem = {
            id: uTheme.id,
            name: uTheme.name,
            author: 'Sovereign AI Narrative Store',
            price: 8.0, // Premium Tier!
            isNew: true,
            isAnimated: true,
            isVideo: false,
            isFree: false,
            category: uTheme.category,
            description: uTheme.desc,
            thumbnailUrl: uTheme.thumbnailUrl,
            tokens: {
              ...activeTokens,
              accent_primary: uTheme.accentPrimary,
              accent_secondary: uTheme.accentSecondary,
              anim_type: uTheme.animType,
            }
          };

          onAddCustomTheme(newPremiumTheme);
          onApplyTheme(newPremiumTheme);
          setPremiumCollection((prev) => [...prev, uTheme.id]);
        }
        
        // Reset to intro
        setCurrentNodeId('intro');
        setNarrativeHistory([]);
      } else {
        // Just reset to intro
        setCurrentNodeId('intro');
        setNarrativeHistory([]);
      }
    }
  };

  const resetNarrative = () => {
    setCurrentNodeId('intro');
    setNarrativeHistory([]);
    setCoherence(0.72);
    setSovereignAIPrompt('Chamber sequence recalibrated. Operational directive ready.');
    setNexusAICode('// System reset\nvoid main() {}');
  };

  const activeNode = NARRATIVE_TREE[currentNodeId] || NARRATIVE_TREE['intro'];

  return (
    <div className="bg-[#0A0A0B] text-[#E0E0E0] rounded-3xl border border-[#2A2A2E] p-6 flex flex-col gap-6 shadow-2xl relative overflow-hidden">
      
      {/* 1. GLASSMORPHIC AMBIENT DECORATIVE HEADER */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2A2A2E] pb-5">
        <div>
          <span className="text-[9px] font-mono tracking-widest text-violet-400 uppercase font-extrabold flex items-center gap-1.5">
            <Radio size={10} className="animate-pulse" />
            NEXUS CORE ORCHESTRATION LAYER
          </span>
          <h2 className="text-lg font-black tracking-tight text-white mt-1 flex items-center gap-2">
            <Terminal size={20} className="text-indigo-400" />
            Commander Tab console
          </h2>
        </div>

        {/* Telemetry quick bar */}
        <div className="flex gap-4 bg-zinc-900/60 p-2.5 rounded-2xl border border-zinc-800 text-xs font-mono">
          <div>
            <span className="text-[8px] text-zinc-500 block">COHERENCE RATIO</span>
            <span className="text-emerald-400 font-bold block mt-0.5">Φ {coherence}</span>
          </div>
          <div className="border-l border-zinc-800 pl-3">
            <span className="text-[8px] text-zinc-500 block">GPU COMPUTE</span>
            <span className="text-indigo-400 font-bold block mt-0.5">{gpuLoad}%</span>
          </div>
          <div className="border-l border-zinc-800 pl-3">
            <span className="text-[8px] text-zinc-500 block">FRAME RATIO</span>
            <span className="text-zinc-300 font-bold block mt-0.5">{frameDelta} ms</span>
          </div>
        </div>
      </div>

      {/* Grid container: Left: Dialog/Narrative Chat, Right: Matrix Algorithm */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* ================= LEFT 7-COLS: DUAL-AI SYNTHESIS COMMANDS ================= */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          
          {/* Sub-Header: Single-Slot free tier warning */}
          <div className="bg-zinc-950/40 border border-[#2A2A2E] p-4 rounded-2xl text-xs flex items-start gap-3">
            <div className="bg-amber-500/10 p-2 rounded-xl text-amber-400 shrink-0 mt-0.5">
              <ShieldCheck size={16} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-zinc-200 uppercase tracking-wide text-[10px]">
                  Sovereign Sandbox Engine Rule
                </h4>
                <span className="bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded text-[8px] font-mono">
                  1-Slot limit
                </span>
              </div>
              <p className="text-zinc-400 mt-1 leading-relaxed text-[11px]">
                You are currently utilizing the <span className="text-indigo-300 font-semibold">Single-Slot Free Tier Sandbox</span>. Generating a new aesthetic modulatation updates this single slot. Embark on the <span className="text-violet-400 font-semibold">Narrative Synthesis Protocol (Premium Tier)</span> to compile permanent premium assets beyond this slot!
              </p>
            </div>
          </div>

          {/* DUAL-AI REALTIME SPLIT-SCREEN CHAT & CODE FEED */}
          <div className="bg-[#121215]/80 border border-[#2E2E33] rounded-2xl p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-[#2E2E33] pb-2 text-xs font-mono">
              <span className="text-zinc-400 uppercase font-bold tracking-wider">Dual-AI Workspace</span>
              <span className="text-[10px] text-zinc-500">Teleos Seed: {teleosSeed}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Sovereign AI: Creative Lead / Dungeon Master */}
              <div className="bg-indigo-950/15 border border-indigo-900/30 p-3.5 rounded-xl flex flex-col justify-between min-h-[160px]">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-400 uppercase tracking-widest mb-2 font-mono">
                    <Sparkles size={12} className="animate-spin-slow" />
                    Sovereign AI (Creative)
                  </div>
                  <p className="text-xs text-zinc-200 leading-relaxed font-sans italic">
                    "{sovereignAIPrompt}"
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-indigo-900/20 flex justify-between items-center text-[9px] text-indigo-400 font-mono">
                  <span>Role: Aesthetic Director</span>
                  <span className="bg-indigo-500/10 px-1.5 py-0.5 rounded">BDI Core Active</span>
                </div>
              </div>

              {/* Nexus AI: Technical Forge Master */}
              <div className="bg-[#050507] border border-zinc-800/80 p-3.5 rounded-xl flex flex-col justify-between min-h-[160px] font-mono">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-2">
                    <Code size={12} className="text-zinc-500" />
                    Nexus AI (Technical)
                  </div>
                  <pre className="text-[10px] text-emerald-400 overflow-x-auto leading-relaxed max-h-[110px] whitespace-pre-wrap">
                    <code>{nexusAICode}</code>
                  </pre>
                </div>
                <div className="mt-4 pt-2 border-t border-zinc-800/40 flex justify-between items-center text-[9px] text-zinc-500">
                  <span>Role: Shader Architect</span>
                  <span className="bg-zinc-800 text-emerald-400 px-1.5 py-0.5 rounded">GLES 3.0 Compiling</span>
                </div>
              </div>
            </div>
          </div>

          {/* CHOOSE SYSTEM MODE: CREATIVE PROMPT SANDBOX vs NARRATIVE SYNTHESIS PROTOCOL */}
          <div className="bg-[#121215]/80 border border-[#2E2E33] p-5 rounded-2xl space-y-4">
            
            {/* Header with selector */}
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-extrabold tracking-wider text-zinc-200 uppercase font-mono">
                Aesthetic Directive Console
              </h3>
              {currentNodeId !== 'intro' && (
                <button 
                  onClick={resetNarrative}
                  className="text-[10px] text-zinc-400 hover:text-white font-mono flex items-center gap-1 bg-zinc-800 px-2 py-0.5 rounded"
                >
                  <RotateCcw size={10} /> Reset Narrative
                </button>
              )}
            </div>

            {currentNodeId === 'intro' ? (
              // Intro Node: choose custom free creative sandbox prompt or start Premium story branch!
              <div className="space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-indigo-400 uppercase block font-bold">
                    Option A: Modulate Free Single-Slot Sandbox
                  </span>
                  <form onSubmit={handleSendPrompt} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Bio-Luminescent Deep Sea with pulsing purple sparkles"
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      disabled={isCompiling}
                      className="flex-1 bg-black/50 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={isCompiling}
                      className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shrink-0"
                    >
                      {isCompiling ? (
                        <>
                          <RotateCcw size={13} className="animate-spin" />
                          Calibrating...
                        </>
                      ) : (
                        <>
                          <Send size={13} />
                          Modulate
                        </>
                      )}
                    </button>
                  </form>
                </div>

                <div className="border-t border-[#2E2E33] pt-4 space-y-3">
                  <span className="text-[10px] font-mono text-violet-400 uppercase block font-bold">
                    Option B: Embark on Narrative Synthesis (Premium Collection)
                  </span>
                  
                  <div className="bg-[#19191D] rounded-xl p-4 border border-violet-950/20 text-xs">
                    <p className="text-zinc-300 leading-relaxed font-sans mb-3">
                      {activeNode.story}
                    </p>

                    <div className="flex flex-col gap-2">
                      {activeNode.choices.map((choice, cidx) => (
                        <button
                          key={cidx}
                          onClick={() => handleNarrativeChoice(choice)}
                          className="w-full text-left p-3 rounded-lg bg-zinc-900 hover:bg-violet-950/10 border border-zinc-800 hover:border-violet-500/35 text-zinc-200 hover:text-white transition-all text-xs font-medium flex items-center justify-between group"
                        >
                          <span>{choice.text}</span>
                          <ChevronRight size={14} className="text-zinc-500 group-hover:text-violet-400 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // Active Story branch Node
              <div className="bg-violet-950/5 border border-violet-500/10 rounded-xl p-4 text-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-violet-500/15 text-violet-400 px-2 py-0.5 rounded-full text-[9px] font-mono uppercase font-bold tracking-wider">
                    Protocol branch: {currentNodeId.split('_')[0].toUpperCase()}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono">Step #{narrativeHistory.length}</span>
                </div>

                <p className="text-zinc-200 leading-relaxed font-sans text-[12px]">
                  {activeNode.story}
                </p>

                <div className="flex flex-col gap-2 pt-2">
                  {activeNode.choices.map((choice, cidx) => (
                    <button
                      key={cidx}
                      onClick={() => handleNarrativeChoice(choice)}
                      className="w-full text-left p-3 rounded-lg bg-[#18181C] hover:bg-violet-950/20 border border-zinc-800 hover:border-violet-500/50 text-zinc-100 hover:text-white transition-all text-[11px] font-semibold flex items-center justify-between group"
                    >
                      <span>{choice.text}</span>
                      <ChevronRight size={14} className="text-zinc-400 group-hover:text-violet-300 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>

                {activeNode.isEnding && activeNode.unlockedTheme && (
                  <div className="mt-4 p-3 bg-emerald-950/10 border border-emerald-500/20 rounded-lg text-emerald-400 flex items-start gap-2.5">
                    <Trophy size={16} className="shrink-0 mt-0.5 animate-bounce" />
                    <div>
                      <h4 className="font-extrabold text-[11px] uppercase tracking-wider">
                        Premium Asset Compiled: {activeNode.unlockedTheme.name}
                      </h4>
                      <p className="text-[10px] text-zinc-400 mt-0.5">
                        {activeNode.unlockedTheme.desc}
                      </p>
                      <span className="text-[8px] bg-emerald-500/10 text-emerald-300 px-1.5 py-0.5 rounded font-mono mt-1.5 inline-block">
                        MONETIZATION BYPASSED: added to permanent premium store library ($8.00 value)
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

        {/* ================= RIGHT 5-COLS: PUZZLE MATRIX ALGORITHM ================= */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          
          <div className="bg-[#0D0D11]/90 border border-[#2E2E33] rounded-2xl p-5 flex flex-col gap-4">
            <div>
              <span className="text-[9px] font-mono text-zinc-500 tracking-widest uppercase block font-bold">
                MAPPING SANDBOX GRID
              </span>
              <h3 className="text-xs font-black text-white uppercase mt-0.5 flex items-center gap-1.5">
                <Workflow size={14} className="text-indigo-400" />
                Puzzle Matrix algorithm
              </h3>
              <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                A 4x4 coordinate solver representing Samsung v4 System icon mappers & core engine modules. Resolve each grid node to achieve locked Coherence ratio Φ 0.945.
              </p>
            </div>

            {/* Matrix 4x4 Grid layout */}
            <div className="grid grid-cols-4 gap-2 aspect-square max-w-[280px] mx-auto w-full">
              {matrixCells.map((cell, idx) => {
                const isSynced = cell.status === 'synced';
                return (
                  <div
                    key={idx}
                    onClick={() => resolveMatrixCell(idx)}
                    onMouseEnter={() => setActiveCellIndex(idx)}
                    onMouseLeave={() => setActiveCellIndex(null)}
                    className={`aspect-square rounded-lg border flex flex-col items-center justify-center cursor-pointer transition-all duration-300 relative overflow-hidden ${
                      isSynced
                        ? 'bg-indigo-600/15 border-indigo-500 text-indigo-300 shadow-[0_0_8px_rgba(99,102,241,0.25)]'
                        : 'bg-[#141419] border-zinc-800 text-zinc-600 hover:border-zinc-600 hover:text-zinc-400'
                    }`}
                  >
                    <span className="text-[10px] font-mono font-bold">
                      {cell.row},{cell.col}
                    </span>
                    <span className="text-[7px] text-center font-mono uppercase tracking-widest mt-0.5 truncate w-full px-1">
                      {cell.status === 'synced' ? 'SYNC' : 'IDLE'}
                    </span>
                    
                    {/* Glowing highlight dot */}
                    <div className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full ${isSynced ? 'bg-indigo-400 animate-pulse' : 'bg-zinc-800'}`} />
                  </div>
                );
              })}
            </div>

            {/* Cell parameters telemetry */}
            <div className="bg-[#141419] p-3 rounded-xl border border-zinc-800 min-h-[75px] flex flex-col justify-center text-xs">
              {activeCellIndex !== null ? (
                <div>
                  <div className="flex justify-between font-mono text-[9px] text-zinc-500">
                    <span>GRID COORDINATE [{matrixCells[activeCellIndex].row},{matrixCells[activeCellIndex].col}]</span>
                    <span className="text-indigo-400">Φ Weight +{(matrixCells[activeCellIndex].coherenceWeight * 100).toFixed(0)}%</span>
                  </div>
                  <h4 className="font-extrabold text-zinc-100 mt-1">{matrixCells[activeCellIndex].label}</h4>
                  <p className="text-[10px] text-zinc-400 font-mono mt-0.5 truncate">{matrixCells[activeCellIndex].mappedPackage}</p>
                </div>
              ) : (
                <div className="text-center text-zinc-500 italic py-1 font-mono text-[10px]">
                  Hover over a grid coordinate block to inspect mapped package mapping targets. Click coordinates to resolve.
                </div>
              )}
            </div>

            {/* Sandbox triggers */}
            <div className="flex gap-2">
              <button
                onClick={autoResolveAllCells}
                className="flex-1 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-[10px] font-bold tracking-wider uppercase font-mono text-zinc-300 hover:text-white transition-all hover:bg-zinc-850"
              >
                Auto-Resolve Fit
              </button>
              <button
                onClick={() => {
                  setMatrixCells((prev) => prev.map(c => ({ ...c, status: 'idle' })));
                  setCoherence(0.72);
                }}
                className="px-3 py-2 rounded-xl bg-[#1D1917] border border-orange-800/30 text-[10px] font-bold tracking-wider uppercase font-mono text-orange-400 hover:text-orange-300 transition-all hover:bg-orange-950/20"
              >
                Reset Matrix
              </button>
            </div>
          </div>

          {/* HIGH CONTRAST DEPLOYMENT TRIGGER */}
          <div className="bg-[#130E1B] border border-violet-950/30 p-5 rounded-2xl relative overflow-hidden flex flex-col gap-4">
            <div className="absolute inset-0 bg-radial-gradient from-violet-500/10 via-transparent to-transparent pointer-events-none" />
            
            <div>
              <span className="text-[9px] font-mono text-violet-400 tracking-widest uppercase block font-bold">
                SYSTEM DEPLOYMENT COHERENCE CHECK
              </span>
              <h3 className="text-xs font-extrabold text-white mt-0.5">
                Vulkan Overlay Renderer v4 Compile Target
              </h3>
            </div>

            {/* Pulsing violet high contrast deploy button */}
            <button
              onClick={handleDeployTheme}
              disabled={isCompiling}
              className={`w-full py-3.5 rounded-xl font-black text-xs tracking-widest uppercase font-mono transition-all duration-300 border flex items-center justify-center gap-2 ${
                coherence >= 0.945
                  ? 'bg-violet-600 hover:bg-violet-500 text-white border-violet-400 shadow-[0_0_20px_rgba(139,92,246,0.6)] animate-pulse'
                  : 'bg-zinc-900 text-zinc-500 border-zinc-800 cursor-not-allowed'
              }`}
            >
              <Cpu size={14} />
              {isCompiling ? 'Compiling Fragment Shader...' : (coherence >= 0.945 ? 'LAUNCH & DEPLOY OVERLAY' : `Locked: Coherence Φ ${coherence}/0.945`)}
            </button>

            {coherence >= 0.945 ? (
              <p className="text-[10px] text-emerald-400 text-center font-mono">
                ✓ Coherence Lock Φ {coherence} matched target! Dual-AIs ready to commit.
              </p>
            ) : (
              <p className="text-[9px] text-zinc-500 text-center leading-relaxed">
                The deploy trigger requires achieving Quantum Coherence Φ 0.945. Align the remaining mappers in the Puzzle Matrix or embark on Narrative branches to lock coherence.
              </p>
            )}
          </div>

        </div>

      </div>

      {/* ================= NEW MID-SECTION: SOVEREIGN STATE MEMORY & INTER-ENGINE RITUALS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 border-t border-[#2A2A2E] pt-6 relative z-10">
        
        {/* SOVEREIGN STATE MEMORY (SSM) DASHBOARD */}
        <div className="lg:col-span-6 bg-[#0B0A0F]/80 border border-[#2E243A]/30 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[9px] font-mono text-purple-400 tracking-widest uppercase block font-bold">
                  PERSISTENT USER PROFILE
                </span>
                <h3 className="text-sm font-black text-white mt-0.5 flex items-center gap-2">
                  <Database size={15} className="text-purple-400" />
                  Sovereign State Memory (SSM)
                </h3>
              </div>
              <span className="text-[9px] font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2 py-0.5 rounded">
                Active Memory Bank
              </span>
            </div>
            
            <p className="text-[10px] text-zinc-400 leading-relaxed mb-4">
              Tracks your aesthetic behavior, narrative completions, and hardware constraints. This stateful memory allows the Galaxy Themes AI to auto-bias suggestion models and shader loops.
            </p>

            <div className="space-y-3">
              {/* Coherence Evolution Sparkline */}
              <div className="bg-black/30 border border-zinc-800/80 rounded-xl p-3">
                <div className="flex justify-between items-center text-[10px] mb-2">
                  <span className="text-zinc-400 font-mono">Coherence Φ Evolution History</span>
                  <span className="text-purple-400 font-mono font-bold">Latest: Φ {coherence.toFixed(3)}</span>
                </div>
                <div className="flex items-end gap-1.5 h-10 pt-2 px-1">
                  {coherenceHistory.map((val, idx) => {
                    const pct = Math.max(20, Math.min(100, Math.round(val * 100)));
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative animate-pulse">
                        <div 
                          style={{ height: `${pct}%` }} 
                          className="w-full bg-gradient-to-t from-purple-600 to-indigo-400 rounded-t-sm transition-all duration-500 group-hover:from-purple-500 group-hover:to-indigo-300"
                        />
                        <span className="text-[7px] font-mono text-zinc-500 group-hover:text-zinc-300">
                          {val.toFixed(2)}
                        </span>
                        {/* Tooltip */}
                        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-zinc-950 text-white text-[8px] font-mono py-0.5 px-1.5 rounded border border-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-30">
                          Step {idx + 1}: {val.toFixed(3)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Grid 2-cols: Quests & Shaders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-black/30 border border-zinc-800/80 rounded-xl p-3 flex flex-col justify-between">
                  <span className="text-[9px] font-mono text-zinc-500 block">Completed Quests</span>
                  <div className="space-y-1 mt-2">
                    {completedQuests.length === 0 ? (
                      <span className="text-[9px] text-zinc-600 italic font-mono block">No quests completed yet</span>
                    ) : (
                      completedQuests.map((quest, qidx) => (
                        <div key={qidx} className="flex items-center gap-1.5 text-[9.5px] font-semibold text-zinc-300">
                          <Trophy size={10} className="text-amber-500 shrink-0" />
                          <span className="truncate">{quest}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="bg-black/30 border border-[#2E243A]/20 rounded-xl p-3 flex flex-col justify-between">
                  <span className="text-[9px] font-mono text-zinc-500 block">Preferred Shader Family</span>
                  <div className="mt-2 flex items-center gap-1.5 bg-purple-950/20 border border-purple-900/30 p-1.5 rounded-lg">
                    <Waves size={12} className="text-purple-400 shrink-0 animate-pulse" />
                    <span className="text-[9.5px] font-mono font-bold text-zinc-200 truncate">{preferredShader}</span>
                  </div>
                </div>
              </div>

              {/* Grid 2-cols: Style Affinity & Motion Tolerance */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-black/30 border border-zinc-800/80 rounded-xl p-3">
                  <span className="text-[9px] font-mono text-zinc-500 block">Icon Style Affinity</span>
                  <div className="space-y-1.5 mt-2 text-[9px] font-mono">
                    <div className="space-y-0.5">
                      <div className="flex justify-between text-zinc-400">
                        <span>3D Metal Chrome</span>
                        <span>{iconAffinity.metal}%</span>
                      </div>
                      <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                        <div style={{ width: `${iconAffinity.metal}%` }} className="h-full bg-amber-500" />
                      </div>
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex justify-between text-zinc-400">
                        <span>Neon Outlined</span>
                        <span>{iconAffinity.neon}%</span>
                      </div>
                      <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                        <div style={{ width: `${iconAffinity.neon}%` }} className="h-full bg-purple-500" />
                      </div>
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex justify-between text-zinc-400">
                        <span>Flat Minimal</span>
                        <span>{iconAffinity.minimal}%</span>
                      </div>
                      <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                        <div style={{ width: `${iconAffinity.minimal}%` }} className="h-full bg-sky-500" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black/30 border border-zinc-800/80 rounded-xl p-3 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-mono text-zinc-500 block">Wallpaper Motion Tolerance</span>
                    <div className="flex items-center justify-between text-[11px] font-bold text-zinc-200 font-mono mt-1.5">
                      <span>Parallax Sensitivity</span>
                      <span className="text-indigo-400">{motionTolerance}%</span>
                    </div>
                  </div>
                  <div className="mt-2.5">
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      value={motionTolerance} 
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setMotionTolerance(val);
                        onTokenChange({ wallpaper_scroll: val > 40 ? 1 : 0 });
                      }}
                      className="w-full accent-indigo-500 h-1 bg-zinc-800 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[8px] font-mono text-zinc-500 mt-1">
                      <span>Low (Static)</span>
                      <span>High (Dynamic)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Creator Alignment */}
              <div className="bg-black/30 border border-zinc-800/80 rounded-xl p-3">
                <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 mb-1.5">
                  <span>Sovereign vs Nexus AI Bias Alignment</span>
                  <span className="text-zinc-300 font-bold">
                    {aiAlignment < 40 ? 'Sovereign-Biased (Aesthetic)' : aiAlignment > 60 ? 'Nexus-Biased (Technical)' : 'Synchronized Hybrid'}
                  </span>
                </div>
                <div className="relative pt-1">
                  <div className="h-1.5 bg-zinc-900 rounded-full relative">
                    <div 
                      style={{ left: `${aiAlignment}%` }} 
                      className="absolute -top-1 w-3.5 h-3.5 bg-indigo-500 rounded-full border-2 border-zinc-950 cursor-grab transform -translate-x-1/2 shadow-lg"
                    />
                  </div>
                  <div className="flex justify-between text-[8px] font-mono text-zinc-500 mt-1.5">
                    <span className="text-fuchsia-400 font-bold">Fuchsia Sovereign (Aesthetic)</span>
                    <span>50/50</span>
                    <span className="text-indigo-400 font-bold">Cyan Nexus (Shader Engine)</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="text-[8px] font-mono text-zinc-600 mt-3 pt-2 border-t border-zinc-900 flex justify-between">
            <span>Memory Sector: SSM-SECTOR-09B</span>
            <span>Write Buffer Status: Idle</span>
          </div>
        </div>

        {/* INTER-ENGINE RITUALS PANEL */}
        <div className="lg:col-span-6 bg-[#090B0E]/80 border border-emerald-950/20 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[9px] font-mono text-emerald-400 tracking-widest uppercase block font-bold">
                  CROSS-ENGINE COLLABORATIVE ACTIONS
                </span>
                <h3 className="text-sm font-black text-white mt-0.5 flex items-center gap-2">
                  <Zap size={15} className="text-emerald-400 animate-pulse" />
                  Inter-Engine Rituals (IER)
                </h3>
              </div>
              <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-2 py-0.5 rounded">
                Quantum Engine Ready
              </span>
            </div>

            <p className="text-[10px] text-zinc-400 leading-relaxed mb-4">
              Couples multiple engine modules together to trigger complex, synchronized visual overrides and coherence boosts. Ritual activations automatically calibrate design tokens.
            </p>

            <div className="space-y-3">
              {/* RITUAL 1: GLASS BLOOM */}
              <div className="bg-black/40 border border-zinc-800/80 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative overflow-hidden group hover:border-fuchsia-500/20 transition-colors">
                <div className="space-y-1">
                  <span className="text-[8px] font-mono bg-fuchsia-500/10 text-fuchsia-300 px-1.5 py-0.5 rounded font-extrabold uppercase">
                    Overlay Engine + Render Engine
                  </span>
                  <h4 className="text-xs font-extrabold text-white">Glass Bloom Ritual</h4>
                  <p className="text-[9.5px] text-zinc-400">
                    Fuses fluid glass alpha and amethyst gradient overlays with liquid waves.
                  </p>
                </div>
                <button
                  onClick={handleGlassBloomRitual}
                  disabled={isCompiling}
                  className="bg-fuchsia-950/20 hover:bg-fuchsia-600/20 border border-fuchsia-500/30 text-fuchsia-300 hover:text-white font-mono font-bold text-[10px] px-3.5 py-2 rounded-xl transition-all shrink-0 flex items-center gap-1"
                >
                  <Sparkles size={11} className="text-fuchsia-400" />
                  INITIATE
                </button>
              </div>

              {/* RITUAL 2: PARTICLE MEMORY */}
              <div className="bg-black/40 border border-zinc-800/80 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative overflow-hidden group hover:border-sky-500/20 transition-colors">
                <div className="space-y-1">
                  <span className="text-[8px] font-mono bg-sky-500/10 text-sky-300 px-1.5 py-0.5 rounded font-extrabold uppercase">
                    Particle Engine + Creator Studio
                  </span>
                  <h4 className="text-xs font-extrabold text-white">Particle Memory Ritual</h4>
                  <p className="text-[9.5px] text-zinc-400">
                    Saves particle vector trajectories into the AI prompt synthesis matrix.
                  </p>
                </div>
                <button
                  onClick={handleParticleMemoryRitual}
                  disabled={isCompiling}
                  className="bg-sky-950/20 hover:bg-sky-600/20 border border-sky-500/30 text-sky-300 hover:text-white font-mono font-bold text-[10px] px-3.5 py-2 rounded-xl transition-all shrink-0 flex items-center gap-1"
                >
                  <Workflow size={11} className="text-sky-400" />
                  INITIATE
                </button>
              </div>

              {/* RITUAL 3: CHRONO-RESTORATION */}
              <div className="bg-black/40 border border-zinc-800/80 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative overflow-hidden group hover:border-amber-500/20 transition-colors">
                <div className="space-y-1">
                  <span className="text-[8px] font-mono bg-amber-500/10 text-amber-300 px-1.5 py-0.5 rounded font-extrabold uppercase">
                    Puzzle Engine + Icons Mapper
                  </span>
                  <h4 className="text-xs font-extrabold text-white">Icon Chrono-Restoration</h4>
                  <p className="text-[9.5px] text-zinc-400">
                    Repairs system icon package mappings to lock design coherence.
                  </p>
                </div>
                <button
                  onClick={handleChronoRestorationRitual}
                  disabled={isCompiling}
                  className="bg-amber-950/20 hover:bg-amber-600/20 border border-amber-500/30 text-amber-300 hover:text-white font-mono font-bold text-[10px] px-3.5 py-2 rounded-xl transition-all shrink-0 flex items-center gap-1"
                >
                  <RotateCcw size={11} className="text-amber-400" />
                  RESTORE
                </button>
              </div>

            </div>
          </div>

          <div className="text-[8px] font-mono text-zinc-600 mt-3 pt-2 border-t border-zinc-900 flex justify-between">
            <span>Coherence Boost Multiplier: 1.15x</span>
            <span>Handshake Status: Operational</span>
          </div>
        </div>

      </div>

      {/* ================= BOTTOM FULL-WIDTH: SOVEREIGN UNIFIED TOKEN GRAPH & ENGINE REGISTRY ================= */}
      <div className="border-t border-[#2A2A2E] pt-6 mt-2 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <span className="text-[9px] font-mono tracking-widest text-emerald-400 uppercase font-extrabold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              INTEGRATED SOVEREIGN ENGINE REGISTRY
            </span>
            <h3 className="text-sm font-black tracking-tight text-white mt-0.5 flex items-center gap-2">
              <Layers size={16} className="text-emerald-400" />
              Sovereign Unified Token Graph
            </h3>
            <p className="text-[10px] text-zinc-400 mt-0.5 max-w-2xl">
              Visualizes the real-time topological relationship between our 8 specialized core engines and their associated design tokens. Binds system variables together into a single-threaded graph.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-zinc-950/40 border border-zinc-800 p-2 rounded-xl text-[10px] font-mono text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            <span>Active Nodes: 8 / 8</span>
            <span className="border-l border-zinc-800 pl-2 text-indigo-400">RAG Pipeline: Ready</span>
          </div>
        </div>

        {/* Engine Graph Component Layout */}
        <EngineGraphPanel activeTokens={activeTokens} onTokenChange={onTokenChange} />
      </div>

    </div>
  );
};

// Helper sub-component for visual polish and performance
const EngineGraphPanel: React.FC<{ activeTokens: ThemeTokens; onTokenChange: (newTokens: Partial<ThemeTokens>) => void }> = ({ activeTokens, onTokenChange }) => {
  const [selectedEngine, setSelectedEngine] = useState<string>('Aspect Engine');
  const [injectedSeed, setInjectedSeed] = useState<string>('0xEF77');
  const [calibrationActive, setCalibrationActive] = useState<boolean>(false);

  const ENGINES_SPEC = [
    {
      name: 'Aspect Engine',
      address: '0xFC01-ASPECT',
      status: 'ONLINE',
      mathConstraint: 'Aspect_Ratio = w / h ≡ 1440 / 3088 (9:19.5)',
      description: 'Computes fluid coordinate projections for Galaxy high-density devices, binding system safe-zones, viewport anchors, and margin paddings.',
      tokens: ['icon_corner', 'dock_height', 'safe_inset_top'],
      metrics: 'Scale Scale-factor locked @ 2.15x',
      color: 'text-sky-400 border-sky-500/30 bg-sky-950/10'
    },
    {
      name: 'Overlay Engine',
      address: '0xFC02-OVERLAY',
      status: 'ONLINE',
      mathConstraint: 'DRM_Key = CRC32(Package_Signature) & 0x7FFFFFFF',
      description: 'Packs compiled design variables into secure, DRM-locked `.samsungtheme` bundles and performs binary injection into Samsung theme directories.',
      tokens: ['accent_primary', 'accent_secondary', 'icon_style'],
      metrics: 'Z-Index layer depth bound: 256',
      color: 'text-violet-400 border-violet-500/30 bg-violet-950/10'
    },
    {
      name: 'Render Engine',
      address: '0xFC03-RENDER',
      status: 'ENGAGED',
      mathConstraint: 'VSync_Delta ≡ 1000.0 / FPS ≤ 16.66ms',
      description: 'Drives the native GLES 3.0 Fragment Shader Wave pipeline, ensuring real-time ambient backdrops and fluid waves render at a flat 60fps.',
      tokens: ['anim_type', 'wallpaper_tint'],
      metrics: 'GLES Fragment Shader: active_wave.frag',
      color: 'text-emerald-400 border-emerald-500/30 bg-emerald-950/10'
    },
    {
      name: 'Particle Engine',
      address: '0xFC04-PARTICLE',
      status: 'ONLINE',
      mathConstraint: 'V_next = V_prev * Drag_Coeff + Force_Vector * dT',
      description: 'Maintains active Vulkan particle systems, tracking responsive physics loops for touch-generated sparkles, drift currents, and bloom trails.',
      tokens: ['accent_primary', 'wallpaper_tint'],
      metrics: 'Current Buffer allocation: 4096 sparks',
      color: 'text-rose-400 border-rose-500/30 bg-rose-950/10'
    },
    {
      name: 'Puzzle Engine',
      address: '0xFC05-PUZZLE',
      status: 'ENGAGED',
      mathConstraint: 'Distance_Matrix = ∑|row_i - row_j| + |col_i - col_j| ≡ 1',
      description: 'Governs 4x4 coordinate solver mapping sandboxes, translating raw asset coordinates into native package mappers like `com.samsung.android.calendar`.',
      tokens: ['icon_style', 'icon_corner'],
      metrics: 'Euclidean alignment locked',
      color: 'text-amber-400 border-amber-500/30 bg-amber-950/10'
    },
    {
      name: 'Library Manager',
      address: '0xFC06-LIBRARY',
      status: 'ONLINE',
      mathConstraint: 'Sandbox_Slots ≡ Count(Slots) ≤ 1 [Free_Tier]',
      description: 'Regulates local client persistence and enforces the strict Single-Slot Sandbox policy for free creations while managing premium collection nodes.',
      tokens: ['icon_style'],
      metrics: 'Persistent IndexedDB database bound',
      color: 'text-blue-400 border-blue-500/30 bg-blue-950/10'
    },
    {
      name: 'AI Chat Engine',
      address: '0xFC07-AICHAT',
      status: 'ONLINE',
      mathConstraint: 'BDI_Output = Max(Probability_Space(Prompt))',
      description: 'Coordinates Gemini 3.5 prompt compilations, digesting aesthetic strings to generate glassmorphic transparency values and color parameters.',
      tokens: ['accent_primary', 'accent_secondary', 'wallpaper_tint'],
      metrics: 'RAG Pipeline online, embedding size: 1536',
      color: 'text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-950/10'
    },
    {
      name: 'UI Framework',
      address: '0xFC08-UIFRAME',
      status: 'ENGAGED',
      mathConstraint: 'Blur_Sigma = Mix(0.0, 32.0, Backplate_Opacity)',
      description: 'Enforces professional design system specifications across the store, adjusting bento grid layout margins and glass backdrop filters dynamically.',
      tokens: ['icon_corner', 'accent_secondary'],
      metrics: 'Backdrop blur: active (24px sigma)',
      color: 'text-cyan-400 border-cyan-500/30 bg-cyan-950/10'
    }
  ];

  const currentSpec = ENGINES_SPEC.find(e => e.name === selectedEngine) || ENGINES_SPEC[0];

  const handleInjectCalibration = () => {
    setCalibrationActive(true);
    // Create random seed
    const hex = '0x' + Math.floor(Math.random() * 65535).toString(16).toUpperCase();
    setInjectedSeed(hex);

    setTimeout(() => {
      setCalibrationActive(false);
      // Perform subtle token shift based on selected engine
      if (currentSpec.name === 'Aspect Engine' || currentSpec.name === 'UI Framework') {
        onTokenChange({ icon_corner: Math.floor(Math.random() * 20) + 4 });
      } else if (currentSpec.name === 'Overlay Engine' || currentSpec.name === 'AI Chat Engine') {
        const colors = ['#f43f5e', '#a855f7', '#06b6d4', '#fbbf24', '#10b981', '#3b82f6'];
        onTokenChange({
          accent_primary: colors[Math.floor(Math.random() * colors.length)],
          accent_secondary: colors[Math.floor(Math.random() * colors.length)]
        });
      } else if (currentSpec.name === 'Render Engine') {
        onTokenChange({ anim_type: Math.floor(Math.random() * 5) });
      }
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Visual Topological Nodes (8-Grid Network map) */}
      <div className="lg:col-span-5 bg-zinc-950/40 border border-zinc-800 rounded-2xl p-4 flex flex-col justify-between">
        <div>
          <span className="text-[8px] font-mono text-zinc-500 tracking-wider uppercase block mb-3">
            Topological Node Network Map
          </span>
          <div className="grid grid-cols-2 gap-2">
            {ENGINES_SPEC.map((eng, idx) => {
              const isSelected = selectedEngine === eng.name;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedEngine(eng.name)}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all duration-300 relative ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-500/10 text-white shadow-[0_0_12px_rgba(99,102,241,0.15)]'
                      : 'border-zinc-800/80 bg-black/30 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold truncate max-w-[100px]">{eng.name}</span>
                    <span className={`text-[7px] font-mono font-bold px-1 rounded ${
                      eng.status === 'ENGAGED' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-indigo-500/20 text-indigo-300'
                    }`}>
                      {eng.status}
                    </span>
                  </div>
                  <span className="text-[8px] text-zinc-500 font-mono mt-1 block truncate">
                    {eng.address}
                  </span>

                  {/* Visual Connection line highlight */}
                  {isSelected && (
                    <div className="absolute right-2 bottom-2 w-1.5 h-1.5 bg-indigo-400 rounded-full animate-ping" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-zinc-900 flex justify-between items-center text-[9px] font-mono text-zinc-500">
          <span>Connection topology: Fully-meshed</span>
          <span className="text-zinc-400">Handshake latency: 1.2ms</span>
        </div>
      </div>

      {/* Engine Registry inspector screen */}
      <div className="lg:col-span-7 bg-[#0E0E12] border border-[#232328] rounded-2xl p-5 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[8px] font-mono text-indigo-400 uppercase tracking-widest block font-bold">
                CORE SYSTEM REGISTRY
              </span>
              <h4 className="text-sm font-black text-white mt-0.5 flex items-center gap-2">
                <Database size={14} className="text-indigo-400" />
                {currentSpec.name}
              </h4>
            </div>
            <div className="text-right">
              <span className="text-[9px] text-zinc-500 font-mono block">SYSTEM NODE IDENTIFIER</span>
              <span className="text-[10px] text-emerald-400 font-mono font-bold mt-0.5 inline-block bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                {currentSpec.address}
              </span>
            </div>
          </div>

          <p className="text-xs text-zinc-300 leading-relaxed font-sans">
            {currentSpec.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {/* Mathematical constraint formula block */}
            <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-3 space-y-1.5">
              <span className="text-[8px] font-mono text-zinc-500 uppercase block font-bold">
                Mathematical Hardening Logic
              </span>
              <div className="bg-black/40 p-2 rounded border border-zinc-900 text-[10px] text-zinc-300 font-mono leading-relaxed truncate">
                <code>{currentSpec.mathConstraint}</code>
              </div>
            </div>

            {/* Metric outputs */}
            <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-3 space-y-1.5">
              <span className="text-[8px] font-mono text-zinc-500 uppercase block font-bold">
                Active Registry Metrics
              </span>
              <div className="bg-black/40 p-2 rounded border border-zinc-900 text-[10px] text-indigo-300 font-mono leading-relaxed truncate">
                <code>{currentSpec.metrics}</code>
              </div>
            </div>
          </div>

          {/* Bound variables token graph mapping */}
          <div className="bg-zinc-950/40 border border-zinc-900 rounded-xl p-4 space-y-3">
            <span className="text-[8px] font-mono text-zinc-400 uppercase block font-bold">
              Bound Design Tokens Map & Interactive Controller Nodes
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {currentSpec.tokens.map((tok, ti) => {
                const liveValue = activeTokens[tok as keyof ThemeTokens];
                const isColor = tok === 'accent_primary' || tok === 'accent_secondary' || tok === 'wallpaper_tint';
                const isNumber = tok === 'icon_corner' || tok === 'dock_height' || tok === 'safe_inset_top' || tok === 'icon_size';
                const isSelect = tok === 'icon_style' || tok === 'anim_type' || tok === 'anim_fps';

                return (
                  <div key={ti} className="bg-[#121215]/80 border border-zinc-800/80 p-3 rounded-xl text-[10.5px] font-mono space-y-2 flex flex-col justify-between hover:border-indigo-500/20 transition-all">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-zinc-500 font-bold">{tok}</span>
                      <span className="text-indigo-400 font-bold font-mono">
                        {liveValue !== undefined ? String(liveValue) : 'unspecified'}
                      </span>
                    </div>

                    {/* INTERACTIVE CONTROLLER NODES */}
                    {isColor && (
                      <div className="flex items-center gap-1.5 mt-1">
                        <input 
                          type="color" 
                          value={String(liveValue).startsWith('#') ? String(liveValue) : '#6366f1'} 
                          onChange={(e) => onTokenChange({ [tok]: e.target.value })}
                          className="w-5 h-5 bg-transparent border-0 rounded cursor-pointer shrink-0"
                        />
                        <div className="flex gap-1 overflow-x-auto w-full">
                          {['#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b'].map((hex) => (
                            <button
                              key={hex}
                              onClick={() => onTokenChange({ [tok]: hex })}
                              style={{ backgroundColor: hex }}
                              className="w-3.5 h-3.5 rounded-full border border-black/50 shrink-0 hover:scale-110 transition-transform"
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {isNumber && (
                      <div className="space-y-1">
                        <input 
                          type="range" 
                          min={tok === 'icon_corner' ? '4' : tok === 'icon_size' ? '40' : '10'}
                          max={tok === 'icon_corner' ? '24' : tok === 'icon_size' ? '64' : '120'}
                          value={Number(liveValue) || 12} 
                          onChange={(e) => onTokenChange({ [tok]: parseInt(e.target.value) })}
                          className="w-full accent-indigo-500 h-1 bg-zinc-800 rounded-lg cursor-pointer"
                        />
                        <div className="flex justify-between text-[8px] text-zinc-500">
                          <span>Min</span>
                          <span>Max</span>
                        </div>
                      </div>
                    )}

                    {isSelect && (
                      <div className="flex gap-1.5 mt-1">
                        {[1, 2, 3, 4].map((v) => (
                          <button
                            key={v}
                            onClick={() => onTokenChange({ [tok]: v })}
                            className={`flex-1 py-1 rounded text-[8px] font-bold border transition-all ${
                              Number(liveValue) === v 
                                ? 'bg-indigo-500/10 border-indigo-500 text-indigo-300' 
                                : 'bg-black/30 border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300'
                            }`}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stochastic injecter calibration trigger */}
        <div className="mt-5 pt-3 border-t border-zinc-900/50 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <span className="text-[10px] text-zinc-500 font-mono">
            RAG feedback telemetry loop: synced
          </span>
          <button
            onClick={handleInjectCalibration}
            disabled={calibrationActive}
            className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 rounded-xl text-[10px] font-bold font-mono uppercase tracking-wide transition-all flex items-center justify-center gap-1.5 shrink-0"
          >
            {calibrationActive ? (
              <>
                <RotateCcw size={12} className="animate-spin text-indigo-400" />
                Injecting seed {injectedSeed}...
              </>
            ) : (
              <>
                <Zap size={11} className="text-amber-400 animate-pulse" />
                Inject Stochastic Calibration
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

