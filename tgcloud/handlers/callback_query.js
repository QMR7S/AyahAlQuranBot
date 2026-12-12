import { api } from 'sdk';

import { resolveCallbackAction } from '../lib/updates.js';

export default async function (callbackQuery) {
  const action = resolveCallbackAction(callbackQuery);

  if (action.type === 'ignore') return;

  const answerParams = {
    callback_query_id: action.callbackQueryId,
  };

  if (action.answerText) {
    answerParams.text = action.answerText;
  }

  // Clear Telegram's callback progress indicator first.
  await api.answerCallbackQuery(answerParams);

  if (action.type !== 'edit') return;

  try {
    await api.editMessageText({
      ...action.target,
      text: action.screen.text,
      reply_markup: action.screen.reply_markup,
    });
  } catch (error) {
    const description =
      typeof error?.description === 'string'
        ? error.description
        : '';

    if (
      error?.code === 400 &&
      /message is not modified/i.test(description)
    ) {
      return;
    }

    throw error;
  }
}
