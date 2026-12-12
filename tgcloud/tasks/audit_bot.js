import { api } from 'sdk';

import { BOT_USERNAME } from '../lib/menu.js';

function cleanCommands(commands) {
  if (!Array.isArray(commands)) return [];

  return commands.map((item) => ({
    command: item.command,
    description: item.description,
  }));
}

export default async function () {
  const me = await api.getMe();

  if (
    typeof me.username !== 'string' ||
    me.username.toLowerCase() !== BOT_USERNAME.toLowerCase()
  ) {
    throw new Error(
      `Wrong bot connected. Expected @${BOT_USERNAME}, received @${me.username ?? 'unknown'}.`,
    );
  }

  const name = await api.getMyName({});
  const description = await api.getMyDescription({});
  const shortDescription = await api.getMyShortDescription({});

  const defaultCommands = await api.getMyCommands({ language_code: '' });

  const privateCommands = await api.getMyCommands({
    scope: { type: 'all_private_chats' },
    language_code: '',
  });

  const arabicPrivateCommands = await api.getMyCommands({
    scope: { type: 'all_private_chats' },
    language_code: 'ar',
  });

  const report = {
    bot: {
      id: me.id,
      username: me.username,
      firstName: me.first_name,
      verified: true,
    },
    profile: {
      name: name?.name ?? '',
      description: description?.description ?? '',
      shortDescription: shortDescription?.short_description ?? '',
    },
    commands: {
      default: cleanCommands(defaultCommands),
      allPrivateChats: cleanCommands(privateCommands),
      arabicPrivateChats: cleanCommands(arabicPrivateCommands),
    },
    readOnly: true,
  };

  console.log('AYAH_AUDIT_JSON=' + JSON.stringify(report));

  return report;
}
