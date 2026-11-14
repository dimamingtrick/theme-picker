"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findTheme = exports.toThemeId = exports.THEMES = void 0;
var make_colors_js_1 = require("./make-colors.js");
// Each theme covers one mode and names it in `overrideColorScheme`, so a dark
// card turns the app dark even while it is set to light, and the other way.
// Claude's own desktop palette, sent as a theme so each card forces its mode
// instead of following the app's light/dark switch.
var claudeLight = (0, make_colors_js_1.makeColors)({
    label: 'Claude Light',
    only: 'light',
    roles: {
        accent: '#d97757',
        danger: '#b53333',
        success: '#2f7d4f',
        warning: '#a65f00',
        pro: '#7c5cd6',
    },
    light: {
        gray: {
            anchors: {
                'surface-0': '#f5f4ed',
                'surface-1': '#faf9f5',
                'surface-2': '#ffffff',
                'text-primary': '#141413',
                'text-secondary': '#3d3d3a',
                'text-muted': '#73726c',
            },
        },
    },
});
var claudeDark = (0, make_colors_js_1.makeColors)({
    label: 'Claude Dark',
    only: 'dark',
    roles: {
        accent: '#d97757',
        danger: '#e5605c',
        success: '#5fb37f',
        warning: '#e0a040',
        pro: '#a38cf0',
    },
    dark: {
        gray: {
            anchors: {
                'surface-0': '#1f1e1d',
                'surface-1': '#262624',
                'surface-2': '#2b2a28',
                'surface-3': '#30302e',
                'text-primary': '#faf9f5',
                'text-secondary': '#c2c0b6',
                'text-muted': '#9c9a92',
            },
        },
    },
});
// Codex's default chrome (ChatGPT.app 26.924): flat neutral grays.
var codexLight = (0, make_colors_js_1.makeColors)({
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
});
var codexDark = (0, make_colors_js_1.makeColors)({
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
});
// VS Code's "Light Modern" and "Dark Modern" workbench colors, with the
// "Light+" / "Dark+" code highlighting.
var vscodeLight = (0, make_colors_js_1.makeColors)({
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
});
var vscodeDark = (0, make_colors_js_1.makeColors)({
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
});
// Light ones first, then dark: the picker draws them as two rows, hotkeys 1-6.
exports.THEMES = [
    {
        id: 'claude-light',
        name: 'Claude Light',
        mode: 'light',
        swatch: ['#f5f4ed', '#ffffff', '#141413', '#d97757'],
        look: { colors: claudeLight.theme, overrideColorScheme: 'light' },
        problems: claudeLight.problems,
    },
    {
        id: 'codex-light',
        name: 'Codex Light',
        mode: 'light',
        swatch: ['#f2f2f2', '#ffffff', '#1a1c1f', '#0285ff'],
        look: { colors: codexLight.theme, overrideColorScheme: 'light' },
        problems: codexLight.problems,
    },
    {
        id: 'vscode-light',
        name: 'VS Code Light',
        mode: 'light',
        swatch: ['#f8f8f8', '#ffffff', '#1f1f1f', '#005fb8'],
        look: { colors: vscodeLight.theme, overrideColorScheme: 'light' },
        problems: vscodeLight.problems,
    },
    {
        id: 'claude-dark',
        name: 'Claude Dark',
        mode: 'dark',
        swatch: ['#1f1e1d', '#30302e', '#faf9f5', '#d97757'],
        look: { colors: claudeDark.theme, overrideColorScheme: 'dark' },
        problems: claudeDark.problems,
    },
    {
        id: 'codex-dark',
        name: 'Codex Dark',
        mode: 'dark',
        swatch: ['#181818', '#232323', '#ffffff', '#339cff'],
        look: { colors: codexDark.theme, overrideColorScheme: 'dark' },
        problems: codexDark.problems,
    },
    {
        id: 'vscode-dark',
        name: 'VS Code Dark',
        mode: 'dark',
        swatch: ['#181818', '#1f1f1f', '#cccccc', '#0078d4'],
        look: { colors: vscodeDark.theme, overrideColorScheme: 'dark' },
        problems: vscodeDark.problems,
    },
];
// Ids version 0.1 stored, before each theme split into two.
var LEGACY = {
    claude: 'claude-light',
    codex: 'codex-light',
    vscode: 'vscode-light',
};
var toThemeId = function (value) {
    var _a;
    if (typeof value !== 'string') {
        return undefined;
    }
    var theme = exports.THEMES.find(function (one) { return one.id === value; });
    return (_a = theme === null || theme === void 0 ? void 0 : theme.id) !== null && _a !== void 0 ? _a : LEGACY[value];
};
exports.toThemeId = toThemeId;
var findTheme = function (id) {
    var _a;
    return (_a = exports.THEMES.find(function (theme) { return theme.id === id; })) !== null && _a !== void 0 ? _a : exports.THEMES[0];
};
exports.findTheme = findTheme;
