# spacelibre 自由太空
面向全球的非营利开源太空技术组织官网。Vue 3 + Vite，使用 Node 24。
运行 npm ci 和 npm run dev。npm test 使用本机 Chrome 检查多语言、布局与筛选。npm run build 生成 dist 静态站点。

## 提交规范
首次克隆后运行 git config core.hooksPath .githooks 启用提交检查。
初始基线为 0.0.0。每次提交运行 npm version patch --no-git-tag-version，在 CHANGELOG.md 顶部补充对应版本，运行测试和构建后提交。禁止跳号、重用版本或修改主次版本。
新增语言时在 locales.js 按现有顺序添加 23 项，必要时扩展 App.vue 的文字方向判断。未匹配的浏览器语言回退到英语。

## 来源
标志与色板来自 https://github.com/spacelibres/vi 的 Electric Orbit 浅色方案。地图使用 Natural Earth 公有领域数据，经 world-atlas 2 转换为 land-110m.json。轨道为示意图。
