import { api } from 'sdk';

import {
  BOT_PROFILE,
  DEFAULT_COMMANDS,
  ARABIC_COMMANDS,
} from '../lib/profile.js';

const PRIVATE_SCOPE = Object.freeze({
  type: 'all_private_chats',
});

function textValue(result, field) {
  return typeof result?.[field] === 'string'
    ? result[field]
    : '';
}

function normalizeCommands(commands) {
  if (!Array.isArray(commands)) return [];

  return commands.map((item) => ({
    command: item.command,
    description: item.description,
  }));
}

function sameCommands(actual, expected) {
  return JSON.stringify(normalizeCommands(actual)) ===
    JSON.stringify(expected);
}

function assertAllowedText(current, allowedValues, label) {
  if (!allowedValues.includes(current)) {
    throw new Error(
      `${label} already contains an unexpected value; refusing to overwrite it.`,
    );
  }
}

function assertAllowedCommands(current, allowedLists, label) {
  if (!allowedLists.some((expected) => sameCommands(current, expected))) {
    throw new Error(
      `${label} already contains unexpected commands; refusing to overwrite them.`,
    );
  }
}

export default async function () {
  // Verify exact bot identity before making any change.
  const me = await api.getMe();

  if (
    me.id !== 9150544112 ||
    typeof me.username !== 'string' ||
    me.username.toLowerCase() !== 'ayahalquranbot'
  ) {
    throw new Error('Connected Telegram bot identity does not match AYAH.');
  }

  // Preserve the name already configured in BotFather/Telegram.
  const currentName = await api.getMyName({
    language_code: '',
  });

  if (textValue(currentName, 'name') !== BOT_PROFILE.displayName) {
    throw new Error(
      'Bot display name changed unexpectedly; no profile settings were modified.',
    );
  }

  // Read every relevant setting before changing anything.
  const current = {
    defaultDescription: textValue(
      await api.getMyDescription({ language_code: '' }),
      'description',
    ),
    arabicDescription: textValue(
      await api.getMyDescription({ language_code: 'ar' }),
      'description',
    ),
    defaultShortDescription: textValue(
      await api.getMyShortDescription({ language_code: '' }),
      'short_description',
    ),
    arabicShortDescription: textValue(
      await api.getMyShortDescription({ language_code: 'ar' }),
      'short_description',
    ),
    defaultCommands: await api.getMyCommands({
      language_code: '',
    }),
    privateFallbackCommands: await api.getMyCommands({
      scope: PRIVATE_SCOPE,
      language_code: '',
    }),
    privateArabicCommands: await api.getMyCommands({
      scope: PRIVATE_SCOPE,
      language_code: 'ar',
    }),
  };

  // Allow only blank settings, the exact target, or the expected
  // English fallback when Telegram resolves a localized setting.
  assertAllowedText(
    current.defaultDescription,
    ['', BOT_PROFILE.defaultDescription],
    'Default description',
  );

  assertAllowedText(
    current.arabicDescription,
    [
      '',
      BOT_PROFILE.defaultDescription,
      BOT_PROFILE.arabicDescription,
    ],
    'Arabic description',
  );

  assertAllowedText(
    current.defaultShortDescription,
    ['', BOT_PROFILE.defaultShortDescription],
    'Default short description',
  );

  assertAllowedText(
    current.arabicShortDescription,
    [
      '',
      BOT_PROFILE.defaultShortDescription,
      BOT_PROFILE.arabicShortDescription,
    ],
    'Arabic short description',
  );

  assertAllowedCommands(
    current.defaultCommands,
    [[], DEFAULT_COMMANDS],
    'Default commands',
  );

  assertAllowedCommands(
    current.privateFallbackCommands,
    [[], DEFAULT_COMMANDS],
    'Private fallback commands',
  );

  assertAllowedCommands(
    current.privateArabicCommands,
    [[], DEFAULT_COMMANDS, ARABIC_COMMANDS],
    'Arabic private commands',
  );

  // Apply English fallback descriptions.
  if (current.defaultDescription !== BOT_PROFILE.defaultDescription) {
    await api.setMyDescription({
      description: BOT_PROFILE.defaultDescription,
      language_code: '',
    });
  }

  if (current.defaultShortDescription !== BOT_PROFILE.defaultShortDescription) {
    await api.setMyShortDescription({
      short_description: BOT_PROFILE.defaultShortDescription,
      language_code: '',
    });
  }

  // Apply Arabic-specific descriptions.
  if (current.arabicDescription !== BOT_PROFILE.arabicDescription) {
    await api.setMyDescription({
      description: BOT_PROFILE.arabicDescription,
      language_code: 'ar',
    });
  }

  if (current.arabicShortDescription !== BOT_PROFILE.arabicShortDescription) {
    await api.setMyShortDescription({
      short_description: BOT_PROFILE.arabicShortDescription,
      language_code: 'ar',
    });
  }

  // Default commands: English fallback for all scopes.
  if (!sameCommands(current.defaultCommands, DEFAULT_COMMANDS)) {
    await api.setMyCommands({
      commands: DEFAULT_COMMANDS,
      language_code: '',
    });
  }

  // Private chat fallback: English.
  if (!sameCommands(current.privateFallbackCommands, DEFAULT_COMMANDS)) {
    await api.setMyCommands({
      commands: DEFAULT_COMMANDS,
      scope: PRIVATE_SCOPE,
      language_code: '',
    });
  }

  // Arabic-speaking private chats: Arabic descriptions.
  if (!sameCommands(current.privateArabicCommands, ARABIC_COMMANDS)) {
    await api.setMyCommands({
      commands: ARABIC_COMMANDS,
      scope: PRIVATE_SCOPE,
      language_code: 'ar',
    });
  }

  // Read back all settings and verify exact values.
  const verifiedName = await api.getMyName({
    language_code: '',
  });

  const verifiedDefaultDescription = await api.getMyDescription({
    language_code: '',
  });

  const verifiedArabicDescription = await api.getMyDescription({
    language_code: 'ar',
  });

  const verifiedDefaultShort = await api.getMyShortDescription({
    language_code: '',
  });

  const verifiedArabicShort = await api.getMyShortDescription({
    language_code: 'ar',
  });

  const verifiedDefaultCommands = await api.getMyCommands({
    language_code: '',
  });

  const verifiedPrivateCommands = await api.getMyCommands({
    scope: PRIVATE_SCOPE,
    language_code: '',
  });

  const verifiedArabicCommands = await api.getMyCommands({
    scope: PRIVATE_SCOPE,
    language_code: 'ar',
  });

  if (textValue(verifiedName, 'name') !== BOT_PROFILE.displayName) {
    throw new Error('Bot display name verification failed.');
  }

  if (
    textValue(verifiedDefaultDescription, 'description') !==
      BOT_PROFILE.defaultDescription ||
    textValue(verifiedArabicDescription, 'description') !==
      BOT_PROFILE.arabicDescription ||
    textValue(verifiedDefaultShort, 'short_description') !==
      BOT_PROFILE.defaultShortDescription ||
    textValue(verifiedArabicShort, 'short_description') !==
      BOT_PROFILE.arabicShortDescription
  ) {
    throw new Error('Bot description read-back verification failed.');
  }

  if (
    !sameCommands(verifiedDefaultCommands, DEFAULT_COMMANDS) ||
    !sameCommands(verifiedPrivateCommands, DEFAULT_COMMANDS) ||
    !sameCommands(verifiedArabicCommands, ARABIC_COMMANDS)
  ) {
    throw new Error('Bot command read-back verification failed.');
  }

  console.log('AYAH_PROFILE_CONFIGURATION=PASS');
  console.log('AYAH_DISPLAY_NAME_PRESERVED=true');
  console.log('AYAH_DESCRIPTIONS_VERIFIED=true');
  console.log('AYAH_DEFAULT_COMMANDS=3');
  console.log('AYAH_PRIVATE_FALLBACK_COMMANDS=3');
  console.log('AYAH_ARABIC_PRIVATE_COMMANDS=3');

  return {
    botId: me.id,
    username: me.username,
    displayNamePreserved: true,
    descriptionsVerified: true,
    defaultCommands: 3,
    privateFallbackCommands: 3,
    arabicPrivateCommands: 3,
    verified: true,
  };
}
