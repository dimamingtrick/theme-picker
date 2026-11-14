"use strict";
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
exports.register = void 0;
var claude_code_1 = require("claude-code");
var themes_1 = require("./themes");
var STORE_KEY = 'current';
var isOpen = (0, claude_code_1.atom)({ plugin: 'theme-picker', key: 'isOpen' }, false);
// The tag declines the 0.1 ids ('claude', 'codex', 'vscode') a reload finds.
var current = (0, claude_code_1.atom)({ plugin: 'theme-picker', key: 'current' }, 'claude-light', { shape: 'theme-id-2' });
// Applies a theme for this session and remembers it for the next ones.
var apply = function ($, id) { return __awaiter(void 0, void 0, void 0, function () {
    var theme, unpainted, set;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                theme = (0, themes_1.findTheme)(id);
                return [4 /*yield*/, (0, claude_code_1.update)($, current, function () { return id; })];
            case 1:
                _a.sent();
                return [4 /*yield*/, $.store.set(STORE_KEY, id)];
            case 2:
                _a.sent();
                unpainted = theme.problems.find(function (line) {
                    return line.startsWith("Desktop won't paint");
                });
                if (unpainted !== undefined) {
                    $.ui.toast(unpainted);
                }
                return [4 /*yield*/, $.theme.set(theme.look)];
            case 3:
                set = _a.sent();
                $.ui.status(set.isDrawn ? undefined : set.reason);
                return [2 /*return*/];
        }
    });
}); };
var squash = function (text) {
    return text.toLowerCase().replace(/[\s_-]+/g, '');
};
// `/themes vscode dark`, `/themes vscode-dark`, `/themes 6` all name the last
// card; a name with no mode (`/themes codex`) takes its light one.
var parse = function (args) {
    var wanted = squash(args);
    if (wanted === '') {
        return undefined;
    }
    var byNumber = themes_1.THEMES[Number(wanted) - 1];
    if (byNumber !== undefined) {
        return byNumber.id;
    }
    var exact = themes_1.THEMES.find(function (theme) {
        return squash(theme.id) === wanted || squash(theme.name) === wanted;
    });
    if (exact !== undefined) {
        return exact.id;
    }
    var family = themes_1.THEMES.find(function (theme) { return squash(theme.id).startsWith(wanted); });
    return family === null || family === void 0 ? void 0 : family.id;
};
// `/theme` and `/themes`: no argument toggles the picker, one names a theme.
var runCommand = function ($, e) { return __awaiter(void 0, void 0, void 0, function () {
    var id, names, wasOpen;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                id = parse(e.args);
                if (!(id !== undefined)) return [3 /*break*/, 3];
                return [4 /*yield*/, apply($, id)];
            case 1:
                _a.sent();
                return [4 /*yield*/, (0, claude_code_1.update)($, isOpen, function () { return false; })];
            case 2:
                _a.sent();
                return [2 /*return*/, { text: "\u0422\u0435\u043C\u0430: ".concat((0, themes_1.findTheme)(id).name) }];
            case 3:
                if (e.args.trim() !== '') {
                    names = themes_1.THEMES.map(function (theme) { return theme.id; }).join(', ');
                    return [2 /*return*/, { text: "\u041D\u0435\u0442 \u0442\u0435\u043C\u044B \u00AB".concat(e.args.trim(), "\u00BB. \u0415\u0441\u0442\u044C: ").concat(names, ".") }];
                }
                return [4 /*yield*/, (0, claude_code_1.read)($, isOpen)];
            case 4:
                wasOpen = _a.sent();
                return [4 /*yield*/, (0, claude_code_1.update)($, isOpen, function () { return !wasOpen; })];
            case 5:
                _a.sent();
                return [2 /*return*/, { text: wasOpen ? 'Выбор темы закрыт.' : 'Выберите тему над полем ввода.' }];
        }
    });
}); };
var failed = function () {
    return { text: 'Не удалось сменить тему.' };
};
var register = function (on) {
    on('session.start', function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        var saved, _a, set;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: 
                // `/theme` is Claude Code's own name, so it can't be registered: the
                // command.run hooks below answer it in place of the built-in one, and
                // `/themes` is listed in the typeahead.
                return [4 /*yield*/, $.command.register({
                        name: 'themes',
                        description: 'Pick a theme: Claude, Codex or VS Code, light or dark',
                        argumentHint: '[codex dark | vscode light | ...]',
                        immediate: true,
                    })];
                case 1:
                    // `/theme` is Claude Code's own name, so it can't be registered: the
                    // command.run hooks below answer it in place of the built-in one, and
                    // `/themes` is listed in the typeahead.
                    _b.sent();
                    _a = themes_1.toThemeId;
                    return [4 /*yield*/, $.store.get(STORE_KEY)];
                case 2:
                    saved = _a.apply(void 0, [_b.sent()]);
                    if (!(saved !== undefined)) return [3 /*break*/, 5];
                    return [4 /*yield*/, (0, claude_code_1.update)($, current, function () { return saved; })];
                case 3:
                    _b.sent();
                    return [4 /*yield*/, $.theme.set((0, themes_1.findTheme)(saved).look)];
                case 4:
                    set = _b.sent();
                    if (!set.isDrawn) {
                        $.ui.status(set.reason);
                    }
                    _b.label = 5;
                case 5: return [2 /*return*/, next(e)];
            }
        });
    }); });
    on('command.run', { command: 'themes' }, runCommand).catch(failed);
    on('command.run', { command: 'theme' }, runCommand).catch(failed);
    on('ui.render', { component: 'AbovePrompt' }, function ($, e, next) { return __awaiter(void 0, void 0, void 0, function () {
        var _a, active, _b, Box, Button, Text, close, card, row;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _a = e.props.hasSurvey;
                    if (_a) return [3 /*break*/, 2];
                    return [4 /*yield*/, (0, claude_code_1.read)($, isOpen)];
                case 1:
                    _a = !(_c.sent());
                    _c.label = 2;
                case 2:
                    if (_a) {
                        return [2 /*return*/, next(e)];
                    }
                    return [4 /*yield*/, (0, claude_code_1.read)($, current)];
                case 3:
                    active = _c.sent();
                    _b = $.ui.resolve(e), Box = _b.Box, Button = _b.Button, Text = _b.Text;
                    close = function () { return void (0, claude_code_1.update)($, isOpen, function () { return false; }); };
                    card = function (theme) {
                        var isActive = theme.id === active;
                        var hotkey = String(themes_1.THEMES.indexOf(theme) + 1);
                        return (<Box key={"card-".concat(theme.id)} flexDirection="column" gap="xs" padding="xs" borderStyle="round" borderColor={isActive ? theme.swatch[3] : undefined} borderDimColor={!isActive}>
          <Box flexDirection="row">
            {theme.swatch.map(function (color) { return (<Box width={4} height={2} backgroundColor={color}/>); })}
          </Box>
          <Button key={"pick-".concat(theme.id)} hotkey={hotkey} variant={isActive ? 'primary' : undefined} onPress={function () { return void apply($, theme.id); }}>
            {isActive ? "".concat(theme.name, " \u2713") : theme.name}
          </Button>
        </Box>);
                    };
                    row = function (mode, title) { return (<Box flexDirection="column" gap="xs">
        <Text dimColor size="caption">
          {title}
        </Text>
        <Box flexDirection="row" gap="md" flexWrap="wrap">
          {themes_1.THEMES.filter(function (theme) { return theme.mode === mode; }).map(card)}
        </Box>
      </Box>); };
                    return [2 /*return*/, (<Box flexDirection="column" gap="sm" paddingX="sm">
        <Box flexDirection="row" justifyContent="space-between" alignItems="center">
          <Box flexDirection="row" gap="sm">
            <Text mono bold>
              /themes
            </Text>
            <Text dimColor>Темы</Text>
          </Box>
          <Button key="close" role="dismiss" plain label="Закрыть" onPress={close}/>
        </Box>
        {row('light', '☀ Светлые — видны в светлом режиме приложения')}
        {row('dark', '☾ Тёмные — видны в тёмном режиме приложения')}
        <Text dimColor size="caption">
          Режим переключается в настройках приложения: Settings → Appearance.
        </Text>
      </Box>)];
            }
        });
    }); });
};
exports.register = register;
