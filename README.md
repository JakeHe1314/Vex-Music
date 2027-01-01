<p align="center">
  <img src="assets/logo.png" alt="Vex 音乐" width="180">
</p>

<h1 align="center">Vex 音乐</h1>
<p align="center">把歌钉在时间里 · 一张张可以翻听的纸质音乐卡片</p>

<p align="center">
  <a href="https://github.com/JakeHe1314/Vex-Music/releases/latest">下载 Windows 桌面版</a>
  ·
  <a href="index.html">单文件网页版</a>
  ·
  <a href="#本地运行">本地运行</a>
  ·
  <a href="SECURITY.md">安全说明</a>
</p>

<p align="center">
  <img src="assets/poster.jpg" alt="Vex 音乐海报：一张张可以翻听的纸质音乐卡片" width="520">
</p>

Vex 是我自己想做的一个音乐播放器：打开以后不是一排冷冰冰的列表，而是一面贴着歌的纸片墙。每首歌是一张拍立得或者便签，点到哪首就播哪首，歌词会跟着旋律一句句亮起来。

这个项目从 2026 年底开始断断续续改，最早只有纸片首页，后来慢慢加上了液态玻璃主题、Folia 3D 沉浸歌词、追踪 / 大字 / 滚动几种歌词模式、运镜、曲库抽屉，还有现在这个 **2027 新年特别版**。整个网页端就是一个 `index.html`，没有框架也没有打包步骤，下载下来双击就能用。另外我用 Electron 给它套了一个桌面壳，Windows 免安装便携版由 GitHub Actions 免费构建。

> 非官方项目，和网易云音乐没有隶属关系。仓库里只有前端代码，没有放任何账号、Cookie、Token 或私有密钥。

## 先看几张图

### 开场：一块会旋开的玻璃万花筒

![加载中的玻璃万花筒](assets/intro-loading.jpg)

第一次打开会先看到这块透明玻璃万花筒。它不是一个只播 1.2 秒就消失的过场动画，而是真的加载遮罩：后台会并行把曲库、封面、音频、主题、歌词记忆和本地收藏准备好，加载完才加速旋开、碎片散开进入主界面。右上角能关玻璃音效或直接跳过，加载慢 / 失败时会出“重试 / 跳过进入”，减少动效模式会降级成静态玻璃海报淡出。

![玻璃碎片散开、露出主界面](assets/intro-opening.jpg)

### 纸片首页与新年特别版

![纸片首页和 2027 新年特别版](assets/home.jpg)

首页是纸片卡片墙，每张卡片带封面、歌名、歌手和一句歌词；左上角是 2027 新年倒计时，收藏、收藏板、纸片队列和曲库抽屉都在左下角那台“VEX 控制台”里。切歌、收藏时会飞纸屑 / 盖新年限定章，不喜欢新年皮肤的话设置里可以随时关掉，回到普通纸片或液态玻璃主题。

![曲库抽屉](assets/library.jpg)

曲库内置了 29 首歌和一个 10 首的新年歌单，支持按歌名 / 歌手搜索、切换分类，也能用搜索接口往曲库里加歌。

### 沉浸歌词

![沉浸歌词 · 暖金](assets/immersive-lyrics.jpg)

![追踪模式 · 音乐拍立得](assets/tracking-polaroid.jpg)

沉浸歌词是我花时间最多的部分。暗色毛玻璃场景、逐字高亮、翻译开关、运镜和镜头跟随都在一起：滚动模式像在看一条会呼吸的歌词河，追踪模式会在左边滑出一张音乐拍立得，大字模式把当前句放到舞台正中间。背景和光晕会跟着封面取色变化，低配设备或 `prefers-reduced-motion` 下会自动收敛动效。

![沉浸歌词 · 大字模式](assets/immersive-big.jpg)

### 手机上也还能看

<p align="center">
  <img src="assets/mobile-intro.jpg" alt="手机竖屏开场" width="300">
  &nbsp;&nbsp;
  <img src="assets/mobile-home.jpg" alt="手机首页" width="300">
</p>

页面按 390px 手机竖屏和横屏分别调过布局，开场万花筒、首页纸片和播放栏不会互相压住；横屏手机也有单独分支，不会让拍立得顶到底部播放栏上。

## 现在能做什么

- **两套主主题 + 新年限定**：纸片和液态玻璃随时切换；2027 新年主题有纸签、倒计时、限定盖章、纸屑和单独的新年歌单，可以单独关掉。
- **真正的加载遮罩**：透明玻璃镜像万花筒 + 环形进度 + 逐片点亮，背后是 6 个真实初始化任务（曲库、封面、音频、主题、歌词记忆、收藏）；支持进入 / 跳过 / 玻璃音效，加载失败能重试或跳过进入；首次必须用户手势才会创建 / 解锁音频。
- **开场兼容性**：`prefers-reduced-motion` 静态海报淡出、无 WebGL / WebGL 上下文丢失时回退到 SVG 玻璃海报、内置浏览器面板从 0×0 恢复时不会误报超时或卡死。
- **沉浸歌词**：滚动 / 追踪 / 大字三种模式，逐字高亮、翻译、运镜开关、镜头随歌词切句平滑横移；支持跟随封面取色。
- **曲库和歌单**：内置 29 首曲目、新年歌单、搜索、分类、收藏板、纸片队列和“纸片猜歌”小游戏。
- **播放控制**：前面悬浮一个小播放条，倍速、定时关闭、音量、音效、玻璃音效、本地音乐、加歌都在控制台里。
- **账号与音源**：支持扫码 / 手机号登录网易云，登录后可播 VIP 完整版；也可以手填自建 `NeteaseCloudMusicApi` 地址，或者切到本机 `127.0.0.1:3000` 调试。
- **桌面端**：Electron 壳，原生窗口和图标，支持 Windows 便携版；使用 `contextIsolation`、`sandbox`、禁用 Node 注入，外部链接只交给系统浏览器打开。

## 本地运行

最简单的方式：下载 `index.html`，双击用 Edge / Chrome 打开。

想在本地起服务：

```bash
python -m http.server 8080
# 浏览器打开 http://localhost:8080/
```

> 部分第三方解析接口对 `file://` 的跨域限制比较严，接口偶尔抽风时换成 `http://localhost` 会稳一些。

> 仓库里也带了 `.github/workflows/pages.yml`。想在线打开的话，先在仓库 Settings → Pages 里把 Build and deployment 的 Source 选成 GitHub Actions，再手动运行一次这个工作流，之后就会发布到 `https://jakehe1314.github.io/Vex-Music/`。

## 桌面端

Windows 免安装版可以直接去 [Releases](https://github.com/JakeHe1314/Vex-Music/releases/latest) 下载 `Vex-Music-1.0.0-portable.exe`，双击运行。它不需要安装，也没有服务器成本。

> 桌面端没有做商业代码签名，Windows SmartScreen 第一次可能会拦一下，点“更多信息 → 仍要运行”就行。

自己构建：

```bash
cd desktop
npm install
npm run start   # 本地运行 Electron
npm run dist    # 打包 Windows 便携 exe 到 desktop/dist/
```

仓库里的 [`.github/workflows/build-desktop.yml`](.github/workflows/build-desktop.yml) 会在桌面端文件更新后自动在 `windows-latest` 上构建，上传 Actions Artifact，并把最新便携版挂到 Release。全程用 GitHub 自带的 `GITHUB_TOKEN` 和免费额度，不需要买签名证书或服务器。

桌面壳做了这些事：

- `contextIsolation: true`、`nodeIntegration: false`、`sandbox: true`，preload 只暴露只读版本信息，不给页面开 Node 后门。
- 只加载包内的 `web/index.html`，禁止页面跳转到别的地址；`http/https` 链接交给系统默认浏览器打开。
- 拒绝摄像头、麦克风、定位、通知等不必要权限，只保留页面全屏。
- 打包版关闭 DevTools；不引入远程模块，也不关闭 `webSecurity`。

## 技术实现

- **形态**：单个 `index.html`，原生 HTML + CSS + JavaScript，无框架、无外部构建依赖，离线也能打开页面本体。
- **开场加载层**：WebGL 透明玻璃万花筒（8 重镜像、128 片碎片、景深与色散），全部用原生 WebGL + CSS 实现；状态机是 `loading → ready → opening → done`，异常走 `error`，后面会淡出清理 rAF / 定时器 / 监听。
- **歌词与视觉**：CSS 3D、Canvas / WebGL 光效、封面取色、逐字时间轴、滚动和镜头插值、`prefers-reduced-motion` 降级。
- **音频**：HTMLAudioElement + Web Audio API，首次手势后才创建 / 复用 `AudioContext`；音源按“本地文件 → 自建接口 → 公开解析 → 直链”逐个尝试。
- **数据**：曲库、歌词、收藏、主题、音源配置都放在浏览器 `localStorage` 里，没有自建账号系统，也不会上传你的歌单。

更细的模块拆分、加载状态机、音源路由和存储说明写在 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。

## 目录结构

```text
Vex-Music/
├─ index.html                 # 单文件网页版，也可以直接作为静态站点首页
├─ assets/                    # README 用到的海报、截图和 Logo
├─ docs/
│  ├─ ARCHITECTURE.md         # 实现思路和状态机说明
│  └─ CHANGELOG.md            # 版本记录
├─ desktop/                   # Electron 桌面端
│  ├─ main.cjs                # 主进程、窗口和安全策略
│  ├─ preload.cjs             # 最小预加载桥
│  ├─ scripts/sync-web.mjs    # 把根目录 index.html 同步进桌面包
│  └─ package.json
├─ .github/workflows/
│  ├─ build-desktop.yml       # 免费构建 Windows 便携版并挂 Release
│  └─ pages.yml               # 可选：启用 GitHub Pages 后手动部署
├─ SECURITY.md                # 安全说明与漏洞反馈
└─ README.md
```

## 隐私和安全

我整理仓库的时候专门检查过：

- 仓库中**没有任何**网易云 Cookie（`MUSIC_U`）、密码、手机号、API Key、Token、GitHub 密钥或本地绝对路径。
- 网易云登录、手动 Cookie 和自建接口地址只存在你当前浏览器的 `localStorage` 里；扫码 / 手机号登录由前端发给你配置的音源接口，不经过这个仓库。
- 默认的云端接口 `vexmusic-api.netlify.app` 和公开解析服务只是演示用，不是高可用服务，也不建议把敏感 Cookie 交给任何陌生域名。更稳的做法是在本机跑 `NeteaseCloudMusicApi`，在“高级设置”里填 `http://127.0.0.1:3000`，或者换成你自己部署并加了鉴权的服务。
- 不要把 `MUSIC_U=...`、登录二维码、带 Cookie 的请求截图贴到公开 Issue 里；截图前把浏览器开发者工具和设置面板关掉。
- 桌面端不暴露 Node，禁止任意页面跳转和非 `http/https` 外部协议，权限默认拒绝。
- 工作流只用官方 Action 和只读 / 写入仓库内容的最小权限，不引用 `pull_request_target`，也不需要额外 Secrets。

更完整的说明和漏洞反馈方式见 [SECURITY.md](SECURITY.md)。

## 已知限制

- 这是一个个人前端项目，不是网易云官方客户端；第三方解析接口随时可能限流、失效或改字段，挂了就换自建接口。
- 内置歌单、封面、歌词来自公开网络和我的个人收藏，版权归原作者和平台所有，仅供学习交流，请不要拿来商用或二次分发音频。
- 第一次打开要解码封面，网络慢的时候开场可能停几秒；这是真的在等资源，不是卡住了。
- 桌面端目前只提供 Windows x64 便携版；macOS 可以用 `npm run start` 自己跑 Electron，或者按 Issues 里的方法自己打包。
- iOS Safari 和低端手机没有逐个机型测过，遇到问题欢迎带截图提 Issue（记得打码歌单 / 账号信息）。

## 更新记录

- **2027-01-01 · v1.0.0**：整理 2027 新年特别版单文件网页版；重做透明玻璃万花筒加载遮罩，接入 6 个真实初始化任务、失败重试 / 跳过、减少动效和无 WebGL 回退；修复内置浏览器 0×0 视口加载卡死；补上 Electron 桌面端和免费构建流程。详细见 [docs/CHANGELOG.md](docs/CHANGELOG.md)。

## 致谢

感谢所有公开解析服务的维护者，感谢 [NeteaseCloudMusicApi](https://github.com/Binaryify/NeteaseCloudMusicApi) 提供的自建思路，也感谢每一个愿意点开纸片听一首歌的人。

如果 Vex 让你觉得有点意思，点个 Star 或提个 Issue 都行。
