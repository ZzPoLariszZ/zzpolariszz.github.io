/**
 * Languages of the Snowflake Method product site: English at the root,
 * Simplified Chinese under /zh/. Strings shared by the chrome (header, footer,
 * common calls to action) live here; each page keeps its own copy beside it.
 */
import { BASE } from '../data/snowflake';

export const langs = ['en', 'zh'] as const;
export type Lang = (typeof langs)[number];

export const htmlLang: Record<Lang, string> = { en: 'en-GB', zh: 'zh-CN' };
export const ogLocale: Record<Lang, string> = { en: 'en_GB', zh: 'zh_CN' };
export const hreflang: Record<Lang, string> = { en: 'en', zh: 'zh-CN' };
export const langLabel: Record<Lang, string> = { en: 'English', zh: '简体中文' };
export const langShort: Record<Lang, string> = { en: 'EN', zh: '中文' };

/** The language a `[...locale]` route parameter stands for. */
export const langOf = (locale: string | undefined): Lang => (locale === 'zh' ? 'zh' : 'en');

/** One static path per language, for routes under `[...locale]`. */
export function localePaths() {
  return langs.map((lang) => ({ params: { locale: lang === 'en' ? undefined : lang }, props: { lang } }));
}

/** A page of the product site, by its path below the site root ('' is home, 'features/' …). */
export function url(lang: Lang, path = ''): string {
  return `${BASE}/${lang === 'zh' ? 'zh/' : ''}${path}`;
}

/** The product-site path of a URL pathname, without the language prefix. */
export function pagePath(pathname: string): string {
  const rest = pathname.startsWith(BASE) ? pathname.slice(BASE.length + 1) : '';
  return rest.replace(/^zh(\/|$)/, '');
}

/** hreflang links for a page, for <Seo alternates>. */
export function alternates(path: string) {
  return [
    ...langs.map((lang) => ({ hreflang: hreflang[lang], href: url(lang, path) })),
    { hreflang: 'x-default', href: url('en', path) },
  ];
}

const en = {
  siteName: 'Snowflake Method',
  forObsidian: 'for Obsidian',
  homeTitle: 'Snowflake Method — plan and write a novel in Obsidian',
  skip: 'Skip to content',
  nav: {
    primary: 'Product',
    features: 'Features',
    allFeatures: 'All features',
    allFeaturesText: 'Everything the plugin does, at a glance.',
    resources: 'Resources',
    resourcesHub: 'All resources',
    follow: 'Follow',
    allResourcesText: 'Guides, references and help, all in one place.',
    github: 'GitHub',
    obsidian: 'Obsidian',
    install: 'Install',
    menu: 'Menu',
    language: 'Language',
    switchTo: '中文',
    switchLabel: '切换到简体中文',
  },
  res: {
    tutorials: 'Tutorials',
    tutorialsText: 'Video guides on YouTube, Bilibili, RedNote and Douyin, step by step.',
    tutorialsMenu: 'Videos on YouTube, Bilibili, RedNote and Douyin.',
    commands: 'Commands',
    commandsMenu: 'Every command in the palette, and where it works.',
    settings: 'Settings',
    settingsMenu: 'Every setting, with the value it starts at.',
    localApi: 'Local API',
    localApiText: 'Let the tools and programs you use read and write your projects.',
    /** Shorter, for the header menus, where it has one line. */
    localApiMenu: 'Connect your own tools to your projects.',
    reference: 'API reference',
    referenceText: 'All 163 operations, access levels and errors.',
    changelog: 'Changelog',
    changelogText: 'What changed in every release.',
    issues: 'Report an issue',
    issuesText: 'Something not working? Tell us on GitHub.',
    feature: 'Request a feature',
    featureText: 'Missing something for your story? Suggest it.',
    question: 'Ask a question',
    community: 'Obsidian community plugin',
    communityText: 'Find Snowflake Method in Obsidian’s plugin directory.',
  },
  /** One line for each place to follow the plugin, in the Follow menu. */
  follow: {
    youtube: 'Video tutorials and news, in English.',
    bilibili: 'Video tutorials and news, in Chinese.',
    rednote: 'Video tutorials and tips, in Chinese.',
    douyin: 'Short video tutorials, in Chinese.',
    github: 'Source code, releases and discussions.',
    obsidianName: 'Obsidian community',
    obsidian: 'The plugin’s page in Obsidian’s directory.',
  },
  footer: {
    tagline: ['Turn a story idea into a first draft,', 'one Snowflake step at a time.'],
    features: 'Features',
    resources: 'Resources',
    follow: 'Follow',
    support: 'Support',
    aboutAuthor: 'About the author',
    disclaimer:
      'An independent open-source project, not affiliated with Randy Ingermanson, Advanced Fiction Writing or Obsidian.',
    licence: 'MIT licence',
  },
  code: { copy: 'Copy', copied: 'Copied' },
  pay: {
    button: 'WeChat Pay',
    title: 'WeChat Pay',
    text: 'If the plugin helps your writing, you can scan the code in WeChat to buy me a drink.',
    alt: 'WeChat Pay QR code',
    close: 'Close',
  },
  cta: {
    install: 'Install the plugin',
    installShort: 'Install',
    free: 'Free and open source',
    watchTour: 'Watch the one-minute tour',
    explore: 'Explore',
    learnMore: 'Learn more',
    readGuide: 'Read the guide',
    openInObsidian: 'Open in Obsidian',
    viewOnGithub: 'View on GitHub',
    allFeatures: 'See all features',
    previous: 'Previous',
    next: 'Next',
  },
  ctaBand: {
    title: 'Your novel starts with *one sentence*',
    text: 'Install Snowflake Method from Obsidian’s community plugins. It is free, works offline and keeps every word in your vault.',
  },
  media: {
    screenshot: 'Screenshot',
    pause: 'Pause animation',
    play: 'Play animation',
  },
};

type Strings = typeof en;

const zh: Strings = {
  siteName: '雪花写作法',
  forObsidian: 'Obsidian 插件',
  homeTitle: '雪花写作法 — 在 Obsidian 里构思并写完一部小说',
  skip: '跳到正文',
  nav: {
    primary: '产品',
    features: '功能',
    allFeatures: '全部功能',
    allFeaturesText: '插件能做的一切，一页看完。',
    resources: '资源',
    resourcesHub: '全部资源',
    follow: '关注',
    allResourcesText: '指南、参考与帮助，都在这里。',
    github: 'GitHub',
    obsidian: 'Obsidian',
    install: '安装',
    menu: '菜单',
    language: '语言',
    switchTo: 'EN',
    switchLabel: 'Switch to English',
  },
  res: {
    tutorials: '教程',
    tutorialsText: '在 YouTube、哔哩哔哩、小红书和抖音上观看视频教程。',
    tutorialsMenu: '四个平台上的视频教程，一步步讲解。',
    commands: '命令',
    commandsMenu: '每一条命令，以及在哪里可用。',
    settings: '设置',
    settingsMenu: '每一项设置，以及它的默认值。',
    localApi: '本地接口',
    localApiText: '让电脑上的工具和程序读写你的项目。',
    localApiMenu: '让电脑上的工具和程序读写你的项目。',
    reference: '接口参考',
    referenceText: '全部 163 个操作，附访问级别与错误码。',
    changelog: '更新日志',
    changelogText: '每个版本改了什么。',
    issues: '反馈问题',
    issuesText: '哪里用得不对劲？在 GitHub 上告诉我们。',
    feature: '功能建议',
    featureText: '写作时缺了什么？欢迎提出建议。',
    question: '使用提问',
    community: 'Obsidian 社区插件',
    communityText: '在 Obsidian 的插件目录中找到雪花写作法。',
  },
  follow: {
    youtube: '英文视频教程和更新。',
    bilibili: '中文视频教程和更新。',
    rednote: '中文视频教程和使用技巧。',
    douyin: '中文短视频教程。',
    github: '源代码、版本发布和讨论区。',
    obsidianName: 'Obsidian 社区插件',
    obsidian: '插件在 Obsidian 插件目录里的主页。',
  },
  footer: {
    tagline: ['从一句话灵感到完整的初稿，', '一步步完成雪花写作法。'],
    features: '功能',
    resources: '资源',
    follow: '关注',
    support: '支持',
    aboutAuthor: '关于作者',
    disclaimer: '这是一个独立的开源项目，与兰迪·英格曼森、Advanced Fiction Writing 或 Obsidian 没有隶属或背书关系。',
    licence: 'MIT 许可证',
  },
  code: { copy: '复制', copied: '已复制' },
  pay: {
    button: '微信赞赏',
    title: '微信赞赏',
    text: '如果插件对你的写作有帮助，也欢迎用微信扫码请我喝瓶快乐水。',
    alt: '微信赞赏码',
    close: '关闭',
  },
  cta: {
    install: '安装插件',
    installShort: '安装',
    free: '免费开源',
    watchTour: '观看一分钟导览',
    explore: '了解更多',
    learnMore: '了解更多',
    readGuide: '阅读指南',
    openInObsidian: '在 Obsidian 中打开',
    viewOnGithub: '在 GitHub 上查看',
    allFeatures: '查看全部功能',
    previous: '上一项',
    next: '下一项',
  },
  ctaBand: {
    title: '下一部小说，从*一句话*开始',
    text: '在 Obsidian 的社区插件市场安装雪花写作法。免费、离线可用，每一个字都留在你自己的仓库里。',
  },
  media: {
    screenshot: '截图',
    pause: '暂停动画',
    play: '播放动画',
  },
};

export const ui: Record<Lang, Strings> = { en, zh };
export const t = (lang: Lang): Strings => ui[lang];
