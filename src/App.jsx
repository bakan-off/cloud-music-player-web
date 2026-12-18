import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  VolumeX,
  Search,
  Star,
  FolderPlus,
  RefreshCw,
  Trash2,
  Settings,
  Music,
  Disc3,
  ListMusic,
  Sparkles,
  Download,
  Upload,
  Check,
  X,
  Plus,
  Cloud,
  SlidersHorizontal,
  ArrowUpDown,
  Wand2,
  KeyRound,
  HardDrive,
  ChevronRight,
  Copy,
  Menu,
  Maximize2,
  Radio,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// Theme & Font Presets (exact match with Android Cloud Music Player v1.0.12)
// ---------------------------------------------------------------------------
const THEME_PRESETS = {
  obsidian: {
    id: 'obsidian',
    title: 'Фиолетовый обсидиан',
    description: 'Глубокий темный стиль с неоново-фиолетовыми акцентами',
    primary: '#8B5CF6',
    accent: '#A78BFA',
    bg: '#0C0F17',
    surface: '#141924',
    card: '#1C2232',
    divider: '#273142',
    glow: 'rgba(139, 92, 246, 0.28)',
  },
  midnight: {
    id: 'midnight',
    title: 'Полуночный океан',
    description: 'Сапфировый стиль с лазурным свечением',
    primary: '#3B82F6',
    accent: '#60A5FA',
    bg: '#070D1E',
    surface: '#0E172F',
    card: '#162344',
    divider: '#213360',
    glow: 'rgba(59, 130, 246, 0.28)',
  },
  emerald: {
    id: 'emerald',
    title: 'Изумрудный киберпанк',
    description: 'Свежий стиль с изумрудными и мятными тонами',
    primary: '#10B981',
    accent: '#34D399',
    bg: '#071510',
    surface: '#0D221A',
    card: '#133126',
    divider: '#1D4637',
    glow: 'rgba(16, 185, 129, 0.26)',
  },
  sunset: {
    id: 'sunset',
    title: 'Закатный янтарь',
    description: 'Теплая гамма в золотых и кофейных тонах',
    primary: '#F59E0B',
    accent: '#FBBF24',
    bg: '#150F0A',
    surface: '#20160F',
    card: '#2C1E15',
    divider: '#3E2B1E',
    glow: 'rgba(245, 158, 11, 0.26)',
  },
  amoled: {
    id: 'amoled',
    title: 'AMOLED Черный',
    description: 'Чистый черный фон с фиолетовыми акцентами',
    primary: '#A855F7',
    accent: '#C084FC',
    bg: '#000000',
    surface: '#0A0A0A',
    card: '#141414',
    divider: '#222222',
    glow: 'rgba(168, 85, 247, 0.26)',
  },
};

const FONT_PRESETS = {
  condensed: {
    id: 'condensed',
    title: 'Компактный',
    description: 'Динамичный шрифт в духе Spotify и Apple Music',
    family: '"Inter", "Arial Narrow", system-ui, sans-serif',
    tracking: '0.01em',
  },
  modern: {
    id: 'modern',
    title: 'Современный',
    description: 'Чистый гротеск со сбалансированным интервалом',
    family: '"Inter", system-ui, -apple-system, sans-serif',
    tracking: '-0.015em',
  },
  serif: {
    id: 'serif',
    title: 'Классический',
    description: 'Виниловый стиль с книжными засечками',
    family: 'Georgia, "Times New Roman", serif',
    tracking: '0em',
  },
  monospace: {
    id: 'monospace',
    title: 'Моноширинный',
    description: 'Винтажная эстетика студийных дек',
    family: '"JetBrains Mono", "Fira Code", ui-monospace, monospace',
    tracking: '-0.03em',
  },
};

const SORT_OPTIONS = [
  { id: 'dateAddedDesc', label: 'Сначала новые' },
  { id: 'dateAddedAsc', label: 'Сначала старые' },
  { id: 'titleAsc', label: 'По названию А → Я' },
  { id: 'titleDesc', label: 'По названию Я → А' },
  { id: 'artistAsc', label: 'По исполнителю' },
  { id: 'ratingDesc', label: 'По рейтингу 5★' },
  { id: 'durationDesc', label: 'По длительности' },
];

const SUPPORTED_AUDIO_EXTS = [
  '.mp3',
  '.m4a',
  '.flac',
  '.wav',
  '.ogg',
  '.aac',
  '.opus',
  '.wma',
];

const STORAGE_KEYS = {
  tracks: 'cmp_web_tracks_v1',
  folders: 'cmp_web_folders_v1',
  apiKey: 'cmp_web_gdrive_api_key_v1',
  theme: 'cmp_web_theme_v1',
  font: 'cmp_web_font_v1',
  sort: 'cmp_web_sort_v1',
  volume: 'cmp_web_volume_v1',
};

// Built-in synthesized demo tracks so the player works immediately on first open
const DEMO_TRACKS = [
  {
    id: 'demo_synth_1',
    title: 'Midnight Drive',
    artist: 'Cloud Synth Demo',
    durationMs: 184000,
    streamUrl: 'synth://midnight',
    sourceType: 'demo_synth',
    rating: 5,
    fileSize: 7340032,
    addedAt: '2026-12-10T10:00:00.000Z',
    folderUrl: 'demo://showcase',
    synthPreset: { baseFreq: 110, chords: [220, 261.63, 329.63, 392.0], tempo: 92 },
  },
  {
    id: 'demo_synth_2',
    title: 'Neon Horizon',
    artist: 'Cloud Synth Demo',
    durationMs: 212000,
    streamUrl: 'synth://neon',
    sourceType: 'demo_synth',
    rating: 4,
    fileSize: 8493465,
    addedAt: '2026-12-10T10:02:00.000Z',
    folderUrl: 'demo://showcase',
    synthPreset: { baseFreq: 130.81, chords: [261.63, 311.13, 392.0, 466.16], tempo: 104 },
  },
  {
    id: 'demo_synth_3',
    title: 'Velvet Rain',
    artist: 'Ambient Lab',
    durationMs: 196000,
    streamUrl: 'synth://velvet',
    sourceType: 'demo_synth',
    rating: 5,
    fileSize: 7864320,
    addedAt: '2026-12-17T18:20:00.000Z',
    folderUrl: 'demo://showcase',
    synthPreset: { baseFreq: 98.0, chords: [196.0, 246.94, 293.66, 369.99], tempo: 78 },
  },
  {
    id: 'demo_synth_4',
    title: 'Static Pulse',
    artist: 'Lo-Fi Signal',
    durationMs: 158000,
    streamUrl: 'synth://pulse',
    sourceType: 'demo_synth',
    rating: 1,
    fileSize: 6291456,
    addedAt: '2026-12-17T18:25:00.000Z',
    folderUrl: 'demo://showcase',
    synthPreset: { baseFreq: 146.83, chords: [293.66, 349.23, 440.0, 523.25], tempo: 112 },
  },
  {
    id: 'demo_synth_5',
    title: 'Obsidian Echoes',
    artist: 'Ambient Lab',
    durationMs: 228000,
    streamUrl: 'synth://obsidian',
    sourceType: 'demo_synth',
    rating: 0,
    fileSize: 9122611,
    addedAt: '2026-12-18T09:15:00.000Z',
    folderUrl: 'demo://showcase',
    synthPreset: { baseFreq: 87.31, chords: [174.61, 220.0, 261.63, 329.63], tempo: 84 },
  },
];

// ---------------------------------------------------------------------------
// Utilities
// ---------------------------------------------------------------------------
function safeLoadStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeSaveStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
}

function extractGoogleDriveFolderId(url) {
  const trimmed = (url || '').trim();
  const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]{15,})/);
  if (folderMatch) return folderMatch[1];
  try {
    const parsed = new URL(trimmed);
    const idParam = parsed.searchParams.get('id');
    if (idParam && idParam.length >= 15) return idParam;
  } catch {
    // Not a full URL; check raw folder ID
  }
  if (/^[a-zA-Z0-9_-]{20,}$/.test(trimmed)) return trimmed;
  return null;
}

function parseTitleAndArtist(rawFileName) {
  let clean = rawFileName || '';
  for (const ext of SUPPORTED_AUDIO_EXTS) {
    if (clean.toLowerCase().endsWith(ext)) {
      clean = clean.slice(0, clean.length - ext.length);
      break;
    }
  }
  clean = clean.replace(/^\d+[\s.\-_]+/, '').trim();
  if (clean.includes(' - ')) {
    const parts = clean.split(' - ');
    const artist = parts[0].trim();
    const title = parts.slice(1).join(' - ').trim();
    return {
      artist: artist || 'Неизвестный исполнитель',
      title: title || clean || 'Без названия',
    };
  }
  return {
    artist: 'Неизвестный исполнитель',
    title: clean || 'Без названия',
  };
}

function cleanTrackTitleText(text) {
  let out = text || '';
  out = out.replace(/\.(mp3|flac|m4a|wav|ogg|aac|opus|wma)$/i, '');
  out = out.replace(/\[[^\]]*(?:kbps|320|256|192|128|flac|mp3|hq|hd)[^\]]*\]/gi, '');
  out = out.replace(/\([^)]*(?:official\s*(?:video|audio|lyric|mv)|lyric\s*video|hd|hq|remaster(?:ed)?|visualizer)[^)]*\)/gi, '');
  out = out.replace(/_/g, ' ').replace(/\s{2,}/g, ' ').trim();
  return out || text;
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function formatDurationMs(ms) {
  if (!ms || ms <= 0) return '--:--';
  return formatTime(ms / 1000);
}

function formatFileSize(bytes) {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
}

function copyTextFallback(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
  }
  return Promise.resolve(legacyCopy(text));
}

function legacyCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch {
    // Ignore
  }
  document.body.removeChild(ta);
}

function buildGoogleDriveStreamUrl(fileId, apiKey) {
  if (apiKey && apiKey.trim()) {
    return `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media&key=${encodeURIComponent(apiKey.trim())}`;
  }
  return `https://drive.usercontent.google.com/download?id=${encodeURIComponent(fileId)}&export=download`;
}

async function fetchGoogleDriveFolderTracks(folderUrl, apiKey) {
  const folderId = extractGoogleDriveFolderId(folderUrl);
  if (!folderId) {
    throw new Error('Не удалось извлечь ID папки из ссылки Google Диска.');
  }
  if (!apiKey || !apiKey.trim()) {
    throw new Error('Укажите бесплатный Google Drive API Key в настройках источников.');
  }

  const tracks = [];
  let pageToken = '';
  const query = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
  const fields = encodeURIComponent('nextPageToken,files(id,name,mimeType,size,createdTime)');

  do {
    const tokenParam = pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : '';
    const endpoint = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=${fields}&pageSize=1000&key=${encodeURIComponent(apiKey.trim())}${tokenParam}`;

    const res = await fetch(endpoint);
    if (!res.ok) {
      let detail = `Код ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson?.error?.message) detail = errJson.error.message;
      } catch {
        // Ignore parse error
      }
      throw new Error(`Ошибка Google Drive API: ${detail}`);
    }

    const data = await res.json();
    const files = Array.isArray(data.files) ? data.files : [];

    for (const file of files) {
      const name = file.name || '';
      const lower = name.toLowerCase();
      const mime = (file.mimeType || '').toLowerCase();
      const isAudio =
        mime.startsWith('audio/') ||
        SUPPORTED_AUDIO_EXTS.some((ext) => lower.endsWith(ext));

      if (!isAudio) continue;

      const parsed = parseTitleAndArtist(name);
      tracks.push({
        id: file.id,
        title: parsed.title,
        artist: parsed.artist,
        durationMs: 0,
        streamUrl: buildGoogleDriveStreamUrl(file.id, apiKey),
        cloudPath: `gdrive://${file.id}/${name}`,
        rating: 0,
        fileSize: Number(file.size) || 0,
        sourceType: 'google_drive',
        addedAt: file.createdTime || new Date().toISOString(),
        folderUrl,
      });
    }

    pageToken = data.nextPageToken || '';
  } while (pageToken);

  return tracks;
}

// ---------------------------------------------------------------------------
// Ambient Demo Synth Engine (lets user play & hear demo tracks immediately)
// ---------------------------------------------------------------------------
class DemoSynthEngine {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.masterGain = null;
    this.intervalId = null;
    this.isPlaying = false;
    this.step = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.82;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setVolume(vol) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(Math.max(0, Math.min(1, vol)) * 0.25, this.ctx.currentTime, 0.04);
    }
  }

  start(preset, volume) {
    this.stop();
    this.ensureContext();
    this.setVolume(volume);
    this.isPlaying = true;
    this.step = 0;

    const chords = preset?.chords || [220, 261.63, 329.63, 392.0];
    const baseFreq = preset?.baseFreq || 110;
    const tempo = preset?.tempo || 92;
    const stepMs = Math.round((60 / tempo) * 500);

    const playNote = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;

      // Soft bass pulse every 2 steps
      if (this.step % 2 === 0) {
        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bassOsc.type = 'triangle';
        const bassShift = this.step % 8 === 0 ? 1 : this.step % 8 === 4 ? 1.122 : 0.89;
        bassOsc.frequency.setValueAtTime(baseFreq * bassShift, now);
        bassGain.gain.setValueAtTime(0.001, now);
        bassGain.gain.exponentialRampToValueAtTime(0.45, now + 0.04);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + stepMs / 1000 * 1.8);
        bassOsc.connect(bassGain);
        bassGain.connect(this.masterGain);
        bassOsc.start(now);
        bassOsc.stop(now + stepMs / 1000 * 1.9);
      }

      // Arpeggiated warm pad note
      const freq = chords[this.step % chords.length] * (this.step % 12 >= 8 ? 1.5 : 1);
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.32, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + stepMs / 1000 * 1.6);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + stepMs / 1000 * 1.7);

      this.step += 1;
    };

    playNote();
    this.intervalId = window.setInterval(playNote, stepMs);
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

// ---------------------------------------------------------------------------
// Subcomponents
// ---------------------------------------------------------------------------
function StarRating({ rating, onChange, size = 15, theme }) {
  const [hovered, setHovered] = useState(0);
  const display = hovered || rating;
  return (
    <div
      className="inline-flex items-center gap-0.5"
      onMouseLeave={() => setHovered(0)}
      onClick={(e) => e.stopPropagation()}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= display;
        return (
          <button
            key={star}
            type="button"
            title={`Оценка ${star}★`}
            onMouseEnter={() => setHovered(star)}
            onClick={() => onChange(rating === star ? 0 : star)}
            className="p-0.5 rounded transition-transform duration-150 hover:scale-125 focus:outline-none"
          >
            <Star
              size={size}
              className="transition-colors duration-150"
              style={{
                color: active ? '#FBBF24' : 'rgba(148, 163, 184, 0.35)',
                fill: active ? '#FBBF24' : 'transparent',
              }}
            />
          </button>
        );
      })}
    </div>
  );
}

function SpectrumCanvas({ analyserRef, isPlaying, theme, height = 140, bars = 48 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let phase = 0;
    const smoothBars = new Float32Array(bars).fill(0.08);

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const targetW = Math.round(rect.width * dpr);
        const targetH = Math.round(rect.height * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      let freqData = null;
      const analyser = analyserRef.current;
      if (analyser && isPlaying) {
        freqData = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(freqData);
      }

      const hasLiveSignal = freqData && freqData.some((v) => v > 2);
      phase += isPlaying ? 0.065 : 0.015;

      const gap = Math.max(3, w * 0.008);
      const barWidth = Math.max(2, (w - gap * (bars - 1)) / bars);

      const grad = ctx.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0, theme.primary);
      grad.addColorStop(1, theme.accent);

      for (let i = 0; i < bars; i++) {
        let target = 0.06;
        if (hasLiveSignal) {
          const binIdx = Math.min(freqData.length - 1, Math.floor((i / bars) * (freqData.length * 0.85)));
          target = Math.max(0.07, freqData[binIdx] / 255);
        } else if (isPlaying) {
          const centerWeight = 1 - Math.abs(i - bars / 2) / (bars * 0.65);
          const wave =
            0.35 +
            0.3 * Math.sin(phase * 1.4 + i * 0.35) +
            0.22 * Math.cos(phase * 2.1 - i * 0.22);
          target = Math.max(0.08, Math.min(0.92, wave * Math.max(0.35, centerWeight)));
        } else {
          target = 0.06 + 0.02 * Math.sin(phase + i * 0.4);
        }

        smoothBars[i] += (target - smoothBars[i]) * 0.2;
        const barH = Math.max(4, smoothBars[i] * h * 0.92);
        const x = i * (barWidth + gap);
        const y = h - barH;
        const r = Math.min(barWidth / 2, 6);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, [r, r, 2, 2]);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [analyserRef, isPlaying, theme, bars]);

  return (
    <canvas
      ref={canvasRef}
      style={{ height: `${height}px` }}
      className="w-full block"
    />
  );
}

// ---------------------------------------------------------------------------
// Main App
// ---------------------------------------------------------------------------
export default function App() {
  // Persisted state
  const [themeId, setThemeId] = useState(() => safeLoadStorage(STORAGE_KEYS.theme, 'obsidian'));
  const [fontId, setFontId] = useState(() => safeLoadStorage(STORAGE_KEYS.font, 'condensed'));
  const [apiKey, setApiKey] = useState(() => safeLoadStorage(STORAGE_KEYS.apiKey, ''));
  const [folders, setFolders] = useState(() =>
    safeLoadStorage(STORAGE_KEYS.folders, [
      {
        url: 'demo://showcase',
        name: 'Демо-коллекция',
        trackCount: DEMO_TRACKS.length,
        lastSyncedAt: '2026-12-18T09:15:00.000Z',
        isDemo: true,
      },
    ])
  );
  const [tracks, setTracks] = useState(() => safeLoadStorage(STORAGE_KEYS.tracks, DEMO_TRACKS));
  const [sortOption, setSortOption] = useState(() => safeLoadStorage(STORAGE_KEYS.sort, 'dateAddedDesc'));
  const [volume, setVolume] = useState(() => safeLoadStorage(STORAGE_KEYS.volume, 0.85));

  // Navigation & filtering
  const [activeTab, setActiveTab] = useState('library'); // library | nowPlaying | sources | settings
  const [selectedFolderUrl, setSelectedFolderUrl] = useState(null);
  const [ratingFilter, setRatingFilter] = useState(null); // null | -1 (new) | 0..5
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [queueOpen, setQueueOpen] = useState(false);

  // Playback state
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off'); // off | all | one

  // Forms, modals, feedback
  const [folderUrlInput, setFolderUrlInput] = useState('');
  const [folderNameInput, setFolderNameInput] = useState('');
  const [apiKeyInput, setApiKeyInput] = useState(() => safeLoadStorage(STORAGE_KEYS.apiKey, ''));
  const [isSyncing, setIsSyncing] = useState(false);
  const [importJsonText, setImportJsonText] = useState('');
  const [showImportModal, setShowImportModal] = useState(false);
  const [showConfirmDelete1Star, setShowConfirmDelete1Star] = useState(false);
  const [toast, setToast] = useState(null);

  // Audio refs
  const audioRef = useRef(null);
  const synthRef = useRef(null);
  const audioCtxRef = useRef(null);
  const mediaSourceRef = useRef(null);
  const analyserRef = useRef(null);
  const demoTimerRef = useRef(null);
  const toastTimerRef = useRef(null);
  const fileInputRef = useRef(null);

  const theme = THEME_PRESETS[themeId] || THEME_PRESETS.obsidian;
  const font = FONT_PRESETS[fontId] || FONT_PRESETS.condensed;
  const currentTrack = currentIndex >= 0 && currentIndex < queue.length ? queue[currentIndex] : null;

  const showToast = useCallback((message, type = 'info') => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ message, type });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3600);
  }, []);

  // Persist changes
  useEffect(() => safeSaveStorage(STORAGE_KEYS.theme, themeId), [themeId]);
  useEffect(() => safeSaveStorage(STORAGE_KEYS.font, fontId), [fontId]);
  useEffect(() => safeSaveStorage(STORAGE_KEYS.apiKey, apiKey), [apiKey]);
  useEffect(() => safeSaveStorage(STORAGE_KEYS.folders, folders), [folders]);
  useEffect(() => {
    // Do not persist temporary blob: local file tracks across reloads
    const persistable = tracks.filter((t) => t.sourceType !== 'local_blob');
    safeSaveStorage(STORAGE_KEYS.tracks, persistable);
  }, [tracks]);
  useEffect(() => safeSaveStorage(STORAGE_KEYS.sort, sortOption), [sortOption]);
  useEffect(() => safeSaveStorage(STORAGE_KEYS.volume, volume), [volume]);

  // Initialize synth engine once
  useEffect(() => {
    synthRef.current = new DemoSynthEngine();
    return () => {
      synthRef.current?.stop();
      if (demoTimerRef.current) window.clearInterval(demoTimerRef.current);
    };
  }, []);

  // Smart "New tracks" computation matching Android LibraryState.newTracks
  const newTracksSet = useMemo(() => {
    const base = selectedFolderUrl
      ? tracks.filter((t) => t.folderUrl === selectedFolderUrl)
      : tracks;
    if (base.length === 0) return new Set();

    const times = base.map((t) => new Date(t.addedAt).getTime()).filter(Number.isFinite);
    if (times.length === 0) return new Set();

    const earliest = Math.min(...times);
    const latest = Math.max(...times);
    if ((latest - earliest) / 60000 < 15) return new Set();

    const baselineCutoff = earliest + 30 * 60000;
    const nonBaseline = base.filter((t) => new Date(t.addedAt).getTime() > baselineCutoff);
    if (nonBaseline.length === 0) return new Set();

    const cutoff14Days = Date.now() - 14 * 86400000;
    let res = nonBaseline.filter((t) => new Date(t.addedAt).getTime() > cutoff14Days);
    if (res.length === 0 || (res.length > 50 && res.length > base.length * 0.7)) {
      const latestCutoff = latest - 24 * 3600000;
      res = nonBaseline.filter((t) => new Date(t.addedAt).getTime() > latestCutoff);
    }
    return new Set(res.map((t) => t.id));
  }, [tracks, selectedFolderUrl]);

  // Filtered and sorted library
  const filteredTracks = useMemo(() => {
    let list = tracks;
    if (selectedFolderUrl) {
      list = list.filter((t) => t.folderUrl === selectedFolderUrl);
    }
    if (ratingFilter === -1) {
      list = list.filter((t) => newTracksSet.has(t.id));
    } else if (ratingFilter !== null) {
      list = list.filter((t) => (t.rating || 0) === ratingFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (t) =>
          (t.title || '').toLowerCase().includes(q) ||
          (t.artist || '').toLowerCase().includes(q)
      );
    }

    const sorted = [...list];
    sorted.sort((a, b) => {
      switch (sortOption) {
        case 'dateAddedAsc':
          return new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime();
        case 'titleAsc':
          return (a.title || '').localeCompare(b.title || '', 'ru');
        case 'titleDesc':
          return (b.title || '').localeCompare(a.title || '', 'ru');
        case 'artistAsc':
          return (a.artist || '').localeCompare(b.artist || '', 'ru');
        case 'ratingDesc':
          return (b.rating || 0) - (a.rating || 0) || (a.title || '').localeCompare(b.title || '', 'ru');
        case 'durationDesc':
          return (b.durationMs || 0) - (a.durationMs || 0);
        case 'dateAddedDesc':
        default: {
          const diff = new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
          return diff !== 0 ? diff : (a.title || '').localeCompare(b.title || '', 'ru');
        }
      }
    });
    return sorted;
  }, [tracks, selectedFolderUrl, ratingFilter, searchQuery, sortOption, newTracksSet]);

  const oneStarTracks = useMemo(() => tracks.filter((t) => t.rating === 1), [tracks]);
  const oneStarTotalSize = useMemo(
    () => oneStarTracks.reduce((sum, t) => sum + (t.fileSize || 0), 0),
    [oneStarTracks]
  );

  // Stop demo timer helper
  const clearDemoTimer = useCallback(() => {
    if (demoTimerRef.current) {
      window.clearInterval(demoTimerRef.current);
      demoTimerRef.current = null;
    }
  }, []);

  // Connect HTMLAudioElement to Web Audio Analyser when CORS allows
  const attachWebAudioAnalyser = useCallback(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      if (!mediaSourceRef.current) {
        mediaSourceRef.current = audioCtxRef.current.createMediaElementSource(audioEl);
        const analyser = audioCtxRef.current.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.82;
        mediaSourceRef.current.connect(analyser);
        analyser.connect(audioCtxRef.current.destination);
        analyserRef.current = analyser;
      }
    } catch {
      // Fallback gracefully if browser restricts Web Audio node creation
    }
  }, []);

  // Play track by index in given queue
  const playTrackFromQueue = useCallback(
    (targetQueue, index) => {
      if (!targetQueue || index < 0 || index >= targetQueue.length) return;
      const track = targetQueue[index];
      setQueue(targetQueue);
      setCurrentIndex(index);
      setCurrentTime(0);

      const audioEl = audioRef.current;
      clearDemoTimer();
      synthRef.current?.stop();

      if (track.sourceType === 'demo_synth') {
        if (audioEl) {
          audioEl.pause();
          audioEl.removeAttribute('src');
        }
        const durSec = (track.durationMs || 180000) / 1000;
        setDuration(durSec);
        setIsBuffering(false);
        setIsPlaying(true);

        synthRef.current?.start(track.synthPreset, isMuted ? 0 : volume);
        analyserRef.current = synthRef.current?.analyser || null;

        demoTimerRef.current = window.setInterval(() => {
          setCurrentTime((prev) => {
            if (prev + 0.5 >= durSec) {
              return durSec;
            }
            return prev + 0.5;
          });
        }, 500);
        return;
      }

      if (audioEl) {
        setIsBuffering(true);
        const playUrl =
          track.sourceType === 'google_drive'
            ? buildGoogleDriveStreamUrl(track.id, apiKey)
            : track.streamUrl;

        audioEl.crossOrigin = 'anonymous';
        audioEl.src = playUrl;
        audioEl.volume = isMuted ? 0 : volume;
        attachWebAudioAnalyser();

        audioEl
          .play()
          .then(() => {
            setIsPlaying(true);
            setIsBuffering(false);
          })
          .catch(() => {
            // Retry without crossOrigin if remote stream lacks CORS header
            audioEl.removeAttribute('crossorigin');
            audioEl.src = playUrl;
            audioEl
              .play()
              .then(() => {
                setIsPlaying(true);
                setIsBuffering(false);
              })
              .catch(() => {
                setIsPlaying(false);
                setIsBuffering(false);
                showToast('Не удалось воспроизвести трек. Проверьте доступность файла и API Key.', 'error');
              });
          });
      }
    },
    [apiKey, attachWebAudioAnalyser, clearDemoTimer, isMuted, showToast, volume]
  );

  // Next / Prev handlers
  const handleNext = useCallback(() => {
    if (queue.length === 0) return;
    if (repeatMode === 'one') {
      playTrackFromQueue(queue, currentIndex);
      return;
    }
    let nextIdx = currentIndex + 1;
    if (nextIdx >= queue.length) {
      if (repeatMode === 'all') {
        nextIdx = 0;
      } else {
        setIsPlaying(false);
        synthRef.current?.stop();
        clearDemoTimer();
        return;
      }
    }
    playTrackFromQueue(queue, nextIdx);
  }, [clearDemoTimer, currentIndex, playTrackFromQueue, queue, repeatMode]);

  const handlePrev = useCallback(() => {
    if (queue.length === 0) return;
    if (currentTime > 3) {
      setCurrentTime(0);
      if (audioRef.current && currentTrack?.sourceType !== 'demo_synth') {
        audioRef.current.currentTime = 0;
      }
      return;
    }
    const prevIdx = currentIndex > 0 ? currentIndex - 1 : queue.length - 1;
    playTrackFromQueue(queue, prevIdx);
  }, [currentIndex, currentTime, currentTrack, playTrackFromQueue, queue]);

  // Auto-advance when demo track finishes
  useEffect(() => {
    if (currentTrack?.sourceType === 'demo_synth' && isPlaying && duration > 0 && currentTime >= duration) {
      handleNext();
    }
  }, [currentTime, currentTrack, duration, handleNext, isPlaying]);

  // Toggle Play/Pause
  const togglePlayPause = useCallback(() => {
    if (!currentTrack) {
      if (filteredTracks.length > 0) {
        playTrackFromQueue(filteredTracks, 0);
      }
      return;
    }

    if (currentTrack.sourceType === 'demo_synth') {
      if (isPlaying) {
        synthRef.current?.stop();
        clearDemoTimer();
        setIsPlaying(false);
      } else {
        synthRef.current?.start(currentTrack.synthPreset, isMuted ? 0 : volume);
        analyserRef.current = synthRef.current?.analyser || null;
        setIsPlaying(true);
        const durSec = duration || 180;
        clearDemoTimer();
        demoTimerRef.current = window.setInterval(() => {
          setCurrentTime((prev) => (prev + 0.5 >= durSec ? durSec : prev + 0.5));
        }, 500);
      }
      return;
    }

    const audioEl = audioRef.current;
    if (!audioEl) return;
    if (isPlaying) {
      audioEl.pause();
      setIsPlaying(false);
    } else {
      audioEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => showToast('Не удалось возобновить воспроизведение.', 'error'));
    }
  }, [clearDemoTimer, currentTrack, duration, filteredTracks, isMuted, isPlaying, playTrackFromQueue, showToast, volume]);

  // Seek handler
  const handleSeek = useCallback(
    (newTime) => {
      setCurrentTime(newTime);
      if (audioRef.current && currentTrack?.sourceType !== 'demo_synth') {
        audioRef.current.currentTime = newTime;
      }
    },
    [currentTrack]
  );

  // Sync volume to audio element & synth
  useEffect(() => {
    const effVol = isMuted ? 0 : volume;
    if (audioRef.current) audioRef.current.volume = effVol;
    synthRef.current?.setVolume(effVol);
  }, [volume, isMuted]);

  // Shuffle toggle (Fisher-Yates keeping current track first)
  const toggleShuffle = useCallback(() => {
    setIsShuffle((prev) => {
      const next = !prev;
      if (next && queue.length > 1 && currentTrack) {
        const rest = queue.filter((t) => t.id !== currentTrack.id);
        for (let i = rest.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [rest[i], rest[j]] = [rest[j], rest[i]];
        }
        setQueue([currentTrack, ...rest]);
        setCurrentIndex(0);
      } else if (!next && currentTrack) {
        const idx = filteredTracks.findIndex((t) => t.id === currentTrack.id);
        if (idx !== -1) {
          setQueue(filteredTracks);
          setCurrentIndex(idx);
        }
      }
      return next;
    });
  }, [currentTrack, filteredTracks, queue]);

  const shufflePlayAll = useCallback(() => {
    if (filteredTracks.length === 0) return;
    const shuffled = [...filteredTracks];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setIsShuffle(true);
    playTrackFromQueue(shuffled, 0);
  }, [filteredTracks, playTrackFromQueue]);

  // Cycle repeat mode
  const cycleRepeat = useCallback(() => {
    setRepeatMode((m) => (m === 'off' ? 'all' : m === 'all' ? 'one' : 'off'));
  }, []);

  // Update rating for a track
  const updateTrackRating = useCallback(
    (trackId, newRating) => {
      setTracks((prev) =>
        prev.map((t) => (t.id === trackId ? { ...t, rating: newRating } : t))
      );
      setQueue((prev) =>
        prev.map((t) => (t.id === trackId ? { ...t, rating: newRating } : t))
      );
    },
    []
  );

  // Media Session API for Windows hardware media keys
  useEffect(() => {
    if (!('mediaSession' in navigator) || !currentTrack) return;
    try {
      navigator.mediaSession.metadata = new window.MediaMetadata({
        title: currentTrack.title,
        artist: currentTrack.artist,
        album: 'Cloud Music Player',
      });
      navigator.mediaSession.setActionHandler('play', togglePlayPause);
      navigator.mediaSession.setActionHandler('pause', togglePlayPause);
      navigator.mediaSession.setActionHandler('nexttrack', handleNext);
      navigator.mediaSession.setActionHandler('previoustrack', handlePrev);
    } catch {
      // Ignore unsupported Media Session environments
    }
  }, [currentTrack, handleNext, handlePrev, togglePlayPause]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
      } else if (e.code === 'ArrowRight' && e.shiftKey) {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft' && e.shiftKey) {
        e.preventDefault();
        handlePrev();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleSeek(Math.min(duration, currentTime + 5));
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handleSeek(Math.max(0, currentTime - 5));
      } else if (e.key.toLowerCase() === 'm') {
        setIsMuted((m) => !m);
      } else if (['1', '2', '3', '4', '5'].includes(e.key) && currentTrack) {
        const star = Number(e.key);
        updateTrackRating(currentTrack.id, currentTrack.rating === star ? 0 : star);
        showToast(`Оценка ${star}★ для «${currentTrack.title}»`);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentTime, currentTrack, duration, handleNext, handlePrev, handleSeek, showToast, togglePlayPause, updateTrackRating]);

  // Add & sync Google Drive folder
  const handleAddGoogleDriveFolder = async (e) => {
    e.preventDefault();
    const url = folderUrlInput.trim();
    const keyToUse = apiKeyInput.trim() || apiKey.trim();
    if (!url) {
      showToast('Вставьте ссылку на открытую папку Google Диска.', 'error');
      return;
    }
    if (!keyToUse) {
      showToast('Сначала введите Google Drive API Key.', 'error');
      return;
    }

    setApiKey(keyToUse);
    setIsSyncing(true);
    try {
      const fetched = await fetchGoogleDriveFolderTracks(url, keyToUse);
      if (fetched.length === 0) {
        showToast('В папке не найдено аудиофайлов.', 'error');
        setIsSyncing(false);
        return;
      }

      const customName = folderNameInput.trim() || `Google Диск ${folders.filter((f) => !f.isDemo).length + 1}`;

      setTracks((prev) => {
        const existingMap = new Map(prev.map((t) => [t.id, t]));
        // Remove demo tracks once user adds their first real Google Drive folder
        const cleaned = prev.filter((t) => t.sourceType !== 'demo_synth' && t.folderUrl !== url);
        const merged = fetched.map((t) => {
          const old = existingMap.get(t.id);
          return old ? { ...t, rating: old.rating, addedAt: old.addedAt } : t;
        });
        return [...merged, ...cleaned];
      });

      setFolders((prev) => {
        const withoutDemoAndSame = prev.filter((f) => !f.isDemo && f.url !== url);
        return [
          {
            url,
            name: customName,
            trackCount: fetched.length,
            lastSyncedAt: new Date().toISOString(),
            isDemo: false,
          },
          ...withoutDemoAndSame,
        ];
      });

      setFolderUrlInput('');
      setFolderNameInput('');
      setSelectedFolderUrl(null);
      setActiveTab('library');
      showToast(`Подключено ${fetched.length} треков из «${customName}»`, 'success');
    } catch (err) {
      showToast(err.message || 'Ошибка при загрузке папки Google Диска.', 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  // Sync a single folder or all cloud folders
  const handleSyncFolders = async (targetUrl = null) => {
    const cloudFolders = folders.filter(
      (f) => !f.isDemo && (!targetUrl || f.url === targetUrl)
    );
    if (cloudFolders.length === 0) {
      showToast('Подключите папку Google Диска во вкладке «Источники».', 'info');
      setActiveTab('sources');
      return;
    }
    if (!apiKey.trim()) {
      showToast('Укажите Google Drive API Key во вкладке «Источники».', 'error');
      setActiveTab('sources');
      return;
    }

    setIsSyncing(true);
    let totalAdded = 0;
    let totalRemoved = 0;

    try {
      for (const folder of cloudFolders) {
        const fetched = await fetchGoogleDriveFolderTracks(folder.url, apiKey);
        const fetchedIds = new Set(fetched.map((t) => t.id));

        setTracks((prev) => {
          const existingInFolder = prev.filter((t) => t.folderUrl === folder.url);
          const existingMap = new Map(existingInFolder.map((t) => [t.id, t]));

          for (const item of fetched) {
            if (!existingMap.has(item.id)) totalAdded += 1;
          }
          for (const old of existingInFolder) {
            if (!fetchedIds.has(old.id)) totalRemoved += 1;
          }

          const otherTracks = prev.filter((t) => t.folderUrl !== folder.url);
          const updatedFolderTracks = fetched.map((t) => {
            const old = existingMap.get(t.id);
            return old ? { ...t, rating: old.rating, addedAt: old.addedAt } : t;
          });
          return [...updatedFolderTracks, ...otherTracks];
        });

        setFolders((prev) =>
          prev.map((f) =>
            f.url === folder.url
              ? { ...f, trackCount: fetched.length, lastSyncedAt: new Date().toISOString() }
              : f
          )
        );
      }

      showToast(`Синхронизация завершена: +${totalAdded} новых, −${totalRemoved} удаленных`, 'success');
    } catch (err) {
      showToast(err.message || 'Ошибка синхронизации.', 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  // Delete folder
  const handleRemoveFolder = (folderUrl) => {
    setFolders((prev) => prev.filter((f) => f.url !== folderUrl));
    setTracks((prev) => prev.filter((t) => t.folderUrl !== folderUrl));
    if (selectedFolderUrl === folderUrl) setSelectedFolderUrl(null);
    showToast('Источник удален из медиатеки.');
  };

  // Load local audio files for quick testing
  const handleLocalFilesSelected = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const newTracks = files.map((file, idx) => {
      const parsed = parseTitleAndArtist(file.name);
      return {
        id: `local_${Date.now()}_${idx}_${file.name}`,
        title: parsed.title,
        artist: parsed.artist,
        durationMs: 0,
        streamUrl: URL.createObjectURL(file),
        cloudPath: file.name,
        rating: 0,
        fileSize: file.size,
        sourceType: 'local_blob',
        addedAt: new Date().toISOString(),
        folderUrl: 'local://files',
      };
    });

    setTracks((prev) => [...newTracks, ...prev.filter((t) => t.sourceType !== 'demo_synth')]);
    setFolders((prev) => {
      const rest = prev.filter((f) => f.url !== 'local://files' && !f.isDemo);
      const existingLocal = prev.find((f) => f.url === 'local://files');
      return [
        {
          url: 'local://files',
          name: 'Локальные файлы',
          trackCount: (existingLocal?.trackCount || 0) + newTracks.length,
          lastSyncedAt: new Date().toISOString(),
          isDemo: true,
        },
        ...rest,
      ];
    });
    setActiveTab('library');
    showToast(`Добавлено ${newTracks.length} локальных треков`, 'success');
    e.target.value = '';
  };

  // Clean all track titles
  const handleCleanAllTitles = () => {
    let changed = 0;
    setTracks((prev) =>
      prev.map((t) => {
        const cleaned = cleanTrackTitleText(t.title);
        if (cleaned !== t.title) {
          changed += 1;
          return { ...t, title: cleaned };
        }
        return t;
      })
    );
    showToast(changed > 0 ? `Очищено названий: ${changed}` : 'Все названия уже чистые.', 'success');
  };

  // Delete all 1-star tracks
  const handleDeleteOneStarTracks = () => {
    const count = oneStarTracks.length;
    setTracks((prev) => prev.filter((t) => t.rating !== 1));
    setQueue((prev) => prev.filter((t) => t.rating !== 1));
    setShowConfirmDelete1Star(false);
    showToast(`Удалено треков с 1★: ${count}`, 'success');
  };

  // Export ratings JSON (100% compatible with Android Cloud Music Player)
  const handleExportRatings = () => {
    const rated = tracks
      .filter((t) => (t.rating || 0) > 0)
      .map((t) => ({
        id: t.id,
        title: t.title,
        artist: t.artist,
        rating: t.rating,
      }));

    const payload = JSON.stringify(
      {
        app: 'Cloud Music Player',
        exportedAt: new Date().toISOString(),
        ratingsCount: rated.length,
        ratings: rated,
      },
      null,
      2
    );

    copyTextFallback(payload).then(() => {
      showToast(`JSON с ${rated.length} оценками скопирован в буфер`, 'success');
    });
  };

  // Import ratings JSON (compatible with Android backup)
  const handleImportRatings = () => {
    try {
      const decoded = JSON.parse(importJsonText);
      const items = Array.isArray(decoded)
        ? decoded
        : Array.isArray(decoded?.ratings)
        ? decoded.ratings
        : null;

      if (!items) {
        showToast('Неверный формат JSON резервной копии.', 'error');
        return;
      }

      const byId = new Map();
      const byMeta = new Map();
      for (const item of items) {
        const r = Number(item.rating);
        if (!Number.isFinite(r) || r < 1 || r > 5) continue;
        if (item.id) byId.set(String(item.id), r);
        if (item.title) {
          const key = `${String(item.artist || '').toLowerCase()}::${String(item.title).toLowerCase()}`;
          byMeta.set(key, r);
        }
      }

      let updatedCount = 0;
      setTracks((prev) =>
        prev.map((t) => {
          const metaKey = `${(t.artist || '').toLowerCase()}::${(t.title || '').toLowerCase()}`;
          const matchedRating = byId.get(t.id) ?? byMeta.get(metaKey);
          if (matchedRating !== undefined && matchedRating !== t.rating) {
            updatedCount += 1;
            return { ...t, rating: matchedRating };
          }
          return t;
        })
      );

      setShowImportModal(false);
      setImportJsonText('');
      showToast(`Восстановлено оценок: ${updatedCount}`, 'success');
    } catch {
      showToast('Ошибка разбора JSON. Проверьте вставленный текст.', 'error');
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      className="h-screen w-full flex flex-col overflow-hidden select-none transition-colors duration-500"
      style={{
        backgroundColor: theme.bg,
        color: '#F8FAFC',
        fontFamily: font.family,
        letterSpacing: font.tracking,
      }}
    >
      {/* Custom GPU-accelerated animations */}
      <style>{`
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes eqBounce {
          0%, 100% { transform: scaleY(0.28); }
          50% { transform: scaleY(1); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.06); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-spin-slow { animation: spinSlow 14s linear infinite; }
        .animate-pulse-glow { animation: pulseGlow 4.5s ease-in-out infinite; }
        .animate-fade-up { animation: fadeSlideUp 0.28s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .eq-bar-1 { animation: eqBounce 0.75s ease-in-out infinite; transform-origin: bottom; }
        .eq-bar-2 { animation: eqBounce 0.55s ease-in-out 0.15s infinite; transform-origin: bottom; }
        .eq-bar-3 { animation: eqBounce 0.85s ease-in-out 0.3s infinite; transform-origin: bottom; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.22); border-radius: 999px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(148, 163, 184, 0.4); }
      `}</style>

      {/* Hidden HTML5 Audio Element */}
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d)) {
            setDuration(d);
            if (currentTrack && !currentTrack.durationMs) {
              setTracks((prev) =>
                prev.map((t) =>
                  t.id === currentTrack.id ? { ...t, durationMs: Math.round(d * 1000) } : t
                )
              );
            }
          }
        }}
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => setIsBuffering(false)}
        onEnded={handleNext}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        multiple
        className="hidden"
        onChange={handleLocalFilesSelected}
      />

      {/* Ambient Background Glow */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        aria-hidden="true"
      >
        <div
          className={`absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl transition-all duration-1000 ${
            isPlaying ? 'animate-pulse-glow' : 'opacity-30'
          }`}
          style={{ background: theme.glow }}
        />
        <div
          className={`absolute bottom-16 right-0 w-96 h-96 rounded-full blur-3xl transition-all duration-1000 ${
            isPlaying ? 'animate-pulse-glow' : 'opacity-20'
          }`}
          style={{ background: theme.glow }}
        />
      </div>

      {/* Main Content Shell */}
      <div className="relative z-10 flex flex-1 min-h-0 overflow-hidden">
        {/* Mobile Sidebar Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Left Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-40 w-64 shrink-0 flex flex-col border-r transition-transform duration-300 ease-out ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
          style={{
            backgroundColor: theme.surface,
            borderColor: theme.divider,
          }}
        >
          {/* Logo */}
          <div className="px-5 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                  boxShadow: `0 8px 20px -4px ${theme.glow}`,
                }}
              >
                <Disc3 size={20} className={`text-white ${isPlaying ? 'animate-spin-slow' : ''}`} />
              </div>
              <div>
                <div className="font-bold text-sm tracking-tight text-white leading-tight">
                  Cloud Player
                </div>
                <div className="text-[11px] text-slate-400">Google Drive Web</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Primary Navigation */}
          <nav className="px-3 space-y-1">
            {[
              { id: 'library', label: 'Медиатека', icon: Music, badge: tracks.length },
              { id: 'nowPlaying', label: 'Сейчас играет', icon: Radio },
              { id: 'sources', label: 'Источники', icon: Cloud, badge: folders.length },
              { id: 'settings', label: 'Настройки', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                  style={{
                    backgroundColor: active ? `${theme.primary}22` : 'transparent',
                    color: active ? theme.accent : '#CBD5E1',
                  }}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={17} />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className="text-[11px] px-2 py-0.5 rounded-full font-semibold"
                      style={{
                        backgroundColor: active ? `${theme.primary}33` : 'rgba(148,163,184,0.12)',
                        color: active ? '#FFFFFF' : '#94A3B8',
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Folders List */}
          <div className="mt-6 px-3 flex-1 overflow-y-auto">
            <div className="px-3 mb-2 flex items-center justify-between text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              <span>Папки</span>
              <button
                type="button"
                title="Добавить папку Google Диска"
                onClick={() => {
                  setActiveTab('sources');
                  setSidebarOpen(false);
                }}
                className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <Plus size={14} />
              </button>
            </div>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  setSelectedFolderUrl(null);
                  setActiveTab('library');
                  setSidebarOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors"
                style={{
                  backgroundColor:
                    activeTab === 'library' && selectedFolderUrl === null
                      ? 'rgba(255,255,255,0.06)'
                      : 'transparent',
                  color:
                    activeTab === 'library' && selectedFolderUrl === null
                      ? '#FFFFFF'
                      : '#94A3B8',
                }}
              >
                <span className="truncate">Все источники</span>
                <span className="text-[11px] opacity-70">{tracks.length}</span>
              </button>
              {folders.map((folder) => {
                const isSel = activeTab === 'library' && selectedFolderUrl === folder.url;
                return (
                  <button
                    key={folder.url}
                    type="button"
                    onClick={() => {
                      setSelectedFolderUrl(folder.url);
                      setActiveTab('library');
                      setSidebarOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors"
                    style={{
                      backgroundColor: isSel ? 'rgba(255,255,255,0.06)' : 'transparent',
                      color: isSel ? '#FFFFFF' : '#94A3B8',
                    }}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <HardDrive size={13} style={{ color: theme.accent }} className="shrink-0" />
                      <span className="truncate">{folder.name}</span>
                    </span>
                    <span className="text-[11px] opacity-70 ml-2">{folder.trackCount}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Local Files Button */}
          <div className="p-3 border-t" style={{ borderColor: theme.divider }}>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white transition-all duration-200 border"
              style={{
                backgroundColor: theme.card,
                borderColor: theme.divider,
              }}
            >
              <FolderPlus size={14} style={{ color: theme.accent }} />
              Открыть MP3 с ПК
            </button>
          </div>
        </aside>

        {/* Main Workspace Area */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Top Mobile Bar */}
          <div
            className="flex lg:hidden items-center justify-between px-4 py-3 border-b"
            style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
          >
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg text-slate-300 hover:text-white"
            >
              <Menu size={20} />
            </button>
            <span className="text-sm font-bold text-white">Cloud Player</span>
            <button
              type="button"
              onClick={() => handleSyncFolders()}
              disabled={isSyncing}
              className="p-2 rounded-lg text-slate-300 hover:text-white"
            >
              <RefreshCw size={18} className={isSyncing ? 'animate-spin' : ''} />
            </button>
          </div>

          {/* TAB 1: LIBRARY */}
          {activeTab === 'library' && (
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden animate-fade-up">
              {/* Header Controls */}
              <div className="px-4 sm:px-6 pt-5 pb-3 space-y-3 shrink-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {selectedFolderUrl
                        ? folders.find((f) => f.url === selectedFolderUrl)?.name || 'Медиатека'
                        : 'Медиатека'}
                    </h1>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Показано {filteredTracks.length} из {tracks.length} треков
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={shufflePlayAll}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white shadow-lg transition-all duration-200 hover:brightness-110 active:scale-95"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                        boxShadow: `0 6px 18px -4px ${theme.glow}`,
                      }}
                    >
                      <Shuffle size={14} />
                      Шаффл
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSyncFolders(selectedFolderUrl)}
                      disabled={isSyncing}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-200 border transition-all duration-200 hover:bg-white/5"
                      style={{
                        backgroundColor: theme.card,
                        borderColor: theme.divider,
                      }}
                    >
                      <RefreshCw size={14} className={isSyncing ? 'animate-spin' : ''} />
                      <span className="hidden sm:inline">Синхронизировать</span>
                    </button>
                  </div>
                </div>

                {/* Search + Sort Row */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Поиск по названию или исполнителю..."
                      className="w-full pl-10 pr-8 py-2 rounded-xl text-sm text-white placeholder-slate-400 border focus:outline-none transition-colors"
                      style={{
                        backgroundColor: theme.card,
                        borderColor: theme.divider,
                      }}
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>

                  <div className="relative shrink-0">
                    <ArrowUpDown
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                    />
                    <select
                      value={sortOption}
                      onChange={(e) => setSortOption(e.target.value)}
                      className="w-full sm:w-auto pl-9 pr-7 py-2 rounded-xl text-xs font-medium text-slate-200 border focus:outline-none appearance-none cursor-pointer"
                      style={{
                        backgroundColor: theme.card,
                        borderColor: theme.divider,
                      }}
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id} style={{ backgroundColor: theme.surface }}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Rating & Smart Filter Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {[
                    { val: null, label: 'Все' },
                    ...(newTracksSet.size > 0
                      ? [{ val: -1, label: `Новые (${newTracksSet.size})` }]
                      : []),
                    { val: 5, label: '5★' },
                    { val: 4, label: '4★' },
                    { val: 3, label: '3★' },
                    { val: 2, label: '2★' },
                    { val: 1, label: '1★' },
                    { val: 0, label: 'Без оценки' },
                  ].map((chip) => {
                    const active = ratingFilter === chip.val;
                    return (
                      <button
                        key={String(chip.val)}
                        type="button"
                        onClick={() =>
                          setRatingFilter(active && chip.val !== null ? null : chip.val)
                        }
                        className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 border"
                        style={{
                          backgroundColor: active ? theme.primary : theme.card,
                          borderColor: active ? theme.accent : theme.divider,
                          color: active ? '#FFFFFF' : '#CBD5E1',
                        }}
                      >
                        {chip.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Track List */}
              <div className="flex-1 overflow-y-auto px-4 sm:px-6 pb-6">
                {filteredTracks.length === 0 ? (
                  <div
                    className="mt-8 p-8 rounded-2xl border text-center max-w-md mx-auto"
                    style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
                  >
                    <Music size={32} className="mx-auto mb-3 opacity-40" />
                    <div className="text-sm font-semibold text-white">Треки не найдены</div>
                    <p className="text-xs text-slate-400 mt-1">
                      Измените фильтр или подключите свою папку Google Диска во вкладке «Источники».
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {filteredTracks.map((track, idx) => {
                      const isCurrent = currentTrack?.id === track.id;
                      return (
                        <div
                          key={track.id}
                          onClick={() => playTrackFromQueue(filteredTracks, idx)}
                          className="group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 border border-transparent hover:border-white/10"
                          style={{
                            backgroundColor: isCurrent
                              ? `${theme.primary}20`
                              : 'rgba(255,255,255,0.015)',
                            borderColor: isCurrent ? `${theme.primary}55` : undefined,
                          }}
                        >
                          {/* Index / Animated EQ */}
                          <div className="w-7 text-center shrink-0 flex items-center justify-center">
                            {isCurrent && isPlaying ? (
                              <div className="flex items-end gap-0.5 h-3.5">
                                <span
                                  className="w-0.5 h-full rounded-full eq-bar-1"
                                  style={{ backgroundColor: theme.accent }}
                                />
                                <span
                                  className="w-0.5 h-full rounded-full eq-bar-2"
                                  style={{ backgroundColor: theme.primary }}
                                />
                                <span
                                  className="w-0.5 h-full rounded-full eq-bar-3"
                                  style={{ backgroundColor: theme.accent }}
                                />
                              </div>
                            ) : (
                              <>
                                <span className="text-xs text-slate-500 group-hover:hidden">
                                  {idx + 1}
                                </span>
                                <Play
                                  size={14}
                                  className="hidden group-hover:block text-white fill-white"
                                />
                              </>
                            )}
                          </div>

                          {/* Title & Artist */}
                          <div className="min-w-0 flex-1">
                            <div
                              className="text-sm font-semibold truncate transition-colors"
                              style={{ color: isCurrent ? theme.accent : '#F8FAFC' }}
                            >
                              {track.title}
                            </div>
                            <div className="text-xs text-slate-400 truncate flex items-center gap-2">
                              <span>{track.artist}</span>
                              {track.fileSize > 0 && (
                                <span className="text-[11px] text-slate-500 hidden sm:inline">
                                  • {formatFileSize(track.fileSize)}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Inline Rating */}
                          <div className="hidden sm:flex items-center">
                            <StarRating
                              rating={track.rating || 0}
                              onChange={(r) => updateTrackRating(track.id, r)}
                              size={14}
                              theme={theme}
                            />
                          </div>

                          {/* Duration */}
                          <div className="w-12 text-right text-xs text-slate-400 tabular-nums shrink-0">
                            {formatDurationMs(track.durationMs)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: NOW PLAYING */}
          {activeTab === 'nowPlaying' && (
            <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 flex flex-col items-center justify-center animate-fade-up">
              <div className="w-full max-w-2xl space-y-6">
                {/* Glowing Disc Card */}
                <div
                  className="relative rounded-3xl p-6 sm:p-8 border overflow-hidden"
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.divider,
                    boxShadow: `0 24px 60px -20px ${theme.glow}`,
                  }}
                >
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    {/* Vinyl / Artwork */}
                    <div className="relative shrink-0">
                      <div
                        className={`w-36 h-36 sm:w-44 sm:h-44 rounded-full flex items-center justify-center border-4 shadow-2xl ${
                          isPlaying ? 'animate-spin-slow' : ''
                        }`}
                        style={{
                          background: `radial-gradient(circle at 35% 35%, ${theme.accent}, ${theme.primary} 55%, ${theme.bg} 100%)`,
                          borderColor: `${theme.accent}44`,
                          boxShadow: `0 0 40px ${theme.glow}`,
                        }}
                      >
                        <div
                          className="w-12 h-12 rounded-full border-4 flex items-center justify-center"
                          style={{ backgroundColor: theme.bg, borderColor: theme.divider }}
                        >
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: theme.accent }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Track Meta & Big Star Bar */}
                    <div className="flex-1 min-w-0 text-center sm:text-left">
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold mb-3"
                        style={{
                          backgroundColor: `${theme.primary}22`,
                          color: theme.accent,
                        }}
                      >
                        <Sparkles size={12} />
                        {currentTrack?.sourceType === 'google_drive'
                          ? 'Google Диск • Прямой стрим'
                          : currentTrack?.sourceType === 'local_blob'
                          ? 'Локальный файл'
                          : 'Демо-синтезатор'}
                      </span>

                      <h2 className="text-2xl sm:text-3xl font-bold text-white truncate">
                        {currentTrack ? currentTrack.title : 'Выберите трек'}
                      </h2>
                      <p className="text-sm text-slate-400 mt-1 truncate">
                        {currentTrack ? currentTrack.artist : 'Нажмите Play в медиатеке'}
                      </p>

                      {currentTrack && (
                        <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
                          <StarRating
                            rating={currentTrack.rating || 0}
                            onChange={(r) => updateTrackRating(currentTrack.id, r)}
                            size={22}
                            theme={theme}
                          />
                          <span className="text-xs text-slate-400">
                            Клавиши 1–5 для быстрой оценки
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Live Audio Spectrum Visualizer */}
                  <div
                    className="mt-6 rounded-2xl p-4 border"
                    style={{ backgroundColor: theme.bg, borderColor: theme.divider }}
                  >
                    <SpectrumCanvas
                      analyserRef={analyserRef}
                      isPlaying={isPlaying}
                      theme={theme}
                      height={110}
                      bars={44}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SOURCES (Google Drive + API Key + Local) */}
          {activeTab === 'sources' && (
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 animate-fade-up">
              <div className="max-w-3xl mx-auto space-y-5">
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-white">Источники Google Диска</h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Прямой стриминг из открытых папок Google Диска через официальный Drive API v3 без прокси и подписок.
                  </p>
                </div>

                {/* API Key Card */}
                <div
                  className="p-5 rounded-2xl border space-y-3"
                  style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <KeyRound size={16} style={{ color: theme.accent }} />
                    Google Drive API Key
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Бесплатный ключ создается за 2 минуты в Google Cloud Console: включите Google Drive API, создайте API Key и ограничьте его на свой домен GitHub Pages. Ключ хранится только в вашем браузере.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="password"
                      value={apiKeyInput}
                      onChange={(e) => setApiKeyInput(e.target.value)}
                      placeholder="AIzaSy..."
                      className="flex-1 px-3.5 py-2 rounded-xl text-sm text-white placeholder-slate-500 border focus:outline-none"
                      style={{ backgroundColor: theme.card, borderColor: theme.divider }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setApiKey(apiKeyInput.trim());
                        showToast('API Key сохранен в браузере', 'success');
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-white transition-all hover:brightness-110"
                      style={{ backgroundColor: theme.primary }}
                    >
                      Сохранить ключ
                    </button>
                  </div>
                </div>

                {/* Add Folder Form */}
                <form
                  onSubmit={handleAddGoogleDriveFolder}
                  className="p-5 rounded-2xl border space-y-3"
                  style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <FolderPlus size={16} style={{ color: theme.accent }} />
                    Подключить папку Google Диска
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      value={folderUrlInput}
                      onChange={(e) => setFolderUrlInput(e.target.value)}
                      placeholder="https://drive.google.com/drive/folders/..."
                      className="sm:col-span-2 px-3.5 py-2 rounded-xl text-sm text-white placeholder-slate-500 border focus:outline-none"
                      style={{ backgroundColor: theme.card, borderColor: theme.divider }}
                    />
                    <input
                      type="text"
                      value={folderNameInput}
                      onChange={(e) => setFolderNameInput(e.target.value)}
                      placeholder="Название папки"
                      className="px-3.5 py-2 rounded-xl text-sm text-white placeholder-slate-500 border focus:outline-none"
                      style={{ backgroundColor: theme.card, borderColor: theme.divider }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="submit"
                      disabled={isSyncing}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white shadow-lg transition-all hover:brightness-110 disabled:opacity-50"
                      style={{
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                      }}
                    >
                      {isSyncing ? <RefreshCw size={14} className="animate-spin" /> : <Plus size={14} />}
                      Подключить и загрузить треки
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-slate-300 border hover:text-white transition-colors"
                      style={{ backgroundColor: theme.card, borderColor: theme.divider }}
                    >
                      <Upload size={14} />
                      Тест с локальными MP3
                    </button>
                  </div>
                </form>

                {/* Connected Folders List */}
                <div
                  className="p-5 rounded-2xl border space-y-3"
                  style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
                >
                  <div className="text-sm font-semibold text-white">Подключенные источники</div>
                  <div className="space-y-2">
                    {folders.map((folder) => (
                      <div
                        key={folder.url}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl border"
                        style={{ backgroundColor: theme.card, borderColor: theme.divider }}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-white truncate">
                            {folder.name}
                          </div>
                          <div className="text-xs text-slate-400 truncate">
                            {folder.trackCount} треков • {folder.url}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {!folder.isDemo && (
                            <button
                              type="button"
                              title="Синхронизировать папку"
                              onClick={() => handleSyncFolders(folder.url)}
                              disabled={isSyncing}
                              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
                            >
                              <RefreshCw size={15} className={isSyncing ? 'animate-spin' : ''} />
                            </button>
                          )}
                          <button
                            type="button"
                            title="Удалить источник"
                            onClick={() => handleRemoveFolder(folder.url)}
                            className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 animate-fade-up">
              <div className="max-w-3xl mx-auto space-y-5">
                <h1 className="text-xl sm:text-2xl font-bold text-white">Настройки</h1>

                {/* Theme Picker */}
                <div
                  className="p-5 rounded-2xl border space-y-3"
                  style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
                >
                  <div className="text-sm font-semibold text-white">Цветовая тема</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {Object.values(THEME_PRESETS).map((preset) => {
                      const active = preset.id === themeId;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setThemeId(preset.id)}
                          className="p-3 rounded-xl border text-left transition-all duration-200 hover:scale-[1.01]"
                          style={{
                            backgroundColor: preset.bg,
                            borderColor: active ? preset.accent : preset.divider,
                            boxShadow: active ? `0 0 0 1px ${preset.accent}` : 'none',
                          }}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-1.5">
                              <span
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: preset.primary }}
                              />
                              <span
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: preset.accent }}
                              />
                            </div>
                            {active && <Check size={14} style={{ color: preset.accent }} />}
                          </div>
                          <div className="text-xs font-semibold text-white">{preset.title}</div>
                          <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                            {preset.description}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Font Picker */}
                <div
                  className="p-5 rounded-2xl border space-y-3"
                  style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
                >
                  <div className="text-sm font-semibold text-white">Шрифт интерфейса</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {Object.values(FONT_PRESETS).map((f) => {
                      const active = f.id === fontId;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFontId(f.id)}
                          className="p-3 rounded-xl border text-left transition-all"
                          style={{
                            backgroundColor: active ? `${theme.primary}22` : theme.card,
                            borderColor: active ? theme.accent : theme.divider,
                            fontFamily: f.family,
                          }}
                        >
                          <div className="text-xs font-semibold text-white">{f.title}</div>
                          <div className="text-[11px] text-slate-400 mt-1">Aa Бб 123</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Ratings Backup (Android-compatible JSON) */}
                <div
                  className="p-5 rounded-2xl border space-y-3"
                  style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
                >
                  <div className="text-sm font-semibold text-white">
                    Резервное копирование оценок JSON
                  </div>
                  <p className="text-xs text-slate-400">
                    Формат полностью совместим с Android-версией Cloud Music Player. Скопируйте JSON на телефоне и импортируйте сюда.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleExportRatings}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white transition-all hover:brightness-110"
                      style={{ backgroundColor: theme.primary }}
                    >
                      <Copy size={14} />
                      Экспортировать оценки в буфер
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowImportModal(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-slate-200 border hover:bg-white/5"
                      style={{ backgroundColor: theme.card, borderColor: theme.divider }}
                    >
                      <Download size={14} />
                      Импортировать JSON
                    </button>
                  </div>
                </div>

                {/* Auto-Clean Track Titles */}
                <div
                  className="p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
                >
                  <div>
                    <div className="text-sm font-semibold text-white">Автоочистка названий</div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Убирает расширения файлов, битрейт, пометки Official Video и нижние подчеркивания.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCleanAllTitles}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-white shrink-0 border hover:bg-white/10"
                    style={{ backgroundColor: theme.card, borderColor: theme.divider }}
                  >
                    <Wand2 size={14} style={{ color: theme.accent }} />
                    Очистить названия
                  </button>
                </div>

                {/* 1-Star Cumulative Cleanup */}
                <div
                  className="p-5 rounded-2xl border space-y-3"
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: oneStarTracks.length > 0 ? 'rgba(239,68,68,0.35)' : theme.divider,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Очистка треков с 1★
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Накоплено: {oneStarTracks.length} треков
                        {oneStarTotalSize > 0 ? ` • ${formatFileSize(oneStarTotalSize)}` : ''}
                      </p>
                    </div>
                    {oneStarTracks.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowConfirmDelete1Star(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-red-600 hover:bg-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                        Удалить все 1★
                      </button>
                    )}
                  </div>
                  {oneStarTracks.length > 0 && (
                    <div className="max-h-36 overflow-y-auto space-y-1 pt-1">
                      {oneStarTracks.map((t) => (
                        <div
                          key={t.id}
                          className="flex items-center justify-between text-xs px-3 py-1.5 rounded-lg"
                          style={{ backgroundColor: theme.card }}
                        >
                          <span className="truncate text-slate-200">
                            {t.artist} — {t.title}
                          </span>
                          <span className="text-slate-500 shrink-0 ml-2">
                            {formatFileSize(t.fileSize)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Right Queue Drawer */}
        {queueOpen && (
          <aside
            className="w-72 shrink-0 border-l flex flex-col overflow-hidden animate-fade-up"
            style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
          >
            <div
              className="px-4 py-3.5 border-b flex items-center justify-between"
              style={{ borderColor: theme.divider }}
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Очередь ({queue.length})
              </span>
              <button
                type="button"
                onClick={() => setQueueOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {queue.length === 0 ? (
                <div className="text-xs text-slate-500 text-center py-8">Очередь пуста</div>
              ) : (
                queue.map((t, idx) => {
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={`${t.id}_${idx}`}
                      type="button"
                      onClick={() => playTrackFromQueue(queue, idx)}
                      className="w-full text-left px-3 py-2 rounded-lg transition-colors"
                      style={{
                        backgroundColor: active ? `${theme.primary}26` : 'transparent',
                      }}
                    >
                      <div
                        className="text-xs font-semibold truncate"
                        style={{ color: active ? theme.accent : '#F8FAFC' }}
                      >
                        {t.title}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">{t.artist}</div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Persistent Bottom Player Bar */}
      <footer
        className="relative z-20 shrink-0 border-t px-3 sm:px-5 py-2.5 backdrop-blur-xl"
        style={{
          backgroundColor: `${theme.surface}EE`,
          borderColor: theme.divider,
        }}
      >
        <div className="flex items-center justify-between gap-3 sm:gap-5">
          {/* Left: Current Track Info */}
          <div className="flex items-center gap-3 min-w-0 w-44 sm:w-64">
            <button
              type="button"
              onClick={() => setActiveTab(activeTab === 'nowPlaying' ? 'library' : 'nowPlaying')}
              className="w-11 h-11 rounded-xl shrink-0 flex items-center justify-center border transition-transform hover:scale-105"
              style={{
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                borderColor: `${theme.accent}55`,
              }}
            >
              <Disc3 size={20} className={`text-white ${isPlaying ? 'animate-spin-slow' : ''}`} />
            </button>
            <div className="min-w-0 flex-1">
              <div className="text-xs sm:text-sm font-semibold text-white truncate">
                {currentTrack ? currentTrack.title : 'Не выбрано'}
              </div>
              <div className="text-[11px] text-slate-400 truncate">
                {currentTrack ? currentTrack.artist : 'Нажмите на трек'}
              </div>
              {currentTrack && (
                <div className="mt-0.5 hidden sm:block">
                  <StarRating
                    rating={currentTrack.rating || 0}
                    onChange={(r) => updateTrackRating(currentTrack.id, r)}
                    size={12}
                    theme={theme}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Center: Controls & Seek Bar */}
          <div className="flex-1 max-w-xl flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                title="Перемешать"
                onClick={toggleShuffle}
                className="p-1.5 rounded-lg transition-colors"
                style={{ color: isShuffle ? theme.accent : '#94A3B8' }}
              >
                <Shuffle size={15} />
              </button>
              <button
                type="button"
                title="Предыдущий"
                onClick={handlePrev}
                className="p-1.5 text-slate-200 hover:text-white transition-transform active:scale-90"
              >
                <SkipBack size={18} className="fill-current" />
              </button>
              <button
                type="button"
                title="Воспроизвести / Пауза"
                onClick={togglePlayPause}
                className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                  boxShadow: `0 6px 18px -2px ${theme.glow}`,
                }}
              >
                {isBuffering ? (
                  <RefreshCw size={18} className="animate-spin" />
                ) : isPlaying ? (
                  <Pause size={18} className="fill-white" />
                ) : (
                  <Play size={18} className="fill-white ml-0.5" />
                )}
              </button>
              <button
                type="button"
                title="Следующий"
                onClick={handleNext}
                className="p-1.5 text-slate-200 hover:text-white transition-transform active:scale-90"
              >
                <SkipForward size={18} className="fill-current" />
              </button>
              <button
                type="button"
                title="Повтор"
                onClick={cycleRepeat}
                className="p-1.5 rounded-lg transition-colors"
                style={{ color: repeatMode !== 'off' ? theme.accent : '#94A3B8' }}
              >
                {repeatMode === 'one' ? <Repeat1 size={15} /> : <Repeat size={15} />}
              </button>
            </div>

            {/* Seek Slider */}
            <div className="w-full flex items-center gap-2.5 text-[11px] text-slate-400 tabular-nums">
              <span className="w-9 text-right">{formatTime(currentTime)}</span>
              <div className="relative flex-1 h-4 flex items-center group">
                <div
                  className="w-full h-1.5 rounded-full overflow-hidden"
                  style={{ backgroundColor: theme.divider }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-150"
                    style={{
                      width: `${progressPct}%`,
                      background: `linear-gradient(90deg, ${theme.primary}, ${theme.accent})`,
                    }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.5}
                  value={Math.min(currentTime, duration || 100)}
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  className="absolute inset-0 w-full opacity-0 cursor-pointer"
                />
              </div>
              <span className="w-9">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Right: Volume, Queue, Expand */}
          <div className="hidden md:flex items-center justify-end gap-2.5 w-52">
            <button
              type="button"
              title="Очередь"
              onClick={() => setQueueOpen((q) => !q)}
              className="p-2 rounded-lg transition-colors"
              style={{
                color: queueOpen ? theme.accent : '#94A3B8',
                backgroundColor: queueOpen ? `${theme.primary}22` : 'transparent',
              }}
            >
              <ListMusic size={17} />
            </button>
            <button
              type="button"
              title="Звук"
              onClick={() => setIsMuted((m) => !m)}
              className="p-1.5 text-slate-300 hover:text-white"
            >
              {isMuted || volume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setIsMuted(false);
                setVolume(Number(e.target.value));
              }}
              className="w-20 accent-violet-500 cursor-pointer"
              style={{ accentColor: theme.primary }}
            />
            <button
              type="button"
              title="Экран Сейчас играет"
              onClick={() => setActiveTab(activeTab === 'nowPlaying' ? 'library' : 'nowPlaying')}
              className="p-2 rounded-lg text-slate-400 hover:text-white"
            >
              <Maximize2 size={15} />
            </button>
          </div>
        </div>
      </footer>

      {/* Import JSON Modal */}
      {showImportModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowImportModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl p-5 border space-y-4 animate-fade-up"
            style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Импорт оценок JSON</h3>
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <textarea
              rows={7}
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              placeholder='Вставьте JSON, скопированный из Android-версии Cloud Music Player...'
              className="w-full p-3 rounded-xl text-xs font-mono text-slate-200 border focus:outline-none"
              style={{ backgroundColor: theme.bg, borderColor: theme.divider }}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 rounded-xl text-xs text-slate-300 hover:text-white"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={handleImportRatings}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white"
                style={{ backgroundColor: theme.primary }}
              >
                Восстановить оценки
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete 1-Star Modal */}
      {showConfirmDelete1Star && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowConfirmDelete1Star(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl p-5 border space-y-4 animate-fade-up"
            style={{ backgroundColor: theme.surface, borderColor: theme.divider }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-white">Удалить треки с 1★?</h3>
            <p className="text-xs text-slate-400">
              Из медиатеки браузера будет удалено {oneStarTracks.length} треков с оценкой 1 звезда. Файлы на Google Диске останутся нетронутыми.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowConfirmDelete1Star(false)}
                className="px-4 py-2 rounded-xl text-xs text-slate-300 hover:text-white"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={handleDeleteOneStarTracks}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-red-600 hover:bg-red-500"
              >
                Удалить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className="fixed top-4 right-4 z-50 px-4 py-2.5 rounded-xl text-xs font-medium text-white shadow-2xl border animate-fade-up flex items-center gap-2"
          style={{
            backgroundColor:
              toast.type === 'error'
                ? '#7F1D1D'
                : toast.type === 'success'
                ? '#064E3B'
                : theme.card,
            borderColor:
              toast.type === 'error'
                ? '#EF4444'
                : toast.type === 'success'
                ? '#10B981'
                : theme.accent,
          }}
        >
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
