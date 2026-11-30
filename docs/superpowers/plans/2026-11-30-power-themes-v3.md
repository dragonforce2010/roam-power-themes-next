# Roam Power Themes v3 方案与实施计划

> 基线：`feat/add-kortex-theme-refactored@2a9f9bf`（Roam Depot 当前发布版本，Depot 版本号 7）。
> 开发分支：`feat/v3-rebuild`。

## 1. 目标

把 Power Themes 从「堆在一起的主题 CSS + 一个 antd 抽屉」重建为一个高质量、可配置、能与 Roam Studio 共存的主题平台：

1. **UX 美观**：界面与 Roam 原生一致（Blueprint），主题画廊带实时预览，顶栏一键切换。
2. **易用与可配置**：Auto / Light / Dark 三档外观；分组的定制面板，带色板、重置、改动计数、导入导出。
3. **主题质量与数量**：所有主题统一 token 体系，每个主题同时提供明暗两套，正文对比度 ≥ 4.5:1；从 36 个变体扩展到约 30 个主题家族（约 60 个变体）。
4. **与 Roam Studio 共存**：检测到 Roam Studio 正在运行时由用户选择主导方，两边样式不混合。
5. **传播**：README 中英双语，主题明暗对照截图表，功能 GIF 演示。

## 2. 已确认的决策

| 决策 | 选择 |
|---|---|
| 与 Roam Studio 共存 | 检测后让用户选主导方；我们让出时只保留 UI，不注入主题样式 |
| UI 技术 | Roam 运行时提供的 Blueprint（`window.Blueprint.Core`）、React、ReactDOM 作为 externals，不再打包 antd |
| 旧主题 | 全部迁移到统一 token 体系（逐个核对来源许可证） |
| 新主题方向 | 流行编辑器配色、中文阅读友好、高级感原创、Kortex 系列扩展 |
| 代码 | 整体重构，旧代码在迁移完成后删除 |

## 3. 实测确认的现有问题（v2 发布版）

测试环境：`ExploreSpace` graph，ego-browser，2026-11-30。

| # | 现象 | 根因 |
|---|---|---|
| 1 | 禁用插件后，`body.roam-power-theme`、31 个 `<style>`、抽屉、顶栏按钮和侧边栏按钮全部残留，主题仍然生效 | `src/index.tsx:59` `classList.remove('')` 抛出 `SyntaxError`，后面的 `extension_helper.uninstall()` 没有执行 |
| 2 | 每次启动时 UI 被挂载两次（约 1 秒后 1 份，3 秒内变成 2 份）；禁用再启用后变成 3 份 | Roam 启动时会重载扩展，而 `onunload` 抛异常，抽屉和样式本来也没有登记清理 |
| 3 | Caesar Light、Mermaid Light 切到暗色后图标变成月亮，页面仍然是浅色 | `themeSetting.tsx:43` 按 `label` 配对明暗变体，这两个主题的 label 不一致 |
| 4 | 重新加载后明暗模式丢失 | `themeMode` 只存在内存里 |
| 5 | 启用时注入 36 个 `<style>`，下载约 340 KB 的 Google Fonts CSS（解码后约 1.36 MB） | 全部旧主题和全部字体在加载时注入 |
| 6 | 主题中心里 Bear Panic、Darkage 的封面图是空白 | 封面放在 Firebase，加载失败 |
| 7 | 主题中心抽屉会盖住顶栏按钮 | 抽屉没有避让顶栏 |
| 8 | 和 Roam Studio 同时启用时，页面变成 RS 的字体加我们的配色，顶栏有两个明暗按钮 | 两边都在全局改样式，没有协调 |

## 4. 架构

```mermaid
flowchart TB
  subgraph Entry
    IDX[index.ts onload onunload]
  end
  subgraph Core
    LC[lifecycle 可清理资源登记]
    ST[settings store 类型化 schema]
    SL[style slots 固定 id 的 style 槽位]
    AP[appearance Auto Light Dark]
    CO[coexistence Roam Studio 检测]
  end
  subgraph Themes
    TK[tokens 语义变量定义]
    BASE[base.css Roam 选择器到 token 的映射]
    CAT[catalog 每个主题一个调色板文件]
    CMP[compile 调色板生成 CSS]
  end
  subgraph UI
    TB[顶栏按钮与快捷菜单]
    GAL[主题画廊]
    CUS[定制面板]
    CMD[命令面板命令]
  end
  IDX --> LC
  IDX --> ST
  ST --> AP
  ST --> SL
  CO --> SL
  CAT --> CMP --> SL
  BASE --> SL
  TB --> ST
  GAL --> ST
  CUS --> ST
  CMD --> ST
```

### 4.1 核心原则

- **一切可清理**：每个副作用（style 槽位、DOM 挂载、事件监听、命令、MutationObserver、`html` 上的 class）都通过 `lifecycle.track()` 登记，`onunload` 逆序清理，任何一步抛异常都不能中断后续清理。
- **幂等加载**：`onload` 第一步先清理上一次实例（用 `window.__roamPowerThemes` 记住上一个实例的 dispose），Roam 重复加载时界面只会有一份。
- **加载时不写设置**：没存过的设置一律取默认值，只有用户操作才写入。
- **样式只进固定槽位**：`rpt-base`、`rpt-theme`、`rpt-overrides`、`rpt-fonts`，以及每个模块一个 `rpt-module-<id>`。切换主题时只替换 `textContent`。
- **作用域**：所有规则挂在 `html.rpt-on` 下；让出给 Roam Studio 时移除 `rpt-on`，样式立即全部失效。
- **不读跨域样式表**：不再遍历 `document.styleSheets`。

### 4.2 Token 体系与明暗

- 约 40 个语义 token，例如 `--rpt-bg`、`--rpt-surface`、`--rpt-text`、`--rpt-text-muted`、`--rpt-accent`、`--rpt-link`、`--rpt-tag-bg`、`--rpt-date`、`--rpt-h1` 到 `--rpt-h3`、`--rpt-bullet`、`--rpt-border`、`--rpt-selection`、`--rpt-code-bg`、`--rpt-highlight`、`--rpt-sidebar-bg`、`--rpt-topbar-bg`，以及字体和字号 token。
- 每个主题是一个 TypeScript 调色板文件，包含 `light` 和 `dark` 两组值、字体、作者和许可证信息。
- `compile.ts` 把调色板编译成 `--rpt-x: light-dark(<light>, <dark>)`；外观由 `html` 上的 `color-scheme` 决定：Auto 跟随系统，Light 和 Dark 强制。
- 同时在 `html` 上设置 Blueprint 的 `bp3-dark`，让 Roam 自身的弹窗也变暗（让出给 RS 时不碰）。
- 环境要求：`light-dark()` 需要 Chromium 123+、Safari 17.5+、Firefox 120+，Roam 桌面版满足要求。

### 4.3 与 Roam Studio 共存

- **检测**：`roamAlphaAPI.depot.getInstalledExtensions()` 中 `rcvd+RoamStudio` 的 `running` 状态，加上 DOM 信号（`#roamstudio-theme` 样式槽位、`html.rs-*` class、`.roamstudio-dm-toggle`），用 MutationObserver 监听变化。
- **默认行为**：检测到 RS 运行时，我们进入「让出」状态：移除 `rpt-on`，不碰 `bp3-dark`，顶栏按钮变成提示样式，画廊顶部显示横幅。
- **用户选择**：
  - 「保持 Roam Studio」：记住选择，不再提示。
  - 「改用 Power Themes」：经用户点击确认后，调用 `roamAlphaAPI.depot.extension.disable({ id: 'rcvd+RoamStudio' })`，然后启用我们的主题；横幅里提供「恢复 Roam Studio」。
- **底线**：任何时候都不修改 RS 自己的 DOM 和样式；RS 停用后自动恢复我们的主题。

### 4.4 UI（Blueprint，作为 externals）

- **顶栏按钮**：单击循环 Auto、Light、Dark；带下拉菜单，可以快速切换最近用过的主题、打开画廊或定制面板。
- **主题画廊**：Blueprint `Dialog` 或 `Drawer`，避开顶栏。支持搜索，可按明暗、分类（经典、编辑器、中文、原创、Kortex）筛选，可收藏。卡片是用 CSS 实时渲染的缩略图，不再依赖 Firebase 图片；悬停时预览整个页面，离开后恢复。
- **定制面板**：放在 Depot 设置页里（`reactComponent`），分组折叠，每组显示改动数和重置按钮。颜色从主题色板里选，对比度低于 4.5:1 时给出警告；字体、字号、行高、内容宽度可调。
- **导入导出**：导出为 JSON 并复制到剪贴板（Depot 环境里下载会被拦截）；导入前先预览差异。
- **命令面板**：打开画廊、切换外观、下一个和上一个主题、随机主题、打开定制面板。
- **界面语言**：按 `navigator.language` 自动选择中文或英文。

### 4.5 可选模块

每个模块默认关闭，打开后才注入一个 `rpt-module-<id>` 槽位。首批：内容区宽度（窄、中、宽、满）、专注模式（淡化侧边栏和顶栏）、标题编号、中文排版优化（中英文间距、标点挤压、行高）、彩色标题、隐藏空块的 bullet、减少动效。全部原创实现，不复制 Roam Studio 的代码或 CSS（RS 是 MIT 协议，但我们只借鉴思路）。

### 4.6 主题目录（目标约 30 个家族）

| 分类 | 主题 |
|---|---|
| 经典（迁移） | Bear Gotham、Bear Panic、Bubblegum、Caesar、Darkage、Dracula、Float、Gambler、Hipster、Leyendecker（亮）和 Leyendarker（暗）合并为一族、Lilac、Magazine、Mermaid、Night Owlish、Rails（Orange 和 Purple 作为强调色选项）、Tokiwa、Zenithdecker |
| 编辑器配色（新增） | Nord、Tokyo Night、Rosé Pine、One（Dark 和 Light）、Kanagawa、GitHub |
| 中文阅读（新增） | 宣纸（霞鹜文楷，OFL）、墨韵（思源宋体 Noto Serif SC，OFL）。CJK 字体只在选中时按需加载，失败时回退到系统宋体或楷体 |
| 原创（新增） | Paper（纸感）、Glass（玻璃拟态）、Editorial（杂志排版）、High Contrast（AAA 无障碍） |
| Kortex 系列 | Kortex、Kortex Mono、Kortex Ocean |

每个主题都要满足：正文对文字背景 ≥ 4.5:1，次要文字 ≥ 3:1，由单元测试强制校验；在样例页上通过视觉检查（标题、引用、待办、标签、日期、代码、表格、侧边栏、弹窗、Desk）。

### 4.7 v2 设置迁移

- 只读迁移：新键不存在时，从 `currentThemeName` 推出主题家族和明暗；旧的逐变量覆盖（`roam-power-theme-<theme>-<var>`）只迁移强调色和字体，其余放弃，在发版说明里写清楚。
- 不删除旧键。

## 5. 目录结构

```
src/
  index.ts
  core/{lifecycle,settings-store,style-slots,appearance,coexistence,i18n}.ts
  settings/schema.ts
  themes/{tokens.ts,base.css,compile.ts,contrast.ts,registry.ts}
  themes/catalog/<id>.ts
  modules/<id>.css
  ui/{TopbarButton,Gallery,ThemeCard,Customize,ImportExport,Banner}.tsx
  ui/blueprint.d.ts
  commands.ts
  migrate-v2.ts
test/  (vitest + jsdom)
docs/adr/
docs/media/  (README 截图与 GIF)
```

## 6. 工具链

- webpack 5 + ts-loader，输出 ESM 格式的 `extension.js`；externals：`react` 对应 `React`，`react-dom` 对应 `ReactDOM`，`@blueprintjs/core` 对应 `Blueprint.Core`。CSS 用 `asset/source` 以字符串打包。
- vitest + jsdom、`tsc --noEmit`、eslint。
- `build.sh`：`npm ci && npm run build`，供 Depot 构建使用。
- 删除 `roamjs-scripts`、antd、CodeMirror、react-color、zustand、空的 `yarn.lock`、`.serena/`、`.DS_Store`、`src/output.json`；`.env` 不再提交。
- 本机 Node：`~/.nvm/versions/node/v22.16.0/bin`（shell 里的 `node` 函数会无限递归，命令中使用绝对路径）。
- 包体积目标：`extension.js` ≤ 400 KB（不含按需加载的字体）。

## 7. 任务

每个阶段结束都要跑：`npm run typecheck && npm run lint && npm test && npm run build`。

### 阶段 0：工具链与骨架
- [ ] 新建 `package.json` 脚本、`webpack.config.js`、`tsconfig.json`、`eslint.config.mjs`、`vitest.config.ts`，替换 `build.sh`
- [ ] 清理仓库杂物，更新 `.gitignore`
- [ ] 写 `docs/adr/0001-token-light-dark.md`、`0002-roam-studio-coexistence.md`、`0003-blueprint-externals.md`
- [ ] 验证：构建出只有骨架的 `extension.js`，能在 Roam 里加载和卸载

### 阶段 1：核心层
- [ ] `lifecycle.ts`：登记、逆序清理、单步失败不影响其他步骤、幂等加载
- [ ] `settings-store.ts` 与 `schema.ts`：类型化，加载时不写入，写入后在 Roam 返回新值前读到的仍是新值
- [ ] `style-slots.ts`、`appearance.ts`
- [ ] 测试：连续两次 `onload` 只有一份 UI；`onunload` 后 DOM、class、style 全部归零；某一步清理抛异常时其余步骤仍执行

### 阶段 2：Token 与主题管线
- [ ] `tokens.ts`、`base.css`（按 Roam 2026 年的 DOM 覆盖：顶栏、左右侧边栏、页面、块、引用、标签、日期、代码、表格、弹窗、Desk、AI 聊天面板）
- [ ] `compile.ts`、`contrast.ts`、`registry.ts`
- [ ] 先迁移 6 个旗舰主题：Bear Gotham、Dracula、Kortex、Lilac、Leyendecker、Night Owlish
- [ ] 测试：每个主题的 token 都齐全，并通过对比度校验
- [ ] 实测：6 个主题在明暗两种模式下各截一张图并人工检查

### 阶段 3：UI
- [ ] 顶栏按钮和菜单、主题画廊、定制面板、导入导出、命令面板命令、中英文案
- [ ] 实测：画廊不遮挡顶栏；悬停预览离开后能恢复；Esc 能关闭

### 阶段 4：与 Roam Studio 共存
- [ ] `coexistence.ts`、横幅、让出和接管流程
- [ ] 实测：只开 RS、只开我们、两者都开、启用后中途关掉 RS、中途再开启 RS，五种场景都没有样式混合，顶栏只有一个起作用的明暗按钮

### 阶段 5：主题批量
- [ ] 核对旧主题的来源和许可证；无法确认许可证的，按原作的风格重写配色，并注明灵感来源
- [ ] 迁移剩余经典主题；新增编辑器配色、中文、原创和 Kortex 系列
- [ ] 每个主题都要过对比度测试和明暗截图检查

### 阶段 6：模块与 v2 迁移
- [ ] 首批可选模块
- [ ] `migrate-v2.ts` 和测试
- [ ] 删除旧代码：`theme-manager-legacy`、`config/config.ts`、`src/themes/*/*.less|css`、antd 组件

### 阶段 7：文档与媒体
- [ ] 新建一个专门的演示 graph，内容全部是虚构示例，不出现任何个人信息
- [ ] 每个主题生成明暗截图，组成 README 对照表（`docs/media/themes/<id>-light|dark.webp`）
- [ ] 功能 GIF：快速切换、Auto 跟随系统、画廊悬停预览、定制颜色、导入导出、和 Roam Studio 共存横幅、中文排版模块
- [ ] 英文 `README.md` 和中文 `README.zh-CN.md`
- [ ] 提交前检查截图里没有真实邮箱、graph 名或个人内容

### 阶段 8：发布（需要你确认）
- [ ] 在测试 graph 用开发者扩展方式完成整体回归
- [ ] 把 `feat/v3-rebuild` 合并到 `main`
- [ ] 给 `Roam-Research/roam-depot` 提 PR，更新 `extensions/dragonforce2010/roam-power-themes.json` 的 `source_commit`

## 8. 验收

- 禁用插件后：`html` 和 `body` 上没有任何 `rpt-*` class，没有任何 `rpt-*` 样式槽位，没有我们挂载的 DOM。
- 启动和重复启用后：顶栏按钮只有一个，画廊根节点只有一个。
- 外观模式、当前主题、定制项在重新加载后保持不变。
- 每个主题明暗两种模式都能用，对比度测试全部通过。
- 和 Roam Studio 共存的五种场景都没有样式混合。
- `extension.js` ≤ 400 KB；只有选中的主题需要的字体会被加载。
- README 中英文都有，包含主题截图表和至少 6 个功能 GIF。

## 9. 风险

| 风险 | 应对 |
|---|---|
| Roam 的 DOM 在 2026 年有变化（顶栏已经改过） | `base.css` 以实测为准；挂载失败时只跳过该入口，并在命令面板保留入口 |
| `window.Blueprint.Core` 的版本或组件不符合预期 | 阶段 0 先实测读取 `window.Blueprint.Core` 有哪些组件，只用确认存在的 |
| 旧主题来源许可证不明确 | 重写配色，不直接复用原作的 CSS |
| CJK 字体体积大 | 只在选中时从 CDN 加载，并有系统字体回退 |
| 用户 v2 的细粒度定制丢失 | 只读迁移主要项，在发版说明里写清楚 |
