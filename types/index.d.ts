export type ThemeId =
  | 'claude-light'
  | 'claude-dark'
  | 'codex-light'
  | 'codex-dark'
  | 'vscode-light'
  | 'vscode-dark'
  | 'darcula'

declare module 'claude-code' {
  interface PluginState {
    'theme-picker': { isOpen: boolean; current: Shaped<ThemeId> }
  }
}
