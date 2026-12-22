/**
 * Every feature of the plugin in one list, grouped, for the features overview.
 * `to` points at a feature page (and section) or another page of the site,
 * relative to the site root; features without their own page have none.
 */
import type { Lang } from './snowflake';

export interface CatalogueItem {
  title: string;
  text: string;
  to?: string;
}

export interface CatalogueGroup {
  id: string;
  title: string;
  items: CatalogueItem[];
}

const en: CatalogueGroup[] = [
  {
    id: 'planning',
    title: 'Planning',
    items: [
      { title: 'Guided dashboard', text: 'All ten steps in one place, with progress you mark yourself.', to: 'features/ten-steps/' },
      { title: 'Obsidian-native projects', text: 'Summaries, characters, scenes and drafts are plain local notes.', to: 'features/ten-steps/#notes' },
      { title: 'Revision awareness', text: 'Gentle reminders when an earlier step changes.', to: 'features/ten-steps/#awareness' },
      { title: 'Freeform mode', text: 'Set the steps aside and start from characters, scenes or worlds.', to: 'features/ten-steps/#freeform' },
      { title: 'Worldbuilding', text: 'Times, locations, items and kinds of your own.', to: 'features/worldbuilding/' },
      { title: 'Custom fields', text: 'Fields of your own on any note, with templates per kind.', to: 'features/worldbuilding/#fields' },
      { title: 'Gallery', text: 'Pictures on any note, with a main picture for its card.', to: 'features/worldbuilding/#gallery' },
      { title: 'Import and series', text: 'Reuse another project’s design and keep a series in step.', to: 'features/import-and-series/' },
      { title: 'Project archive', text: 'Put a project away and bring it back later.', to: 'features/import-and-series/#archive' },
    ],
  },
  {
    id: 'structure',
    title: 'Story structure',
    items: [
      { title: 'Corkboard', text: 'Scene cards in narrative order, edited in place.', to: 'features/story-structure/#corkboard' },
      { title: 'Freeform canvas', text: 'Cards, text, files, links and frames on unlimited canvases.', to: 'features/story-structure/#freeform' },
      { title: 'Timeline', text: 'Scenes against story time, one column per timeline.', to: 'features/story-structure/#timeline' },
      { title: 'Beat sheet', text: 'Six built-in templates, or your own.', to: 'features/story-structure/#beat-sheet' },
      { title: 'Relationship graph', text: 'Labelled relationships that change over story time.', to: 'features/story-structure/#relationship-graph' },
      { title: 'Canvas export', text: 'Every view as an Obsidian Canvas file.', to: 'features/story-structure/#canvas' },
    ],
  },
  {
    id: 'writing',
    title: 'Writing',
    items: [
      { title: 'Manuscript stream', text: 'The whole book on one page, each chapter its own note.', to: 'features/manuscript/' },
      { title: 'Custom typography', text: 'Font, size, spacing, width, tint and grid lines.', to: 'features/manuscript/#typography' },
      { title: 'One-click formatting', text: 'Turn pasted text into proper paragraphs in one go.', to: 'features/manuscript/#formatting' },
      { title: 'Typewriter scrolling', text: 'The line you are writing stays centred.', to: 'features/manuscript/#focus' },
      { title: 'Focus mode', text: 'Fade everything but the current paragraph, at four levels.', to: 'features/manuscript/#focus' },
      { title: 'Search and replace', text: 'Across the whole manuscript, with regular expressions.', to: 'features/manuscript/#search' },
      { title: 'Word milestones', text: 'Word counts in the margin, by book or by chapter.', to: 'features/manuscript/#milestones' },
      { title: 'Automatic chapter numbers', text: 'Chinese, English or custom rules, with renumbering.', to: 'features/manuscript/#milestones' },
      { title: 'Word, PDF and image export', text: 'Your typography, headings, bold and italics all kept.', to: 'features/manuscript/#export' },
      { title: 'Plain-text export', text: 'Book, chapter, note or selection, with every mark removed.', to: 'features/manuscript/#export' },
    ],
  },
  {
    id: 'tracking',
    title: 'Tracking your book',
    items: [
      { title: 'Writing sessions', text: 'Timer, goals, trends and a year-long heatmap.', to: 'features/statistics/#sessions' },
      { title: 'Prose analysis', text: 'Reading time, sentences, dialogue share, most-used words.', to: 'features/statistics/#prose' },
      { title: 'Entity tracking', text: 'Every mention of every character, place and thing.', to: 'features/statistics/#entities' },
      { title: 'Modification history', text: 'Versions, sessions and changes, day by day.', to: 'features/statistics/#history' },
      { title: 'Task board', text: 'Your tasks, plus the ones your writing creates.', to: 'features/tasks/#board' },
      { title: 'Foreshadowing', text: 'Threads from plant to payoff, marked in the text.', to: 'features/tasks/#foreshadowing' },
      { title: 'Revision', text: 'Proposed changes that apply only when you accept.', to: 'features/tasks/#revision' },
      { title: 'Sticky notes', text: 'Coloured notes on the dashboard, in a sidebar or floating.', to: 'features/tasks/#sticky-notes' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools and platforms',
    items: [
      { title: 'Screen recording', text: 'Proof of authorship with macOS’s recorder or OBS.', to: 'features/screen-recording/' },
      { title: 'Local API', text: 'Programs on your computer can read and write projects.', to: 'resources/local-api/' },
      { title: 'File explorer enhancement', text: 'Reading order, hidden plugin files, focus and word counts.', to: 'features/manuscript/#order' },
      { title: 'Safe repair tools', text: 'Find damaged structure and repair it without touching prose.' },
      { title: 'Eight languages', text: 'Chosen separately for the interface and each project.' },
      { title: 'Phones and tablets', text: 'iOS and Android, with menus wherever the desktop drags.' },
    ],
  },
];

const zh: CatalogueGroup[] = [
  {
    id: 'planning',
    title: '构思',
    items: [
      { title: '十步引导工作台', text: '十个步骤集中在一处，进度由你自己标记。', to: 'features/ten-steps/' },
      { title: 'Obsidian 原生项目', text: '概述、角色、场景与初稿都是普通的本地笔记。', to: 'features/ten-steps/#notes' },
      { title: '修订提醒', text: '前面的步骤有改动时，给出温和的复核提示。', to: 'features/ten-steps/#awareness' },
      { title: '自由模式', text: '把十个步骤放到一边，从角色、场景与世界观入手。', to: 'features/ten-steps/#freeform' },
      { title: '世界观', text: '时间、地点、物品，以及你自建的种类。', to: 'features/worldbuilding/' },
      { title: '自定义字段', text: '任意笔记都能加字段，每个种类都能存模板。', to: 'features/worldbuilding/#fields' },
      { title: '图库', text: '为笔记配上图片，并选出卡片上显示的主图。', to: 'features/worldbuilding/#gallery' },
      { title: '导入与系列', text: '复用另一个项目的设计，让系列保持一致。', to: 'features/import-and-series/' },
      { title: '项目归档', text: '把项目收起来，需要时再取回。', to: 'features/import-and-series/#archive' },
    ],
  },
  {
    id: 'structure',
    title: '故事结构',
    items: [
      { title: '卡片看板', text: '场景卡片按叙事顺序排列，直接在卡片上编辑。', to: 'features/story-structure/#corkboard' },
      { title: '自由画布', text: '在不限数量的画布上摆放卡片、文字、文件、链接和分组框。', to: 'features/story-structure/#freeform' },
      { title: '时间线', text: '场景对照故事时间，每条时间线一列。', to: 'features/story-structure/#timeline' },
      { title: '节拍表', text: '六套内置模板，也可以用你自己的。', to: 'features/story-structure/#beat-sheet' },
      { title: '关系图', text: '带标签的关系，随故事时间而变化。', to: 'features/story-structure/#relationship-graph' },
      { title: '导出白板', text: '每个视图都能导出为 Obsidian 白板文件。', to: 'features/story-structure/#canvas' },
    ],
  },
  {
    id: 'writing',
    title: '写作',
    items: [
      { title: '正文流', text: '整部正文连成一页，每一章仍是独立的笔记。', to: 'features/manuscript/' },
      { title: '自定义排版', text: '字体、字号、间距、宽度、底色与网格线。', to: 'features/manuscript/#typography' },
      { title: '一键排版', text: '把粘贴来的文字一次整理成规整的段落。', to: 'features/manuscript/#formatting' },
      { title: '打字机滚动', text: '正在写的一行始终在页面中部。', to: 'features/manuscript/#focus' },
      { title: '专注模式', text: '分四档淡化当前段落以外的一切。', to: 'features/manuscript/#focus' },
      { title: '查找和替换', text: '在整部正文中查找，支持正则表达式。', to: 'features/manuscript/#search' },
      { title: '字数里程碑', text: '在页边标出字数，按全书或按章节累计。', to: 'features/manuscript/#milestones' },
      { title: '自动章节编号', text: '中文、英文或自定义规则，自动顺延。', to: 'features/manuscript/#milestones' },
      { title: '导出 Word、PDF 和图片', text: '保留你的排版、标题、粗体和斜体。', to: 'features/manuscript/#export' },
      { title: '纯文本导出', text: '全书、单章、笔记或选中的文字，去掉所有标记。', to: 'features/manuscript/#export' },
    ],
  },
  {
    id: 'tracking',
    title: '追踪与统计',
    items: [
      { title: '写作时段', text: '计时、目标、趋势与全年热力图。', to: 'features/statistics/#sessions' },
      { title: '正文分析', text: '阅读时间、句数、对话占比与高频词。', to: 'features/statistics/#prose' },
      { title: '实体追踪', text: '每个角色、地点与物品的每一次提及。', to: 'features/statistics/#entities' },
      { title: '修改历史', text: '版本、写作时段与改动，按日回看。', to: 'features/statistics/#history' },
      { title: '任务看板', text: '你自己的任务，加上写作中产生的任务。', to: 'features/tasks/#board' },
      { title: '伏笔', text: '从埋设到回收，在正文中逐处标出。', to: 'features/tasks/#foreshadowing' },
      { title: '修订', text: '修改建议只有在你接受后才生效。', to: 'features/tasks/#revision' },
      { title: '便签', text: '彩色便签，可放在工作台、侧栏或悬浮。', to: 'features/tasks/#sticky-notes' },
    ],
  },
  {
    id: 'tools',
    title: '工具与平台',
    items: [
      { title: '屏幕录制', text: '用 macOS 录屏或 OBS 留下创作证明。', to: 'features/screen-recording/' },
      { title: '本地接口', text: '让本机上的程序读写你的项目。', to: 'resources/local-api/' },
      { title: '文件列表增强', text: '按阅读顺序排列章节、隐藏插件文件、专注一个项目与字数。', to: 'features/manuscript/#order' },
      { title: '安全修复', text: '发现受损的项目结构并修复，不覆盖正文。' },
      { title: '八种语言', text: '界面语言与每个项目的语言分别选择。' },
      { title: '手机和平板', text: '支持 iOS 与 Android，拖动之处皆有菜单。' },
    ],
  },
];

export const catalogue: Record<Lang, CatalogueGroup[]> = { en, zh };
