---
title: 本地接口
description: "雪花写作法插件的 RESTful API，由插件在它运行的电脑上直接应答，供同一台电脑上的工具和程序使用。"
source: 2c66475a6d63218b
---

雪花写作法插件的 RESTful API，由插件在它运行的电脑上直接应答，供同一台电脑上的工具和程序使用。

接口约定是 [`openapi.yaml`](reference/)，一份 OpenAPI 3.1 文档，也是唯一的事实来源。路由、对每次调用的校验、访问级别的划分，以及接口对外提供的自描述文档，全都从它读取。

## 开启本地接口

在作者开启之前，本地接口一直是关闭的。它是桌面端功能，在手机或平板上，既没有监听服务，也没有对应的设置项和命令。

打开 **设置 → Snowflake Method → 本地接口**。

| 设置 | 作用 |
| --- | --- |
| 状态 | 先显示访问权限，再说明监听服务是否在运行，没有运行时会说明原因。 |
| 启用本地接口 | 在 `127.0.0.1` 的下方端口上应答调用。默认关闭。 |
| 端口 | 默认为 `27125`。同时打开两个仓库时，需要使用两个不同的端口。 |
| 访问权限 | **只读**（默认）、**读写**，或**读写和删除**。 |
| 访问令牌 | 在本设备上生成，保存在 Obsidian 的钥匙串中，复制后交给调用方。生成新令牌后，旧令牌随即失效。从钥匙串中移除也会使它失效，并停止监听服务。 |
| 命令行桥接 | 通过 Obsidian 自带的命令行应答同样的操作。默认关闭。不需要令牌。 |

监听服务只绑定 `127.0.0.1`。来自网页的调用一律拒绝：网页发出的请求总会注明来源，而本地接口不接受任何注明来源的调用。

## 调用方式

### 通过 HTTP

基础地址是 `http://127.0.0.1:27125/v1`，每次调用都要以 Bearer 令牌的形式带上访问令牌。

```bash
curl -H "Authorization: Bearer $SNOWFLAKE_TOKEN" http://127.0.0.1:27125/v1/projects
```

请求体使用 JSON。`PATCH` 的请求体是 JSON 合并补丁（RFC 7396）。

```bash
curl -X POST -H "Authorization: Bearer $SNOWFLAKE_TOKEN" -H "Content-Type: application/json" -d '{"title":"Count the bells"}' http://127.0.0.1:27125/v1/projects/$PROJECT_ID/tasks
```

`GET /v1` 和 `GET /v1/ready` 无需令牌即可应答，返回内容不含作者的任何数据。带上令牌时，`GET /v1` 还会说明当前的访问权限以及能否重命名。`GET /v1/openapi.json` 则返回当前版本实际应答的接口约定，其中写明正在使用的端口。

### 通过 Obsidian 命令行

一条命令即可按名称调用任何操作。为此需要打开两个开关，一个是插件设置里的**命令行桥接**，另一个是 Obsidian 设置中**关于**里的**命令行界面**。后者关闭时，Obsidian 会直接拒绝这条命令，插件设置也会在命令行桥接下方给出提示。

```bash
obsidian snowflake-method:api op=listProjects
```

| 参数 | 内容 |
| --- | --- |
| `op` | 操作名称，即它在接口约定中的 `operationId`。 |
| `params` | 一个 JSON 对象，包含路径参数和查询参数，键名与接口约定中的参数名一致。 |
| `body` | 调用的请求体，JSON 格式。 |
| `ifMatch` | 改动所依据的版本。 |
| `pretty` | 缩进显示返回结果。 |

以 `%` 开头的值会先做百分号解码，调用方因此不必操心 shell 的引号转义。返回结果总是一个 JSON 对象：调用成功时为 `{ok, status, operationId, etag, location, data}`，失败时为 `{ok: false, status, operationId, error}`，其中 `error` 与 HTTP 返回的问题文档相同。`params` 和 `body` 合计最多 128 KB，更长的文本请改用 HTTP 接口发送。

## 行为约定

**逐个处理。** 调用按到达的先后依次应答，读取也不例外。读取永远不会看到改到一半的内容。排队的调用过多时，新的调用会立即返回 `503 busy`，请稍后再试。

**ID 与地址。** 项目、角色、场景、世界观笔记、任务、伏笔、修订和便签都有固定不变的 `id`。正文笔记则没有，而是用它在项目内的路径来定位：路径经百分号编码后作为一个路径段，例如 `50_Manuscript%2FChapter%201.md`。返回的每篇笔记都带有它在仓库中的 `path`，可供 Obsidian 自带的命令行使用。

**版本。** 凡是以笔记形式保存的对象都带有 `etag`。要修改或删除它，需在 `If-Match` 中把这个值发回。如果笔记在此期间已被改动，会返回 `412` 和当前的 `etag`，不写入任何内容。如果发送 `If-Match: *`，表示接受当前的任何版本。

**列表。** 用 `offset` 和 `limit` 分页。默认每页 100 条，最多 500 条。

**错误。** 每个错误都是一份问题文档（RFC 9457），带有固定不变的 `code`。请按错误码分别处理。接口约定在 `x-snowflake-problems` 下列出了所有错误码，问题文档中的 `title` 和 `status` 始终与那里一致。某个错误码另外附带的信息用别的字段名给出，例如 `concurrent-change` 的 `currentEtag`、`duplicate-field-title` 的 `fieldTitle`。`invalid-reference` 会在 `pointer` 中指出被拒绝的引用位于请求体的哪个位置，例如 `/pov/character` 或 `/characters/0`。

**访问权限。** 每个操作都需要三个级别之一，写在 `x-snowflake-access` 中。超出作者所设级别的调用会返回 `403 access-denied`，并说明它需要的级别。轮到某个调用执行时会重新检查级别，所以作者在它排队期间调低了权限的话，它会按新的级别处理。

## 写入前须知

**作者可能正在写。** 正文笔记或便签可能正在插件中打开，里面还有没保存的文字。这些文字会先保存，之后只有基于这份最新文字的改动才会生效，`If-Match` 正是为此而设。一旦确定要改动，插件中这篇笔记的编辑器就会关闭。被拒绝的调用不会打断作者的写作。遇到插件无法保存的文字时也一样，比如硬盘已满，这时返回 `409 editor-unsaved`，同时不会做出任何改动。

**字数。** 通过本地接口写入的文字不算作作者自己的输入，修改历史也会把它记在插件名下。通过本地接口删除的笔记，和其他被删除的笔记一样，算作项目减少的字数。

**名称。** 项目、角色、场景和世界观笔记会保留传入的名称，但存成文件时使用合法的文件名，路径中不能出现的字符改为短横线，首尾的点会去掉。正文笔记的名称就是它的文件名，因此直接保留为文件名的形式。只由点组成的名称无法生成文件名，会在写入任何内容之前返回 `422 invalid-name`。对于种类和字段模板，传入的名称必须本身就是合法的文件名。

**新笔记的字段。** 新建角色、场景或世界观笔记时，如果不传 `customFields`，笔记会带上该种类默认字段模板中的字段，和插件自己的表单一样。传入 `customFields`（包括空列表）时，笔记的字段就恰好是传入的这些。

**新笔记的进度。** 新建角色、场景或世界观笔记时，如果不传 `progressStatus`，进度从 `not-started` 开始，和插件自己的表单一样。传入 `progressStatus`（包括 null）时，进度就是传入的值。

**已经删除的笔记。** 一篇笔记可能仍然提到已经删除的笔记，比如场景的视角人物、某个时段的结束时间，或者与某个人物的关系。读取时，这样的笔记以链接显示的名称给出，`id` 为 null。如果把读到的内容原样发回，只要被修改的笔记在同一位置仍保留这个引用，就会被接受，链接也保持原样。值为 null 的 `id` 出现在其他位置时，会返回 `422 invalid-reference`，不写入任何内容。

**重命名。** 笔记改名时，Obsidian 会改写指向它的链接。如果作者让 Obsidian 先询问，它会弹出对话框等待确认，而调用方无法回应对话框。因此，当 Obsidian **文件与链接**设置中的**始终更新内部链接**关闭时，任何会重命名笔记或文件夹的改动都会在写入之前返回 `409 link-updates-ask`。`GET /v1` 返回的 `canRename` 会说明当前用的是哪一种设置。

**重命名之后。** Obsidian 改写链接时可能会把它缩短。这时健康检查会把 `incomplete-link` 报告为可修复的问题，`repairProject` 会把这些链接补回完整路径。

**修复。** `repairProject` 补回项目缺少的内容，不会改动笔记里写下的任何内容。场景的时间和地点保持原来的写法，无论是笔记还是普通文字。原本就没有问题的笔记会列在 `unchanged` 中。

**旧格式的笔记。** `getProjectHealth` 在 `outdatedNotes` 中统计由旧版本写下的笔记，其中包括标有 `needsMigration` 的角色、场景和世界观笔记。`migrateProjectNotes` 更新这些笔记，并在 `migrated` 中说明更新了多少篇。区段标记受损的笔记会被跳过，计入 `skipped`，并且仍然标有 `needsMigration`。标有 `needsMigration` 的场景，时间和地点可能还是普通文字，更新时会为每一种写法建立一篇笔记，并列在 `created` 中。已经是最新格式的场景则保留原来的文字。

**只提建议，不直接改。** `createRevision` 对一段文字提出修改建议，但不实际改动。作者会在正文旁看到一张卡片，由作者决定是否采纳。这是建议措辞的温和方式。`acceptRevision` 则执行修订所建议的改动，效果与卡片上的**接受**按钮相同。

**查找和替换。** `searchProject` 按输入的文字原样查找，从不当作正则表达式。在正文笔记中，它查找全文，在其他笔记中，它逐项查找笔记记下的每一项内容，并指出所在字段。`replaceInProject` 只改动正文笔记。请先发送 `dryRun`：返回结果会说明将有多少处被改动，以及有多少条修订和伏笔落点会因此失去所指的文字。

**一键排版。** `formatManuscript` 整理段落之间的内容，范围可以是指定的笔记，也可以是整部正文，效果与排版面板中的**排版**按钮相同。两行文字之间的单个换行会变成空行，否则 Markdown 会把这两行连成一段。连续的空行会减少为一行，段落末尾和空行里的空格会去掉。段落内部一概不动，行首和词与词之间的空格都会保留。标题、列表、引用、表格、代码和特意写下的换行也保持原样。请先发送 `dryRun`：返回结果会统计每一类改动的数量，以及有多少条修订和伏笔落点会因此失去所指的文字。

**移动笔记。** `moveManuscriptNote` 只改变阅读顺序，其他一概不动。带编号的笔记会保留原名，所以移动之后，要用 `renameManuscriptNote` 把编号改成正确的序号。作者开启阅读顺序时，文件列表按 `listManuscriptNotes` 给出的顺序排列正文笔记，所以在这里移动的笔记，在文件列表里也会立即移动。

**首个标题。** 正文可以把每篇笔记的名称作为这篇笔记的首个标题。`renameManuscriptNote` 和 `splitManuscriptNote` 接受 `heading`，用名称作为重命名后或新拆出的笔记的首个标题。`mergeManuscriptNoteWithNext` 接受 `removeHeading`，去掉后一篇笔记开头的标题。不传这些参数时，效果与插件自己的表单默认的选择相同。与笔记名称一致的标题会跟着名称改变，作者另外写下的标题不会改动。

**看板。** 时间线、节拍表和自由画布视图都通过 id 引用笔记，如果某个 id 在项目中找不到对应的内容，改动会被拒绝。时间线、时间线视图、节拍表和自由画布视图，在各自的类别中名称都不能重复。操作新建的内容，会在返回结果中给出它的 id。把场景从看板上拿下，或把时间从时间线上移除，都需要读写和删除权限，尽管笔记本身仍然保留。

**自由画布的步骤。** `applyFreeformSteps` 接受一组步骤，要么全部执行，要么一个也不执行。某一步可以在 `id` 中给新的卡片、分组或连线起个名字，供同一次调用中后面的步骤引用。这个名字只在本次调用内有效，返回结果会说明每一项最终保存在哪个 id 下。如果步骤引用的 id 在视图上找不到对应内容，就在该步骤处拒绝。`delete` 步骤需要读写和删除权限，与从其他看板上拿下场景相同。

**步骤能做什么。** 视图自带的右键菜单能对画布内容做的每一种改动，都有对应的步骤。`add`、`add-frames` 和 `connect` 在视图上放置卡片、分组和连线。`place` 移动它们、调整大小，也能把卡片放进分组或移出。`display` 换一种方式显示卡片。`restack` 调整叠放层次，把内容上移或下移。`text` 和 `link` 修改文本卡片或链接卡片的内容。`edit-frame` 修改分组的标题和底色，`edit-edges` 修改连线的标签、箭头和线型。`reconnect` 给连线换一个端点，或换一条出发、到达的边。给几张卡片套上分组，是同一次调用里的两个步骤：先用 `add-frames` 并在 `id` 中起个名字，再用 `place`，把这个名字作为每张卡片的 `frameId`。

**视图从哪里打开。** `updateFreeformView` 除了名称，还接受 `viewport`，即尚未显示这个视图的标签页打开它时所处的位置。已经打开这个视图的标签页保留自己的位置，并在离开时把它写回。如果把读到的视图原样整份发回，位置就会设回读取时的样子，所以只想重命名的调用方，只需要发送新的名称。

**关系图。** 图中的连线就是笔记自身记下的关系，所以要改连线，就去改笔记。`getRelationshipGraphView` 读取关系图的显示设置，`updateRelationshipGraphView` 修改它：隐藏哪些种类和标签、颜色组、外观、力度、局部关系图的深度，以及时间轴如何解读连线。这些正是关系图自带控制面板里的设置。它们保存在项目中，作者打开着的关系图会立即跟着更新。

**导入。** `inspectImport` 逐项列出仓库中另一个项目可以导入的内容，`runImport` 复制指定的部分。某部分离不开的内容会随它一起导入。指向未导入部分的链接会从副本中去掉，返回结果会说明是哪些。来源项目始终不会被改动。

**导出。** `exportManuscript` 把整部正文或其中一篇笔记写进作者设定的导出文件夹或其子文件夹，不会写到别处，也不会写进任何项目的文件夹，无论是当前项目还是其他项目。`format` 指定文件格式，可以是纯文本、Markdown、Word 文档、PDF 或图片。后三种沿用页面的排版，字体和间距由设置中的 `page.appearance` 决定，`paper` 则设定 Word 文档或 PDF 的纸张大小。PDF 由桌面端自身的打印功能生成，无法使用这项功能时，调用会返回 `409 format-unavailable`。`exportCanvas` 把白板文件写在该视图自己的文件旁边。除非调用中注明 `overwrite`，两者都不会覆盖已有的文件。

**导出图片。** 图片按笔记逐篇导出。每篇笔记是一张图片，高度随文字而定，除非调用或作者指定了 `imageHeight`。指定之后，每张图片都恰好是这个像素高度，短的笔记在文字下方留白，一张放不下的笔记会拆分成多张。`imageHeight: null` 表示不指定高度。重新导出一篇笔记时，可能会留下之前导出、这次不再写入的图片。这时调用同样会被拒绝。注明 `overwrite` 时，新文件写好之后，这些图片会移到回收站。

**导出文件上的标注。** PDF 每一页的页脚会标明当前页码和总页数，例如 `3/12`，一篇笔记拆分成的多张图片也一样，除非调用中注明 `pageNumbers: false`。调用或作者指定时，PDF 和图片还可以带上两种标注，一种是平铺在每页和每张图片上的水印 `watermark`，另一种是显示在页脚的作者署名 `author`。`watermarkStyle` 设定水印的字号、颜色、不透明度、角度和密度，没有传入的部分以作者的设置为准。每篇笔记各导出一个文件时，文件名以四位数的顺序编号开头，例如 `0001 第一章.txt`，除非调用中注明 `numbered: false`。

**图片。** `addGalleryPictures` 按路径接收仓库中已有的图片，把它们复制到该笔记所属种类的图库文件夹。本地接口不传输图片数据本身。`removeGalleryPicture` 只有在图片位于图库文件夹中、且没有其他笔记使用它时，才会把图片文件移到回收站。

**设置。** `getSettings` 返回作者的几类设置：会影响本地接口返回内容的设置、写作时段和导出的默认值，以及正文页面的样子。`updateSettings` 可以修改其中五项：字数统计规则、每日目标、写作时段统计的笔记范围、敏感词，以及页面。它们对仓库中的每个项目都生效。其余设置只能由作者自己修改，本地接口自身的开关也在其中。

**页面。** 设置中的 `page` 对应正文上方工具栏所设定的内容，无论是在正文流中，还是在套用同一排版的笔记上方：打字机滚动、专注模式、排版（字体、字号、宽度、间距、缩进、对齐方式、背景底色和网格线），以及页面上的高亮标记（提及、敏感词、对话和作者自定义的高亮规则）。已经打开的页面会立即跟着更新。工具栏上的其他按钮会改动文字本身，调用方要做同样的事，就以 Markdown 写入笔记正文。

**仅属于屏幕的状态。** 工具栏上的一些设置只属于某台设备上打开的某个标签页，在这里没有对应的接口：卡片看板中卡片的显示、分组与筛选方式，时间线和节拍表中场景池与各列的样子，自由画布标签页的小地图、两种对齐（对齐网格与对齐对象）和锁定，撤销与重做，作者正在搜索的内容，以及局部关系图所围绕的笔记。插件的许多开关同时也是命令，Obsidian 自带的命令行可以按 id 运行命令，例如 `obsidian command id=snowflake-method:toggle-manuscript-contents`。`obsidian commands filter=snowflake-method` 会列出这些命令。

**计时器。** `startWritingSession` 为某个项目启动作者的计时器。只要任何地方有写作时段正在进行，它就会被拒绝，因为作者自己按下开始按钮也会结束那个时段。`updateWritingSession` 可以暂停时段、继续计时或切换写作阶段，和计时器自带的菜单一样。番茄钟的休息按自己的时钟结束，所以在休息期间请求继续会返回 `409 session-on-break`。`stopWritingSession` 只结束所请求项目的时段，不影响其他项目。写作时段只统计作者打出的字，从不计入调用方写入的文字。

**忽略的提及。** 作者为提及设下的忽略规则没有自己的 id，所以 `listMentionIgnores` 会根据每条规则的内容推算出一个 id 来标识它。`addMentionIgnore` 接收的文字，必须与 `listNoteMentions` 返回的内容逐字保持一致。

**删除。** 删除的笔记会去往作者的 Obsidian 存放已删除文件的地方。删除的任务、伏笔或修订无法恢复。如果角色、场景或世界观笔记仍被其他笔记引用，删除会被拒绝，并列出引用它的笔记，除非调用中注明 `force=true`。这样删除之后，失去某一项引用的笔记会保持完整，它的 `etag` 在下次改动之前一直有效。本地接口从不删除项目：`archiveProject` 把项目归档，`restoreProject` 再把它取回。

**会写入的读取。** 读取不会改动作者写下的任何内容。但和每次打开项目时一样，插件在读取时仍可能顺手修正三件事。项目被移动过时，指向第一篇正文笔记的链接会改指那篇笔记现在的位置，无法再读取的记录文件会改名另存，统计数据和提及会写入本设备专用的缓存文件。此外，如果两个项目显示插件对先前导入的记录已经过时，`inspectImport` 也可能会顺手更正这份记录。

## 操作列表

接口约定中的全部 164 个操作都可以应答，包括 61 个读取、76 个写入和 27 个删除操作。

标有 ² 的操作需要读写权限，标有 ³ 的操作需要读写和删除权限。

| 分组 | 操作 |
| --- | --- |
| 服务 | `getApiRoot`, `getReadiness`, `getOpenApiDocument`, `getSettings`, `updateSettings`&nbsp;² |
| 项目 | `listProjects`, `createProject`&nbsp;², `getProject`, `updateProject`&nbsp;², `getProjectHealth`, `archiveProject`&nbsp;², `restoreProject`&nbsp;², `repairProject`&nbsp;², `repairProjectIssue`&nbsp;², `migrateProjectNotes`&nbsp;², `searchProject`, `inspectImport`, `runImport`&nbsp;² |
| 步骤 | `listSteps`, `getStep`, `setStepStatus`&nbsp;², `getStepText`, `updateStepText`&nbsp;² |
| 种类 | `listKinds`, `createKind`&nbsp;², `getKind`, `updateKind`&nbsp;², `deleteKind`&nbsp;³ |
| 成员 | `listMembers`, `getMemberUsage`, `addGalleryPictures`&nbsp;², `removeGalleryPicture`&nbsp;³ |
| 角色 | `listCharacters`, `createCharacter`&nbsp;², `getCharacter`, `updateCharacter`&nbsp;², `deleteCharacter`&nbsp;³, `moveCharacter`&nbsp;² |
| 场景 | `listScenes`, `createScene`&nbsp;², `getScene`, `updateScene`&nbsp;², `deleteScene`&nbsp;³, `moveScene`&nbsp;² |
| 世界观 | `listEntities`, `createEntity`&nbsp;², `getEntity`, `updateEntity`&nbsp;², `deleteEntity`&nbsp;³, `moveEntity`&nbsp;² |
| 词表 | `getVocabulary`, `getVocabularyTree`, `getDefinitionNode`, `createDefinitionNode`&nbsp;², `updateDefinitionNode`&nbsp;², `deleteDefinitionNode`&nbsp;³ |
| 字段模板 | `listFieldTemplates`, `createFieldTemplate`&nbsp;², `getFieldTemplate`, `updateFieldTemplate`&nbsp;², `deleteFieldTemplate`&nbsp;³ |
| 正文 | `getManuscript`, `listManuscriptNotes`, `getManuscriptNote`, `planManuscriptNumbering`, `createManuscriptNote`&nbsp;², `writeManuscriptNoteBody`&nbsp;², `appendManuscriptNoteBody`&nbsp;², `renameManuscriptNote`&nbsp;², `moveManuscriptNote`&nbsp;², `splitManuscriptNote`&nbsp;², `mergeManuscriptNoteWithNext`&nbsp;², `deleteManuscriptNote`&nbsp;³, `replaceInProject`&nbsp;², `formatManuscript`&nbsp;², `exportManuscript`&nbsp;² |
| 任务 | `listTasks`, `getTask`, `listDerivedTasks`, `createTask`&nbsp;², `updateTask`&nbsp;², `moveTask`&nbsp;², `deleteTask`&nbsp;³, `purgeArchivedTasks`&nbsp;³ |
| 伏笔 | `listForeshadowing`, `getForeshadowing`, `createForeshadowing`&nbsp;², `updateForeshadowing`&nbsp;², `addForeshadowingOccurrence`&nbsp;², `updateForeshadowingOccurrence`&nbsp;², `deleteForeshadowingOccurrence`&nbsp;³, `deleteForeshadowing`&nbsp;³ |
| 修订 | `listRevisions`, `getRevision`, `createRevision`&nbsp;², `updateRevision`&nbsp;², `acceptRevision`&nbsp;², `discardRevision`&nbsp;³ |
| 便签 | `listStickyNotes`, `getStickyNote`, `createStickyNote`&nbsp;², `updateStickyNote`&nbsp;², `deleteStickyNote`&nbsp;³ |
| 统计 | `getWritingCounts`, `getProseStatistics`, `getWordFrequency`, `getSensitiveWords`, `getDialogue`, `listNoteDialogue` |
| 提及 | `getMentions`, `listNoteMentions`, `listMentionIgnores`, `addMentionIgnore`&nbsp;², `removeMentionIgnore`&nbsp;³ |
| 写作时段 | `listWritingDays`, `getWritingSpread`, `getWritingSession`, `startWritingSession`&nbsp;², `updateWritingSession`&nbsp;², `stopWritingSession`&nbsp;² |
| 修改历史 | `getHistory` |
| 时间线 | `getTimeline`, `createTimeline`&nbsp;², `updateTimeline`&nbsp;², `deleteTimeline`&nbsp;³, `addTimelineTime`&nbsp;², `removeTimelineTime`&nbsp;³, `addTimelineRow`&nbsp;², `updateTimelineRow`&nbsp;², `deleteTimelineRow`&nbsp;³, `placeTimelineScene`&nbsp;², `removeTimelineScene`&nbsp;³, `createTimelineView`&nbsp;², `updateTimelineView`&nbsp;², `deleteTimelineView`&nbsp;³ |
| 节拍表 | `listBeatSheets`, `getBeatSheet`, `createBeatSheet`&nbsp;², `updateBeatSheet`&nbsp;², `deleteBeatSheet`&nbsp;³, `addBeatSheetAct`&nbsp;², `updateBeatSheetAct`&nbsp;², `deleteBeatSheetAct`&nbsp;³, `addBeat`&nbsp;², `updateBeat`&nbsp;², `deleteBeat`&nbsp;³, `addBeatRow`&nbsp;², `updateBeatRow`&nbsp;², `deleteBeatRow`&nbsp;³, `placeBeatSheetScene`&nbsp;², `removeBeatSheetScene`&nbsp;³, `listBeatSheetTemplates`, `saveBeatSheetTemplate`&nbsp;², `deleteBeatSheetTemplate`&nbsp;³ |
| 自由画布 | `listFreeformViews`, `getFreeformView`, `createFreeformView`&nbsp;², `updateFreeformView`&nbsp;², `deleteFreeformView`&nbsp;³, `applyFreeformSteps`&nbsp;², `exportCanvas`&nbsp;² |
| 关系图 | `getRelationshipGraph`, `getRelationshipGraphView`, `updateRelationshipGraphView`&nbsp;² |

每个操作都在 `x-snowflake-availability` 中注明实现它的开发轮次。接口约定可能先描述某个操作，之后的版本才会应答它，这样的操作在那里标为 `planned`。它会返回 `501 planned-operation`，也不会出现在本地接口提供的文档中。目前没有处于计划中的操作。

每个操作还在 `x-snowflake-tier` 中标有层级：`core`、`extended` 或 `advanced`。只想提供少量工具的客户端，可以先从核心层级开始。
