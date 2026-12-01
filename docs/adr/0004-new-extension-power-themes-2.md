# 0004 以新插件「Roam Power Themes 2.0」发布，不覆盖原插件

重写后的主题体系、设置键和界面与原 Roam Power Themes（Depot ID `dragonforce2010+roam-power-themes`）完全不兼容，原地升级会让老用户的主题突然变样，也无法读取旧插件的设置。因此 2.0 作为独立插件发布：仓库 `dragonforce2010/roam-power-themes-next`，Depot ID `dragonforce2010+roam-power-themes-next`，版本号从 `1.0.0` 开始，展示名为「Roam Power Themes 2.0」，命令前缀为 `Power Themes 2.0:`，设置键前缀为 `rpt-`。不保留 v2 设置迁移代码。

原插件被视为与 Roam Studio 同类的「竞争插件」，沿用 0002 的规则：Depot 报告它正在运行（无 Depot API 时看 `<body>` 上的旧主题 class）时 2.0 让出，由用户点击后通过 `roamAlphaAPI.depot.extension.disable` 关闭旧插件；2.0 从不改动旧插件的 DOM 或样式。
