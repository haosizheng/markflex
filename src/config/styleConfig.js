// Font Family Presets
export const fontFamilies = [
  { id: 'sans', nameKey: 'sansSerif', stack: "'PingFang SC', 'Microsoft YaHei', -apple-system, sans-serif" },
  { id: 'serif', nameKey: 'serif', stack: "'SimSun', 'Noto Serif SC', serif" },
  { id: 'mono', nameKey: 'mono', stack: "'Monaco', 'Courier New', monospace" }
];

// Font Size Levels
export const fontSizeLevels = [
  { id: 'xs', nameKey: 'fontSizeXS', value: '12px' },
  { id: 's', nameKey: 'fontSizeS', value: '14px' },
  { id: 'm', nameKey: 'fontSizeM', value: '16px' },
  { id: 'l', nameKey: 'fontSizeL', value: '18px' },
  { id: 'xl', nameKey: 'fontSizeXL', value: '22px' }
];

// Heading Size Maps (Responsive to font size level)
export const getHeadingSizes = (baseSize) => {
  const base = parseInt(baseSize);
  return {
    h1: `${base + 12}px`,
    h2: `${base + 8}px`,
    h3: `${base + 4}px`,
    h4: `${base + 2}px`
  };
};

// Theme Color Presets (Accent Colors)
export const themeColors = [
  { id: 'classic-blue', color: '#1a365d' },
  { id: 'jade-green', color: '#008b8b' },
  { id: 'vibrant-orange', color: '#ff6600' },
  { id: 'lemon-yellow', color: '#ffcc00' },
  { id: 'lavender-purple', color: '#9966cc' },
  { id: 'sky-blue', color: '#87ceeb' },
  { id: 'rose-gold', color: '#b76e79' },
  { id: 'olive-green', color: '#808000' },
  { id: 'stone-black', color: '#333333' },
  { id: 'fog-gray', color: '#708090' },
  { id: 'sakura-pink', color: '#ffb7c5' }
];

// Application Mode (UI Themes)
export const appThemes = {
  light: {
    bg: '#ffffff',
    text: '#2c3e50',
    border: '#e0e0e0',
    panelBg: '#f8f9fa'
  },
  dark: {
    bg: '#1a1a1a',
    text: '#e2e8f0',
    border: '#333333',
    panelBg: '#2d2d2d'
  }
};

// Simplified Default State
export const defaultRedesignValues = {
  theme: 'classic',
  fontId: 'sans',
  sizeId: 'm',
  accentColor: '#1a365d',
  isJustified: false,
  appMode: 'light'
};