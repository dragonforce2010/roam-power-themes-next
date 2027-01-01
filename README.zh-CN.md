# Roam Power Themes 2.0

**点一下，给你的图谱换身衣服。鼠标停在 33 个主题系列中的任意一个上，你自己的笔记立刻换装，亮色暗色都有。还能调颜色和字体，或用工具条给文字加样式。**

![Roam Power Themes 2.0](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/market.gif)

- 🎨 **先试再选。** 悬停就在你自己的笔记上预览，点击保留。
- 🌗 **白天亮，晚上暗。** 自动模式跟随系统。
- 🖍️ **给文字上色。** 选中文字，格式工具条就会出现。

> **这是一个全新的插件。** Power Themes 2.0 是从头重写的版本，在 Roam Depot 中作为独立插件发布，不与原来的 *Roam Power Themes* 共享设置；两者同时启用时，2.0 会自动暂停并提示你一键关闭旧版。

![同一页面：琉璃（亮色）与东京之夜（暗色）](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/hero.webp)

**▶ 观看 2 分钟英文演示视频（YouTube）：** [https://youtu.be/9y3LiSvppjI](https://youtu.be/9y3LiSvppjI)

[![Power Themes 2.0 演示视频](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/video-thumbnail.webp)](https://youtu.be/9y3LiSvppjI)

[English README](https://github.com/dragonforce2010/roam-power-themes-next/blob/main/README.md)

## 亮点

- **33 个主题系列、66 个变体**：每个主题都有亮色和暗色两套，所有文字颜色都经过 WCAG 对比度校验（正文 ≥ 4.5:1）。
- **一键切换 自动 / 亮色 / 暗色**：自动模式跟随系统，选择会被记住。
- **主题画廊实时预览**：鼠标悬停卡片，你自己的笔记立即换装；点击即应用。支持搜索、按系列筛选、收藏。
- **任意主题都能自定义**：强调色、链接、标题、标签、高亮颜色（亮暗成对），以及字体、字号、行高、页面宽度、圆角；每组可一键重置。
- **文字格式工具条**：编辑时选中文字即可设置颜色、背景、字号、粗细、字体、下划线，保存为普通的 Roam 标记。
- **可选模块**：专注模式、彩虹缩进线、标题色条、卡片式引用、舒适表格、中文排版优化、减少动效。默认关闭，关闭时零开销。
- **与其他主题插件和平共处**：检测到 Roam Studio 或旧版 Roam Power Themes 正在运行时自动暂停，不会混合样式，一键即可切换。
- **中英双语界面**（默认英文，可在设置中切换为简体中文）。
- **轻量整洁**：约 100 KB，使用 Roam 自带的 Blueprint 界面，禁用后清理所有样式与元素。

## 安装

1. 在 Roam 左侧栏打开 **Roam Depot**。
2. 搜索 **Roam Power Themes 2.0** 并点击 **Install**。
3. 点击顶栏（搜索框旁）的主题按钮选择主题。

## 使用

### 切换外观

![顶栏切换自动、亮色、暗色](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/appearance.gif)

顶栏第一个按钮按 **自动 → 亮色 → 暗色** 循环；第二个按钮打开菜单：最近使用的主题、主题画廊、自定义、导入导出。命令面板中也都有对应命令（`Power Themes: …`）。

### 浏览与预览主题

![主题画廊实时预览](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/gallery.gif)

### 自定义

![自定义颜色与排版](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/customize.gif)

所有改动都叠加在当前主题之上，切换主题时保留。颜色成对提供亮/暗两种色调，也可以自己输入，例如 `#0b5cd5 / #82b4ff`；颜色不易阅读时会给出提示。

### 文字格式，不用记语法

![格式工具条](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/format-toolbar.gif)

编辑块时选中文字，工具条就会出现：**加粗**、*斜体*、~~删除线~~、高亮、`代码`、文字颜色、背景色、字号、粗细、字体、下划线和清除。样式以普通 Roam 标记保存：

```
^^consistent steps^^#[[rpt:c=violet;b=yellow;w=7;s=lg;]]
```

标签会被隐藏，用来给紧挨着的高亮设置样式。没有安装插件时，文字只是显示为高亮加一个标签，内容不会丢失。

Roam 会为每个标签自动建一个页面，多试几种样式后会留下一些空的 `rpt:` 页面。在命令面板运行 **Power Themes 2.0: Remove unused style tags**，会先列出没有任何块在用的样式页面，确认后才删除。

### 模块

![可选模块](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/modules.gif)

### 同时在用 Roam Studio？

![Roam Studio 运行时 Power Themes 自动暂停](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/gifs/roam-studio.gif)

两个主题插件同时生效会互相混合样式。Roam Studio 运行时，Power Themes 会移除自己的主题（保留界面）并显示提示：保留 Roam Studio，或改用 Power Themes（通过 Roam Depot 暂停 Roam Studio）。不会改动 Roam Studio 自己的设置，也可以在同一提示里重新启用它。

### 导入 / 导出

把主题、外观、自定义和模块导出为 JSON（复制到剪贴板），在另一个 graph 中导入；应用前会先显示有多少项设置会改变。

## 主题一览

### Kortex 系列 (3)

<details open><summary><b>Kortex</b> — 安静的黑白灰，靠层次而不是颜色说话。</summary>

![Kortex light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/kortex.webp)

</details>

<details><summary><b>Kortex 等宽 · Kortex Mono</b> — Kortex 的黑白结构，全部换成等宽字体。</summary>

![Kortex Mono light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/kortex-mono.webp)

</details>

<details><summary><b>Kortex 海洋 · Kortex Ocean</b> — Kortex 的克制，只加一抹海洋蓝。</summary>

![Kortex Ocean light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/kortex-ocean.webp)

</details>


### 原创 (4)

<details><summary><b>纸本 · Paper</b> — 带细微纹理的暖色纸张，配书卷气的衬线体。</summary>

![Paper light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/paper.webp)

</details>

<details open><summary><b>琉璃 · Glass</b> — 磨砂玻璃面板，背后是柔和的极光。</summary>

![Glass light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/glass.webp)

</details>

<details><summary><b>编辑部 · Editorial</b> — 瑞士风排版：紧凑的粗体标题，黑白配电光蓝。</summary>

![Editorial light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/editorial.webp)

</details>

<details><summary><b>高对比 · High Contrast</b> — 最高可读性（AAA）：纯黑白、醒目焦点、链接带下划线。</summary>

![High Contrast light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/high-contrast.webp)

</details>


### 中文阅读 (2)

<details open><summary><b>宣纸 · Xuan Paper</b> — 宣纸、墨色与朱砂印，霞鹜文楷排版，适合长时间中文阅读。 <sub>LXGW WenKai (SIL OFL)</sub></summary>

![Xuan Paper light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/xuanzhi.webp)

</details>

<details><summary><b>墨韵 · Ink Wash</b> — 水墨灰与黛蓝，思源宋体排版，安静如书房。 <sub>Noto Serif SC (SIL OFL)</sub></summary>

![Ink Wash light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/moyun.webp)

</details>


### 编辑器配色 (6)

<details><summary><b>北境 · Nord</b> — 北极般的冷蓝：夜里是 Polar Night，白天是 Snow Storm。 <sub>Nord by Arctic Ice Studio (MIT)</sub></summary>

![Nord light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/nord.webp)

</details>

<details open><summary><b>东京之夜 · Tokyo Night</b> — 霓虹下的东京夜色；白天是 Tokyo Day。 <sub>Tokyo Night by enkia (MIT)</sub></summary>

![Tokyo Night light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/tokyo-night.webp)

</details>

<details><summary><b>玫瑰松 · Rosé Pine</b> — 松木、绒毛与一点苏活区情调；白天是 Dawn。 <sub>Rosé Pine (MIT)</sub></summary>

![Rosé Pine light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/rose-pine.webp)

</details>

<details><summary><b>One</b> — Atom 的 One Dark 与 One Light，经典编辑器双子。 <sub>One Dark / One Light from Atom (MIT)</sub></summary>

![One light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/one.webp)

</details>

<details><summary><b>神奈川 · Kanagawa</b> — 取自《神奈川冲浪里》：夜是 Wave，昼是 Lotus。 <sub>Kanagawa by rebelot (MIT)</sub></summary>

![Kanagawa light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/kanagawa.webp)

</details>

<details><summary><b>GitHub</b> — 熟悉的 GitHub Primer 配色，亮暗两套默认主题。 <sub>GitHub Primer primitives (MIT)</sub></summary>

![GitHub light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/github.webp)

</details>


### 经典（重新设计） (18)

<details><summary><b>哥谭 · Bear Gotham</b> — 深青色夜晚配玉绿点缀，白天是温暖的纸色。</summary>

![Bear Gotham light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/bear-gotham.webp)

</details>

<details><summary><b>熊之惊慌 · Bear Panic</b> — 炭黑夜色配一抹亮粉，白天是淡淡的腮红白。</summary>

![Bear Panic light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/bear-panic.webp)

</details>

<details><summary><b>泡泡糖 · Bubblegum</b> — 糖果粉配薄荷绿，俏皮又不失可读性。</summary>

![Bubblegum light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/bubblegum.webp)

</details>

<details><summary><b>凯撒 · Caesar</b> — 帝国绯红与金色，标题用罗马碑刻体。</summary>

![Caesar light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/caesar.webp)

</details>

<details><summary><b>黑暗时代 · Darkage</b> — 羊皮纸与烛光琥珀，像深夜的抄经室。</summary>

![Darkage light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/darkage.webp)

</details>

<details open><summary><b>德古拉 · Dracula</b> — 经典 Dracula 配色，亮色版采用官方的 Alucard。 <sub>Dracula color scheme (MIT), draculatheme.com</sub></summary>

![Dracula light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/dracula.webp)

</details>

<details><summary><b>浮云 · Float</b> — 轻盈的天空蓝，大量留白。</summary>

![Float light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/float.webp)

</details>

<details><summary><b>赌徒 · Gambler</b> — 牌桌的绿呢与金色筹码。</summary>

![Gambler light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/gambler.webp)

</details>

<details><summary><b>文艺范 · Hipster</b> — 复古芥末黄、青绿色和几何字体。</summary>

![Hipster light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/hipster.webp)

</details>

<details><summary><b>莱恩德克 · Leyendecker</b> — 黄金时代插画风：奶油纸、藏青墨和赤陶色；暗色即 Leyendarker。</summary>

![Leyendecker light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/leyendecker.webp)

</details>

<details><summary><b>丁香 · Lilac</b> — 柔和的薰衣草白天，丝绒般的梅紫夜晚。</summary>

![Lilac light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/lilac.webp)

</details>

<details><summary><b>杂志 · Magazine</b> — 杂志排版：大号衬线标题，配一抹刊头红。</summary>

![Magazine light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/magazine.webp)

</details>

<details><summary><b>人鱼 · Mermaid</b> — 海玻璃般的青绿，点缀珍珠紫。</summary>

![Mermaid light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/mermaid.webp)

</details>

<details><summary><b>夜猫子 · Night Owlish</b> — Night Owl 的深海蓝，适合熬夜；白天是 Light Owl。 <sub>Night Owl by Sarah Drasner (MIT)</sub></summary>

![Night Owlish light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/night-owlish.webp)

</details>

<details><summary><b>铁轨 · Railscast</b> — Railscasts 配色：暖炭灰、铜色和金色。 <sub>Railscasts color scheme by Ryan Bates</sub></summary>

![Railscast light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/railscast.webp)

</details>

<details><summary><b>铁轨·紫 · Railscast Purple</b> — Railscast 的暖炭灰，换上薰衣草紫。 <sub>Railscasts color scheme by Ryan Bates</sub></summary>

![Railscast Purple light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/railscast-purple.webp)

</details>

<details><summary><b>常磐 · Tokiwa</b> — 和纸上的常磐绿，点缀弁柄红。</summary>

![Tokiwa light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/tokiwa.webp)

</details>

<details><summary><b>天顶 · Zenithdecker</b> — Leyendecker 的现代版：冷调蓝、铜色与优雅衬线。</summary>

![Zenithdecker light and dark](https://raw.githubusercontent.com/dragonforce2010/roam-power-themes-next/main/docs/media/themes/zenithdecker.webp)

</details>


## 脚本接口

在 `roam/js`、SmartBlocks 或自动化中使用：

```js
window.roamPowerThemes.themes();               // [{ id, name, category }, …]
window.roamPowerThemes.select("nord");         // 主题存在时返回 true
window.roamPowerThemes.setAppearance("dark");  // "auto" | "light" | "dark"
window.roamPowerThemes.current();              // { theme, appearance, scheme, active }
```

## 从旧版 Roam Power Themes 迁移

Power Themes 2.0 是独立的新插件，默认使用 Kortex 主题，不会读取旧版插件的设置。安装 2.0 并选好主题后，在 Roam Depot 中关闭旧版即可；2.0 显示的提示条也可以一键帮你关闭。许多经典主题在 2.0 中得到保留，并重新设计了配套的亮色和暗色版本。

## 隐私

Power Themes 完全在浏览器中运行。少数主题和字体选项会在使用时从 Google Fonts 或 jsDelivr 加载网络字体。预览也算使用：在主题库里把鼠标移到（或用 Tab 选到）这类主题上，同样会加载它的字体。

## 开发

```bash
npm ci
npm run check        # 类型检查、lint、1100+ 个测试、生产构建
node scripts/dev-server.mjs
```

然后在 Roam 的开发者控制台执行：`roamAlphaAPI.depot.developer.install({ url: "http://127.0.0.1:8765" })`。

真实 graph 端到端回归：修改 [`scripts/e2e/roam-e2e.mjs`](https://github.com/dragonforce2010/roam-power-themes-next/blob/main/scripts/e2e/roam-e2e.mjs) 里的 `GRAPH`（请用测试 graph），然后运行 `ego-browser nodejs < scripts/e2e/roam-e2e.mjs`（13 项检查）。

架构决策见 [`docs/adr`](https://github.com/dragonforce2010/roam-power-themes-next/blob/main/docs/adr)，设计方案见 [`docs/superpowers/plans`](https://github.com/dragonforce2010/roam-power-themes-next/blob/main/docs/superpowers/plans)。

## 致谢

来自开源项目的配色在每个主题旁注明：Dracula、Night Owl、Nord、Tokyo Night、Rosé Pine、One Dark/Light、Kanagawa、GitHub Primer、Railscasts。字体：霞鹜文楷、思源宋体（SIL OFL）以及 Google Fonts 上的 Literata、Inter Tight、Playfair Display、Source Serif 4、Cinzel、Cormorant Garamond、Josefin Sans、Rubik、JetBrains Mono。外观模式、可选模块等思路受到优秀的 [Roam Studio](https://github.com/rcvd/RoamStudio) 启发。

## 支持

如果 Power Themes 让你的笔记更舒服，欢迎通过 [PayPal 请我喝杯咖啡](https://www.paypal.com/paypalme/codingmonkey)。问题与建议请提交到 [Issues](https://github.com/dragonforce2010/roam-power-themes-next/issues)。

MIT License
