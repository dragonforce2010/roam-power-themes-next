/**
 * Optional modules: small tweaks the user switches on. Each one is a stylesheet in
 * its own slot (`rpt-module-<id>`), present only while the module is on and a theme
 * is active, painting only with theme tokens so it fits every theme.
 */
export interface Module {
  id: string;
  label: string;
  labelZh: string;
  description: string;
  descriptionZh: string;
  css: string;
}

export const MODULES: readonly Module[] = [
  {
    id: "focus",
    label: "Focus mode",
    labelZh: "专注模式",
    description: "fade the top bar and sidebars until you hover them",
    descriptionZh: "淡化顶栏和侧边栏，鼠标移上去才恢复",
    css: `:root.rpt-on .rm-topbar, :root.rpt-on .roam-sidebar-container, :root.rpt-on #right-sidebar { opacity: 0.28; transition: opacity 180ms ease; }
:root.rpt-on .rm-topbar:hover, :root.rpt-on .roam-sidebar-container:hover, :root.rpt-on #right-sidebar:hover, :root.rpt-on .rm-topbar:focus-within { opacity: 1; }`,
  },
  {
    id: "cjk",
    label: "Chinese typography",
    labelZh: "中文排版优化",
    description: "space between Chinese and Latin text, trimmed punctuation, roomier lines",
    descriptionZh: "中英文之间自动留白、标点挤压、更舒展的行距",
    css: `:root.rpt-on .rm-block-text, :root.rpt-on textarea.rm-block-input {
  text-autospace: ideograph-alpha ideograph-numeric;
  text-spacing-trim: trim-start;
  line-break: strict;
}
:root.rpt-on .roam-block-container:not(.rm-heading-level-1):not(.rm-heading-level-2):not(.rm-heading-level-3) > .rm-block-main .rm-block-text { line-height: max(var(--rpt-line-height), 1.75); }`,
  },
  {
    id: "rainbow-indent",
    label: "Rainbow indent guides",
    labelZh: "彩虹缩进线",
    description: "color the nesting lines by depth",
    descriptionZh: "按层级给缩进竖线上色",
    css: [1, 2, 3, 4, 5, 6]
      .map((level, i) => {
        const tokens = ["--rpt-accent", "--rpt-h2", "--rpt-h3", "--rpt-tag", "--rpt-link", "--rpt-bullet"];
        return `:root.rpt-on .rm-level-${level} > .rm-multibar, :root.rpt-on .rm-block-children.rm-level-${level} > .rm-multibar { border-left: 1.5px solid color-mix(in srgb, var(${tokens[i]}) 55%, transparent) !important; }`;
      })
      .join("\n"),
  },
  {
    id: "heading-bars",
    label: "Heading accents",
    labelZh: "标题色条",
    description: "a colored bar beside H1–H3 blocks",
    descriptionZh: "在一到三级标题左侧显示色条",
    css: `:root.rpt-on .rm-heading-level-1 > .rm-block-main, :root.rpt-on .rm-heading-level-2 > .rm-block-main, :root.rpt-on .rm-heading-level-3 > .rm-block-main { position: relative; }
:root.rpt-on .rm-heading-level-1 > .rm-block-main::before, :root.rpt-on .rm-heading-level-2 > .rm-block-main::before, :root.rpt-on .rm-heading-level-3 > .rm-block-main::before {
  content: ""; position: absolute; left: -14px; top: 22%; bottom: 22%; width: 3px; border-radius: 3px; background: var(--rpt-accent);
}
:root.rpt-on .rm-heading-level-2 > .rm-block-main::before { background: var(--rpt-h2); }
:root.rpt-on .rm-heading-level-3 > .rm-block-main::before { background: var(--rpt-h3); opacity: 0.8; }`,
  },
  {
    id: "soft-references",
    label: "Card references",
    labelZh: "卡片式引用",
    description: "show linked references and embeds as soft cards",
    descriptionZh: "把引用和嵌入显示为柔和的卡片",
    css: `:root.rpt-on .rm-reference-item, :root.rpt-on .rm-embed-container { border: none !important; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06), 0 6px 18px rgba(0, 0, 0, 0.06); padding: 6px 10px; margin: 8px 0; }`,
  },
  {
    id: "wide-tables",
    label: "Comfortable tables",
    labelZh: "舒适表格",
    description: "zebra rows and roomier cells",
    descriptionZh: "斑马纹行与更宽松的单元格",
    css: `:root.rpt-on .roam-table td, :root.rpt-on .roam-table th, :root.rpt-on table.bp3-html-table td, :root.rpt-on table.bp3-html-table th { padding: 8px 12px !important; }
:root.rpt-on .roam-table tbody tr:nth-child(even), :root.rpt-on table.bp3-html-table tbody tr:nth-child(even) { background: color-mix(in srgb, var(--rpt-surface) 70%, transparent); }`,
  },
  {
    id: "reduce-motion",
    label: "Reduce motion",
    labelZh: "减少动效",
    description: "turn off animations and transitions",
    descriptionZh: "关闭动画与过渡效果",
    css: `:root.rpt-on *, :root.rpt-on *::before, :root.rpt-on *::after { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; scroll-behavior: auto !important; }`,
  },
];

export const MODULE_IDS = MODULES.map((module) => module.id);
