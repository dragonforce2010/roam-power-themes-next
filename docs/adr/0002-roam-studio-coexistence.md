# 0002 与 Roam Studio 共存：检测后由用户选择主导方

两个主题插件同时改全局样式会互相混合，靠提高选择器优先级去覆盖既脆弱又会和对方互相争抢。因此检测到 Roam Studio 正在运行时，Power Themes 默认让出（移除 `html.rpt-on`，不碰 `bp3-dark`），只保留自己的 UI；用户点击确认后才通过 `roamAlphaAPI.depot.extension.disable` 暂停 Roam Studio。任何时候都不修改 Roam Studio 自己的 DOM 或样式。
