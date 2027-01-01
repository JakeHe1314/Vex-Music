# 安全说明

Vex 音乐是一个本地优先的单文件网页播放器，也附带一个 Electron 桌面壳。这个文件说明仓库里做了什么防护、哪些数据会去哪里，以及发现问题后怎么反馈。

## 支持的版本

| 版本 | 是否维护 |
| --- | --- |
| `main` 分支 / v1.x | 是 |
| 早期 `Vex-bate2`、`Vex-bate3` 仓库 | 否，仅保留作历史版本 |

## 报告问题

如果发现安全问题，优先使用 GitHub 仓库的 **Security → Report a vulnerability** 私密反馈；不方便的话再开 Issue，但不要在 Issue 里贴 Cookie、登录二维码、Token、手机号或带个人信息的截图。

请尽量写清楚：影响文件、复现步骤、浏览器 / 系统版本，以及你认为可能造成的后果。

## 仓库里不放什么

- 不放网易云 `MUSIC_U`、`__csrf` 等登录 Cookie，也不放任何人的手机号、邮箱、账号资料。
- 不放 API Key、账号密码、GitHub Token、私有服务地址或带鉴权的 URL。
- 不放本地绝对路径、个人音乐文件或从浏览器导出的 `localStorage` 数据。

公开仓库里的默认接口都是已经写在前端里的公开地址：

- `https://vexmusic-api.netlify.app/api`（默认云端音源接口）
- `https://api.vkeys.cn`、`https://api.injahow.cn`、`https://music.163.com`（公开解析 / 直链）
- `https://p4.music.126.net`（封面图 CDN）
- `http://127.0.0.1:3000`（仅当你本机启动自建接口时使用）

这些第三方服务不由仓库维护者控制，可能限流、记录请求或随时失效。**不要把不可信站点当成官方页面输入网易云 Cookie**；最稳妥的方式是在本机运行自己的 `NeteaseCloudMusicApi`，在“高级设置”里填 `http://127.0.0.1:3000`，或自建带鉴权的代理服务。

## 你的数据放在哪

- 歌单、歌曲元数据、歌词、收藏、主题、音量、音源配置：只写当前浏览器的 `localStorage`。
- 网易云登录状态：由前端发给你当前配置的音源接口（默认云端接口或你填写的自建地址），用来换取登录状态、VIP 歌曲地址和歌单信息；仓库本身没有后端，也不保存这些数据。
- 桌面端：数据存在 Electron 自己的用户目录里；清除应用数据即可退出登录 / 重置本地记录。
- 想让登录状态失效：在网页里退出网易云账号并清除本站点数据，或删除桌面端用户数据目录。

## 桌面端的安全策略

`desktop/main.cjs` 里做了这些限制：

- `contextIsolation: true`、`nodeIntegration: false`、`sandbox: true`、`webSecurity: true`。
- preload 只通过 `contextBridge` 暴露只读的版本号与平台信息，不暴露 `ipcRenderer`、`require` 或文件系统。
- 只加载应用包内的 `web/index.html`；拦截其他页面导航，`http/https` 外链交给系统默认浏览器，`file:`、`javascript:` 等协议一律不放行。
- 拒绝新开窗口和内嵌 WebView。
- 权限请求默认拒绝，只允许页面全屏。
- 打包版关闭 DevTools；不引入远程模块，不关闭同源策略。
- 不自动更新、不下载执行外部二进制文件。

还没有做代码签名，所以 Windows 首次运行可能弹 SmartScreen；请只从 [GitHub Releases](https://github.com/JakeHe1314/Vex-Music/releases) 下载，不要运行来源不明的“Vex 桌面版”。

## GitHub Actions

- `build-desktop.yml` 只用 GitHub 自动提供的 `GITHUB_TOKEN`（`contents: write` 用来上传 Release 资产），没有配置任何额外 Secrets。
- `pages.yml` 只读仓库内容并部署静态页面，权限是 `contents: read`、`pages: write`、`id-token: write`。
- 工作流只使用官方 `actions/*` 和 GitHub 托管 runner，不使用 `pull_request_target`，不执行来自 Issue / PR 评论的任意脚本。
- 公开仓库不建议开启“允许 fork 的 PR 自动跑带 Secrets 的工作流”。

## 版权说明

Vex 音乐是非官方个人项目，与网易云音乐没有关联。内置歌曲元数据、专辑封面、歌词和第三方解析结果版权归原作者和平台所有；仓库只用于前端学习和个人使用，不要用于商业分发音频或批量抓取。
