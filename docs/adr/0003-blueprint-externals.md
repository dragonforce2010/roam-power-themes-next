# 0003 UI 使用 Roam 运行时提供的 Blueprint、React、ReactDOM

v2 打包了 antd，导致 extension.js 达到 1.8 MB，而且界面风格和 Roam 原生不一致。v3 把 `react`、`react-dom`、`@blueprintjs/core` 设为 webpack externals，分别对应 `window.React`、`window.ReactDOM`、`window.Blueprint.Core`，只使用实测确认 Roam 提供的组件，并把包体积上限设为 400 KB。
