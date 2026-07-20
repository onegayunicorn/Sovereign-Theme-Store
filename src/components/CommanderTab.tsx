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

    </div>
  );
};
