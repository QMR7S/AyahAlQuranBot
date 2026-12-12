import {
  createHelpScreen,
  createHomeScreen,
  createUnknownCommandScreen,
  parseBotCommand,
  resolveCallbackScreen,
} from './menu.js';

export function resolveMessageAction(message) {
  const chatId = message?.chat?.id;

  if (chatId === undefined || chatId === null) {
    return { type: 'ignore', reason: 'missing_chat' };
  }

  if (typeof message.text !== 'string' || !message.text.trim()) {
    return { type: 'ignore', reason: 'not_text' };
  }

  const command = parseBotCommand(message.text);

  // Ignore normal text and commands addressed to a different bot.
  if (!command) {
    return { type: 'ignore', reason: 'not_supported_command' };
  }

  let screen;

  switch (command.command) {
    case 'start':
      screen = createHomeScreen(message.from?.first_name);
      break;

    case 'menu':
      screen = createHomeScreen();
      break;

    case 'help':
      screen = createHelpScreen();
      break;

    default:
      screen = createUnknownCommandScreen(command.command);
      break;
  }

  return {
    type: 'send',
    chatId,
    text: screen.text,
    reply_markup: screen.reply_markup,
  };
}

export function resolveCallbackAction(callbackQuery) {
  const callbackQueryId = callbackQuery?.id;

  if (
    typeof callbackQueryId !== 'string' ||
    callbackQueryId.length === 0
  ) {
    return { type: 'ignore', reason: 'missing_callback_id' };
  }

  const screen = resolveCallbackScreen(callbackQuery.data);

  if (!screen) {
    return {
      type: 'answer',
      callbackQueryId,
      answerText: 'هذا الخيار غير متاح حالياً.',
    };
  }

  const message = callbackQuery.message;

  if (
    message?.chat?.id !== undefined &&
    message?.chat?.id !== null &&
    message?.message_id !== undefined &&
    message?.message_id !== null
  ) {
    return {
      type: 'edit',
      callbackQueryId,
      target: {
        chat_id: message.chat.id,
        message_id: message.message_id,
      },
      screen,
    };
  }

  if (
    typeof callbackQuery.inline_message_id === 'string' &&
    callbackQuery.inline_message_id.length > 0
  ) {
    return {
      type: 'edit',
      callbackQueryId,
      target: {
        inline_message_id: callbackQuery.inline_message_id,
      },
      screen,
    };
  }

  return {
    type: 'answer',
    callbackQueryId,
    answerText: 'تعذر تحديث القائمة. أرسل /menu لفتحها مجدداً.',
  };
}
