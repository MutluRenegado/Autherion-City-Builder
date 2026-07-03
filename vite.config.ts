import path from 'path';
import fs from 'fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Helper to recursively walk a directory and return all files
function getFilesRecursive(dir: string): string[] {
  let results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFilesRecursive(filePath));
    } else {
      results.push(filePath);
    }
  }
  return results;
}

// Helper to recursively copy folders
function copyFolderSync(from: string, to: string) {
  if (!fs.existsSync(to)) {
    fs.mkdirSync(to, { recursive: true });
  }
  const elements = fs.readdirSync(from);
  for (const element of elements) {
    const srcPath = path.join(from, element);
    const destPath = path.join(to, element);
    if (fs.statSync(srcPath).isDirectory()) {
      copyFolderSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Helper to generate music catalog
function generateMusicCatalog() {
  const musicDir = path.resolve(__dirname, 'music');
  const allFiles = getFilesRecursive(musicDir);
  const supportedExts = ['.mp3', '.wav', '.ogg', '.m4a', '.flac'];
  
  const registeredTracks: any[] = [];
  const duplicateTracks: string[] = [];
  const unsupportedTracks: string[] = [];
  
  const sizeMap = new Map<number, string>();
  
  // Sort files to process base files before files with duplicate patterns
  allFiles.sort((a, b) => {
    const aBase = path.basename(a);
    const bBase = path.basename(b);
    const aHasDupPattern = /\(\d+\)/.test(aBase);
    const bHasDupPattern = /\(\d+\)/.test(bBase);
    if (aHasDupPattern && !bHasDupPattern) return 1;
    if (!aHasDupPattern && bHasDupPattern) return -1;
    return aBase.localeCompare(bBase);
  });

  const CANONICAL_MAP: Record<string, any> = {
    'echoes beneath eternal skies adleisiau dan y nefoedd dragwyddol': {
      id: 'echoes_beneath_skies',
      title: 'Echoes Beneath Eternal Skies',
      category: 'Cinematic',
      loop: true,
      priority: 100,
      fadeIn: 2000,
      fadeOut: 2000,
      defaultVolume: 0.5,
      description: 'The ancient mystery of Atherion whispers from the highest peaks.'
    },
    'o dan y nefoedd sky of the eternal city': {
      id: 'sky_eternal_city',
      title: 'O Dan y Nefoedd – Sky of the Eternal City',
      category: 'Narrator',
      loop: true,
      priority: 100,
      fadeIn: 2000,
      fadeOut: 2000,
      defaultVolume: 0.6,
      description: "Kaelion's primary theme, depicting the heritage of the first city."
    },
    'dawn': {
      id: 'dawn',
      title: 'Dawn',
      category: 'Ambience',
      loop: true,
      priority: 50,
      fadeIn: 1500,
      fadeOut: 1500,
      defaultVolume: 0.4,
      description: 'A serene melody marking the rising sun over a fresh land.'
    },
    'the march of centurions': {
      id: 'march_of_centurions',
      title: 'The March of Centurions',
      category: 'Gameplay',
      loop: true,
      priority: 40,
      fadeIn: 2000,
      fadeOut: 2000,
      defaultVolume: 0.5,
      description: 'An inspiring rhythm urging the citizens of Atherion forward.'
    },
    'the rise of the empire': {
      id: 'rise_of_empire',
      title: 'The Rise of the Empire',
      category: 'Gameplay',
      loop: true,
      priority: 45,
      fadeIn: 2000,
      fadeOut: 2000,
      defaultVolume: 0.55,
      description: 'A majestic theme reflecting the expanding borders of the grand capital.'
    },
    'whispers of the marble hall': {
      id: 'whispers_marble_hall',
      title: 'Whispers of the Marble Hall',
      category: 'Senate',
      loop: true,
      priority: 80,
      fadeIn: 1500,
      fadeOut: 1500,
      defaultVolume: 0.5,
      description: 'The quiet halls of wisdom where history and laws are preserved.'
    },
    'centurion': {
      id: 'centurion',
      title: 'Centurion',
      category: 'Combat',
      loop: true,
      priority: 70,
      fadeIn: 1000,
      fadeOut: 1000,
      defaultVolume: 0.6,
      description: 'A powerful theme for the defenders of the metropolitan walls.'
    },
    'colosseum': {
      id: 'colosseum',
      title: 'Colosseum',
      category: 'Official Soundtrack',
      loop: true,
      priority: 90,
      fadeIn: 1500,
      fadeOut: 1500,
      defaultVolume: 0.6,
      description: 'A monumental score celebrating grand structures built to stand for centuries.'
    },
    'echoes of triumph': {
      id: 'echoes_of_triumph',
      title: 'Echoes of Triumph',
      category: 'Victory',
      loop: false,
      priority: 95,
      fadeIn: 1000,
      fadeOut: 1000,
      defaultVolume: 0.65,
      description: 'The triumphant fanfare of a completed destiny.'
    },
    'eternity will erase you': {
      id: 'eternity_will_erase_you',
      title: 'Eternity Will Erase You!',
      category: 'Ending',
      loop: true,
      priority: 100,
      fadeIn: 2000,
      fadeOut: 2000,
      defaultVolume: 0.6,
      description: 'The dark reality of the passing of eras and the collapse of empires.'
    }
  };

  const usedIds = new Set<string>();

  for (const filePath of allFiles) {
    const ext = path.extname(filePath).toLowerCase();
    const relativePath = path.relative(musicDir, filePath).replace(/\\/g, '/');
    const baseName = path.basename(filePath, ext);

    if (baseName.startsWith('.') || baseName.startsWith('~') || baseName.toLowerCase() === 'desktop' || baseName.toLowerCase() === 'thumbs') {
      continue;
    }

    if (!supportedExts.includes(ext)) {
      unsupportedTracks.push(relativePath);
      continue;
    }

    const stat = fs.statSync(filePath);
    const fileSize = stat.size;

    if (sizeMap.has(fileSize)) {
      duplicateTracks.push(relativePath);
      continue;
    }
    sizeMap.set(fileSize, relativePath);

    const cleanedName = baseName.toLowerCase()
      .replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '')
      .replace(/[^a-z0-9]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const canonicalInfo = CANONICAL_MAP[cleanedName];

    let id = '';
    let title = '';
    let category = '';
    let loop = true;
    let priority = 50;
    let fadeIn = 2000;
    let fadeOut = 2000;
    let defaultVolume = 0.5;
    let description = 'Official Atherion soundtrack theme.';

    if (canonicalInfo) {
      id = canonicalInfo.id;
      title = canonicalInfo.title;
      category = canonicalInfo.category;
      loop = canonicalInfo.loop;
      priority = canonicalInfo.priority;
      fadeIn = canonicalInfo.fadeIn;
      fadeOut = canonicalInfo.fadeOut;
      defaultVolume = canonicalInfo.defaultVolume;
      description = canonicalInfo.description;
    } else {
      id = baseName.toLowerCase()
        .replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '')
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
      
      let finalId = id;
      let counter = 2;
      while (usedIds.has(finalId)) {
        finalId = `${id}_${counter}`;
        counter++;
      }
      id = finalId;

      title = baseName
        .replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '')
        .trim();
      
      const parentDir = path.dirname(relativePath);
      if (parentDir && parentDir !== '.') {
        const firstSegment = parentDir.split('/')[0];
        category = firstSegment.charAt(0).toUpperCase() + firstSegment.slice(1);
      } else {
        category = 'Gameplay';
      }
    }

    usedIds.add(id);

    registeredTracks.push({
      id,
      title,
      filename: relativePath,
      relativePath,
      artist: 'AtherionHQ',
      category,
      loop,
      priority,
      fadeIn,
      fadeOut,
      defaultVolume,
      description,
      enabled: true,
      unlocked: true
    });
  }

  const tsContent = `/**
 * This file is auto-generated by the serve-music Vite plugin.
 * Do not edit this file manually.
 */

import { SoundtrackEntry } from './AudioEngine';

export const GENERATED_MUSIC_CATALOG: SoundtrackEntry[] = ${JSON.stringify(registeredTracks, null, 2)} as any;

export const DISCOVERED_TRACKS_COUNT = ${allFiles.length};
export const REGISTERED_TRACKS_COUNT = ${registeredTracks.length};
export const DUPLICATE_TRACKS = ${JSON.stringify(duplicateTracks, null, 2)};
export const UNSUPPORTED_TRACKS = ${JSON.stringify(unsupportedTracks, null, 2)};
`;

  const destPath = path.resolve(__dirname, 'engine/subsystems/musicCatalog.gen.ts');
  const genDir = path.dirname(destPath);
  if (!fs.existsSync(genDir)) {
    fs.mkdirSync(genDir, { recursive: true });
  }
  fs.writeFileSync(destPath, tsContent, 'utf-8');
  console.log(`[Music Catalog Gen] Discovered ${allFiles.length} files. Registered ${registeredTracks.length} tracks.`);
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [
      react(),
      {
        name: 'serve-music',
        buildStart() {
          generateMusicCatalog();
        },
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url && req.url.startsWith('/music/')) {
              const decodedUrl = decodeURIComponent(req.url);
              const musicFileName = decodedUrl.replace(/^\/music\//, '');
              const filePath = path.join(__dirname, 'music', musicFileName);
              if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
                const ext = path.extname(filePath).toLowerCase();
                if (ext === '.mp3') {
                  res.setHeader('Content-Type', 'audio/mpeg');
                } else if (ext === '.wav') {
                  res.setHeader('Content-Type', 'audio/wav');
                } else {
                  res.setHeader('Content-Type', 'application/octet-stream');
                }
                fs.createReadStream(filePath).pipe(res);
                return;
              }
            }
            next();
          });
        },
        closeBundle() {
          const srcDir = path.resolve(__dirname, 'music');
          const destDir = path.resolve(__dirname, 'dist/music');
          if (fs.existsSync(srcDir)) {
            copyFolderSync(srcDir, destDir);
            console.log(`[Vite Music Plugin] Recursively copied music directory to dist/music`);
          }
        }
      }
    ],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    build: {
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/three') || id.includes('node_modules/@react-three')) {
              return 'vendor-three';
            }
            if (id.includes('node_modules/firebase')) {
              return 'vendor-firebase';
            }
            if (id.includes('node_modules/recharts') || id.includes('node_modules/d3')) {
              return 'vendor-charts';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
          }
        }
      }
    }
  };
});
