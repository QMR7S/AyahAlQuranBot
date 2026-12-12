import { api } from 'sdk';

import { resolveMessageAction } from '../lib/updates.js';

export default async function (message) {
  const action = resolveMessageAction(message);

  if (action.type !== 'send') return;

  await api.sendMessage({
    chat_id: action.chatId,
    text: action.text,
    reply_markup: action.reply_markup,
  });
}
