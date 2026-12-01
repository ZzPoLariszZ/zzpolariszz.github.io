/**
 * Every command Snowflake Method adds to Obsidian's command palette, grouped by
 * what it works on, for the Commands page. Names are the plugin's own, as the
 * palette shows them; the descriptions follow the README's Commands tables.
 *
 * `source` fingerprints those tables (English and Chinese) as this copy last
 * followed them: scripts/sync-snowflake.mjs says when they change, and when a
 * name here no longer matches the plugin's.
 */
import type { Lang } from './snowflake';

/** Where a command is offered, when that is not everywhere. */
export type Where = 'desktop' | 'mobile' | 'no-phone';

export interface Command {
  /** The command's ID in Obsidian, after the plugin's `snowflake-method:` prefix. */
  id: string;
  name: string;
  text: string;
  where?: Where;
}

export interface CommandGroup {
  id: string;
  title: string;
  text: string;
  commands: Command[];
}

export const source = '36131cd7379848e8';

/** Groups in page order, each with its commands; `id:where` marks a command offered only somewhere. */
const layout: [group: string, commands: string[]][] = [
  ['projects', ['create-project', 'open-project-manager', 'open-dashboard', 'import-from-project', 'update-from-series', 'repair-project', 'migrate-member-notes']],
  ['story', ['add-character', 'add-scene', 'add-foreshadowing', 'add-worldbuilding-note', 'create-worldbuilding-kind', 'add-category', 'add-world-status', 'add-relationship', 'open-character-base', 'open-scene-base', 'open-worldbuilding-base']],
  ['workspace', ['open-story-structure:no-phone', 'open-ordered-corkboard:no-phone', 'open-freeform:no-phone', 'open-timeline:no-phone', 'open-beat-sheet:no-phone', 'open-relationship-graph:no-phone', 'open-scene-manuscript-graph']],
  ['stream', ['open-manuscript-stream', 'close-manuscript-stream', 'manuscript-previous-segment', 'manuscript-next-segment', 'manuscript-back-to-anchor', 'manuscript-insert-note-before', 'manuscript-insert-note-after', 'split-manuscript-segment', 'manuscript-stop-editing', 'search-manuscript', 'search-replace-manuscript', 'export-manuscript', 'export-manuscript-note', 'copy-manuscript-note']],
  ['focus', ['toggle-typewriter-scrolling', 'set-focus-mode-off', 'set-focus-mode-on', 'set-focus-mode-deep', 'set-focus-mode-solo:desktop', 'toggle-custom-highlights', 'toggle-manuscript-note-paths', 'toggle-manuscript-order-numbers', 'toggle-manuscript-contents', 'open-margin-cards', 'open-contents']],
  ['sessions', ['start-writing-session', 'start-writing-session-stopwatch', 'start-writing-session-countdown', 'start-writing-session-pomodoro', 'pause-resume-writing-session', 'stop-writing-session', 'open-statistics', 'toggle-untimed-word-tracking']],
  ['tasks', ['new-task', 'toggle-derived-tasks', 'new-sticky-note', 'open-sticky-notes']],
  ['statistics', ['toggle-session-scope', 'open-history', 'count-project-words']],
  ['desktop', ['start-screen-recording:desktop', 'stop-screen-recording:desktop', 'open-screen-recording-settings:desktop', 'open-local-api-settings:desktop']],
  ['interface', ['toggle-freeform-mode', 'toggle-notes-beside-dashboard:desktop', 'toggle-dashboard-rail:no-phone', 'toggle-table-progress-status', 'toggle-table-actions-column', 'toggle-create-from-field', 'toggle-managed-boundary-protection', 'toggle-reduced-animations', 'toggle-scrollbars:desktop', 'toggle-tooltips:desktop', 'show-mobile-diagnostics:mobile']],
  ['explorer', ['toggle-explorer-tidy', 'toggle-explorer-immersive', 'toggle-explorer-arrange', 'toggle-explorer-counts']],
];

type Copy = {
  groups: Record<string, [title: string, text: string]>;
  commands: Record<string, [name: string, text: string]>;
  where: Record<Where, string>;
};

const en: Copy = {
  groups: {
    projects: ['Projects', 'Start a project, find your way back to it and keep its notes in good shape.'],
    story: ['Story notes', 'Add characters, scenes, foreshadowing and worldbuilding notes, and open them in Obsidian’s Bases.'],
    workspace: ['Visualization workspace', 'See the scenes you planned as cards, a canvas, a timeline, a beat sheet or a graph.'],
    stream: ['Manuscript stream', 'Every command here but the first works while a manuscript stream is the current view.'],
    focus: ['Focus and display', 'Typewriter scrolling also works in notes under the typography scope, and focus mode in your project notes.'],
    sessions: ['Writing sessions', 'Time your writing with a stopwatch, a countdown or a pomodoro, and keep a record of every session.'],
    tasks: ['Tasks and sticky notes', 'Keep what is waiting on one board, and the ideas that belong in no record on sticky notes.'],
    statistics: ['Data statistics', 'Count your words, choose what the statistics show and look back on what changed.'],
    desktop: ['Recording and Local API', 'Record yourself writing, and let your own tools and programs reach your projects.'],
    interface: ['Dashboard and interface', 'Change how the dashboard, its tables and Obsidian itself look and behave.'],
    explorer: ['File explorer', 'Tidy the file explorer, arrange it by hand and show word counts in it.'],
  },
  commands: {
    'create-project': ['Create project', 'Create a new Markdown-native Snowflake project.'],
    'open-project-manager': ['Open project manager', 'Create, rename, open, archive, or trash projects.'],
    'open-dashboard': ['Open dashboard', 'Open the current project’s dashboard, or bring it into view.'],
    'import-from-project': ['Import from project', 'Copy any part of another project’s design into the current project.'],
    'update-from-series': ['Update from series', 'Bring a sibling book’s changes into the notes the two books share.'],
    'repair-project': ['Open health checker', 'Check the project’s structure and fix any issues that are safe to fix.'],
    'migrate-member-notes': ['Update notes in older format', 'Update every note written by an older release.'],
    'add-character': ['Add character', 'Add a shared character note to the current project.'],
    'add-scene': ['Add scene', 'Add a shared scene note to the current project.'],
    'add-foreshadowing': ['Add foreshadowing', 'Add a foreshadowing thread to the current project.'],
    'add-worldbuilding-note': ['Add worldbuilding note', 'Add a note to a worldbuilding kind you choose.'],
    'create-worldbuilding-kind': ['Create worldbuilding kind', 'Add a new kind of worldbuilding note with its own folder, pane, and vocabularies.'],
    'add-category': ['Add category', 'Add a category to a kind’s vocabulary.'],
    'add-world-status': ['Add world status', 'Add a world status to a kind’s vocabulary.'],
    'add-relationship': ['Add relationship', 'Add a relationship to a kind’s vocabulary.'],
    'open-character-base': ['Open character base', 'Open the Bases view of the current project’s characters.'],
    'open-scene-base': ['Open scene base', 'Open the Bases view of the current project’s scenes.'],
    'open-worldbuilding-base': ['Open worldbuilding base', 'Open the Bases view of a worldbuilding kind you choose.'],
    'open-story-structure': ['Open visualization workspace', 'Open the current project’s story structure in its own workspace.'],
    'open-ordered-corkboard': ['Open corkboard workspace', 'Open the visualization workspace to its corkboard, with scenes, characters or a worldbuilding kind shown as cards.'],
    'open-freeform': ['Open freeform workspace', 'Open the visualization workspace to its freeform canvas, where notes, records, files and text become cards to connect and frame.'],
    'open-timeline': ['Open timeline workspace', 'Open the visualization workspace to its timeline, with each scene placed at the time it happens.'],
    'open-beat-sheet': ['Open beat sheet workspace', 'Open the visualization workspace to its beat sheet, with the scenes placed under its acts and beats.'],
    'open-relationship-graph': ['Open relationship graph workspace', 'Open the visualization workspace to its relationship graph, with your characters and worldbuilding notes joined by the relationships you recorded.'],
    'open-scene-manuscript-graph': ['Open scenes and manuscript graph', 'Open Obsidian’s own graph in a tab of its own, set to the project’s scenes and the manuscript chapters they link to.'],
    'open-manuscript-stream': ['Open manuscript stream', 'Open the manuscript at the note you last wrote in.'],
    'close-manuscript-stream': ['Close manuscript stream', 'Close the manuscript stream in the current pane.'],
    'manuscript-previous-segment': ['Go to the previous manuscript note', 'Move one note back in the manuscript.'],
    'manuscript-next-segment': ['Go to the next manuscript note', 'Move one note forward in the manuscript.'],
    'manuscript-back-to-anchor': ['Go back to where the stream opened', 'Return to the note where you opened the manuscript stream.'],
    'manuscript-insert-note-before': ['Insert a manuscript note before this one', 'Add a note right before the one you are reading.'],
    'manuscript-insert-note-after': ['Insert a manuscript note after this one', 'Add a note right after the one you are reading.'],
    'split-manuscript-segment': ['Split manuscript note at the cursor', 'Split the note open for writing in two at the caret.'],
    'manuscript-stop-editing': ['Stop editing the current manuscript note', 'Leave the note at the center of the page and return it to reading view.'],
    'search-manuscript': ['Search the manuscript', 'Open the search bar above the manuscript stream, to find words anywhere in the manuscript.'],
    'search-replace-manuscript': ['Search and replace in the manuscript', 'Open the manuscript stream’s search bar with its replace row.'],
    'export-manuscript': ['Export the manuscript as plain text', 'Save the whole manuscript as plain text in the export folder.'],
    'export-manuscript-note': ['Export the current manuscript note as plain text', 'Save the note at the center of the page as plain text in the export folder.'],
    'copy-manuscript-note': ['Copy the current manuscript note as plain text', 'Copy the note at the center of the page to the clipboard, with every mark removed.'],
    'toggle-typewriter-scrolling': ['Toggle typewriter scrolling', 'Keep the line you are writing at the middle of the page.'],
    'set-focus-mode-off': ['Set focus mode to off', 'Turn focus mode off, so nothing on the page is faded.'],
    'set-focus-mode-on': ['Set focus mode to on', 'Fade all but the current paragraph, while the dashboard stays bright.'],
    'set-focus-mode-deep': ['Set focus mode to deep', 'The same as on, but the dashboard fades as well.'],
    'set-focus-mode-solo': ['Set focus mode to solo', 'Show only the manuscript, in full screen, until you leave the stream.'],
    'toggle-custom-highlights': ['Toggle custom highlights', 'Turn your own highlight rules on or off in the manuscript.'],
    'toggle-manuscript-note-paths': ['Toggle note paths in the manuscript', 'Show or hide where each manuscript note is stored.'],
    'toggle-manuscript-order-numbers': ['Toggle order numbers in the manuscript', 'Show or hide each manuscript note’s stored position.'],
    'toggle-manuscript-contents': ['Toggle contents in the manuscript', 'Show or hide the wheel of chapter names in the stream’s left margin.'],
    'open-margin-cards': ['Open margin card sidebar', 'Open the stream’s revision and foreshadowing cards in their own sidebar.'],
    'open-contents': ['Open contents sidebar', 'Open the manuscript’s wheel of chapter names in its own sidebar.'],
    'start-writing-session': ['Start a writing session with options', 'Choose the timer, its length, and the writing stage before the session starts.'],
    'start-writing-session-stopwatch': ['Start a stopwatch writing session', 'Begin a session that runs until you stop it.'],
    'start-writing-session-countdown': ['Start a countdown writing session', 'Begin a session that ends when its clock runs out.'],
    'start-writing-session-pomodoro': ['Start a pomodoro writing session', 'Begin a session that alternates work periods with breaks.'],
    'pause-resume-writing-session': ['Pause or resume the writing session', 'Pause the running session’s clock, or start it again.'],
    'stop-writing-session': ['Stop the writing session', 'End the running session and save its record.'],
    'open-statistics': ['Open writing session sidebar', 'Open today’s writing numbers in their own sidebar.'],
    'toggle-untimed-word-tracking': ['Toggle writing count outside sessions', 'Start or stop recording the words you write while no session is running.'],
    'new-task': ['New task', 'Add a task to the current project’s board.'],
    'toggle-derived-tasks': ['Toggle derived tasks on the task board', 'Show or hide the cards the plugin derives from your writing.'],
    'new-sticky-note': ['New sticky note', 'Add a sticky note to the current project and open it as a floating panel.'],
    'open-sticky-notes': ['Open sticky note sidebar', 'Open the current project’s sticky notes in their own sidebar.'],
    'toggle-session-scope': ['Switch statistics scope', 'Switch the statistics between the whole project and the manuscript alone.'],
    'open-history': ['Open modification history', 'Open the Data statistics pane on its Modification history tab.'],
    'count-project-words': ['Count project words', 'Show the current project’s word count, for the whole project and for the manuscript alone.'],
    'start-screen-recording': ['Start screen recording', 'Start recording the screen with the tool and settings you chose.'],
    'stop-screen-recording': ['Stop screen recording', 'Stop the recording and save the video to your folder.'],
    'open-screen-recording-settings': ['Open screen recording settings', 'Open the plugin’s settings on their Screen recording section.'],
    'open-local-api-settings': ['Open local API settings', 'Open the plugin’s settings on their Local API section.'],
    'toggle-freeform-mode': ['Toggle freeform mode', 'Hide the ten steps and their progress, or bring them back.'],
    'toggle-notes-beside-dashboard': ['Toggle opening notes beside the dashboard', 'Choose between a companion pane and regular tabs.'],
    'toggle-dashboard-rail': ['Toggle the dashboard rail', 'Collapse the rail beside the dashboard so only its marks show, or expand it again.'],
    'toggle-table-progress-status': ['Toggle progress status in tables', 'Show or hide each note’s progress status under its name in the tables.'],
    'toggle-table-actions-column': ['Toggle the actions column in tables', 'Show or hide each row’s actions column.'],
    'toggle-create-from-field': ['Toggle opening a form for new notes from a field', 'Choose whether a note created from a picker field opens its form first.'],
    'toggle-managed-boundary-protection': ['Toggle managed boundary protection', 'Turn protection for section markers on or off in every note.'],
    'toggle-reduced-animations': ['Toggle reduced animations', 'Switch between animated and reduced-motion visuals.'],
    'toggle-scrollbars': ['Toggle scrollbars', 'Hide every scrollbar in Obsidian, or show them again.'],
    'toggle-tooltips': ['Toggle tooltips', 'Hide every tooltip in Obsidian, or show them again.'],
    'show-mobile-diagnostics': ['Show mobile diagnostics', 'On a phone or tablet, show what the device reports, ready to copy.'],
    'toggle-explorer-tidy': ['Toggle plugin files in the file explorer', 'Hide or show the plugin’s own files and the numbering prefixes.'],
    'toggle-explorer-immersive': ['Toggle immersive mode in the file explorer', 'Show only the project you’re working on, or every project again.'],
    'toggle-explorer-arrange': ['Toggle arrange mode in the file explorer', 'Start or stop dragging files and folders into your own order.'],
    'toggle-explorer-counts': ['Toggle word counts in the file explorer', 'Show or hide the word count beside each note and folder.'],
  },
  where: { desktop: 'Desktop only', mobile: 'Phones and tablets only', 'no-phone': 'Not on phones' },
};

const zh: Copy = {
  groups: {
    projects: ['项目', '新建项目、回到项目，并让项目里的笔记保持完好。'],
    story: ['角色、场景与世界观', '添加构成故事的各类笔记，并在 Obsidian 的 Bases 中查看。'],
    workspace: ['可视化工作区', '把规划好的场景摆成卡片、画布、时间线、节拍表或关系图。'],
    stream: ['正文流', '除第一条外，这些命令只在正文流是当前视图时可用。'],
    focus: ['专注与显示', '打字机滚动在排版范围内的笔记里也能使用，专注模式在项目笔记中也能使用。'],
    sessions: ['写作时段', '用正计时、倒计时或番茄钟为写作计时，每个时段都会留下记录。'],
    tasks: ['任务与便签', '待办的事集中在一块看板上，不属于任何记录的想法写在便签里。'],
    statistics: ['数据统计', '统计字数，选择统计范围，回顾每一处改动。'],
    desktop: ['屏幕录制与本地接口', '录下自己写作的过程，也让你自己的工具和程序读写项目。'],
    interface: ['工作台与界面', '调整工作台、表格和 Obsidian 本身的外观与行为。'],
    explorer: ['文件列表', '整理文件列表，手动排列顺序，并在其中显示字数。'],
  },
  commands: {
    'create-project': ['创建项目', '创建一个新的 Markdown 原生雪花写作项目。'],
    'open-project-manager': ['打开项目管理器', '用来创建、重命名、打开、归档项目，或者把项目移入回收站。'],
    'open-dashboard': ['打开工作台', '打开或显示当前项目的工作台。'],
    'import-from-project': ['从项目导入', '把另一个项目的任意设计内容复制到当前项目。'],
    'update-from-series': ['从系列更新', '把同系列另一册的改动带进两册共有的笔记。'],
    'repair-project': ['打开健康检查器', '检查项目结构，并修复可以安全修复的问题。'],
    'migrate-member-notes': ['更新旧格式的笔记', '更新所有由旧版本写下的笔记。'],
    'add-character': ['添加角色', '在当前项目中添加一篇共享的角色笔记。'],
    'add-scene': ['添加场景', '在当前项目中添加一篇共享的场景笔记。'],
    'add-foreshadowing': ['添加伏笔', '在当前项目中添加一条伏笔线索。'],
    'add-worldbuilding-note': ['添加世界观笔记', '在你选定的世界观种类下添加一篇笔记。'],
    'create-worldbuilding-kind': ['创建世界观种类', '新增一类世界观笔记，带有自己的文件夹、面板和词表。'],
    'add-category': ['添加类别', '在某个种类的词表中添加一个类别。'],
    'add-world-status': ['添加世界状态', '在某个种类的词表中添加一种世界状态。'],
    'add-relationship': ['添加关系', '在某个种类的词表中添加一种关系。'],
    'open-character-base': ['打开角色数据库', '打开当前项目角色的 Bases 视图。'],
    'open-scene-base': ['打开场景数据库', '打开当前项目场景的 Bases 视图。'],
    'open-worldbuilding-base': ['打开世界观数据库', '打开你选定的世界观种类的 Bases 视图。'],
    'open-story-structure': ['打开可视化工作区', '在独立的工作区中打开当前项目的故事结构。'],
    'open-ordered-corkboard': ['打开卡片看板工作区', '打开可视化工作区的卡片看板。场景、角色或某一类世界观都摆成卡片。'],
    'open-freeform': ['打开自由画布工作区', '打开可视化工作区的自由画布。笔记、记录、文件和文字都作为卡片摆在上面，可以连线和分组。'],
    'open-timeline': ['打开时间线工作区', '打开可视化工作区的时间线。场景按发生的时间排开。'],
    'open-beat-sheet': ['打开节拍表工作区', '打开可视化工作区的节拍表。场景归在各幕和各个节拍之下。'],
    'open-relationship-graph': ['打开关系图工作区', '打开可视化工作区的关系图。角色和世界观笔记由你记下的关系连在一起。'],
    'open-scene-manuscript-graph': ['打开场景与正文关系图谱', '在单独的标签页里打开 Obsidian 自带的关系图谱，只显示项目的场景和它们关联的正文章节。'],
    'open-manuscript-stream': ['打开正文流', '打开正文，并定位到你上次写作的那篇笔记。'],
    'close-manuscript-stream': ['关闭正文流', '关闭当前分栏中的正文流。'],
    'manuscript-previous-segment': ['前往上一篇正文笔记', '在正文中跳到前一篇。'],
    'manuscript-next-segment': ['前往下一篇正文笔记', '在正文中跳到后一篇。'],
    'manuscript-back-to-anchor': ['回到打开正文流的位置', '回到你打开正文流时所在的那篇笔记。'],
    'manuscript-insert-note-before': ['在这一篇之前插入正文笔记', '在你正在读的这一篇前面新增一篇。'],
    'manuscript-insert-note-after': ['在这一篇之后插入正文笔记', '在你正在读的这一篇后面新增一篇。'],
    'split-manuscript-segment': ['在光标处拆分正文笔记', '从光标处把正在写的笔记一分为二。'],
    'manuscript-stop-editing': ['退出当前正文笔记的编辑', '让页面正中的那一篇退出写作状态，回到渲染后的样子。'],
    'search-manuscript': ['在正文中查找', '打开正文流上方的查找栏，在整部正文里查找。'],
    'search-replace-manuscript': ['在正文中查找并替换', '打开带替换栏的查找栏，在整部正文里替换。'],
    'export-manuscript': ['将全篇正文导出为纯文本', '把整部正文导出为纯文本，写进导出文件夹。'],
    'export-manuscript-note': ['将当前正文笔记导出为纯文本', '把页面正中的这一篇导出为纯文本，写进导出文件夹。'],
    'copy-manuscript-note': ['复制当前正文笔记为纯文本', '去掉页面正中这一篇的所有标记，再放到剪贴板。'],
    'toggle-typewriter-scrolling': ['切换打字机滚动', '让正在写的一行保持在页面中部。'],
    'set-focus-mode-off': ['将专注模式设为关', '关闭专注模式，不淡化任何内容。'],
    'set-focus-mode-on': ['将专注模式设为开', '除当前段落外的内容都会淡化，工作台保持明亮。'],
    'set-focus-mode-deep': ['将专注模式设为深度', '与「开」相同，工作台也会一并淡化。'],
    'set-focus-mode-solo': ['将专注模式设为仅正文', '全屏只显示正文，离开正文流后全部恢复。'],
    'toggle-custom-highlights': ['切换自定义高亮', '让你自己的高亮规则在正文中生效，或者暂时收起来。'],
    'toggle-manuscript-note-paths': ['切换正文中的笔记路径', '显示或隐藏每篇正文笔记的存放位置。'],
    'toggle-manuscript-order-numbers': ['切换正文中的顺序编号', '显示或隐藏每篇正文笔记为自己记下的位置。'],
    'toggle-manuscript-contents': ['切换正文中的目录', '显示或隐藏正文流左侧页边的章节名滚轮。'],
    'open-margin-cards': ['打开页边卡片侧边栏', '在独立的侧栏中打开正文流的修订与伏笔卡片。'],
    'open-contents': ['打开目录侧边栏', '在独立的侧栏中打开正文的章节名滚轮。'],
    'start-writing-session': ['按选项开始写作时段', '先选好计时方式、时长和写作阶段，再开始。'],
    'start-writing-session-stopwatch': ['开始正计时写作时段', '开始一个时段，直到你停止才结束。'],
    'start-writing-session-countdown': ['开始倒计时写作时段', '开始一个时段，倒计时走完就结束。'],
    'start-writing-session-pomodoro': ['开始番茄钟写作时段', '开始一个时段，工作和休息交替进行。'],
    'pause-resume-writing-session': ['暂停或继续写作时段', '让进行中的时段暂停计时，或者接着计时。'],
    'stop-writing-session': ['停止写作时段', '结束进行中的时段，并写下这次的记录。'],
    'open-statistics': ['打开写作时段侧边栏', '在独立的侧栏中查看当天的写作数据。'],
    'toggle-untimed-word-tracking': ['切换写作时段外的字数记录', '开启或关闭写作时段以外的字数记录。'],
    'new-task': ['新建任务', '在当前项目的任务看板上添加一条任务。'],
    'toggle-derived-tasks': ['切换任务看板中的派生任务', '显示或隐藏插件根据你的写作派生出的卡片。'],
    'new-sticky-note': ['新建便签', '在当前项目中新建一张便签，并在悬浮面板中打开它。'],
    'open-sticky-notes': ['打开便签侧边栏', '在独立的侧栏中打开当前项目的便签。'],
    'toggle-session-scope': ['切换数据统计范围', '让统计范围在整个项目和仅正文之间切换。'],
    'open-history': ['打开修改历史', '打开数据统计面板的修改历史标签页。'],
    'count-project-words': ['统计项目字数', '报告当前项目的字数，整个项目和仅正文各给出一份。'],
    'start-screen-recording': ['开始屏幕录制', '按你选好的工具和设置开始录制屏幕。'],
    'stop-screen-recording': ['停止屏幕录制', '停止录制，把视频保存到你选的文件夹。'],
    'open-screen-recording-settings': ['打开屏幕录制设置', '打开插件设置里的屏幕录制一节。'],
    'open-local-api-settings': ['打开本地接口设置', '打开插件设置里的本地接口一节。'],
    'toggle-freeform-mode': ['切换自由模式', '隐藏十个步骤和进度，或者让它们重新显示。'],
    'toggle-notes-beside-dashboard': ['切换在工作台旁打开笔记', '在固定分栏和普通标签页之间选择。'],
    'toggle-dashboard-rail': ['切换工作台导航栏', '把工作台旁的导航栏收成一列图标，或者重新展开。'],
    'toggle-table-progress-status': ['切换表格中的进度状态', '显示或隐藏表格中名称下方的进度状态。'],
    'toggle-table-actions-column': ['切换表格中的操作列', '显示或隐藏每行的操作列。'],
    'toggle-create-from-field': ['切换从字段新建笔记时是否打开表单', '从字段新建笔记时，选择先打开表单还是直接创建。'],
    'toggle-managed-boundary-protection': ['切换托管区段边界保护', '在所有笔记里开启或关闭区段标记的编辑保护。'],
    'toggle-reduced-animations': ['切换减少动画模式', '在动画效果和减少动态效果之间切换。'],
    'toggle-scrollbars': ['切换滚动条', '隐藏 Obsidian 里的所有滚动条，或者重新显示。'],
    'toggle-tooltips': ['切换工具提示', '隐藏 Obsidian 里的所有工具提示，或者重新显示。'],
    'show-mobile-diagnostics': ['显示移动端诊断', '在手机或平板上显示设备报告的信息，可以复制下来。'],
    'toggle-explorer-tidy': ['切换文件列表中的插件文件', '隐藏或显示插件自己的文件和编号前缀。'],
    'toggle-explorer-immersive': ['切换文件列表的沉浸模式', '只显示你正在写的项目，或者重新显示全部项目。'],
    'toggle-explorer-arrange': ['切换文件列表的排列模式', '开始或停止把文件和文件夹拖成自己的顺序。'],
    'toggle-explorer-counts': ['切换文件列表中的字数', '显示或隐藏每篇笔记和每个文件夹旁的字数。'],
  },
  where: { desktop: '仅桌面端', mobile: '仅手机和平板', 'no-phone': '手机上不提供' },
};

const copy: Record<Lang, Copy> = { en, zh };

/** The commands of one language, grouped and in page order. */
export function commandGroups(lang: Lang): CommandGroup[] {
  const c = copy[lang];
  return layout.map(([id, entries]) => ({
    id,
    title: c.groups[id][0],
    text: c.groups[id][1],
    commands: entries.map((entry) => {
      const [command, where] = entry.split(':') as [string, Where | undefined];
      const [name, text] = c.commands[command];
      return { id: command, name, text, where };
    }),
  }));
}

/** What a badge says about where a command is offered. */
export const whereLabel = (lang: Lang, where: Where) => copy[lang].where[where];

/** Every command's name, in both languages, for the sync script's check against the plugin. */
export const commandNames = { en: en.commands, zh: zh.commands };

export const commandCount = layout.reduce((n, [, entries]) => n + entries.length, 0);
