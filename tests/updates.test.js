import test from 'node:test';
import assert from 'node:assert/strict';

import {
  MAIN_MENU_TEXT,
  createMainMenuKeyboard,
} from '../tgcloud/lib/menu.js';

import {
  resolveCallbackAction,
  resolveMessageAction,
} from '../tgcloud/lib/updates.js';

test('/start sends the welcome menu', () => {
  const action = resolveMessageAction({
    chat: { id: 100 },
    from: { first_name: 'Sara' },
    text: '/start',
  });

  assert.equal(action.type, 'send');
  assert.equal(action.chatId, 100);
  assert.ok(action.text.includes('أهلاً Sara'));
  assert.deepEqual(action.reply_markup, createMainMenuKeyboard());
});

test('/menu sends the main menu without a greeting', () => {
  const action = resolveMessageAction({
    chat: { id: 100 },
    from: { first_name: 'Sara' },
    text: '/menu',
  });

  assert.equal(action.type, 'send');
  assert.equal(action.text, MAIN_MENU_TEXT);
});

test('/help sends help instructions and menu buttons', () => {
  const action = resolveMessageAction({
    chat: { id: 100 },
    text: '/help',
  });

  assert.equal(action.type, 'send');
  assert.ok(action.text.includes('/start'));
  assert.ok(action.text.includes('/menu'));
  assert.ok(action.text.includes('/help'));
  assert.deepEqual(action.reply_markup, createMainMenuKeyboard());
});

test('unknown commands return a helpful menu', () => {
  const action = resolveMessageAction({
    chat: { id: 100 },
    text: '/unknown',
  });

  assert.equal(action.type, 'send');
  assert.ok(action.text.includes('/unknown'));
  assert.deepEqual(action.reply_markup, createMainMenuKeyboard());
});

test('ordinary text is ignored', () => {
  assert.deepEqual(
    resolveMessageAction({
      chat: { id: 100 },
      text: 'Hello AYAH',
    }),
    { type: 'ignore', reason: 'not_supported_command' },
  );
});

test('media-only messages are ignored', () => {
  assert.deepEqual(
    resolveMessageAction({
      chat: { id: 100 },
      photo: [{ file_id: 'photo-id' }],
    }),
    { type: 'ignore', reason: 'not_text' },
  );
});

test('commands addressed to another bot are ignored', () => {
  assert.deepEqual(
    resolveMessageAction({
      chat: { id: 100 },
      text: '/start@AnotherBot',
    }),
    { type: 'ignore', reason: 'not_supported_command' },
  );
});

test('messages without a chat are ignored', () => {
  assert.deepEqual(
    resolveMessageAction({ text: '/start' }),
    { type: 'ignore', reason: 'missing_chat' },
  );
});

test('valid callback resolves to a chat message edit', () => {
  const action = resolveCallbackAction({
    id: 'callback-1',
    data: 'section:quran',
    message: {
      chat: { id: 100 },
      message_id: 55,
    },
  });

  assert.equal(action.type, 'edit');
  assert.equal(action.callbackQueryId, 'callback-1');
  assert.deepEqual(action.target, {
    chat_id: 100,
    message_id: 55,
  });
  assert.ok(action.screen.text.includes('القرآن الكريم'));
});

test('valid inline callback resolves to an inline message edit', () => {
  const action = resolveCallbackAction({
    id: 'callback-2',
    data: 'section:audio',
    inline_message_id: 'inline-message-1',
  });

  assert.equal(action.type, 'edit');
  assert.deepEqual(action.target, {
    inline_message_id: 'inline-message-1',
  });
});

test('unknown callback is answered without editing a message', () => {
  const action = resolveCallbackAction({
    id: 'callback-3',
    data: 'section:not-real',
    message: {
      chat: { id: 100 },
      message_id: 55,
    },
  });

  assert.equal(action.type, 'answer');
  assert.ok(action.answerText);
});

test('valid callback without an editable target is answered safely', () => {
  const action = resolveCallbackAction({
    id: 'callback-4',
    data: 'section:quran',
  });

  assert.equal(action.type, 'answer');
  assert.ok(action.answerText.includes('/menu'));
});

test('callback without an id is ignored', () => {
  assert.deepEqual(
    resolveCallbackAction({
      data: 'section:quran',
    }),
    { type: 'ignore', reason: 'missing_callback_id' },
  );
});
