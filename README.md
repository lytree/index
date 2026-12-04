# Home

一个基于 **Vue 3 + Vite + TypeScript** 的个人主页项目，提供时间展示、一言与常用网站导航等功能。整体使用 Vue Vapor 模式 + JSX 编写，最大化首屏渲染性能。


## 功能特性

- 载入动画与欢迎文案

- 实时时间与日期展示

- Hitokoto 一言

- 常用网站导航链接

- 一言请求超时与失败回退

- 背景图加载失败/超时兜底

- 移动端适配

- 自定义光标动画

- 壁纸背景与切换

## 配置

- 复制 `.env.example` 为 `.env`，修改站点名称、作者、地址、简介与建站日期。
- 社交链接在 `src/assets/socialLinks.json` 中配置；暂不展示的账号可直接删除对应项。
- 常用站点在 `src/assets/siteLinks.json` 中配置，`icon` 使用 Iconify 图标名称。

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm build
```

## License

本项目采用 `MIT` 协议，详见 [LICENSE](./LICENSE)。
