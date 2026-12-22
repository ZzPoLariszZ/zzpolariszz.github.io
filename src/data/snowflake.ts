/**
 * The Snowflake Method product site: facts and links that do not change with
 * the language. Version numbers come from the plugin's manifest, copied in by
 * `npm run sync:snowflake`.
 */
import type { IconName } from '../components/ui/Icon.astro';
import manifest from './snowflake/manifest.json';

/** Where the product site lives inside the academic site. */
export const BASE = '/misc/obsidian-snowflake-method';

const repo = 'https://github.com/ZzPoLariszZ/obsidian-snowflake-method';

export const product = {
  id: manifest.id,
  name: manifest.name,
  version: manifest.version,
  minAppVersion: manifest.minAppVersion,
  license: 'MIT',
  /** As the plugin's manifest names its author. */
  author: manifest.author,
  repo,
  links: {
    repo,
    releases: `${repo}/releases`,
    latest: `${repo}/releases/latest`,
    issues: `${repo}/issues`,
    /** The repository's own issue forms (.github/ISSUE_TEMPLATE) and its Q&A discussions. */
    bug: `${repo}/issues/new?template=bug_report.yml`,
    feature: `${repo}/issues/new?template=feature_request.yml`,
    questions: `${repo}/discussions/categories/q-a`,
    changelog: `${repo}/blob/main/CHANGELOG.md`,
    obsidian: `https://obsidian.md/plugins?id=${manifest.id}`,
    openInObsidian: `obsidian://show-plugin?id=${manifest.id}`,
    brat: 'https://github.com/TfTHacker/obsidian42-brat',
    bratRepo: 'ZzPoLariszZ/obsidian-snowflake-method',
    method: 'https://www.advancedfictionwriting.com/articles/snowflake-method/',
    /** Randy Ingermanson's book on the method, and its Chinese edition on WeChat Read. */
    book: 'https://www.amazon.com/dp/1500574058',
    bookZh: 'https://weread.qq.com/web/bookDetail/80f32130813ab71c2g01812a',
    obs: 'https://obsproject.com',
    /** The author's personal (academic) website. */
    author: '/',
    profile: manifest.authorUrl,
  },
} as const;

export interface Channel {
  id: 'youtube' | 'bilibili' | 'rednote' | 'douyin';
  icon: IconName;
  name: { en: string; zh: string };
  url: string;
  /** The language most of the channel's videos are in. */
  lang: 'en' | 'zh';
}

export const channels: Channel[] = [
  {
    id: 'youtube',
    icon: 'youtube',
    name: { en: 'YouTube', zh: 'YouTube' },
    url: 'https://www.youtube.com/@ZzPoLariszZ',
    lang: 'en',
  },
  {
    id: 'bilibili',
    icon: 'bilibili',
    name: { en: 'Bilibili', zh: '哔哩哔哩' },
    url: 'https://space.bilibili.com/12323302/',
    lang: 'zh',
  },
  {
    id: 'rednote',
    icon: 'xiaohongshu',
    name: { en: 'RedNote', zh: '小红书' },
    url: 'https://www.xiaohongshu.com/user/profile/602ba1e2000000000100af9b',
    lang: 'zh',
  },
  {
    id: 'douyin',
    icon: 'tiktok',
    name: { en: 'Douyin', zh: '抖音' },
    url: 'https://www.douyin.com/user/MS4wLjABAAAAoGFFesJUUk0TwFC2HWmoichBMGokXwkWGT2MusLLsKc',
    lang: 'zh',
  },
];

/** The one-minute tour, on the platform each audience uses. */
export const tour = {
  en: { channel: 'youtube', url: 'https://youtu.be/lZc-BsEMx70' },
  zh: { channel: 'bilibili', url: 'https://www.bilibili.com/video/BV1iVnN6hEsN' },
} as const;

/** The plugin's eight interface and project languages, each in its own script. */
export const pluginLanguages = [
  { code: 'en', name: 'English' },
  { code: 'zh-Hans', name: '简体中文' },
  { code: 'zh-Hant', name: '繁體中文' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'es', name: 'Español' },
] as const;

/** Each way to sponsor the plugin, with its own logo (a heart for any the site does not know yet). */
const sponsorIcons: Record<string, IconName> = {
  'GitHub Sponsor': 'github-sponsors',
  'Buy Me a Coffee': 'buy-me-a-coffee',
  'Ko-fi': 'ko-fi',
};

export const sponsors = Object.entries(manifest.fundingUrl).map(([name, url]) => ({
  name,
  url,
  icon: sponsorIcons[name] ?? ('heart' as IconName),
}));

/** People who support the plugin, as they chose to be named, and where. */
export const supporters = [{ name: 'Dave', via: 'Ko-fi' }] as const;

/** The plugins the README thanks for inspiring this one, and what it is built on. */
export const inspirations = [
  { name: 'Longform', url: 'https://github.com/kevboh/longform' },
  { name: 'StoryLine', url: 'https://github.com/pixerojan/obsidian-storyline' },
  { name: 'Chinese Novel Assistant', url: 'https://github.com/pingo8888/chinese-novel-assistant' },
  { name: 'WebNovel Assistant', url: 'https://github.com/hatanochihiro/obsidian-webnovel-assistant' },
  { name: 'aDHL', url: 'https://github.com/tine-schreibt/aDHL' },
  { name: 'dotpm', url: 'https://github.com/dotpm/obsidian-pm' },
  { name: 'Editing Toolbar', url: 'https://github.com/pkm-er/obsidian-editing-toolbar' },
  { name: 'Export Image', url: 'https://github.com/zhouhua/obsidian-export-image' },
  { name: 'Hider', url: 'https://github.com/kepano/obsidian-hider' },
  { name: 'Immersive Folder', url: 'https://github.com/iblinkq/immersive-folder' },
] as const;

export const builtWith = ['React', 'React Flow', 'd3', 'd3-cloud'] as const;
