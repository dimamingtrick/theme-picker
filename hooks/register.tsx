import { atom, read, update } from 'claude-code'
import type {
  CommandRunInput,
  CommandRunResult,
  EngineInterface,
  Register,
} from 'claude-code'

import type { ThemeId } from '../types'
import { THEMES, findTheme, toThemeId } from './themes'
import type { ThemeCard } from './themes'

const STORE_KEY = 'current'

const isOpen = atom({ plugin: 'theme-picker', key: 'isOpen' } as const, false)
// The tag declines the 0.1 ids ('claude', 'codex', 'vscode') a reload finds.
const current = atom(
  { plugin: 'theme-picker', key: 'current' } as const,
  'claude-light' as ThemeId,
  { shape: 'theme-id-2' },
)

// Applies a theme for this session and remembers it for the next ones.
const apply = async ($: EngineInterface, id: ThemeId): Promise<void> => {
  const theme = findTheme(id)
  await update($, current, () => id)
  await $.store.set(STORE_KEY, id)

  if (theme.look === undefined) {
    await $.theme.clear()
    $.ui.status(undefined)

    return
  }

  const unpainted = theme.problems.find(line => {
    return line.startsWith("Desktop won't paint")
  })

  if (unpainted !== undefined) {
    $.ui.toast(unpainted)
  }

  const set = await $.theme.set(theme.look)
  $.ui.status(set.isDrawn ? undefined : set.reason)
}

const squash = (text: string): string => {
  return text.toLowerCase().replace(/[\s_-]+/g, '')
}

// `/themes vscode dark`, `/themes vscode-dark`, `/themes 6` all name the last
// card; a name with no mode (`/themes codex`) takes its light one.
const parse = (args: string): ThemeId | undefined => {
  const wanted = squash(args)

  if (wanted === '') {
    return undefined
  }

  const byNumber = THEMES[Number(wanted) - 1]

  if (byNumber !== undefined) {
    return byNumber.id
  }

  const exact = THEMES.find(theme => {
    return squash(theme.id) === wanted || squash(theme.name) === wanted
  })

  if (exact !== undefined) {
    return exact.id
  }

  const family = THEMES.find(theme => squash(theme.id).startsWith(wanted))

  return family?.id
}

// `/theme` and `/themes`: no argument toggles the picker, one names a theme.
const runCommand = async (
  $: EngineInterface,
  e: CommandRunInput,
): Promise<CommandRunResult> => {
  const id = parse(e.args)

  if (id !== undefined) {
    await apply($, id)
    await update($, isOpen, () => false)

    return { text: `Тема: ${findTheme(id).name}` }
  }

  if (e.args.trim() !== '') {
    const names = THEMES.map(theme => theme.id).join(', ')

    return { text: `Нет темы «${e.args.trim()}». Есть: ${names}.` }
  }

  const wasOpen = await read($, isOpen)
  await update($, isOpen, () => !wasOpen)

  return { text: wasOpen ? 'Выбор темы закрыт.' : 'Выберите тему над полем ввода.' }
}

const failed = (): CommandRunResult => {
  return { text: 'Не удалось сменить тему.' }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    // `/theme` is Claude Code's own name, so it can't be registered: the
    // command.run hooks below answer it in place of the built-in one, and
    // `/themes` is listed in the typeahead.
    await $.command.register({
      name: 'themes',
      description: 'Pick a theme: Claude, Codex or VS Code, light or dark',
      argumentHint: '[codex dark | vscode light | ...]',
      immediate: true,
    })

    const saved = toThemeId(await $.store.get(STORE_KEY))

    if (saved !== undefined) {
      await update($, current, () => saved)

      // The app's own look needs nothing set, and a clear here would wipe
      // another mod's theme on every start.
      const look = findTheme(saved).look

      if (look !== undefined) {
        const set = await $.theme.set(look)

        if (!set.isDrawn) {
          $.ui.status(set.reason)
        }
      }
    }

    return next(e)
  })

  on('command.run', { command: 'themes' }, runCommand).catch(failed)
  on('command.run', { command: 'theme' }, runCommand).catch(failed)

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || !(await read($, isOpen))) {
      return next(e)
    }

    const active = await read($, current)
    const { Box, Button, Text } = $.ui.resolve(e)
    const close = () => void update($, isOpen, () => false)

    const card = (theme: ThemeCard) => {
      const isActive = theme.id === active
      const hotkey = String(THEMES.indexOf(theme) + 1)

      return (
        <Box
          key={`card-${theme.id}`}
          flexDirection="column"
          gap="xs"
          padding="xs"
          borderStyle="round"
          borderColor={isActive ? theme.swatch[3] : undefined}
          borderDimColor={!isActive}
        >
          <Box flexDirection="row">
            {theme.swatch.map(color => (
              <Box width={4} height={2} backgroundColor={color} />
            ))}
          </Box>
          <Button
            key={`pick-${theme.id}`}
            hotkey={hotkey}
            variant={isActive ? 'primary' : undefined}
            onPress={() => void apply($, theme.id)}
          >
            {isActive ? `${theme.name} ✓` : theme.name}
          </Button>
        </Box>
      )
    }

    const row = (mode: ThemeCard['mode'], title: string) => (
      <Box flexDirection="column" gap="xs">
        <Text dimColor size="caption">
          {title}
        </Text>
        <Box flexDirection="row" gap="md" flexWrap="wrap">
          {THEMES.filter(theme => theme.mode === mode).map(card)}
        </Box>
      </Box>
    )

    return (
      <Box flexDirection="column" gap="sm" paddingX="sm">
        <Box flexDirection="row" justifyContent="space-between" alignItems="center">
          <Box flexDirection="row" gap="sm">
            <Text mono bold>
              /themes
            </Text>
            <Text dimColor>Темы</Text>
          </Box>
          <Button key="close" role="dismiss" plain label="Закрыть" onPress={close} />
        </Box>
        {row('light', '☀ Светлые — видны в светлом режиме приложения')}
        {row('dark', '☾ Тёмные — видны в тёмном режиме приложения')}
        <Text dimColor size="caption">
          Режим переключается в настройках приложения: Settings → Appearance.
        </Text>
      </Box>
    )
  })
}
