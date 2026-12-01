/**
 * The entries of the product site's Resources and Follow menus, shared by the
 * header (SnowflakeHeader.astro) and the Resources page, so both always list
 * the same things in the same order with the same pictures.
 */
import type { IconName } from '../components/ui/Icon.astro';
import { channels, product } from '../data/snowflake';
import { t, url, type Lang } from '../i18n/snowflake';

export type Tint = 'peach' | 'heather' | 'cactus' | 'oat' | 'sky';

/** A menu entry: its tile is an ink drawing (`art`) or a platform's own logo (`icon`). */
export interface Entry {
  label: string;
  text: string;
  href: string;
  tint: Tint;
  art?: string;
  icon?: IconName;
  external?: boolean;
}

/** The site's guides and references, and help on GitHub, each with its own drawing. */
export function resourceEntries(lang: Lang): Entry[] {
  const s = t(lang);
  return [
    { label: s.res.tutorials, text: s.res.tutorialsMenu, href: url(lang, 'resources/tutorials/'), art: 'player', tint: 'heather' },
    { label: s.res.commands, text: s.res.commandsMenu, href: url(lang, 'resources/commands/'), art: 'palette', tint: 'sky' },
    { label: s.res.settings, text: s.res.settingsMenu, href: url(lang, 'resources/settings/'), art: 'switches', tint: 'cactus' },
    { label: s.res.localApi, text: s.res.localApiMenu, href: url(lang, 'resources/local-api/'), art: 'plug', tint: 'oat' },
    { label: s.res.reference, text: s.res.referenceText, href: url(lang, 'resources/local-api/reference/'), art: 'catalogue', tint: 'peach' },
    { label: s.res.changelog, text: s.res.changelogText, href: product.links.changelog, art: 'tags', tint: 'heather', external: true },
    { label: s.res.issues, text: s.res.issuesText, href: product.links.bug, art: 'bug', tint: 'sky', external: true },
    { label: s.res.feature, text: s.res.featureText, href: product.links.feature, art: 'bulb', tint: 'peach', external: true },
  ];
}

const channelTint: Record<(typeof channels)[number]['id'], Tint> = { youtube: 'peach', bilibili: 'sky', rednote: 'heather', douyin: 'cactus' };

/**
 * Where to follow the plugin: the four video channels, each audience's own
 * platforms first (as on the Tutorials page), then the code on GitHub and the
 * plugin's page in Obsidian's directory.
 */
export function followEntries(lang: Lang): Entry[] {
  const s = t(lang);
  return [
    ...[...channels]
      .sort((a, b) => Number(b.lang === lang) - Number(a.lang === lang))
      .map((c) => ({ label: c.name[lang], text: s.follow[c.id], href: c.url, icon: c.icon, tint: channelTint[c.id], external: true })),
    { label: s.nav.github, text: s.follow.github, href: product.links.repo, icon: 'github', tint: 'sky', external: true },
    { label: s.follow.obsidianName, text: s.follow.obsidian, href: product.links.obsidian, icon: 'obsidian', tint: 'heather', external: true },
  ];
}
