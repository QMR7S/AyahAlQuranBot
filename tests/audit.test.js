import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const source = fs.readFileSync(
  new URL('../tgcloud/tasks/audit_bot.js', import.meta.url),
  'utf8',
);

test('audit checks the actual bot identity', () => {
  assert.match(source, /api\.getMe\(\)/);
  assert.match(source, /BOT_USERNAME/);
});

test('audit uses supported read-only profile and command methods', () => {
  for (const method of [
    'getMyName',
    'getMyDescription',
    'getMyShortDescription',
    'getMyCommands',
  ]) {
    assert.ok(source.includes(`api.${method}`), `${method} is required`);
  }
});

test('audit does not call restricted webhook or mutation methods', () => {
  for (const method of [
    'getWebhookInfo',
    'setMyName',
    'setMyDescription',
    'setMyShortDescription',
    'setMyCommands',
    'setWebhook',
    'deleteWebhook',
  ]) {
    assert.ok(!source.includes(`api.${method}`), `${method} must not be called`);
  }
});

test('audit report explicitly identifies itself as read-only', () => {
  assert.match(source, /readOnly:\s*true/);
  assert.match(source, /AYAH_AUDIT_JSON=/);
});
