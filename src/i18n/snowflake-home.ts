/**
 * Copy for the product site's home page, in both languages. Phrases in
 * *asterisks* are emphasised (see src/components/snowflake/Emph.astro).
 */
import type { Lang } from './snowflake';

interface Band {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  bullets: string[];
  /** A feature page slug. */
  page: string;
  media?: string;
  alt: string;
  art?: string;
  tint: 'peach' | 'heather' | 'cactus' | 'oat' | 'sky';
}

const en = {
  title: undefined,
  description:
    'Snowflake Method is a free Obsidian plugin for planning and writing a novel with the ten-step Snowflake Method, in eight languages, on desktop and mobile.',
  hero: {
    pill: 'Obsidian plugin · free & open source',
    title: 'Grow a novel\n*from one sentence*',
    lead: 'Snowflake Method turns Obsidian into a writing room for fiction. Start from a single line, grow it in ten steps into characters, scenes and worlds, lay the story out on boards and timelines, then draft it as one continuous manuscript.',
    badges: ['Eight languages', 'Windows, macOS, Linux, iOS and Android', 'Local-first, no account'],
  },
  pains: {
    title: 'Sound *familiar*?',
    chips: [
      'A great premise, but no plot',
      'Characters in one app, scenes in another',
      'Forty files called “chapter final v2”',
      'A subplot you forgot to pay off',
      'The middle sags and you can’t see why',
      'Lost count of this week’s words',
    ],
    answer:
      'Every novelist meets these sooner or later. Snowflake Method gives the story a shape before you draft, and keeps that shape in view while you write.',
  },
  method: {
    eyebrow: 'The idea',
    title: 'Big stories *start small*',
    text: [
      'Randy Ingermanson’s Snowflake Method is named after the Koch snowflake, a fractal that starts as a triangle and grows by adding smaller triangles to every side.',
      'You begin with a one-sentence summary, then expand plot, characters and scenes through ten steps you can always revise, until the story is ready to draft. It organises creativity rather than imposing rules, so keep what helps and skip what doesn’t.',
    ],
    link: 'Read Randy’s original article',
    book: 'Get his book on Amazon',
    figure: 'Four stages of a Koch snowflake: a triangle, then ever finer points on every side',
    caption: 'Each pass adds detail to every side of the story.',
  },
  steps: {
    eyebrow: 'The workflow',
    title: 'Ten steps, *one dashboard*',
    text: 'A guided dashboard walks you through all ten steps. Earlier answers stay in view as you expand them, progress is yours to mark, and nothing ever stops you from moving on.',
    label: 'The ten steps',
    more: 'See every step',
    items: [
      ['One-sentence summary', 'Name your target readers and sum up the story in one sentence.'],
      ['One-paragraph summary', 'Expand that sentence into a short structure and a description.'],
      ['Major character sheet', 'Note each major character’s storyline, motivation and conflict.'],
      ['Plot synopsis', 'Turn the one-paragraph summary into a fuller, connected plot.'],
      ['Character synopsis', 'Retell the story from each character’s point of view.'],
      ['Long synopsis', 'Develop each plot paragraph into a full page.'],
      ['Character profiles', 'Keep detailed, reusable profiles for every character in the novel.'],
      ['Scene list', 'List the scenes in order, each with a viewpoint and a conflict.'],
      ['Scene planning', 'Optional: plan each scene’s conflict, turns, beats and details.'],
      ['Write your novel!', 'Start drafting with a complete plan, and revise any step later.'],
    ] as [string, string][],
  },
  bands: [
    {
      id: 'structure',
      eyebrow: 'Story structure',
      title: 'See the whole story *at once*',
      text: 'Every scene you planned becomes a card. Reorder them on a corkboard, place them on timelines and beat sheets, sketch on a freeform canvas, and watch relationships change over story time.',
      bullets: [
        'Corkboard, timeline, beat sheet and more',
        'Six beat-sheet templates, or your own',
        'Export any view as an Obsidian Canvas',
      ],
      page: 'story-structure',
      art: 'corkboard',
      alt: '',
      tint: 'heather',
    },
    {
      id: 'manuscript',
      eyebrow: 'Manuscript stream',
      title: 'Write the whole book *on one page*',
      text: 'Each chapter is its own note, yet the manuscript stream reads as one continuous page, like Scrivener’s Scrivenings mode. It stays quick with a thousand chapters and more.',
      bullets: [
        'Typewriter scrolling, focus mode and your own typography',
        'Search and replace across the whole manuscript',
        'Word milestones, chapter numbers and export to Word, PDF or images',
      ],
      page: 'manuscript',
      art: 'typewriter',
      alt: '',
      tint: 'oat',
    },
    {
      id: 'world',
      eyebrow: 'Worldbuilding',
      title: 'Worlds with *their own rules*',
      text: 'Times, locations and items sit beside characters and scenes, and you can add kinds of your own: factions, languages, technologies. Each kind keeps its own categories, statuses and relationships.',
      bullets: [
        'Custom fields, with reusable templates for every kind',
        'A picture gallery on every note',
        'Relationships stored as plain, linked Markdown',
      ],
      page: 'worldbuilding',
      art: 'map',
      alt: '',
      tint: 'cactus',
    },
    {
      id: 'tasks',
      eyebrow: 'Task management',
      title: 'Plant it now, *pay it off* later',
      text: 'A Kanban board gathers your own tasks with the ones your writing creates: open foreshadowing, revisions waiting for a decision, writing goals and sticky notes to review.',
      bullets: [
        'Foreshadowing threads from plant to payoff, marked in the text',
        'Revisions proposed in the margin, applied only when you accept',
        'Sticky notes on the dashboard, in a sidebar or floating',
      ],
      page: 'tasks',
      art: 'kanban',
      alt: '',
      tint: 'sky',
    },
    {
      id: 'stats',
      eyebrow: 'Data statistics',
      title: 'Know your *writing habits*',
      text: 'Writing sessions with goals and a Pomodoro timer, a year-long heatmap, prose analysis and entity tracking show where your words and hours go.',
      bullets: [
        'Daily, weekly and monthly goals with a 30-day trend',
        'Reading time, dialogue share and most-used words',
        'Every mention of every character, place and thing',
      ],
      page: 'statistics',
      art: 'chart',
      alt: '',
      tint: 'peach',
    },
  ] as Band[],
  more: {
    title: 'And *everything else* a long project needs',
    cards: [
      {
        art: 'camera',
        tint: 'heather',
        title: 'Screen recording',
        text: 'Record your screen while you write, with the macOS recorder or OBS, as proof the words are yours.',
        href: 'features/screen-recording/',
      },
      {
        art: 'books',
        tint: 'cactus',
        title: 'Import and series',
        text: 'Reuse the design of another project, and keep the books of a series in step.',
        href: 'features/import-and-series/',
      },
      {
        art: 'plug',
        tint: 'oat',
        title: 'Local API',
        text: 'Let tools and programs on your computer read and write your projects, only as far as you allow.',
        href: 'resources/local-api/',
      },
    ],
    facts: [
      { icon: 'phone', title: 'Phones and tablets', text: 'iOS and Android, with a menu wherever the desktop asks you to drag.' },
      { icon: 'shield', title: 'Safe repairs', text: 'Damaged structure is found and repaired, and your prose is never touched.' },
      { icon: 'history', title: 'Modification history', text: 'Every day’s versions, sessions and changes, without storing your text twice.' },
    ],
  },
  languages: {
    title: 'Plan in *your own language*',
    text: 'The interface and each project choose their language separately, and a project’s language also names its folders and files.',
  },
  privacy: {
    title: 'Your words *never leave* your vault',
    points: [
      'Works offline, with no account',
      'No AI service, telemetry or analytics',
      'Plain Markdown that opens anywhere',
      'Updates never rewrite your notes',
    ],
  },
  install: {
    eyebrow: 'Get started',
    title: 'Install it *in a minute*',
    requirements: 'Needs Obsidian {version} or later, on Windows, macOS, Linux, iOS or Android.',
    recommended: 'Recommended',
    routes: [
      {
        title: 'Community plugins',
        steps: [
          'Open **Settings → Community plugins** in Obsidian and choose **Browse**.',
          'Search for **Snowflake Method**.',
          'Choose **Install**, then **Enable**.',
        ],
      },
      {
        title: 'BRAT (beta builds)',
        steps: [
          'Install [BRAT]({brat}) from Community plugins.',
          'Choose **Add beta plugin** and enter:<br>`{bratRepo}`',
          'Enable **Snowflake Method**.',
        ],
      },
      {
        title: 'Manual',
        steps: [
          'Download `main.js`, `manifest.json` and `styles.css` from the [latest release]({latest}).',
          'Put them in this folder of your vault:<br>`.obsidian/plugins/snowflake-method/`',
          'Reload Obsidian and enable the plugin.',
        ],
      },
    ],
    directory: 'View in the plugin directory',
  },
  faq: {
    title: 'Questions, *answered*',
    items: [
      [
        'Is this plugin free?',
        'Yes. Snowflake Method is free and open source under the MIT licence. If this plugin helps your writing, you can support it on GitHub Sponsors, Buy Me a Coffee or Ko-fi.',
      ],
      [
        'Does this plugin need the internet or an AI service?',
        'No. Everything runs inside Obsidian on your device. The plugin makes no network requests, sends no telemetry and uses no AI service.',
      ],
      [
        'Can I use this plugin on my phone or tablet?',
        'Yes, on iOS and Android. Tablets get the desktop layout with finger-sized controls, and phones a layout of their own. The visual workspace needs a tablet or a computer, and screen recording and the Local API work on desktop only.',
      ],
      [
        'What happens to my notes if I turn the plugin off?',
        'Nothing. They are ordinary Markdown notes in your vault, still readable, linkable and editable in Obsidian or any other editor.',
      ],
      [
        'Do I have to follow all ten steps?',
        'No. Hints never block you and every step can be revisited. Freeform mode puts the steps aside, so you can work straight from characters, scenes and worldbuilding.',
      ],
      [
        'Is this plugin affiliated with Randy Ingermanson?',
        'No. This plugin is an independent community project, though Randy Ingermanson has kindly allowed it to use the Snowflake Method name. His book [*How to Write a Novel Using the Snowflake Method*](https://www.amazon.com/dp/1500574058) explains the method in full.',
      ],
    ] as [string, string][],
  },
  thanks: {
    eyebrow: 'Community',
    title: 'Made better *together*',
    text: 'Snowflake Method is free and open source. It grows thanks to the writers who use it, the people who support it, and the projects it learned from.',
    supportersTitle: 'Supporters',
    supportersText: 'Thank you to everyone who keeps the plugin going, one coffee at a time.',
    via: 'on',
    support: 'Support the plugin',
    feedbackTitle: 'Feedback',
    feedbackText: 'Found a bug, or missing something for your story? Tell us, in English or Chinese.',
    thanksTitle: 'Thanks',
    thanksText: 'To Randy Ingermanson for the Snowflake Method, and to the Obsidian plugins that inspired parts of this one:',
    builtWith: 'Built with',
  },
  explore: {
    title: 'Keep *exploring*',
  },
};

type HomeCopy = typeof en;

const zh: HomeCopy = {
  title: undefined,
  description:
    '雪花写作法是一款免费的 Obsidian 插件，用十步雪花写作法构思并写完一部小说。支持八种语言，电脑、手机和平板都能用。',
  hero: {
    pill: 'Obsidian 插件 · 免费开源',
    title: '一部小说，\n*从一句话*长成',
    lead: '雪花写作法把 Obsidian 变成一间小说工作室。从一句话出发，经过十个引导步骤扩展出角色、场景与世界观，在看板和时间线上排布故事，再把它写成一部连续的正文。',
    badges: ['八种语言', 'Windows、macOS、Linux、iOS 与 Android', '本地优先，无需账号'],
  },
  pains: {
    title: '这些场景，*是否眼熟*？',
    chips: [
      '有了好点子，却没有情节',
      '角色一个软件，场景另一个',
      '四十个「第一章终稿 v2」',
      '埋下的支线忘了回收',
      '中段拖沓，却找不到原因',
      '这周写了多少字？记不清了',
    ],
    answer: '每个写小说的人都会遇到。雪花写作法让故事在动笔前就有了骨架，并在写作时始终让你看得见它。',
  },
  method: {
    eyebrow: '方法',
    title: '大故事，*由小故事长成*',
    text: [
      '兰迪·英格曼森的雪花写作法，名字来自科赫雪花。这是一种分形，从一个等边三角形开始，在每条边上反复加上更小的三角形，一层层生长。',
      '先用一句话抓住故事的全貌，再通过十个可以反复修订的步骤，一层层扩展情节、角色与场景，直到可以动笔写初稿。它帮助你整理创意，并不强加必须照搬的规则，保留有用的部分，跳过不合适的部分。',
    ],
    link: '阅读兰迪的原文（英文）',
    book: '在微信读书阅读中文版',
    figure: '科赫雪花的四个阶段：一个三角形，每条边上长出越来越细的尖角',
    caption: '每一轮，都为故事的每一面添上细节。',
  },
  steps: {
    eyebrow: '流程',
    title: '十个步骤，*一个工作台*',
    text: '引导式工作台带你走完十个步骤。扩展时，前面的内容始终就在眼前。进度由你自己标记，也没有任何校验会拦住你往下走。',
    label: '十个步骤',
    more: '查看每一步',
    items: [
      ['一句话概述', '确定目标读者，用一句话概括整个故事。'],
      ['一段式梗概', '把核心构思扩展成紧凑的故事结构，还可以补充小说简介。'],
      ['主要角色表', '记录主要角色的故事线、动机、冲突与成长。'],
      ['情节大纲', '把一段式梗概扩展成更完整、更连贯的故事情节。'],
      ['人物大纲', '从每位角色的视角重新讲述故事。'],
      ['长篇大纲', '把每个情节段落扩展成完整一页的内容。'],
      ['角色档案', '为小说里的每个人物维护一份详细、可复用的完整档案。'],
      ['场景列表', '排好故事的场景，并为每个场景关联视点人物与核心冲突。'],
      ['场景规划', '可选：进一步设计冲突、转折、节奏与令人难忘的场景细节。'],
      ['开始创作吧！', '带着完整的计划开始写初稿，前面的步骤也随时可以回去修改。'],
    ],
  },
  bands: [
    {
      id: 'structure',
      eyebrow: '故事结构',
      title: '把整个故事*尽收眼底*',
      text: '规划好的每个场景都是一张卡片。在卡片看板上调整次序，放上时间线和节拍表，在自由画布上随手勾画，还能看着关系随故事时间而变化。',
      bullets: ['卡片看板、时间线、节拍表、自由画布与关系图', '六套节拍表模板，从「救猫咪」到起承转合', '任意视图都能导出为 Obsidian 白板'],
      page: 'story-structure',
      art: 'corkboard',
      alt: '',
      tint: 'heather',
    },
    {
      id: 'manuscript',
      eyebrow: '正文流',
      title: '整本书，*写在一页上*',
      text: '每一章都是独立的笔记，正文流却把它们连成连续的一页来读写，就像 Scrivener 的 Scrivenings 模式。上千章的长篇也依然流畅。',
      bullets: ['打字机滚动、专注模式与自定义排版', '在整部正文里查找和替换', '字数里程碑、自动章节编号，还能导出 Word、PDF 和图片'],
      page: 'manuscript',
      art: 'typewriter',
      alt: '',
      tint: 'oat',
    },
    {
      id: 'world',
      eyebrow: '世界观',
      title: '世界，*自有其规则*',
      text: '时间、地点与物品和角色、场景并列，你还可以自建种类，比如门派、语言或某项技术。每个种类都有自己的类别、状态与关系。',
      bullets: ['自定义字段，每个种类都能存模板', '每篇笔记都能带一个图库', '关系以普通的、带链接的 Markdown 保存'],
      page: 'worldbuilding',
      art: 'map',
      alt: '',
      tint: 'cactus',
    },
    {
      id: 'tasks',
      eyebrow: '任务管理',
      title: '今天埋下伏笔，*明天回收*',
      text: '任务看板把你自己写下的任务，和写作中自然产生的任务放在一起：未回收的伏笔、等你决定的修订、写作目标，以及待复看的便签。',
      bullets: ['伏笔从埋设到回收，在正文中逐处标出', '修订建议写在页边，接受后才改动正文', '便签可放在工作台、侧栏，或悬浮在上方'],
      page: 'tasks',
      art: 'kanban',
      alt: '',
      tint: 'sky',
    },
    {
      id: 'stats',
      eyebrow: '数据统计',
      title: '看清*自己的写作习惯*',
      text: '带目标和番茄钟的写作时段、全年热力图、正文分析与实体追踪，告诉你字数和时间都花在了哪里。',
      bullets: ['每日、每周、每月目标，以及 30 天趋势', '阅读时间、对话占比与高频词，中文也能分词', '每个角色、地点与物品的每一次提及'],
      page: 'statistics',
      art: 'chart',
      alt: '',
      tint: 'peach',
    },
  ],
  more: {
    title: '长篇写作需要的，*一应俱全*',
    cards: [
      {
        art: 'camera',
        tint: 'heather',
        title: '屏幕录制',
        text: '写作时使用 macOS 录屏工具或 OBS 录制屏幕，留下文字出自你手的证明。',
        href: 'features/screen-recording/',
      },
      {
        art: 'books',
        tint: 'cactus',
        title: '导入与系列',
        text: '从另一个项目导入故事设计，让同一系列的几册书保持一致。',
        href: 'features/import-and-series/',
      },
      {
        art: 'plug',
        tint: 'oat',
        title: '本地接口',
        text: '让电脑上的工具和程序读写你的项目，权限由你决定。',
        href: 'resources/local-api/',
      },
    ],
    facts: [
      { icon: 'phone', title: '手机和平板', text: '支持 iOS 与 Android，凡是需要拖动的操作都可以通过菜单完成。' },
      { icon: 'shield', title: '安全修复', text: '发现并修复受损的项目结构，修复过程不会改动你的正文。' },
      { icon: 'history', title: '修改历史', text: '按日期回看版本、写作时段与改动，不会把正文重复保存一份。' },
    ],
  },
  languages: {
    title: '用*你的语言*构思',
    text: '界面语言与每个项目的语言可以分别选择，项目的语言还决定了它的文件夹和文件名。',
  },
  privacy: {
    title: '你写下的每个字，*都不离开仓库*',
    points: ['无需账号、订阅或网络连接', '没有 AI 服务、遥测或数据分析', '普通 Markdown 笔记，不依赖插件', '更新从不擅自改写你的笔记'],
  },
  install: {
    eyebrow: '开始使用',
    title: '*一分钟*装好',
    requirements: '需要 Obsidian {version} 或更高版本，Windows、macOS、Linux、iOS 与 Android 系统都可以使用。',
    recommended: '推荐',
    routes: [
      {
        title: '社区插件市场',
        steps: ['在 Obsidian 中打开 **设置 → 第三方插件**，然后选择 **浏览**。', '搜索 **Snowflake Method**。', '选择 **安装**，然后启用插件。'],
      },
      {
        title: 'BRAT（测试版）',
        steps: ['从社区插件市场安装 [BRAT]({brat})。', '选择 **Add beta plugin**，输入仓库地址：<br>`{bratRepo}`', '在 **第三方插件** 中启用 **Snowflake Method（雪花写作法）**。'],
      },
      {
        title: '手动安装',
        steps: [
          '下载 `main.js`、`manifest.json` 和 `styles.css` 这三个文件，可以在[最新版本]({latest})的页面找到。',
          '把它们放进仓库里的这个文件夹：<br>`.obsidian/plugins/snowflake-method/`',
          '重新启动 Obsidian，再到 **第三方插件** 里启用雪花写作法。',
        ],
      },
    ],
    directory: '在插件目录中查看',
  },
  faq: {
    title: '常见*问题*',
    items: [
      ['这个插件免费吗？', '免费。雪花写作法以 MIT 许可证开源。如果这个插件对你的写作有帮助，欢迎通过 GitHub Sponsors、Buy Me a Coffee 或 Ko-fi 支持作者。'],
      ['这个插件需要联网或 AI 服务吗？', '不需要。一切都在你设备上的 Obsidian 里运行。插件不发起任何网络请求，没有遥测，也不使用任何 AI 服务。'],
      [
        '在国内下载和安装会有问题吗？',
        'Obsidian 本体和插件在国内都可以直接下载，只是速度可能慢一点。如果安装出错，大多是网络问题，卸载后重新安装几次就好。',
      ],
      [
        '这个插件能在手机或平板上使用吗？',
        '可以，支持 iOS 与 Android。平板沿用电脑的界面，控件更大，方便手指点按，手机则有专门的界面。可视化工作区需要平板或电脑，屏幕录制和本地接口只能在电脑上使用。',
      ],
      [
        '华为设备（鸿蒙系统）怎么安装？',
        '鸿蒙系统应用市场里的 Obsidian 版本不够新。可以先在 [Obsidian 官网](https://obsidian.md/download)下载安卓 APK，再在卓易通或出境易里安装。',
      ],
      ['停用插件后，我的笔记会怎样？', '不会有任何影响。笔记都是仓库里普通的 Markdown 文件，在 Obsidian 或其他编辑器里都能照常阅读、链接和编辑。'],
      ['必须走完十个步骤吗？', '不必。提示从不阻止你往下走，任何步骤都能回头修改。自由模式可以把十个步骤放到一边，直接从角色、场景与世界观入手。'],
      [
        '这个插件和兰迪·英格曼森有关系吗？',
        '没有关系。这个插件是独立的社区项目，不过兰迪·英格曼森已经授权使用「雪花写作法」这个名字。作者在[《雪花写作法：10步写出一篇好小说》](https://weread.qq.com/web/bookDetail/80f32130813ab71c2g01812a)这本书里，对这套方法进行了全面的讲解。',
      ],
    ],
  },
  thanks: {
    eyebrow: '社区',
    title: '一起把它*变得更好*',
    text: '雪花写作法免费开源。它能一路成长，离不开使用它的写作者、支持它的人，以及它借鉴过的项目。',
    supportersTitle: '支持者',
    supportersText: '感谢每一位让插件持续更新的支持者。',
    via: '来自',
    support: '支持插件',
    feedbackTitle: '反馈',
    feedbackText: '遇到问题，或写作时缺了什么？用中文或英文告诉我们都可以。',
    thanksTitle: '致谢',
    thanksText: '感谢兰迪·英格曼森创造了雪花写作法，也感谢这些启发了本插件的 Obsidian 插件：',
    builtWith: '构建于',
  },
  explore: {
    title: '继续*探索*',
  },
};

export const home: Record<Lang, HomeCopy> = { en, zh };
