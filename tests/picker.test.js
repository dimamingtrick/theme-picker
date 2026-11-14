"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var testing_1 = require("claude-code/testing");
var BAND = {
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
var PRESENTATION = { isFullscreen: false, columns: 100 };
var ORIGIN = { kind: 'composer' };
(0, testing_1.test)('/theme opens the picker and a card applies its theme', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var sets, clears, opened, _i, _a, surface, ui_1, claude, ui, _b, _c;
    var _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                sets = [];
                clears = 0;
                testing_1.mock.store(on);
                on('command.register', function () { return ({ value: { command: 'themes' } }); });
                on('session.start', function (_, e) { return ({ cwd: e.cwd }); });
                on('theme.set', function (_, e) {
                    sets.push(e);
                    return { value: { isDrawn: true, requestId: 'theme' } };
                });
                on('theme.clear', function () {
                    clears += 1;
                    return { value: { isDrawn: false, reason: 'cleared' } };
                });
                on('ui.render', function ($, e) {
                    var Text = $.ui.resolve(e).Text;
                    return <Text>engine</Text>;
                });
                return [4 /*yield*/, $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
                    // Nothing stored: the app's own look stands, nothing set or cleared.
                ];
            case 1:
                _f.sent();
                // Nothing stored: the app's own look stands, nothing set or cleared.
                (0, testing_1.expect)(sets.length).toBe(0);
                (0, testing_1.expect)(clears).toBe(0);
                return [4 /*yield*/, $.command.run({
                        command: 'theme',
                        args: '',
                        origin: ORIGIN,
                        presentation: PRESENTATION,
                    })];
            case 2:
                opened = _f.sent();
                (0, testing_1.expect)(opened.text).toBe('Выберите тему над полем ввода.');
                _i = 0, _a = ['desktop', 'terminal'];
                _f.label = 3;
            case 3:
                if (!(_i < _a.length)) return [3 /*break*/, 8];
                surface = _a[_i];
                return [4 /*yield*/, $.ui.mount(__assign(__assign({}, BAND), { surface: surface }))];
            case 4:
                ui_1 = _f.sent();
                return [4 /*yield*/, ui_1.find({ type: 'Button', key: 'pick-claude-light' })];
            case 5:
                claude = _f.sent();
                (0, testing_1.expect)(claude === null || claude === void 0 ? void 0 : claude.text).toBe('Claude Light ✓');
                return [4 /*yield*/, ui_1.unmount()];
            case 6:
                _f.sent();
                _f.label = 7;
            case 7:
                _i++;
                return [3 /*break*/, 3];
            case 8: return [4 /*yield*/, $.ui.mount(__assign(__assign({}, BAND), { surface: 'desktop' }))];
            case 9:
                ui = _f.sent();
                return [4 /*yield*/, ui.press({ key: 'pick-vscode-dark' })];
            case 10:
                _f.sent();
                (0, testing_1.expect)(sets.length).toBe(1);
                _b = testing_1.expect;
                return [4 /*yield*/, ui.find({ type: 'Button', key: 'pick-vscode-dark' })];
            case 11:
                _b.apply(void 0, [(_d = (_f.sent())) === null || _d === void 0 ? void 0 : _d.text]).toBe('VS Code Dark ✓');
                return [4 /*yield*/, ui.press({ key: 'pick-claude-dark' })];
            case 12:
                _f.sent();
                (0, testing_1.expect)(sets.length).toBe(2);
                (0, testing_1.expect)(sets[1]).toMatchObject({ overrideColorScheme: 'dark' });
                (0, testing_1.expect)(clears).toBe(0);
                return [4 /*yield*/, ui.press({ key: 'close' })];
            case 13:
                _f.sent();
                _c = testing_1.expect;
                return [4 /*yield*/, ui.find({ type: 'Text', text: /engine/ })];
            case 14:
                _c.apply(void 0, [(_e = (_f.sent())) === null || _e === void 0 ? void 0 : _e.text]).toBe('engine');
                return [4 /*yield*/, ui.unmount()];
            case 15:
                _f.sent();
                return [2 /*return*/];
        }
    });
}); });
(0, testing_1.test)('/themes codex dark applies it by name and the next session starts with it', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var labels, ran, unknown;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                labels = [];
                testing_1.mock.store(on);
                on('command.register', function () { return ({ value: { command: 'themes' } }); });
                on('session.start', function (_, e) { return ({ cwd: e.cwd }); });
                on('theme.set', function (_, e) {
                    var _a, _b;
                    labels.push((_b = (_a = e.colors) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : '');
                    return { value: { isDrawn: true, requestId: 'theme' } };
                });
                return [4 /*yield*/, $.command.run({
                        command: 'themes',
                        args: 'codex dark',
                        origin: ORIGIN,
                        presentation: PRESENTATION,
                    })];
            case 1:
                ran = _a.sent();
                (0, testing_1.expect)(ran.text).toBe('Тема: Codex Dark');
                return [4 /*yield*/, $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })];
            case 2:
                _a.sent();
                (0, testing_1.expect)(labels).toEqual(['Codex Dark', 'Codex Dark']);
                return [4 /*yield*/, $.command.run({
                        command: 'theme',
                        args: 'solarized',
                        origin: ORIGIN,
                        presentation: PRESENTATION,
                    })];
            case 3:
                unknown = _a.sent();
                (0, testing_1.expect)(unknown.text).toBe('Нет темы «solarized». Есть: claude-light, codex-light, vscode-light, claude-dark, codex-dark, vscode-dark.');
                return [2 /*return*/];
        }
    });
}); });
(0, testing_1.test)('a theme 0.1 saved starts as its light variant', function ($, on) { return __awaiter(void 0, void 0, void 0, function () {
    var labels;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                labels = [];
                testing_1.mock.store(on, { current: 'codex' });
                on('command.register', function () { return ({ value: { command: 'themes' } }); });
                on('session.start', function (_, e) { return ({ cwd: e.cwd }); });
                on('theme.set', function (_, e) {
                    var _a, _b;
                    labels.push((_b = (_a = e.colors) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : '');
                    return { value: { isDrawn: true, requestId: 'theme' } };
                });
                return [4 /*yield*/, $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })];
            case 1:
                _a.sent();
                (0, testing_1.expect)(labels).toEqual(['Codex Light']);
                return [2 /*return*/];
        }
    });
}); });
(0, testing_1.test)('every theme is one Desktop paints, forcing its own mode', function () { return __awaiter(void 0, void 0, void 0, function () {
    var THEMES, _i, THEMES_1, theme, unpainted;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require('../hooks/themes'); })];
            case 1:
                THEMES = (_a.sent()).THEMES;
                for (_i = 0, THEMES_1 = THEMES; _i < THEMES_1.length; _i++) {
                    theme = THEMES_1[_i];
                    unpainted = theme.problems.filter(function (line) { return line.startsWith("Desktop won't paint"); });
                    (0, testing_1.expect)(unpainted).toEqual([]);
                    (0, testing_1.expect)(theme.look.overrideColorScheme).toBe(theme.mode);
                }
                return [2 /*return*/];
        }
    });
}); });
