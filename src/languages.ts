/** The ten languages of the guides, in the same order and spelling as the app's src/i18n/locales.ts. English has no prefix. */
export const LANGUAGES = [
  { code: 'en', name: 'English', dir: 'ltr', og: 'en_US' },
  { code: 'zh-Hans', name: '简体中文', dir: 'ltr', og: 'zh_CN' },
  { code: 'hi', name: 'हिन्दी', dir: 'ltr', og: 'hi_IN' },
  { code: 'es', name: 'Español', dir: 'ltr', og: 'es_419' },
  { code: 'ar', name: 'العربية', dir: 'rtl', og: 'ar_AR' },
  { code: 'fr', name: 'Français', dir: 'ltr', og: 'fr_FR' },
  { code: 'pt-BR', name: 'Português (Brasil)', dir: 'ltr', og: 'pt_BR' },
  { code: 'ru', name: 'Русский', dir: 'ltr', og: 'ru_RU' },
  { code: 'ja', name: '日本語', dir: 'ltr', og: 'ja_JP' },
  { code: 'ur', name: 'اردو', dir: 'rtl', og: 'ur_PK' },
] as const;
