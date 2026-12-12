export const BOT_PROFILE = Object.freeze({
  displayName: 'آيَـة | AYAH',

  defaultDescription:
    'AYAH is being built as a Quran companion for reading, recitations, tafsir, adhkar, duas, khatmah tracking and memorization.',

  arabicDescription:
    'آيَـة | AYAH رفيقك للقرآن الكريم؛ يهدف إلى جمع قراءة المصحف والتلاوات والتفسير والأذكار والأدعية ومتابعة الختمة والحفظ في مكان واحد.',

  defaultShortDescription:
    'A Quran companion for reading, recitations, tafsir, adhkar and khatmah tracking.',

  arabicShortDescription:
    'رفيقك للقرآن الكريم والقراءة والتلاوات والأذكار والختمات.',
});

export const DEFAULT_COMMANDS = Object.freeze([
  Object.freeze({
    command: 'start',
    description: 'Start AYAH',
  }),
  Object.freeze({
    command: 'menu',
    description: 'Open the main menu',
  }),
  Object.freeze({
    command: 'help',
    description: 'Show help',
  }),
]);

export const ARABIC_COMMANDS = Object.freeze([
  Object.freeze({
    command: 'start',
    description: 'بدء استخدام آية',
  }),
  Object.freeze({
    command: 'menu',
    description: 'عرض القائمة الرئيسية',
  }),
  Object.freeze({
    command: 'help',
    description: 'عرض المساعدة',
  }),
]);
