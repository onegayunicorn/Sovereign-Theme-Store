/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { ThemeItem } from '../types';
import { CATEGORY_PILLS } from '../data';

interface ThemeGridProps {
  items: ThemeItem[];
  selectedItemId: string;
  onSelectItem: (item: ThemeItem) => void;
}

export const ThemeGrid: React.FC<ThemeGridProps> = ({
  items,
  selectedItemId,
  onSelectItem,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'featured' | 'new' | 'minimal' | 'animated' | 'free'>('all');
  const [columnCount, setColumnCount] = useState<2 | 3 | 4>(3);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  // Filter items based on active subcategory pill, search query, and dropdown
  const filteredItems = items.filter((item) => {
    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        item.name.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      if (!matchesSearch) return false;
    }

    // Tab category match
    if (activeTab === 'all') {
      if (selectedCategory !== 'All Categories' && item.category !== selectedCategory) {
        return false;
      }
      return true;
    }
    if (activeTab === 'featured') return item.category === 'Featured';
    if (activeTab === 'new') return item.isNew;
    if (activeTab === 'minimal') return item.category === 'Minimal';
    if (activeTab === 'animated') return item.isAnimated;
    if (activeTab === 'free') return item.isFree;

    return true;
  });

  const categories = ['All Categories', 'Featured', 'Minimal', 'Abstract', 'Nature', 'Cute', 'Luxury'];

  return (
    <div className="flex flex-col bg-[#0A0A0B] text-[#E0E0E0] rounded-3xl border border-[#2A2A2E] overflow-hidden shadow-2xl h-full">
      {/* 1. TOP BAR: Spec-aligned Galaxy Themes bold header */}
      <div className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-[#2A2A2E] bg-[#111114]" id="themes-store-topbar">
        {!isSearching ? (
          <h1 className="text-xl font-extrabold tracking-tight font-sans text-white flex items-center gap-2">
            <span>Galaxy Themes</span>
            <span className="text-[10px] bg-indigo-600 text-white px-1.5 py-0.5 rounded font-mono font-bold tracking-wide">
              v4.0
            </span>
          </h1>
        ) : (
          <input
            type="text"
            placeholder="Search themes, live shaders, wallp..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1A1A1E] border border-[#2A2A2E] rounded-lg px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            autoFocus
          />
        )}

        <button
          onClick={() => {
            setIsSearching(!isSearching);
            if (isSearching) setSearchQuery('');
          }}
          className="text-zinc-400 hover:text-white p-2 rounded-full hover:bg-zinc-900/50 transition-colors"
        >
          {isSearching ? <Icons.X size={18} /> : <Icons.Search size={18} />}
        </button>
      </div>

      {/* 2. SUB-CATEGORY PILL NAVIGATION (Segmented Pill Control) */}
      <div className="px-4 py-3 flex gap-1.5 overflow-x-auto scrollbar-none border-b border-[#2A2A2E] bg-[#0F0F12]" id="themes-category-pills">
        {CATEGORY_PILLS.map((pill) => {
          const isActive = activeTab === pill.id;
          const PillIcon = (Icons as any)[pill.icon] || Icons.Layers;
          return (
            <button
              key={pill.id}
              onClick={() => setActiveTab(pill.id as any)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-600 text-white font-bold scale-[1.03] shadow-[0_0_12px_rgba(99,102,241,0.3)]'
                  : 'bg-[#1A1A1E] text-zinc-400 hover:text-white border border-[#2A2A2E]'
              }`}
            >
              <PillIcon size={12} />
              <span>{pill.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3. SECONDARY FILTER BAR: Category dropdown & Density Grid toggler */}
      <div className="px-4 py-2 bg-black/40 flex items-center justify-between border-b border-[#2A2A2E] text-xs">
        {/* Dropdown menu */}
        <div className="relative">
          <button
            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
            className="flex items-center gap-1 text-zinc-300 hover:text-white font-medium py-1 px-2 rounded hover:bg-zinc-900 transition-colors"
          >
            <span>{selectedCategory}</span>
            <Icons.ChevronDown size={12} className={`transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
          </button>

          {isCategoryOpen && (
            <div className="absolute left-0 mt-1 w-40 bg-[#0F0F12] border border-[#2A2A2E] rounded-lg shadow-xl z-20 overflow-hidden">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setIsCategoryOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 hover:bg-zinc-800 transition-colors text-[11px] block ${
                    selectedCategory === cat ? 'text-indigo-400 font-semibold' : 'text-zinc-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 4-square layout density indicator/toggle */}
        <div className="flex items-center gap-1 border border-[#2A2A2E] bg-black/40 p-0.5 rounded-md">
          {[2, 3, 4].map((col) => (
            <button
              key={col}
              onClick={() => setColumnCount(col as any)}
              className={`p-1.5 rounded transition-all ${
                columnCount === col ? 'bg-zinc-800 text-indigo-400 font-bold' : 'text-zinc-500 hover:text-zinc-300'
              }`}
              title={`${col} Columns view`}
            >
              {col === 2 && <Icons.Columns size={12} />}
              {col === 3 && <Icons.Grid3X3 size={12} />}
              {col === 4 && <Icons.LayoutGrid size={12} />}
            </button>
          ))}
        </div>
      </div>

      {/* 4. GRID SYSTEM CONTENT */}
      <div className="flex-1 overflow-y-auto p-4 bg-[#070708] scrollbar-thin">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Icons.Inbox className="text-zinc-700 mb-2" size={32} />
            <p className="text-zinc-500 text-xs font-mono">No matching elements found</p>
          </div>
        ) : (
          <div
            className={`grid gap-4 transition-all duration-300`}
            style={{
              gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
            }}
          >
            {filteredItems.map((item) => {
              const isSelected = selectedItemId === item.id;
              
              return (
                <div
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className={`group relative flex flex-col cursor-pointer bg-[#1A1A1E] border rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] ${
                    isSelected
                      ? 'border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.25)] bg-[#1A1A1E]'
                      : 'border-[#2A2A2E] hover:border-zinc-700'
                  }`}
                >
                  {/* Aspect-Locked Card Thumbnail (Matches standard 9:19.5 resolution aspect ratio preview) */}
                  <div
                    className="relative w-full overflow-hidden flex items-center justify-center transition-all group-hover:opacity-95"
                    style={{ aspectRatio: '9/19.5' }}
                  >
                    {/* Simulated live thumbnail canvas background */}
                    <div
                      className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                      style={{ background: item.thumbnailUrl }}
                    />

                    {/* Gradient Inner Shadows */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                    {/* Badge Ontology Overlay (Spec-aligned) */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                      {item.isNew && (
                        <span className="bg-[#1A1A1E] text-indigo-400 border border-indigo-500/30 font-sans text-[8px] font-bold px-1.5 py-0.5 rounded-full tracking-wide uppercase shadow">
                          New
                        </span>
                      )}
                      {item.isAnimated && (
                        <span className="bg-zinc-800/90 text-zinc-100 font-sans text-[8px] font-bold px-1.5 py-0.5 rounded-full tracking-wide flex items-center gap-0.5 shadow">
                          <Icons.Play size={6} fill="currentColor" />
                          Anim
                        </span>
                      )}
                      {item.isVideo && (
                        <span className="bg-indigo-600/90 text-white font-sans text-[8px] font-bold px-1.5 py-0.5 rounded-full tracking-wide flex items-center gap-0.5 shadow">
                          <Icons.Tv size={6} />
                          Video
                        </span>
                      )}
                      {item.tokens.anim_type === 4 && (
                        <span className="bg-[#1A1A1E] text-indigo-400 border border-indigo-500/30 font-sans text-[8px] font-bold px-1.5 py-0.5 rounded-full tracking-wide uppercase shadow">
                          Live
                        </span>
                      )}
                    </div>

                    {/* Grid Selection Halo Overlay */}
                    {isSelected && (
                      <div className="absolute inset-0 border-2 border-indigo-500 rounded-lg animate-pulse" />
                    )}

                    {/* Display micro theme token info at extreme density */}
                    {columnCount <= 3 && (
                      <div className="absolute bottom-2 inset-x-2 text-left bg-black/50 backdrop-blur-sm p-1.5 rounded-md text-[8px] text-zinc-300 flex flex-col gap-0.5 font-mono">
                        <div className="flex justify-between">
                          <span>Style: {['Def', 'Fill', 'Grad', '3D'][item.tokens.icon_style - 1]}</span>
                          <span className="text-indigo-400">FPS:{item.tokens.anim_fps}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card description details */}
                  <div className="p-2 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[10px] font-bold text-zinc-100 truncate tracking-tight uppercase group-hover:text-indigo-400 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-[8px] text-zinc-500 truncate font-mono">
                        by {item.author}
                      </p>
                    </div>

                    {/* Pricing Tier and Promotion strike-through */}
                    <div className="mt-1.5 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className={`text-[9px] font-bold ${item.isFree ? 'text-emerald-400' : 'text-zinc-200'}`}>
                          {item.isFree ? 'Free' : `$${item.price.toFixed(2)}`}
                        </span>
                        {item.originalPrice && (
                          <span className="text-[8px] text-zinc-500 line-through">
                            ${item.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <Icons.Download
                        size={10}
                        className={`transition-colors ${
                          isSelected ? 'text-indigo-400' : 'text-zinc-500 group-hover:text-zinc-300'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer Info Box mapping */}
      <div className="px-4 py-2 border-t border-[#2A2A2E] bg-[#111114] flex items-center justify-between text-[10px] text-zinc-500 font-mono">
        <span>Items loaded: {filteredItems.length}</span>
        <span className="text-zinc-400 hover:text-indigo-400 cursor-pointer">
          DRM-Locked .samsungtheme
        </span>
      </div>
    </div>
  );
};
