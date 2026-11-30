# 0001 主题统一为语义 token，并用 light-dark() 同时提供明暗

每个主题只定义一组语义 token（背景、文字、强调色、链接、标签等）的明暗两套取值，编译成 `--rpt-*: light-dark(<亮>, <暗>)`，再由一份共享的 `base.css` 把 Roam 的选择器映射到这些 token。这样所有主题自动支持 Auto/Light/Dark、用户定制和对比度校验，代价是 25 套旧主题需要重写成调色板，且依赖 Chromium 123+ / Safari 17.5+ / Firefox 120+。
