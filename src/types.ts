/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ThemeTokens {
  wallpaper_tint: string;
  wallpaper_scroll: number; // 0 = fixed, 1 = parallax
  icon_style: number; // 1 = default, 2 = filled, 3 = gradient, 4 = 3D
  icon_size: number; // in px, default 48
  icon_corner: number; // in px, default 16
  status_bar: string;
  nav_bar: string;
  quick_panel: string;
  accent_primary: string;
  accent_secondary: string;
  anim_type: number; // 0 = none, 1 = Lottie (simulated SVG vector), 2 = SVA, 3 = Video, 4 = Live Shader
  anim_fps: number;
  anim_loop: number;
}

export type AssetType = 'theme' | 'wallpaper' | 'icon';

export interface ThemeItem {
  id: string;
  name: string;
  author: string;
  price: number;
  originalPrice?: number;
  isNew: boolean;
  isAnimated: boolean;
  isVideo: boolean;
  isFree: boolean;
  rating?: number;
  thumbnailUrl: string; // generated CSS or vector illustration
  tokens: ThemeTokens;
  category: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  generatedAsset?: {
    type: AssetType;
    id: string;
    name: string;
    thumbnailUrl: string;
    tokens: ThemeTokens;
  };
}
