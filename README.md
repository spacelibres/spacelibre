# spacelibre 自由太空
面向全球的非营利开源太空技术组织官网。Vue 3 + Vite，使用 Node 24。
运行 npm ci 和 npm run dev。npm test 使用本机 Chrome 检查多语言、布局与筛选。npm run build 生成 dist 静态站点。

## 提交规范
首次克隆后运行 git config core.hooksPath .githooks 启用提交检查。
初始基线为 0.0.0。每次提交运行 npm version patch --no-git-tag-version，在 CHANGELOG.md 顶部补充对应版本，运行测试和构建后提交。禁止跳号、重用版本或修改主次版本。
新增语言时在 locales.js 按现有顺序添加 23 项，必要时扩展 App.vue 的文字方向判断。未匹配的浏览器语言回退到英语。

## 来源
标志与色板来自 https://github.com/spacelibres/vi 的 Electric Orbit 浅色方案。全站支持 VI 六套官方预设，配色保存在当前浏览器。

## 生产部署

https://www.spacelibre.cn/hooks/github 接收 GitHub push 事件。独立的 slhook 用户读取 /etc/spacelibre.key 验签，通过 systemd 路径单元通知 slbuild 拉取公开仓库 main 最新版本。连续推送可合并。Caddy 只提供 /srv/spacelibre/current 静态文件。通过 https://www.spacelibre.cn/revision.txt 核对提交。

在 VPS 使用 journalctl -u spacelibre-build 查看日志，构建失败时可用 systemctl start spacelibre-build 重试。回滚请将 /srv/spacelibre/current 软链接原子切换至上一个 release 目录，同时修复 main，避免下一次推送覆盖回滚。deploy 下的服务配置由管理员单独安装，业务推送不会替换 /opt/spacelibre 下的部署脚本、systemd 单元或 Caddy 配置。维护 LEOPNT 别名时请勿重新加入 www.spacelibre.cn。


## 开源卫星专题
访问 /#satellites。22 种界面语言均有入口，技术正文目前使用简体中文、繁体中文与英文。
在独立 Python 环境运行 python -m pip install sgp4==2.25 和 python reference.py 重新生成 orbit.json。来源为 ESA dSGP4 测试集固定提交中的公开历史 TLE，来源链接见 JSON。npm test 使用 satellite.js 重算历元后 0、30、60、90 分钟的 TEME 位置，检查三维差值小于 0.001 米。该阈值仅用于软件回归。没有执行上游 dSGP4、NOS3 或星上软件。
