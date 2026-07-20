/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import * as Icons from 'lucide-react';
import { ThemeItem, ThemeTokens } from '../types';
import { SYSTEM_ICONS } from '../data';

interface DevicePreviewProps {
  activeTheme: ThemeItem;
  customTokens?: Partial<ThemeTokens>;
  onTokenChange?: (newTokens: Partial<ThemeTokens>) => void;
  selectedApp?: string;
  onAppClick?: (appKey: string) => void;
  isKaleidoscopeActive?: boolean;
  kaleidoscopeFacets?: number;
  kaleidoscopeSpeed?: number;
  isSlidingPuzzleActive?: boolean;
  slidingPuzzleGridSize?: number;
  puzzleBoard?: number[];
  handlePuzzleTileClick?: (index: number) => void;
  puzzleSolved?: boolean;
  initializePuzzle?: (size: number) => void;
}

export const DevicePreview: React.FC<DevicePreviewProps> = ({
  activeTheme,
  customTokens = {},
  onTokenChange,
  selectedApp,
  onAppClick,
  isKaleidoscopeActive = false,
  kaleidoscopeFacets = 8,
  kaleidoscopeSpeed = 1,
  isSlidingPuzzleActive = false,
  slidingPuzzleGridSize = 3,
  puzzleBoard = [],
  handlePuzzleTileClick,
  puzzleSolved = false,
  initializePuzzle,
}) => {
  const mergedTokens = { ...activeTheme.tokens, ...customTokens };
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Quick Panel overlay state (Overlay Engine)
  const [isQuickPanelOpen, setIsQuickPanelOpen] = useState(false);
  const [gyroOffset, setGyroOffset] = useState({ x: 0, y: 0 });
  const [systemTime, setSystemTime] = useState('12:00');
  
  // Real-time loop stats
  const [fps, setFps] = useState(60);
  const [gpuLoad, setGpuLoad] = useState(32); // simulated based on complexity

  // Update clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setSystemTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Gyro acceleration simulator via mouse tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    // Normalize coordinates to [-1, 1] range as per One UI gyroscope specifications
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    // Parallax intensities
    setGyroOffset({ x: x * 15, y: y * 15 });
  };

  const handleMouseLeave = () => {
    // Return smoothly to center state
    setGyroOffset({ x: 0, y: 0 });
  };

  // Render Engine & Particle Engine combined 60fps Canvas Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let lastTime = performance.now();
    let frameCount = 0;
    let fpsInterval = lastTime;

    // Particle Array
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      life?: number;
    }> = [];

    // Pre-populate particles (Particle Engine: Max 500)
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        size: Math.random() * 3 + 1,
        color: mergedTokens.accent_primary,
        alpha: Math.random() * 0.6 + 0.2,
      });
    }

    // Canvas size setup
    const resizeCanvas = () => {
      canvas.width = 400;
      canvas.height = canvas.width * (3088 / 1440); // 9:19.5 aspect ratio (Aspect Engine)
    };
    resizeCanvas();

    const loop = (time: number) => {
      // Calculate FPS
      frameCount++;
      if (time > fpsInterval + 1000) {
        setFps(Math.round((frameCount * 1000) / (time - fpsInterval)));
        frameCount = 0;
        fpsInterval = time;
      }

      const dt = time - lastTime;
      lastTime = time;

      // Clear Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // --- 1. RENDER ENGINE: Draw background based on active animation mode ---
      const u_time = time * 0.001;

      if (isKaleidoscopeActive) {
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const radius = Math.max(canvas.width, canvas.height) * 0.8;
        const facets = kaleidoscopeFacets || 8;
        const angleStep = (Math.PI * 2) / facets;

        for (let i = 0; i < facets; i++) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(i * angleStep);

          if (i % 2 === 1) {
            ctx.scale(1, -1);
          }

          // Clip to wedge triangle
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(radius, 0);
          ctx.lineTo(radius * Math.cos(angleStep), radius * Math.sin(angleStep));
          ctx.closePath();
          ctx.clip();

          const animTime = u_time * (kaleidoscopeSpeed || 1) * 0.3;
          
          // Render dynamic gradient matching active theme
          const sliceGrad = ctx.createLinearGradient(0, 0, radius, radius * 0.5);
          sliceGrad.addColorStop(0, '#040209');
          sliceGrad.addColorStop(0.5, (mergedTokens.accent_secondary || '#4f46e5') + '44');
          sliceGrad.addColorStop(1, '#000000');
          ctx.fillStyle = sliceGrad;
          ctx.fillRect(0, -radius, radius * 1.5, radius * 2);

          // Neon geometric lines in kaleidoscope
          ctx.strokeStyle = mergedTokens.accent_primary || '#6366f1';
          ctx.lineWidth = 3;
          ctx.beginPath();
          const ringRadius = 100 + Math.sin(animTime + 1) * 40 + (gyroOffset.x || 0) * 1.8;
          ctx.arc(ringRadius, 0, 50 + Math.cos(animTime * 1.5) * 20, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = mergedTokens.accent_secondary || '#a855f7';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (let j = 0; j < 5; j++) {
            const lineX = (j * 60) + (animTime * 50) % 150 + (gyroOffset.y || 0) * 1.5;
            ctx.moveTo(lineX, -50);
            ctx.lineTo(lineX + 30, 50);
          }
          ctx.stroke();

          // Orbiting particles inside the slice
          ctx.fillStyle = mergedTokens.accent_primary || '#6366f1';
          for (let k = 0; k < 4; k++) {
            const px = 150 + Math.cos(animTime * 2 + k) * 80 + (gyroOffset.x || 0);
            const py = Math.sin(animTime * 1.8 + k * 1.5) * 40 + (gyroOffset.y || 0);
            ctx.beginPath();
            ctx.arc(px, py, 6 + Math.sin(animTime + k) * 3, 0, Math.PI * 2);
            ctx.fill();
          }

          // Center glowing star overlay
          const centerGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, 80);
          centerGrad.addColorStop(0, '#ffffff');
          centerGrad.addColorStop(0.3, mergedTokens.accent_primary || '#6366f1');
          centerGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = centerGrad;
          ctx.beginPath();
          ctx.arc(0, 0, 80, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
        if (gpuLoad !== 42) setGpuLoad(42);
      } else if (mergedTokens.anim_type === 4) {
        // GLES 3.0 Fragment Shader Simulation: Fluid waves & Kaleidoscope
        const gradient = ctx.createRadialGradient(
          canvas.width / 2 + gyroOffset.x * 0.5,
          canvas.height / 2 + gyroOffset.y * 0.5,
          10,
          canvas.width / 2,
          canvas.height / 2,
          canvas.height * 0.8
        );

        // Parametric wave color oscillation
        const r1 = Math.sin(u_time * 0.5) * 40 + 20;
        const g1 = Math.cos(u_time * 0.3) * 30 + 15;
        const b1 = Math.sin(u_time * 0.7) * 50 + 40;

        gradient.addColorStop(0, `rgb(${Math.max(10, r1 + 10)}, ${g1 + 15}, ${b1 + 80})`);
        gradient.addColorStop(0.5, mergedTokens.accent_secondary);
        gradient.addColorStop(1, '#020205');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Fluid distortion waves
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = mergedTokens.accent_primary;
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          const waveY = canvas.height * 0.6 + Math.sin(u_time + i * 2) * 30;
          ctx.ellipse(
            canvas.width / 2 + gyroOffset.x,
            waveY + gyroOffset.y * i,
            canvas.width * 0.8,
            80 + Math.cos(u_time * 1.5) * 20,
            Math.sin(u_time * 0.2) * 0.1,
            0,
            Math.PI * 2
          );
          ctx.globalAlpha = 0.15;
          ctx.fill();
        }
        ctx.restore();
        
        if (gpuLoad !== 45) setGpuLoad(45); // shader uses more simulated power
      } else if (mergedTokens.anim_type === 3) {
        // Retro Video / Cyberwave Theme Simulation
        ctx.fillStyle = '#05030e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw video perspective grid
        ctx.strokeStyle = `${mergedTokens.accent_primary}33`;
        ctx.lineWidth = 1.5;
        const horizon = canvas.height * 0.55;

        // Perspective lines
        for (let i = -10; i <= 20; i++) {
          ctx.beginPath();
          ctx.moveTo(canvas.width / 2 + i * 15 + gyroOffset.x * 0.5, horizon);
          ctx.lineTo(canvas.width / 2 + i * 60 + gyroOffset.x, canvas.height);
          ctx.stroke();
        }

        // Scrolling horizontal lines
        const lineCount = 12;
        const spacing = 20;
        const speed = 1.5;
        const offset = (time * 0.05 * speed) % spacing;

        for (let i = 0; i < lineCount; i++) {
          const y = horizon + Math.pow(i + offset / spacing, 2.2) * 2.5;
          if (y < canvas.height) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
          }
        }

        // Glowing retro sun
        const sunRad = 55;
        const sunX = canvas.width / 2 + gyroOffset.x * 0.3;
        const sunY = horizon - 20 + gyroOffset.y * 0.3;
        const sunGrad = ctx.createLinearGradient(0, sunY - sunRad, 0, sunY + sunRad);
        sunGrad.addColorStop(0, '#f43f5e');
        sunGrad.addColorStop(0.5, '#facc15');
        sunGrad.addColorStop(1, '#ec4899');

        ctx.fillStyle = sunGrad;
        ctx.beginPath();
        ctx.arc(sunX, sunY, sunRad, 0, Math.PI * 2);
        ctx.fill();

        // Horizontal sun scan lines
        ctx.fillStyle = '#05030e';
        for (let y = sunY - sunRad + 10; y < sunY + sunRad; y += 12) {
          const sliceH = 2 + Math.max(0, (y - sunY) * 0.05);
          ctx.fillRect(sunX - sunRad - 5, y, sunRad * 2 + 10, sliceH);
        }
        if (gpuLoad !== 36) setGpuLoad(36);
      } else if (mergedTokens.anim_type === 1) {
        // Lottie / SVA (Samsung Vector Animation) dynamic particle constellations
        ctx.fillStyle = activeTheme.id === 'bioluminescent-waterfall' ? '#011c14' : '#0d0d1e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Neon constellation lines
        ctx.strokeStyle = `${mergedTokens.accent_primary}1f`;
        ctx.lineWidth = 1;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];
            const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            if (dist < 60) {
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
        if (gpuLoad !== 24) setGpuLoad(24);
      } else {
        // Static Background: Extract linear gradient or color from active theme thumbnail
        ctx.fillStyle = '#0c0a0f';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Mimic gradient
        const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        if (activeTheme.id === 'minimal-dark') {
          bgGrad.addColorStop(0, '#09090b');
          bgGrad.addColorStop(1, '#18181b');
        } else if (activeTheme.id === 'luxury-black-gold') {
          bgGrad.addColorStop(0, '#111111');
          bgGrad.addColorStop(0.5, '#1e1b18');
          bgGrad.addColorStop(1, '#050505');
        } else if (activeTheme.id === 'modern-geometric') {
          bgGrad.addColorStop(0, '#fed7aa');
          bgGrad.addColorStop(0.5, '#fbcfe8');
          bgGrad.addColorStop(1, '#c7d2fe');
        } else {
          bgGrad.addColorStop(0, mergedTokens.accent_secondary + 'cc');
          bgGrad.addColorStop(1, '#020205');
        }
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Puzzle Engine: Voronoi mosaic grid overlay when selected theme has geometric markers
        if (activeTheme.category === 'Abstract' || activeTheme.id === 'modern-geometric') {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
          ctx.lineWidth = 1;
          const cols = 5;
          const rows = 10;
          for (let c = 0; c <= cols; c++) {
            for (let r = 0; r <= rows; r++) {
              ctx.strokeRect(
                (c * canvas.width) / cols + (c % 2 ? Math.sin(u_time) * 4 : 0),
                (r * canvas.height) / rows + (r % 2 ? Math.cos(u_time) * 4 : 0),
                canvas.width / cols,
                canvas.height / rows
              );
            }
          }
        }
        if (gpuLoad !== 15) setGpuLoad(15);
      }

      // --- 2. PARTICLE ENGINE: Physics simulation, gyroscope & hover pull ---
      ctx.save();
      // Apply subtle global tilt shift matrix to simulated wallpaper
      ctx.translate(gyroOffset.x * 0.4, gyroOffset.y * 0.4);

      particles.forEach((p) => {
        // Apply micro motion
        p.x += p.vx;
        p.y += p.vy;

        // Apply gyro drift
        p.x += gyroOffset.x * 0.02;
        p.y += gyroOffset.y * 0.02;

        // Reset positions at margins
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) p.y = -10;

        // Draw particle glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        // Extra outer bloom for neon styles
        if (mergedTokens.anim_type > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.25;
          ctx.fill();
        }
      });
      ctx.restore();

      // Standard Theme Tint Token integration
      if (mergedTokens.wallpaper_tint !== 'rgba(0,0,0,0)' && mergedTokens.wallpaper_tint !== 'rgba(0, 0, 0, 0)') {
        ctx.fillStyle = mergedTokens.wallpaper_tint;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeTheme.id, mergedTokens.anim_type, mergedTokens.accent_primary, mergedTokens.accent_secondary, mergedTokens.wallpaper_tint, gyroOffset, isKaleidoscopeActive, kaleidoscopeFacets, kaleidoscopeSpeed]);

  // Helper to render lucide icons dynamically based on active skin token
  const renderAppIcon = (iconKey: string, iconStyle: number, primary: string, secondary: string, corner: number) => {
    // Dynamically retrieve matching lucide icon
    const iconMeta = SYSTEM_ICONS.find((i) => i.key === iconKey);
    const IconComponent = iconMeta ? (Icons as any)[iconMeta.icon] : Icons.HelpCircle;

    // style 1: Minimal outlines
    if (iconStyle === 1) {
      return (
        <div
          className="flex items-center justify-center border border-white/25 bg-black/40 text-white transition-all hover:scale-105 duration-300"
          style={{
            width: '46px',
            height: '46px',
            borderRadius: `${corner}px`,
          }}
        >
          <IconComponent size={20} strokeWidth={1.5} />
        </div>
      );
    }

    // style 2: Glassmorphism / Filled
    if (iconStyle === 2) {
      return (
        <div
          className="flex items-center justify-center bg-white/10 text-white backdrop-blur-md shadow-lg border border-white/20 transition-all hover:scale-105 duration-300"
          style={{
            width: '46px',
            height: '46px',
            borderRadius: `${corner}px`,
          }}
        >
          <IconComponent size={20} strokeWidth={2} style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
        </div>
      );
    }

    // style 3: High-contrast Gradient skin
    if (iconStyle === 3) {
      return (
        <div
          className="flex items-center justify-center shadow-md transition-all hover:scale-105 duration-300 text-white"
          style={{
            width: '46px',
            height: '46px',
            borderRadius: `${corner}px`,
            background: `linear-gradient(135deg, ${primary}e6 0%, ${secondary}e6 100%)`,
            boxShadow: `0 4px 10px ${primary}33`,
          }}
        >
          <IconComponent size={20} strokeWidth={2} />
        </div>
      );
    }

    // style 4: 3D Glossy / Extruded
    return (
      <div
        className="flex items-center justify-center border-t border-white/40 shadow-xl transition-all hover:scale-105 duration-300 text-black/80"
        style={{
          width: '46px',
          height: '46px',
          borderRadius: `${corner}px`,
          background: `linear-gradient(145deg, #ffffff 0%, #cbd5e1 100%)`,
          boxShadow: 'inset -2px -2px 5px rgba(0,0,0,0.25), inset 2px 2px 5px rgba(255,255,255,0.7), 0 4px 8px rgba(0,0,0,0.4)',
        }}
      >
        <IconComponent size={20} strokeWidth={2.5} style={{ color: primary }} />
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center">
      {/* Device Core Container (Aspect Engine 9:19.5 locked) */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-[310px] h-[670px] rounded-[48px] bg-[#0c0a0e] p-[10px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border-4 border-[#27272a] overflow-hidden select-none"
        style={{
          boxShadow: '0 0 0 2px #3f3f46, 0 25px 60px -15px rgba(0,0,0,0.9)',
        }}
        id="galaxy-device-viewport"
      >
        {/* Dynamic Parallax Wallpaper Canvas (Render & Particle Engine) */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full rounded-[38px] z-0 pointer-events-none"
        />

        {/* 1. OVERLAY ENGINE: Glassmorphic Status Bar */}
        <div
          className="absolute top-0 inset-x-0 h-[48px] px-6 flex items-center justify-between rounded-t-[38px] text-white z-20 cursor-pointer transition-colors duration-300"
          style={{ background: mergedTokens.status_bar }}
          onClick={() => setIsQuickPanelOpen(!isQuickPanelOpen)}
          title="Pull down Quick Panel"
          id="status-bar-overlay"
        >
          <span className="text-[12px] font-semibold font-sans tracking-wide">
            {systemTime}
          </span>
          {/* Punch-hole Camera */}
          <div className="w-3.5 h-3.5 rounded-full bg-black/95 border border-zinc-800 absolute left-1/2 -translate-x-1/2 top-2.5 shadow-inner" />
          
          <div className="flex items-center gap-1.5 text-[10px] text-zinc-100 font-mono">
            <span>5G</span>
            <Icons.Wifi size={12} strokeWidth={2.5} />
            <Icons.BatteryFull size={14} strokeWidth={2.2} />
            <span className="text-[9px] font-bold">100%</span>
          </div>
        </div>

        {/* 2. OVERLAY ENGINE: Quick Panel Pull-down Dropdown Overlay */}
        {isQuickPanelOpen && (
          <div
            className="absolute top-12 inset-x-[10px] max-h-[380px] bg-[#0F0F12]/95 backdrop-blur-xl rounded-2xl border border-[#2A2A2E] p-5 text-white z-30 shadow-2xl transition-all duration-300 flex flex-col justify-between"
            style={{ borderLeftColor: mergedTokens.accent_primary, borderLeftWidth: '3px' }}
            id="quick-settings-panel"
          >
            <div className="flex items-center justify-between border-b border-[#2A2A2E] pb-3 mb-3">
              <div className="flex items-center gap-2">
                <Icons.SlidersHorizontal className="text-indigo-400" size={16} />
                <span className="font-sans font-bold text-xs tracking-wider text-zinc-200">
                  SYSTEM OVERLAY CONTROLLER
                </span>
              </div>
              <button
                onClick={() => setIsQuickPanelOpen(false)}
                className="text-zinc-400 hover:text-white p-0.5 rounded-full bg-zinc-900"
              >
                <Icons.X size={14} />
              </button>
            </div>

            {/* Slider controls for real-time overlay adjustments */}
            <div className="space-y-3.5 text-xs">
              <div>
                <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                  <span>Icon Style: {['Default', 'Filled', 'Gradient', '3D Glossy'][mergedTokens.icon_style - 1]}</span>
                  <span className="text-indigo-400">style_token: {mergedTokens.icon_style}</span>
                </div>
                <div className="flex gap-1.5 mt-1">
                  {[1, 2, 3, 4].map((s) => (
                    <button
                      key={s}
                      onClick={() => onTokenChange?.({ icon_style: s })}
                      className={`flex-1 py-1 rounded text-[10px] font-medium border transition-colors ${
                        mergedTokens.icon_style === s
                          ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300 shadow-[0_0_8px_rgba(99,102,241,0.2)]'
                          : 'bg-zinc-800/50 border-zinc-700 text-zinc-300'
                      }`}
                    >
                      St. {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                  <span>Icon Radius: {mergedTokens.icon_corner}px</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="24"
                  value={mergedTokens.icon_corner}
                  onChange={(e) => onTokenChange?.({ icon_corner: parseInt(e.target.value) })}
                  className="w-full accent-indigo-500 bg-zinc-850 h-1 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-zinc-400 mb-1">
                  <span>Wallpaper Tint Intensity</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="80"
                  value={
                    mergedTokens.wallpaper_tint.includes('rgba')
                      ? Math.round(parseFloat(mergedTokens.wallpaper_tint.split(',')[3]) * 100)
                      : 0
                  }
                  onChange={(e) => {
                    const alpha = parseInt(e.target.value) / 100;
                    onTokenChange?.({ wallpaper_tint: `rgba(0,0,0,${alpha})` });
                  }}
                  className="w-full accent-indigo-500 bg-zinc-850 h-1 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            <div className="border-t border-[#2A2A2E] pt-3 mt-3 flex items-center justify-between text-[10px] font-mono text-zinc-500">
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>NEXUS ENGINE OK</span>
              </div>
              <span>FPS: {fps} | GPU: {gpuLoad}%</span>
            </div>
          </div>
        )}

        {/* 3. DEVICE HOME PAGE LAYOUT (Themes, Icon grid) */}
        <div className="h-full pt-14 pb-16 px-4 flex flex-col justify-between relative z-10">
          
          {/* Top Elegant Widget */}
          <div className="flex flex-col items-center mt-3 text-white text-center">
            {/* Ambient analog clock widget */}
            <div className="w-24 h-24 rounded-full border border-white/20 bg-black/20 backdrop-blur-md flex items-center justify-center relative shadow-lg">
              <div className="w-1.5 h-1.5 rounded-full bg-white z-10" />
              <div
                className="w-0.5 h-8 bg-zinc-300 absolute bottom-12 rounded-full origin-bottom"
                style={{ transform: 'rotate(120deg)' }}
              />
              <div
                className="w-[3px] h-6 bg-white absolute bottom-12 rounded-full origin-bottom"
                style={{ transform: 'rotate(40deg)' }}
              />
              <div className="absolute inset-2 border border-dashed border-white/5 rounded-full" />
              {/* Overlay Glass Blur badge */}
              <div className="absolute bottom-2 text-[8px] tracking-widest font-sans opacity-60">SOVEREIGN</div>
            </div>
            <div className="text-xl font-medium tracking-tight mt-3 select-none drop-shadow-md">
              {systemTime}
            </div>
            <div className="text-[10px] opacity-75 font-mono select-none">
              COHERENCE Φ 0.945
            </div>
          </div>

          {/* 4. PUZZLE ENGINE / ICON GRID: 4x3 portrait layout spacing */}
          {isSlidingPuzzleActive ? (
            <div className="relative w-full aspect-square bg-black/35 p-2 rounded-2xl border border-white/5 flex flex-col justify-between overflow-hidden">
              <div 
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${slidingPuzzleGridSize}, minmax(0, 1fr))`,
                  gap: '4px',
                }}
              >
                {puzzleBoard.map((tileVal, idx) => {
                  const isCorrect = tileVal === idx;
                  const size = slidingPuzzleGridSize;
                  const emptyTileVal = size * size - 1;
                  const isEmpty = tileVal === emptyTileVal;

                  if (isEmpty && !puzzleSolved) {
                    return <div key={idx} className="bg-black/40 rounded-lg border border-dashed border-white/10" />;
                  }

                  const row = Math.floor(tileVal / size);
                  const col = tileVal % size;
                  const percentStep = 100 / (size - 1 || 1);
                  const posX = col * percentStep;
                  const posY = row * percentStep;

                  const isMinimal = activeTheme.id === 'minimal-dark';
                  const isLuxury = activeTheme.id === 'luxury-black-gold';
                  const isGeometric = activeTheme.id === 'modern-geometric';
                  
                  let backgroundStyle = activeTheme.thumbnailUrl;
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
                      className={`relative rounded-lg overflow-hidden border cursor-pointer transition-all active:scale-95 duration-200 ${
                        isCorrect && !puzzleSolved
                          ? 'border-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.2)]'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                      style={{
                        aspectRatio: '1',
                        background: backgroundStyle,
                        backgroundSize: `${size * 100}% ${size * 100}%`,
                        backgroundPosition: `${posX}% ${posY}%`,
                      }}
                    >
                      <span className="absolute bottom-1 right-1.5 text-[8px] font-mono text-white/50 bg-black/45 px-1 rounded">
                        {tileVal + 1}
                      </span>
                    </div>
                  );
                })}
              </div>

              {puzzleSolved && (
                <div className="absolute inset-0 bg-[#0A0A0B]/95 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 rounded-2xl z-20 border border-emerald-500/30">
                  <Icons.Sparkles className="text-emerald-400 animate-bounce" size={24} />
                  <h4 className="text-xs font-bold text-white mt-2 font-mono">WALLPAPER RECONSTRUCTED</h4>
                  <p className="text-[9px] text-zinc-400 mt-1 max-w-[200px]">
                    Sovereign background alignment engine fully synchronized! Coherence Φ 1.0.
                  </p>
                  <button
                    onClick={() => initializePuzzle?.(slidingPuzzleGridSize)}
                    className="mt-3 px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-black font-bold text-[9px] tracking-wider uppercase rounded font-mono transition-colors"
                  >
                    Play Again
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-x-2 gap-y-4 mb-2">
              {SYSTEM_ICONS.slice(0, 12).map((app) => {
                const isSelected = selectedApp === app.key;
                return (
                  <div
                    key={app.key}
                    onClick={() => onAppClick?.(app.key)}
                    className={`flex flex-col items-center cursor-pointer transition-all duration-300 ${
                      isSelected ? 'scale-105 filter drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]' : 'opacity-90 hover:opacity-100'
                    }`}
                    id={`app-icon-${app.key}`}
                  >
                    {renderAppIcon(
                      app.key,
                      mergedTokens.icon_style,
                      mergedTokens.accent_primary,
                      mergedTokens.accent_secondary,
                      mergedTokens.icon_corner
                    )}
                    <span
                      className="text-[9px] text-white font-sans mt-1.5 truncate w-full text-center drop-shadow-md font-medium tracking-wide"
                      style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}
                    >
                      {app.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* 5. OVERLAY ENGINE: Glassmorphic Bottom System Nav Indicator */}
        <div
          className="absolute bottom-0 inset-x-0 h-[40px] flex items-center justify-center rounded-b-[38px] z-20 pointer-events-none"
          style={{ background: `linear-gradient(0deg, ${mergedTokens.nav_bar} 0%, transparent 100%)` }}
        >
          {/* Simulated Home Swipe line */}
          <div className="w-28 h-1 rounded-full bg-white/40" />
        </div>
      </div>
    </div>
  );
};
