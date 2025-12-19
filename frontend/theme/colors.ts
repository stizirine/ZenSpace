/**
 * Système de couleurs du thème ZenSpace
 * Couleurs primaires et secondaires sans violet/indigo
 */

export const theme = {
  primary: {
    50: '#ecfeff',
    100: '#cffafe',
    200: '#a5f3fc',
    300: '#67e8f9',
    400: '#22d3ee',
    500: '#06b6d4', // Couleur primaire principale
    600: '#0891b2',
    700: '#0e7490',
    800: '#155e75',
    900: '#164e63',
  },
  secondary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9', // Couleur secondaire principale
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  accent: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#14b8a6', // Couleur d'accent
    600: '#0d9488',
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a',
  },
} as const;

// Classes Tailwind couramment utilisées
export const themeClasses = {
  primary: {
    bg: 'bg-cyan-600',
    bgHover: 'hover:bg-cyan-700',
    text: 'text-cyan-600',
    border: 'border-cyan-600',
    shadow: 'shadow-cyan-500/30',
    ring: 'ring-cyan-400/50',
  },
  secondary: {
    bg: 'bg-sky-600',
    bgHover: 'hover:bg-sky-700',
    text: 'text-sky-600',
    border: 'border-sky-600',
    shadow: 'shadow-sky-500/30',
  },
  accent: {
    bg: 'bg-teal-600',
    bgHover: 'hover:bg-teal-700',
    text: 'text-teal-600',
    border: 'border-teal-600',
  },
} as const;

