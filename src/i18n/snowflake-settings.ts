/**
 * Every setting in the plugin's settings tab, with the value it starts at, for
 * the Settings page. Sections and their sub-headings follow the tab itself
 * (getSettingDefinitions in the plugin's settings.ts); names, defaults and
 * descriptions follow the README's Settings tables.
 *
 * `source` fingerprints those tables (English and Chinese) as this copy last
 * followed them: scripts/sync-snowflake.mjs says when they change.
 */
import type { Lang } from './snowflake';

export interface Setting {
  id: string;
  name: string;
  /** The default: a switch that starts on or off, or a value as the tab shows it. */
  value: string;
  switch?: 'on' | 'off';
  text: string;
  desktop?: boolean;
}

export interface SettingPart {
  /** The sub-heading in the tab, if the part has one. */
  title?: string;
  settings: Setting[];
}

export interface SettingSection {
  id: string;
  title: string;
  text: string;
  desktop?: boolean;
  parts: SettingPart[];
}

export const source = '67651439456fd73a';

/**
 * Sections in the tab's order, each made of parts under their sub-headings
 * ('' for the rows before the first one); `id:desktop` marks a setting that
 * only acts on the desktop, and a section id ending in `:desktop` a section
 * the tab shows only there.
 */
const layout: [section: string, parts: [part: string, settings: string[]][]][] = [
  [
    'general',
    [
      ['', ['project-root', 'interface-language', 'project-language', 'freeform-mode']],
      ['display', ['notes-beside-dashboard:desktop', 'table-actions-column', 'table-progress-status', 'reduce-animations', 'hide-scrollbars:desktop', 'hide-tooltips:desktop']],
      ['editing', ['create-from-field', 'protect-boundaries']],
    ],
  ],
  [
    'explorer',
    [['', ['explorer-scope', 'immersive-mode', 'reading-order', 'hide-prefixes', 'hide-plugin-files', 'hidden-files', 'hide-plugin-folders', 'hidden-folders', 'note-word-counts', 'folder-word-counts']]],
  ],
  [
    'typography',
    [['', ['typography-scope', 'font-family', 'font-size', 'line-height', 'content-width', 'paragraph-spacing', 'first-line-indent', 'text-alignment', 'grid-lines', 'hyphenation', 'background-scope', 'background-light', 'background-dark']]],
  ],
  [
    'manuscript',
    [
      ['', ['notes-loaded', 'typewriter-scrolling', 'focus-mode', 'highlight-mentions', 'enter-paragraph', 'pair-brackets', 'pair-markdown', 'note-paths', 'order-numbers', 'margin-contents']],
      ['milestones', ['word-milestones', 'milestone-mode', 'milestone-interval']],
      ['numbering', ['numbering-style']],
    ],
  ],
  [
    'statistics',
    [
      ['', ['week-start', 'date-format']],
      ['sessions', ['word-count-rule', 'count-headings', 'timer-type', 'idle-after', 'writing-stage', 'focus-starts-session', 'track-outside-sessions', 'statistics-scope', 'goal-project', 'goal-manuscript']],
      ['prose', ['reading-words', 'reading-cjk', 'stopwords']],
      ['sensitive', ['sensitive-words']],
      ['dialogue', ['quote-styles']],
      ['highlights', ['highlight-rules']],
      ['history', ['recovery-snapshots']],
    ],
  ],
  [
    'export',
    [
      ['', ['export-folder', 'export-format', 'paper-size', 'image-height', 'page-numbers', 'author-attribution', 'watermark', 'watermark-size', 'watermark-color', 'watermark-opacity', 'watermark-rotation', 'watermark-density', 'keep-indent', 'keep-spacing']],
      ['whole', ['export-layout', 'number-files', 'between-notes']],
    ],
  ],
  [
    'recording:desktop',
    [
      ['', ['confirm-recording', 'recording-tool', 'recordings-location', 'outside-folder', 'vault-folder', 'what-to-record']],
      ['obs', ['obs-port', 'obs-password', 'video-quality']],
    ],
  ],
  ['api:desktop', [['', ['api-enable', 'api-port', 'api-access', 'api-token', 'api-bridge']]]],
];

type Copy = {
  sections: Record<string, [title: string, text: string]>;
  parts: Record<string, string>;
  /** [name, default ('on' and 'off' are switches), description] */
  settings: Record<string, [name: string, value: string, text: string]>;
  on: string;
  off: string;
};

const en: Copy = {
  sections: {
    general: ['General', 'Where your projects live, the language they speak and how the plugin looks.'],
    explorer: ['File explorer', 'Tidy the file explorer around your projects and show word counts in it.'],
    typography: ['Typography', 'The look of the manuscript page, from the font to the background color.'],
    manuscript: ['Manuscript stream', 'How the stream loads, scrolls, marks and numbers your chapters.'],
    statistics: ['Data statistics', 'How words are counted, how sessions are timed and what the analysis looks for.'],
    export: ['Export', 'Where exported files go and what they carry. The tab shows only the rows that fit the format you chose.'],
    recording: ['Screen recording', 'Record yourself writing with macOS’s own recorder or with OBS Studio.'],
    api: ['Local API', 'Let tools and programs on this computer reach your projects.'],
  },
  parts: {
    display: 'Display',
    editing: 'Editing',
    milestones: 'Word milestone',
    numbering: 'Automatic chapter number',
    sessions: 'Writing sessions',
    prose: 'Prose analysis',
    sensitive: 'Sensitive word rules',
    dialogue: 'Dialogue rules',
    highlights: 'Custom highlight rules',
    history: 'Modification history',
    whole: 'Whole manuscript',
    obs: 'OBS Studio',
  },
  settings: {
    'project-root': ['Project root folder', 'Vault root', 'Choose the folder that holds your projects, as a path relative to the vault.'],
    'interface-language': ['Interface language', 'Follow project', 'Use the current project’s language, Obsidian’s language, or one of the eight languages.'],
    'project-language': ['Default project language', 'System language', 'Set the language for new projects.'],
    'freeform-mode': ['Freeform mode', 'off', 'Hide the ten steps and their progress. Characters and scenes join the worldbuilding list.'],
    'notes-beside-dashboard': ['Open notes beside the dashboard', 'on', 'Reuse one companion pane for the notes you open.'],
    'reduce-animations': ['Reduce animations', 'off', 'Replace animations with static visuals.'],
    'hide-scrollbars': ['Hide scrollbars', 'on', 'Hide every scrollbar in Obsidian. Scrolling still works.'],
    'hide-tooltips': ['Hide tooltips', 'off', 'Hide every tooltip in Obsidian except the warning on section markers.'],
    'protect-boundaries': ['Protect managed boundaries', 'on', 'Prevent accidental edits to synchronization markers. Turning it off asks you first.'],
    'table-progress-status': ['Show progress status in tables', 'off', 'Show each note’s progress status under its name in the member tables.'],
    'table-actions-column': ['Show the actions column in tables', 'on', 'Keep each row’s actions visible beside it.'],
    'create-from-field': ['New notes from a field', 'Open its form', 'Choose whether a note created from a picker field opens its form first or is created directly.'],
    'explorer-scope': ['Enhancement scope', 'Snowflake projects', 'Apply the file explorer enhancement to Snowflake projects or to the whole vault, or turn it off.'],
    'immersive-mode': ['Immersive mode', 'off', 'Show only the project you’re working on in the file explorer.'],
    'reading-order': ['Sort manuscript notes in reading order', 'on', 'List manuscript notes in the file explorer as the manuscript orders them, not by name.'],
    'hide-prefixes': ['Hide numbering prefixes', 'on', 'Show `50_Manuscript` as Manuscript without renaming anything.'],
    'hide-plugin-files': ['Hide plugin-managed files', 'on', 'Hide the JSON files and sticky notes the plugin keeps.'],
    'hidden-files': ['Additional files to hide', 'None', 'More files to hide, one name or path per line, with `*` as a wildcard.'],
    'hide-plugin-folders': ['Hide plugin-managed folders', 'on', 'Hide the system folder and the other folders the plugin keeps.'],
    'hidden-folders': ['Additional folders to hide', 'None', 'More folders to hide, one name or path per line, with `*` as a wildcard.'],
    'note-word-counts': ['Show word counts on notes', 'on', 'Show each note’s word count, using your writing count rules.'],
    'folder-word-counts': ['Show word counts on folders', 'on', 'Show each folder’s total word count, subfolders included.'],
    'typography-scope': ['Typography scope', 'Snowflake projects', 'Apply the typography to the manuscript stream alone, to Snowflake projects, or to the whole vault.'],
    'font-family': ['Font family', 'Theme default', 'Choose the font for manuscript text. Restart Obsidian to see fonts you have just installed.'],
    'font-size': ['Font size', 'Theme default', 'Adjust the size of manuscript text.'],
    'line-height': ['Line height', 'Theme default', 'Adjust the spacing between lines of manuscript text.'],
    'content-width': ['Content width', 'Theme default', 'Set the maximum width of manuscript content.'],
    'paragraph-spacing': ['Paragraph spacing', '1 line', 'Adjust the space between paragraphs.'],
    'first-line-indent': ['First-line indent', 'None', 'Set the indent at the start of each paragraph.'],
    'text-alignment': ['Text alignment', 'Justified', 'Choose how paragraph text is aligned.'],
    'grid-lines': ['Grid lines', 'None', 'Show guide lines behind manuscript content.'],
    'hyphenation': ['Automatic hyphenation', 'off', 'Break long words at the end of a line automatically.'],
    'background-scope': ['Background scope', 'Typography scope', 'Apply the background color to the typography scope, to the Snowflake interface, or to the whole app.'],
    'background-light': ['Background in light mode', 'Theme default', 'Choose the manuscript background color in light mode.'],
    'background-dark': ['Background in dark mode', 'Theme default', 'Choose the manuscript background color in dark mode.'],
    'notes-loaded': ['Notes to keep loaded', '5', 'Keep this many manuscript notes loaded on each side of the one you are reading.'],
    'note-paths': ['Show note paths', 'on', 'Show where each manuscript note is stored, just above the note.'],
    'order-numbers': ['Show order numbers', 'off', 'Show the stored position that decides where a note comes in the reading order.'],
    'margin-contents': ['Show contents in the margin', 'on', 'Show a wheel of chapter names in the stream’s left margin, where there’s room.'],
    'typewriter-scrolling': ['Typewriter scrolling', 'on', 'Keep the line you are writing at the middle of the page.'],
    'focus-mode': ['Focus mode', 'Off', 'Fade everything except the paragraph you are writing. The solo level shows only the manuscript, in full screen.'],
    'highlight-mentions': ['Highlight mentions', 'Entities and dialogue off, the rest on', 'Mark entity names and aliases, sensitive words, dialogue, and text that matches your own rules. Each of the four has its own switch. Entities can be marked at their first mention, only where they are not yet links, or everywhere.'],
    'pair-brackets': ['Auto-pair brackets and quotes', 'on', 'Typing brackets or quotes in the manuscript closes the pair.'],
    'pair-markdown': ['Auto-pair Markdown syntax', 'on', 'Typing bold, italic or other markers in the manuscript closes the pair.'],
    'enter-paragraph': ['Enter starts a new paragraph', 'on', 'Pressing Enter puts an extra blank line between paragraphs. Pressing Shift+Enter breaks the line inside the paragraph.'],
    'word-milestones': ['Show word milestones', 'off', 'Mark the word count beside the line that reaches each interval.'],
    'milestone-mode': ['Milestone mode', 'Per chapter', 'Count across the whole manuscript, or start the count again in each note.'],
    'milestone-interval': ['Milestone interval', '500', 'The number of words between milestones.'],
    'numbering-style': ['Numbering style', 'Off', 'Number each new chapter by counting on from the one before it. Choose Chinese (第一章), Chinese with Arabic numerals (第 1 章), or English (Chapter 1), or write rules of your own as a simplified format or a regular expression.'],
    'week-start': ['Week starts on', 'Monday', 'The first day of each week in the data statistics.'],
    'date-format': ['Date format', 'YYYY/MM/DD', 'How dates are written in the data statistics.'],
    'word-count-rule': ['Word count rule', 'MS Word', 'Choose which tool the word count matches.'],
    'count-headings': ['Count headings', 'Skip the first H1 only', 'Choose whether heading lines count as writing.'],
    'timer-type': ['Focus timer type', 'Pomodoro', 'The timer a new session starts with.'],
    'idle-after': ['Idle after', '60 seconds', 'How many seconds without editing before focus turns to idle.'],
    'writing-stage': ['Writing stage', 'Draft', 'The writing stage a new session starts in.'],
    'focus-starts-session': ['Start stopwatch session when focus mode is enabled', 'on', 'Start a session automatically whenever focus mode turns on.'],
    'track-outside-sessions': ['Track writing count outside sessions', 'on', 'Record the words you write while no session is running. Time-related figures still come only from sessions.'],
    'statistics-scope': ['Statistics scope', 'Whole project', 'Choose which words the writing statistics show.'],
    'goal-project': ['Daily goal: whole project', '6000', 'Net words to write each day across the whole project. Set it to zero to turn the goal off.'],
    'goal-manuscript': ['Daily goal: only manuscript', '4000', 'Net words to write each day in the manuscript. Set it to zero to turn the goal off.'],
    'reading-words': ['Reading speed, words per minute', '250', 'How fast the prose analysis assumes you read words.'],
    'reading-cjk': ['Reading speed, CJK characters per minute', '400', 'How fast the prose analysis assumes you read CJK characters.'],
    'stopwords': ['Custom stopwords', 'None', 'Words to leave out of the frequency count, on top of the built-in lists. One per line.'],
    'sensitive-words': ['Custom sensitive words', 'None', 'Terms that entity tracking looks for and counts. One per line.'],
    'quote-styles': ['Dialogue quote styles', 'All seven on', 'Which quote marks open dialogue. The seven are “ ”, " ", „ “, « », » «, 「 」 and 『 』.'],
    'highlight-rules': ['Custom highlight rules', 'None', 'Your own rules, as literal text or regular expressions, each shown in the color and decoration you choose.'],
    'recovery-snapshots': ['Read File recovery snapshots', 'on', 'Read the versions Obsidian’s File recovery keeps.'],
    'export-folder': ['Export folder', 'Snowflake Export beside the projects', 'The folder where exported files are saved. A folder inside a project is not accepted.'],
    'export-format': ['Export format', 'Plain text (.txt)', 'Plain text (.txt), Markdown (.md), Word (.docx), PDF (.pdf) or image (.png). Plain text and Markdown contain the same plain text, with every Markdown and Obsidian mark removed. The others follow your typography. An image or PDF export opens a preview of the whole export first.'],
    'paper-size': ['Paper size', 'A4', 'The page size of Word and PDF files. Choose A4, Letter, A5 or B5.'],
    'image-height': ['Image height', 'Fit', 'The height of every image in pixels, from 1000 to 16000. A shorter note is padded to it and a longer one is split. Left empty, each note is one image as tall as its text.'],
    'page-numbers': ['Page numbers', 'on', 'Number each PDF page and each image of a split note at the bottom right, such as 3/12.'],
    'author-attribution': ['Author attribution', 'None', 'A line at the bottom left of each page or image, in PDF and image exports.'],
    'watermark': ['Watermark', 'None', 'Text tiled across each page or image, in PDF and image exports.'],
    'watermark-size': ['Watermark font size', '16 px', 'The font size of the watermark, from 8 to 96 pixels.'],
    'watermark-color': ['Watermark color', 'Black', 'The color of the watermark text.'],
    'watermark-opacity': ['Watermark opacity', '15%', 'How strongly the watermark shows, from 5% to 100%.'],
    'watermark-rotation': ['Watermark rotation', '30°', 'The angle of the watermark, from -90° to 90°.'],
    'watermark-density': ['Watermark density', '5', 'How closely the watermark repeats, from 1 to 15.'],
    'keep-indent': ['Preserve first-line indentation', 'on', 'Keep the first-line indent on paragraphs in plain text and Markdown.'],
    'keep-spacing': ['Preserve extra paragraph spacing', 'off', 'Keep blank lines between paragraphs in plain text and Markdown.'],
    'export-layout': ['Layout', 'One file', 'Export the manuscript as one file or as one file per note. Images are always per note.'],
    'number-files': ['Add numbering prefixes', 'on', 'Start each file name with the note’s place in the manuscript, such as 0001, when you export one file per note.'],
    'between-notes': ['Between notes', 'Blank line', 'What goes between notes when you export the manuscript as one file. Choose a blank line, a line of dashes, three asterisks or, in Word and PDF, a new page.'],
    'confirm-recording': ['Confirm before recording', 'on', 'Ask before each recording, with what a recording shows and costs.'],
    'recording-tool': ['Recording tool', 'macOS native on a Mac, OBS Studio elsewhere', 'The program that records the screen, either macOS’s own recorder or OBS Studio.'],
    'recordings-location': ['Save recordings to', 'In the vault', 'Keep recordings in the vault, where sync carries them too, or outside it.'],
    'outside-folder': ['Folder outside the vault', 'The system’s video folder', 'Where recordings go. Choose another folder in the system’s own dialog.'],
    'vault-folder': ['Folder in the vault', 'Snowflake Recordings beside the projects', 'The vault folder recordings go to. A folder inside a project is not accepted.'],
    'what-to-record': ['What to record', 'Obsidian only', 'Obsidian alone, the screen it is on, every screen or, with OBS, what OBS shows.'],
    'obs-port': ['Port', '4455', 'The port of OBS’s WebSocket server.'],
    'obs-password': ['Password', 'None', 'The secret that holds OBS’s server password.'],
    'video-quality': ['Video quality', '1080p', 'With OBS, record at Native, 2K, 1080p or 720p, or keep OBS’s own size.'],
    'api-enable': ['Enable local API', 'off', 'Let programs on this computer call the local API, at the port below.'],
    'api-port': ['Port', '27125', 'The port the local API answers on.'],
    'api-access': ['Access', 'Read only', 'How far a caller may go. Choose read only, read and write, or read, write and delete.'],
    'api-token': ['Access token', 'None', 'The token a caller sends. Copy it, or make a new one.'],
    'api-bridge': ['Command line bridge', 'off', 'Answer the same calls through Obsidian’s own command line.'],
  },
  on: 'On',
  off: 'Off',
};

const zh: Copy = {
  sections: {
    general: ['通用', '项目放在哪里，用什么语言，插件以什么样子出现。'],
    explorer: ['文件列表', '整理项目周围的文件列表，并在其中显示字数。'],
    typography: ['排版', '正文页面的样子，从字体一直到背景颜色。'],
    manuscript: ['正文流', '正文流怎样载入、滚动、标记和编号你的章节。'],
    statistics: ['数据统计', '字数怎样统计，时段怎样计时，分析时留意哪些内容。'],
    export: ['导出', '导出的文件放在哪里，带上哪些内容。设置页只显示适用于所选格式的选项。'],
    recording: ['屏幕录制', '用 macOS 自带的录屏工具或 OBS Studio 录下写作的过程。'],
    api: ['本地接口', '让本机上的工具和程序读写你的项目。'],
  },
  parts: {
    display: '显示',
    editing: '编辑',
    milestones: '字数里程碑',
    numbering: '自动章节编号',
    sessions: '写作时段',
    prose: '正文分析',
    sensitive: '敏感词规则',
    dialogue: '对话规则',
    highlights: '自定义高亮规则',
    history: '修改历史',
    whole: '整部正文',
    obs: 'OBS Studio',
  },
  settings: {
    'project-root': ['项目根目录', '仓库根目录', '选择存放项目的父文件夹，路径相对于仓库。'],
    'interface-language': ['界面语言', '跟随项目', '跟随当前项目或 Obsidian，也可以固定为八种语言之一。'],
    'project-language': ['默认项目语言', '系统语言', '新建项目时，模板使用哪种语言。'],
    'freeform-mode': ['自由模式', 'off', '隐藏十个步骤和进度。角色和场景会并入世界观列表。'],
    'notes-beside-dashboard': ['在工作台旁打开笔记', 'on', '长篇笔记都在工作台旁的同一个固定分栏里打开。'],
    'reduce-animations': ['减少动画', 'off', '用静态的视觉效果代替动画。'],
    'hide-scrollbars': ['隐藏滚动条', 'on', '隐藏 Obsidian 里的所有滚动条，滚动不受影响。'],
    'hide-tooltips': ['隐藏工具提示', 'off', '隐藏 Obsidian 里的所有工具提示，区段标记上的警告除外。'],
    'protect-boundaries': ['保护托管区段边界', 'on', '防止同步标记被意外修改。关闭前会先请你确认。'],
    'table-progress-status': ['在表格中显示进度状态', 'off', '在成员表格中，把每条笔记的进度状态显示在名称下方。'],
    'table-actions-column': ['在表格中显示操作列', 'on', '每一行的操作按钮都始终显示。'],
    'create-from-field': ['从字段新建笔记', '打开它的表单', '从字段新建笔记时，选择先打开表单还是直接创建。'],
    'explorer-scope': ['增强范围', '雪花项目', '文件列表增强应用于雪花项目或整个仓库，也可以关闭。'],
    'immersive-mode': ['沉浸模式', 'off', '文件列表里只显示你正在写的项目。'],
    'reading-order': ['按阅读顺序排列正文笔记', 'on', '文件列表里按正文中的顺序列出正文笔记，而不是按名称。'],
    'hide-prefixes': ['隐藏编号前缀', 'on', '把 `50_正文` 显示为 正文，不会重命名任何东西。'],
    'hide-plugin-files': ['隐藏插件管理的文件', 'on', '隐藏插件存放的 JSON 文件和便签。'],
    'hidden-files': ['额外隐藏的文件', '无', '还要隐藏的文件，每行一个名称或路径，`*` 为通配符。'],
    'hide-plugin-folders': ['隐藏插件管理的文件夹', 'on', '隐藏系统文件夹和插件存放的其他文件夹。'],
    'hidden-folders': ['额外隐藏的文件夹', '无', '还要隐藏的文件夹，每行一个名称或路径，`*` 为通配符。'],
    'note-word-counts': ['在笔记上显示字数', 'on', '按你的字数规则显示每篇笔记的字数。'],
    'folder-word-counts': ['在文件夹上显示字数', 'on', '显示每个文件夹的总字数，包括子文件夹。'],
    'typography-scope': ['排版范围', '雪花项目', '排版只用于正文流，或者也用于雪花项目或整个仓库。'],
    'font-family': ['字体', '跟随主题', '选择正文使用的字体。新装的字体要重启 Obsidian 后才能看到。'],
    'font-size': ['字号', '跟随主题', '调整正文文字的大小。'],
    'line-height': ['行高', '跟随主题', '调整正文行与行之间的间距。'],
    'content-width': ['正文宽度', '跟随主题', '设置正文内容的最大宽度。'],
    'paragraph-spacing': ['段间距', '1 行', '调整段落之间的间距。'],
    'first-line-indent': ['首行缩进', '无', '设置每段开头的缩进。'],
    'text-alignment': ['文本对齐', '两端对齐', '选择段落文字的对齐方式。'],
    'grid-lines': ['网格线', '无', '在正文内容后面显示辅助线。'],
    'hyphenation': ['自动连字符', 'off', '在行末自动断开长单词。'],
    'background-scope': ['背景范围', '排版范围', '背景颜色用于排版范围，或者用于雪花界面或整个 Obsidian。'],
    'background-light': ['浅色模式背景', '跟随主题', '选择浅色模式下正文的背景颜色。'],
    'background-dark': ['深色模式背景', '跟随主题', '选择深色模式下正文的背景颜色。'],
    'notes-loaded': ['保持载入的笔记数', '5', '在你正在读的笔记前后，各保持载入这么多篇正文笔记。'],
    'note-paths': ['显示笔记路径', 'on', '在正文笔记上方显示它的存放位置。'],
    'order-numbers': ['显示顺序编号', 'off', '显示笔记记下的编号，这个编号决定它在正文中的阅读位置。'],
    'margin-contents': ['在页边显示目录', 'on', '正文流左侧页边有空间时，在那里显示章节名滚轮。'],
    'typewriter-scrolling': ['打字机滚动', 'on', '让正在写的一行保持在页面中部。'],
    'focus-mode': ['专注模式', '关', '淡化正在写的段落以外的一切。选「仅正文」这一档时，全屏只显示正文。'],
    'highlight-mentions': ['高亮提及', '实体与对话关闭，其余开启', '标出实体的名称和别名、敏感词、对话，以及你自己的规则。四者各有一个开关。实体还可以只标首次提及，或只标还没写成链接的提及，也可以全部标出。'],
    'pair-brackets': ['自动配对括号与引号', 'on', '在正文中输入括号或引号时，自动补全另一半。'],
    'pair-markdown': ['自动配对 Markdown 语法', 'on', '在正文中输入加粗、斜体等标记时，自动补全另一半。'],
    'enter-paragraph': ['回车开始新段落', 'on', '按回车会在段落之间多留一个空行。按 Shift+回车则在段内换行。'],
    'word-milestones': ['显示字数里程碑', 'off', '字数每达到一个间隔，就在那一行旁边标出字数。'],
    'milestone-mode': ['里程碑模式', '按章节', '在整部正文中连续累计，或者每篇笔记重新计数。'],
    'milestone-interval': ['里程碑间隔', '500', '相邻两个里程碑之间的字数。'],
    'numbering-style': ['编号样式', '关闭', '新章节接着前一章的编号往下编。可选中文（第一章）、中文加阿拉伯数字（第 1 章）或英文（Chapter 1）。也可以用简化格式或正则表达式写自定义规则。'],
    'week-start': ['每周起始日', '周一', '数据统计中每周从哪一天开始。'],
    'date-format': ['日期格式', 'YYYY/MM/DD', '数据统计中日期的书写格式。'],
    'word-count-rule': ['字数统计规则', '微软 Word', '按哪一种工具的规则统计字数。'],
    'count-headings': ['标题计入字数', '仅忽略第一个一级标题', '标题行算不算进写作字数。'],
    'timer-type': ['专注计时方式', '番茄钟', '新时段默认使用哪种计时方式。'],
    'idle-after': ['多久算摸鱼', '60 秒', '多少秒没有编辑，专注就转为摸鱼。'],
    'writing-stage': ['写作阶段', '初稿', '新时段默认处于哪个写作阶段。'],
    'focus-starts-session': ['开启专注模式时开始正计时时段', 'on', '进入专注模式时，自动开始一个时段。'],
    'track-outside-sessions': ['在写作时段之外记录字数', 'on', '没开写作时段时写下的字数，也照样记录。和时间有关的统计仍然只来自写作时段。'],
    'statistics-scope': ['数据统计范围', '整个项目', '写作统计显示哪一部分的字数。'],
    'goal-project': ['每日目标：整个项目', '6000', '整个项目每天要净增多少字。设为 0 就关闭这个目标。'],
    'goal-manuscript': ['每日目标：仅正文', '4000', '正文每天要净增多少字。设为 0 就关闭这个目标。'],
    'reading-words': ['阅读速度（词/分钟）', '250', '正文分析估算阅读时间时，按每分钟读多少个词来算。'],
    'reading-cjk': ['阅读速度（字/分钟）', '400', '正文分析估算阅读时间时，按每分钟读多少个中日韩文字来算。'],
    'stopwords': ['自定义停用词', '无', '内置词表之外，词频统计还要排除的词。每行一个。'],
    'sensitive-words': ['自定义敏感词', '无', '实体追踪要留意并统计的词。每行一个。'],
    'quote-styles': ['对话引号样式', '七种全部开启', '哪些引号算作一段对话的开头。共有七种，分别是“ ”、" "、„ “、« »、» «、「 」和『 』。'],
    'highlight-rules': ['自定义高亮规则', '无', '你自己定的规则，用文本或正则表达式来写，颜色和装饰都由你选。'],
    'recovery-snapshots': ['读取文件恢复快照', 'on', '读取 Obsidian 文件恢复保留的笔记版本。'],
    'export-folder': ['导出文件夹', '项目旁的 Snowflake Export', '导出文件存放的文件夹。不能设为项目内部的文件夹。'],
    'export-format': ['导出格式', '纯文本（.txt）', '纯文本（.txt）、Markdown（.md）、Word（.docx）、PDF（.pdf）或图片（.png）。纯文本和 Markdown 内容相同，所有 Markdown 和 Obsidian 标记都会被去掉。其余格式遵循排版设置。导出图片或 PDF 前会先打开预览，显示全部导出内容。'],
    'paper-size': ['纸张大小', 'A4', 'Word 和 PDF 文件的页面大小。可选 A4、Letter、A5 或 B5。'],
    'image-height': ['图片高度', '自适应', '每张图片的高度，单位为像素，可设为 1000 到 16000。笔记不足这个高度就留白，超过就拆分成多张。留空时，每篇笔记是一张图片，高度随文字而定。'],
    'page-numbers': ['页码', 'on', '在 PDF 每页和拆分后每张图片的右下角显示页码，例如 3/12。'],
    'author-attribution': ['作者署名', '无', '导出 PDF 和图片时，显示在每页或每张图片左下角的一行文字。'],
    'watermark': ['水印', '无', '导出 PDF 和图片时，平铺在每页或每张图片上的文字。'],
    'watermark-size': ['水印字号', '16 px', '水印文字的字号，8 到 96 像素。'],
    'watermark-color': ['水印颜色', '黑色', '水印文字的颜色。'],
    'watermark-opacity': ['水印不透明度', '15%', '水印的不透明度，5% 到 100%。'],
    'watermark-rotation': ['水印旋转角度', '30°', '水印的旋转角度，-90° 到 90°。'],
    'watermark-density': ['水印密度', '5', '水印重复排布的疏密程度，1 到 15。'],
    'keep-indent': ['保留首行缩进', 'on', '导出纯文本和 Markdown 时，保留段落的首行缩进。'],
    'keep-spacing': ['保留段落间空行', 'off', '导出纯文本和 Markdown 时，保留段落之间的空行。'],
    'export-layout': ['布局', '一个文件', '把正文导出为一个文件，或者每篇笔记各导出一个文件。图片总是按笔记导出。'],
    'number-files': ['添加编号前缀', 'on', '每篇笔记各导出一个文件时，按阅读顺序在每个文件名前加上编号，例如 0001。'],
    'between-notes': ['笔记之间', '空行', '导出为一个文件时，笔记之间用什么分隔。可选空行、一行短横线或三个星号，Word 和 PDF 还可以另起一页。'],
    'confirm-recording': ['录制前确认', 'on', '每次开始录制前，先用对话框说明录屏的用途与风险。'],
    'recording-tool': ['录制工具', 'Mac 上为 macOS 原生，其他系统为 OBS Studio', '录屏用的程序，可以选 macOS 自带的录屏工具或 OBS Studio。'],
    'recordings-location': ['录屏保存位置', '仓库之内', '把录屏保存在仓库里，同步也会带上它们，或者保存在仓库之外。'],
    'outside-folder': ['仓库之外的文件夹', '系统的视频文件夹', '录屏存放的位置。可以在系统的文件夹对话框里另选一个。'],
    'vault-folder': ['仓库里的文件夹', '项目旁的 Snowflake Recordings', '录屏存放的仓库文件夹。不能设为项目内部的文件夹。'],
    'what-to-record': ['录制内容', '仅 Obsidian', '仅 Obsidian、Obsidian 所在的屏幕、所有屏幕，使用 OBS 时还可以按 OBS Studio 中的设置。'],
    'obs-port': ['端口', '4455', 'OBS 的 WebSocket 服务器端口。'],
    'obs-password': ['密码', '无', '保存 OBS 服务器密码的密钥。'],
    'video-quality': ['视频质量', '1080p', '使用 OBS 时，可选原生、2K、1080p 或 720p，或者沿用 OBS 自己的尺寸。'],
    'api-enable': ['启用本地接口', 'off', '让本机上的程序在下方端口调用本地接口。'],
    'api-port': ['端口', '27125', '本地接口应答所用的端口。'],
    'api-access': ['访问权限', '只读', '调用方可以做到哪一步。可选只读、读写，或读写和删除。'],
    'api-token': ['访问令牌', '无', '调用方出示的令牌。可以复制，也可以生成新的。'],
    'api-bridge': ['命令行桥接', 'off', '通过 Obsidian 自带的命令行应答同样的调用。'],
  },
  on: '开启',
  off: '关闭',
};

const copy: Record<Lang, Copy> = { en, zh };

/** The settings of one language, in the tab's sections and order. */
export function settingSections(lang: Lang): SettingSection[] {
  const c = copy[lang];
  return layout.map(([key, parts]) => {
    const [id, where] = key.split(':');
    return {
      id,
      title: c.sections[id][0],
      text: c.sections[id][1],
      desktop: where === 'desktop' || undefined,
      parts: parts.map(([part, entries]) => ({
        title: part ? c.parts[part] : undefined,
        settings: entries.map((entry) => {
          const [setting, only] = entry.split(':');
          const [name, value, text] = c.settings[setting];
          const isSwitch = value === 'on' || value === 'off';
          return {
            id: setting,
            name,
            value: isSwitch ? c[value] : value,
            switch: isSwitch ? (value as 'on' | 'off') : undefined,
            text,
            desktop: only === 'desktop' || undefined,
          };
        }),
      })),
    };
  });
}

/** Every setting's name, in both languages, for the sync script. */
export const settingNames = { en: en.settings, zh: zh.settings };

export const settingCount = layout.reduce((n, [, parts]) => n + parts.reduce((m, [, entries]) => m + entries.length, 0), 0);
