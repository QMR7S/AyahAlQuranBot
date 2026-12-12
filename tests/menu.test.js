import test from 'node:test';
import assert from 'node:assert/strict';

import {
  MAIN_MENU_TEXT,
  createBackKeyboard,
  createHomeScreen,
  createMainMenuKeyboard,
  parseBotCommand,
  resolveCallbackScreen,
} from '../tgcloud/lib/menu.js';

test('main menu has six buttons arranged in two columns', () => {
  const keyboard = createMainMenuKeyboard();

  assert.equal(keyboard.inline_keyboard.length, 3);
  assert.deepEqual(
    keyboard.inline_keyboard.map((row) => row.length),
    [2, 2, 2],
  );
});

test('callback data is unique and within Telegram size limits', () => {
  const buttons = createMainMenuKeyboard().inline_keyboard.flat();
  const values = buttons.map((button) => button.callback_data);

  assert.equal(new Set(values).size, values.length);

  for (const value of values) {
    assert.ok(Buffer.byteLength(value, 'utf8') <= 64);
    assert.ok(Buffer.byteLength(value, 'utf8') > 0);
  }
});

test('every main-menu button resolves to a section screen', () => {
  const buttons = createMainMenuKeyboard().inline_keyboard.flat();

  for (const button of buttons) {
    const screen = resolveCallbackScreen(button.callback_data);

    assert.ok(screen);
    assert.ok(screen.text.includes('قيد التجهيز'));
    assert.deepEqual(
      screen.reply_markup,
      createBackKeyboard(),
    );
  }
});

test('home callback restores the main menu', () => {
  const screen = resolveCallbackScreen('nav:home');

  assert.equal(screen.text, MAIN_MENU_TEXT);
  assert.deepEqual(
    screen.reply_markup,
    createMainMenuKeyboard(),
  );
});

test('unknown callback data is rejected', () => {
  assert.equal(resolveCallbackScreen('section:unknown'), null);
  assert.equal(resolveCallbackScreen(undefined), null);
  assert.equal(resolveCallbackScreen(''), null);
});

test('home screen handles a normal first name', () => {
  const screen = createHomeScreen('Ahmad');

  assert.ok(screen.text.startsWith('أهلاً Ahmad'));
  assert.deepEqual(
    screen.reply_markup,
    createMainMenuKeyboard(),
  );
});

test('home screen safely normalizes a first name', () => {
  const screen = createHomeScreen('  Ali\nTest  ');

  assert.ok(screen.text.startsWith('أهلاً Ali Test'));
  assert.ok(!screen.text.includes('Ali\nTest'));
});

test('command parser supports start, help, menu and arguments', () => {
  assert.deepEqual(parseBotCommand('/start'), {
    command: 'start',
    argument: '',
  });

  assert.deepEqual(parseBotCommand('/HELP'), {
    command: 'help',
    argument: '',
  });

  assert.deepEqual(parseBotCommand('/start payload-123'), {
    command: 'start',
    argument: 'payload-123',
  });

  assert.deepEqual(
    parseBotCommand('/menu@AyahAlQuranBot'),
    {
      command: 'menu',
      argument: '',
    },
  );
});

test('command parser ignores commands addressed to another bot', () => {
  assert.equal(
    parseBotCommand('/start@AnotherBot'),
    null,
  );
});

test('command parser rejects ordinary text and malformed commands', () => {
  assert.equal(parseBotCommand('hello'), null);
  assert.equal(parseBotCommand('start'), null);
  assert.equal(parseBotCommand(null), null);
});
