/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized secure Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('GEMINI_API_KEY is missing. Please add your key in the Secrets Panel.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// 1. SECURE FULL-STACK AI WALLPAPER SYNTHESIS ENDPOINT
app.post('/api/chat', async (req, res) => {
  try {
    const { prompt, selectedPhotoName, effects, history } = req.body;

    const systemInstruction = `You are the Sovereign Wallpaper Engine AI, a luxury procedurally generated theme synthesizer.
Your goal is to parse user requests, visual prompts, and effects to produce beautiful theme metadata.
You MUST output a JSON response containing a theme configuration matching the design tokens.

The design tokens schema requires:
- name: (gorgeous name of the theme)
- description: (brief elegant description of the generated look)
- tokens:
  - wallpaper_tint: (e.g. "rgba(0,0,0,0.15)" or "rgba(10, 44, 80, 0.2)")
  - icon_style: (integer 1-4: 1 = default minimal, 2 = glassmorphism/filled, 3 = gradient glow, 4 = 3D glossy)
  - icon_corner: (integer 4-24 representing radius in px)
  - status_bar: (rgba color background for status bar)
  - nav_bar: (rgba color background for bottom navigation indicator)
  - quick_panel: (hex color for quick panel)
  - accent_primary: (hex color representing primary design highlight)
  - accent_secondary: (hex color representing secondary design highlight)
  - anim_type: (integer: 0 = static, 1 = SVA/Lottie vector constellation, 3 = video retro wave loop, 4 = GLES active fluid shader)

Ensure the theme colors match the user request, or the photo title if provided. 
If user requests 'moving' or 'gyro' wallpapers, choose anim_type: 1 or 4.
If they request Kaleidoscope or Reality Report, recommend anim_type: 4 (GLES active shader).`;

    const client = getGeminiClient();

    // Call Gemini with JSON schema formatting
    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: `User design prompt: "${prompt}". Selected template image visual cues: "${selectedPhotoName}". Applied effects: ${JSON.stringify(effects)}.`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: ['theme', 'message'],
          properties: {
            theme: {
              type: Type.OBJECT,
              required: ['name', 'description', 'tokens'],
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                tokens: {
                  type: Type.OBJECT,
                  required: [
                    'wallpaper_tint',
                    'icon_style',
                    'icon_corner',
                    'status_bar',
                    'nav_bar',
                    'quick_panel',
                    'accent_primary',
                    'accent_secondary',
                    'anim_type',
                  ],
                  properties: {
                    wallpaper_tint: { type: Type.STRING },
                    icon_style: { type: Type.INTEGER },
                    icon_corner: { type: Type.INTEGER },
                    status_bar: { type: Type.STRING },
                    nav_bar: { type: Type.STRING },
                    quick_panel: { type: Type.STRING },
                    accent_primary: { type: Type.STRING },
                    accent_secondary: { type: Type.STRING },
                    anim_type: { type: Type.INTEGER },
                  },
                },
              },
            },
            message: { type: Type.STRING },
          },
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (error: any) {
    console.error('AI synthesis route error:', error.message);
    res.status(500).json({ error: error.message || 'AI engine is currently offline.' });
  }
});

// 2. HEALTH CHECK ENDPOINT
app.get('/api/health', (req, res) => {
  res.json({ status: 'online', timestamp: new Date().toISOString() });
});

// 3. VITE MIDDLEWARE DEVELOPMENT VS PRODUCTION PIPELINE
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sovereign Theme Engine listening on http://localhost:${PORT}`);
  });
}

startServer();
