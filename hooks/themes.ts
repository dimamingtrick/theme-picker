import type { ThemeSetArgs } from 'claude-code'

import type { ThemeId } from '../types'
import { makeColors } from './make-colors.js'

// Each theme covers one mode. The desktop app keeps its own light/dark switch
// (a mod can't override it yet), so a dark theme paints while the app is in
// dark mode, and the app's own colors stand in the other mode.

// Codex's default chrome (ChatGPT.app 26.924): flat neutral grays.
const codexLight = makeColors({
  label: 'Codex Light',
  only: 'light',
  roles: {
    accent: '#0285ff',
    danger: '#ba2623',
    success: '#00a240',
    warning: '#fb6a22',
    pro: '#924ff7',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f2f2f2',
        'surface-1': '#f7f7f7',
        'surface-2': '#ffffff',
        'text-primary': '#1a1c1f',
        'text-secondary': '#4b4d51',
        'text-muted': '#6b6d72',
      },
    },
    git: { added: '#00a240', removed: '#ba2623', merged: '#924ff7' },
  },
})

const codexDark = makeColors({
  label: 'Codex Dark',
  only: 'dark',
  roles: {
    accent: '#339cff',
    danger: '#fa423e',
    success: '#40c977',
    warning: '#ff8549',
    pro: '#ad7bf9',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#181818',
        'surface-1': '#1e1e1e',
        'surface-2': '#232323',
        'surface-3': '#282828',
        'text-primary': '#ffffff',
        'text-secondary': '#b4b4b4',
        'text-muted': '#8f8f8f',
      },
    },
    git: { added: '#40c977', removed: '#fa423e', merged: '#ad7bf9' },
  },
})

// VS Code's "Light Modern" and "Dark Modern" workbench colors, with the
// "Light+" / "Dark+" code highlighting.
const vscodeLight = makeColors({
  label: 'VS Code Light',
  only: 'light',
  roles: {
    accent: '#005fb8',
    danger: '#c72e0f',
    success: '#388a34',
    warning: '#895503',
    pro: '#7a3e9d',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f8f8f8',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'text-primary': '#1f1f1f',
        'text-secondary': '#3b3b3b',
        'text-muted': '#616161',
      },
    },
    git: { added: '#2ea043', removed: '#c72e0f', modified: '#005fb8', merged: '#8250df' },
  },
  codeTheme: { light: 'light-plus' },
})

const vscodeDark = makeColors({
  label: 'VS Code Dark',
  only: 'dark',
  roles: {
    accent: '#0078d4',
    danger: '#f14c4c',
    success: '#89d185',
    warning: '#cca700',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#181818',
        'surface-1': '#1f1f1f',
        'surface-2': '#202020',
        'surface-3': '#252526',
        'text-primary': '#cccccc',
        'text-secondary': '#b5b5b5',
        'text-muted': '#9d9d9d',
      },
    },
    git: { added: '#2ea043', removed: '#f85149', modified: '#0078d4', merged: '#a371f7' },
  },
  codeTheme: { dark: 'dark-plus' },
})

export type ThemeMode = 'light' | 'dark'

export type ThemeCard = {
  id: ThemeId
  name: string
  mode: ThemeMode
  // Four colors for the card's swatch: page, panel, text, accent.
  swatch: readonly string[]
  // Absent for the app's own look, which `$.theme.clear()` brings back.
  look?: ThemeSetArgs
  problems: readonly string[]
}

// Light ones first, then dark: the picker draws them as two rows, hotkeys 1-6.
export const THEMES: readonly ThemeCard[] = [
  {
    id: 'claude-light',
    name: 'Claude Light',
    mode: 'light',
    swatch: ['#faf9f5', '#ffffff', '#141413', '#d97757'],
    problems: [],
  },
  {
    id: 'codex-light',
    name: 'Codex Light',
    mode: 'light',
    swatch: ['#f2f2f2', '#ffffff', '#1a1c1f', '#0285ff'],
    look: { colors: codexLight.theme },
    problems: codexLight.problems,
  },
  {
    id: 'vscode-light',
    name: 'VS Code Light',
    mode: 'light',
    swatch: ['#f8f8f8', '#ffffff', '#1f1f1f', '#005fb8'],
    look: { colors: vscodeLight.theme },
    problems: vscodeLight.problems,
  },
  {
    id: 'claude-dark',
    name: 'Claude Dark',
    mode: 'dark',
    swatch: ['#262624', '#30302e', '#faf9f5', '#d97757'],
    problems: [],
  },
  {
    id: 'codex-dark',
    name: 'Codex Dark',
    mode: 'dark',
    swatch: ['#181818', '#232323', '#ffffff', '#339cff'],
    look: { colors: codexDark.theme },
    problems: codexDark.problems,
  },
  {
    id: 'vscode-dark',
    name: 'VS Code Dark',
    mode: 'dark',
    swatch: ['#181818', '#1f1f1f', '#cccccc', '#0078d4'],
    look: { colors: vscodeDark.theme },
    problems: vscodeDark.problems,
  },
]

// Ids version 0.1 stored, before each theme split into two.
const LEGACY: Readonly<Record<string, ThemeId>> = {
  claude: 'claude-light',
  codex: 'codex-light',
  vscode: 'vscode-light',
}

export const toThemeId = (value: unknown): ThemeId | undefined => {
  if (typeof value !== 'string') {
    return undefined
  }

  const theme = THEMES.find(one => one.id === value)

  return theme?.id ?? LEGACY[value]
}

export const findTheme = (id: ThemeId): ThemeCard => {
  return THEMES.find(theme => theme.id === id) ?? (THEMES[0] as ThemeCard)
}
