import { expect, mock, test } from 'claude-code/testing';
import { THEMES } from '../hooks/themes';
const BAND = {
    plugin: 'theme-picker',
    component: 'AbovePrompt',
    props: {
        hasSurvey: false,
        isCollapsed: false,
        isWorking: false,
        maxRows: 20,
        bodyColumns: 100,
        scroll: { offset: 0, bodyRows: 20 },
        view: {},
    },
};
const PRESENTATION = { isFullscreen: false, columns: 100 };
const ORIGIN = { kind: 'composer' };
test('/theme opens the picker and a card applies its theme', async ($, on) => {
    const sets = [];
    let clears = 0;
    mock.store(on);
    on('command.register', () => ({ value: { command: 'themes' } }));
    on('session.start', (_, e) => ({ cwd: e.cwd }));
    on('theme.set', (_, e) => {
        sets.push(e);
        return { value: { isDrawn: true, requestId: 'theme' } };
    });
    on('theme.clear', () => {
        clears += 1;
        return { value: { isDrawn: false, reason: 'cleared' } };
    });
    on('ui.render', ($, e) => {
        const { Text } = $.ui.resolve(e);
        return <Text>engine</Text>;
    });
    await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true });
    // Nothing stored: the app's own look stands, nothing set or cleared.
    expect(sets.length).toBe(0);
    expect(clears).toBe(0);
    const opened = await $.command.run({
        command: 'theme',
        args: '',
        origin: ORIGIN,
        presentation: PRESENTATION,
    });
    expect(opened.text).toBe('Выберите тему над полем ввода.');
    for (const surface of ['desktop', 'terminal']) {
        const ui = await $.ui.mount({ ...BAND, surface });
        const claude = await ui.find({ type: 'Button', key: 'pick-claude-light' });
        expect(claude?.text).toBe('Claude Light ✓');
        await ui.unmount();
    }
    const ui = await $.ui.mount({ ...BAND, surface: 'desktop' });
    await ui.press({ key: 'pick-vscode-dark' });
    expect(sets.length).toBe(1);
    expect((await ui.find({ type: 'Button', key: 'pick-vscode-dark' }))?.text).toBe('VS Code Dark ✓');
    await ui.press({ key: 'pick-claude-dark' });
    expect(sets.length).toBe(2);
    expect(sets[1]).toMatchObject({ overrideColorScheme: 'dark' });
    expect(clears).toBe(0);
    await ui.press({ key: 'close' });
    expect((await ui.find({ type: 'Text', text: /engine/ }))?.text).toBe('engine');
    await ui.unmount();
});
test('/themes codex dark applies it by name and the next session starts with it', async ($, on) => {
    const labels = [];
    mock.store(on);
    on('command.register', () => ({ value: { command: 'themes' } }));
    on('session.start', (_, e) => ({ cwd: e.cwd }));
    on('theme.set', (_, e) => {
        labels.push(e.colors?.label ?? '');
        return { value: { isDrawn: true, requestId: 'theme' } };
    });
    const ran = await $.command.run({
        command: 'themes',
        args: 'codex dark',
        origin: ORIGIN,
        presentation: PRESENTATION,
    });
    expect(ran.text).toBe('Тема: Codex Dark');
    await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true });
    expect(labels).toEqual(['Codex Dark', 'Codex Dark']);
    const unknown = await $.command.run({
        command: 'theme',
        args: 'solarized',
        origin: ORIGIN,
        presentation: PRESENTATION,
    });
    expect(unknown.text).toBe('Нет темы «solarized». Есть: claude-light, codex-light, vscode-light, claude-dark, codex-dark, vscode-dark, darcula.');
});
test('/themes darcula applies the Darcula card', async ($, on) => {
    const labels = [];
    mock.store(on);
    on('theme.set', (_, e) => {
        labels.push(e.colors?.label ?? '');
        return { value: { isDrawn: true, requestId: 'theme' } };
    });
    for (const args of ['darcula', '7']) {
        const ran = await $.command.run({ command: 'themes', args, origin: ORIGIN, presentation: PRESENTATION });
        expect(ran.text).toBe('Тема: Darcula');
    }
    expect(labels).toEqual(['Darcula', 'Darcula']);
});
test('a theme 0.1 saved starts as its light variant', async ($, on) => {
    const labels = [];
    mock.store(on, { current: 'codex' });
    on('command.register', () => ({ value: { command: 'themes' } }));
    on('session.start', (_, e) => ({ cwd: e.cwd }));
    on('theme.set', (_, e) => {
        labels.push(e.colors?.label ?? '');
        return { value: { isDrawn: true, requestId: 'theme' } };
    });
    await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true });
    expect(labels).toEqual(['Codex Light']);
});
test('every theme is one Desktop paints, forcing its own mode', async () => {
    for (const theme of THEMES) {
        const unpainted = theme.problems.filter(line => line.startsWith("Desktop won't paint"));
        expect(unpainted).toEqual([]);
        expect(theme.look.overrideColorScheme).toBe(theme.mode);
    }
});
