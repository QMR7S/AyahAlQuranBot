import test from 'node:test';
import assert from 'node:assert/strict';

import {
  BOT_PROFILE,
  DEFAULT_COMMANDS,
  ARABIC_COMMANDS,
} from '../tgcloud/lib/profile.js';

test('bot name respects Telegram length limit', () => {
  assert.ok(BOT_PROFILE.displayName.length > 0);
  assert.ok(BOT_PROFILE.displayName.length <= 64);
});

test('descriptions respect Telegram character limits', () => {
  for (const value of [
    BOT_PROFILE.defaultDescription,
    BOT_PROFILE.arabicDescription,
  ]) {
    assert.ok([...value].length > 0);
    assert.ok([...value].length <= 512);
  }

  for (const value of [
    BOT_PROFILE.defaultShortDescription,
    BOT_PROFILE.arabicShortDescription,
  ]) {
    assert.ok([...value].length > 0);
    assert.ok([...value].length <= 120);
  }
});

test('English commands use valid unique Telegram command names', () => {
  assert.equal(DEFAULT_COMMANDS.length, 3);

  const names = DEFAULT_COMMANDS.map((item) => item.command);

  assert.equal(new Set(names).size, names.length);

  for (const item of DEFAULT_COMMANDS) {
    assert.match(item.command, /^[a-z0-9_]{1,32}$/);
    assert.ok([...item.description].length > 0);
    assert.ok([...item.description].length <= 256);
  }
});

test('Arabic commands match English command names and have valid descriptions', () => {
  assert.equal(ARABIC_COMMANDS.length, DEFAULT_COMMANDS.length);

  for (let i = 0; i < DEFAULT_COMMANDS.length; i++) {
    assert.equal(
      ARABIC_COMMANDS[i].command,
      DEFAULT_COMMANDS[i].command,
    );

    assert.ok([...ARABIC_COMMANDS[i].description].length > 0);
    assert.ok([...ARABIC_COMMANDS[i].description].length <= 256);
  }
});
