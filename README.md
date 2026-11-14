# theme-picker

A Claude Code mod: `/themes` opens a picker above the prompt with seven themes: Claude, Codex and VS Code, each in a light and a dark variant, and JetBrains Darcula (dark). The VS Code themes also switch code highlighting in chat to Light+ / Dark+; Darcula colors code in its own orange, green, blue and yellow.

- `/themes` opens or closes the picker; keys `1`–`7` pick a card.
- `/themes codex dark`, `/themes vscode light`, `/themes darcula`, `/themes 7` apply a theme directly.
- The choice is remembered for the next sessions.

A light theme paints while the app is in light mode, a dark one in dark mode (Settings → Appearance).

## Install

At the prompt of a terminal session:

```
/plugin install theme-picker --marketplace dimamingtrick/theme-picker
```

Answer `y` to add the marketplace, then choose a scope.

From a shell:

```bash
claude plugin install theme-picker --marketplace dimamingtrick/theme-picker
```

In the desktop app: click **+** next to the prompt box → **Plugins** → **Add marketplace** with `dimamingtrick/theme-picker` → **Add plugin**.
