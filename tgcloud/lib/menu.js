export const BOT_USERNAME = 'AyahAlQuranBot';

const MENU_ITEMS = Object.freeze([
  Object.freeze({
    id: 'quran',
    label: '📖 القرآن الكريم',
    callbackData: 'section:quran',
  }),
  Object.freeze({
    id: 'audio',
    label: '🎧 التلاوات الصوتية',
    callbackData: 'section:audio',
  }),
  Object.freeze({
    id: 'adhkar',
    label: '🤲 الأذكار والأدعية',
    callbackData: 'section:adhkar',
  }),
  Object.freeze({
    id: 'library',
    label: '📚 المكتبة الإسلامية',
    callbackData: 'section:library',
  }),
  Object.freeze({
    id: 'tools',
    label: '🕌 أدوات المسلم',
    callbackData: 'section:tools',
  }),
  Object.freeze({
    id: 'settings',
    label: '⚙️ الإعدادات',
    callbackData: 'section:settings',
  }),
]);

const SECTION_DESCRIPTIONS = Object.freeze({
  quran:
    'سيضم هذا القسم فهرس السور والآيات والأجزاء، وقارئ المصحف والعلامات المرجعية والتفسير.',
  audio:
    'سيضم القراء والتلاوات وقوائم التشغيل، والتحكم بالتشغيل والتكرار والتنزيل.',
  adhkar:
    'سيضم أذكار الصباح والمساء والنوم، والأدعية والرقية الشرعية والمسبحة.',
  library:
    'ستضم المكتبة المصاحف والتفاسير والترجمات وكتب السنة والعلوم الإسلامية.',
  tools:
    'سيضم هذا القسم الختمات ومتابعة القراءة والمسبحة ومواقيت الصلاة وأدوات المسلم.',
  settings:
    'ستضم الإعدادات اللغة والمظهر والخط والإشعارات وخيارات القراءة والتلاوة.',
});

export const MAIN_MENU_TEXT = [
  '🌿 آية | AYAH',
  'رفيقك للقرآن الكريم والذكر والتدبر.',
  'اختر القسم الذي تريد استكشافه:',
].join('\n\n');

export function createMainMenuKeyboard() {
  const rows = [];

  for (let index = 0; index < MENU_ITEMS.length; index += 2) {
    rows.push(
      MENU_ITEMS.slice(index, index + 2).map((item) => ({
        text: item.label,
        callback_data: item.callbackData,
      })),
    );
  }

  return { inline_keyboard: rows };
}

export function createBackKeyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: '⬅️ القائمة الرئيسية',
          callback_data: 'nav:home',
        },
      ],
    ],
  };
}

export function createHomeScreen(firstName = '') {
  const name =
    typeof firstName === 'string'
      ? firstName.trim().replace(/[\r\n]+/g, ' ').slice(0, 64)
      : '';

  return {
    text: name
      ? `أهلاً ${name} 🌿\n\n${MAIN_MENU_TEXT}`
      : MAIN_MENU_TEXT,
    reply_markup: createMainMenuKeyboard(),
  };
}

export function createHelpScreen() {
  return {
    text: [
      'ℹ️ مساعدة آية | AYAH',
      'الأوامر المتاحة:',
      '/start — بدء استخدام آية.',
      '/menu — عرض القائمة الرئيسية.',
      '/help — عرض هذه المساعدة.',
      'اختر أحد الأقسام من أزرار القائمة للتنقل.',
    ].join('\n\n'),
    reply_markup: createMainMenuKeyboard(),
  };
}

export function createUnknownCommandScreen(command) {
  return {
    text: [
      `لم أتعرف على الأمر /${command}.`,
      'استخدم /help لمعرفة الأوامر المتاحة.',
      'أو ارجع إلى القائمة الرئيسية:',
    ].join('\n\n'),
    reply_markup: createMainMenuKeyboard(),
  };
}

export function resolveCallbackScreen(callbackData) {
  if (callbackData === 'nav:home') {
    return {
      text: MAIN_MENU_TEXT,
      reply_markup: createMainMenuKeyboard(),
    };
  }

  if (typeof callbackData !== 'string') return null;

  const item = MENU_ITEMS.find(
    (entry) => entry.callbackData === callbackData,
  );

  if (!item) return null;

  return {
    text: [
      item.label,
      SECTION_DESCRIPTIONS[item.id],
      'هذه واجهة أولية. وظائف هذا القسم قيد التجهيز ولم تُفعّل بعد.',
    ].join('\n\n'),
    reply_markup: createBackKeyboard(),
  };
}

export function parseBotCommand(
  text,
  botUsername = BOT_USERNAME,
) {
  if (typeof text !== 'string') return null;

  const match =
    /^\/([a-z0-9_]{1,32})(?:@([a-z0-9_]{5,32}))?(?:\s+([\s\S]*))?$/i.exec(
      text.trim(),
    );

  if (!match) return null;

  if (
    match[2] &&
    match[2].toLowerCase() !== botUsername.toLowerCase()
  ) {
    return null;
  }

  return {
    command: match[1].toLowerCase(),
    argument: (match[3] ?? '').trim(),
  };
}
