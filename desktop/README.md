# Vex 音乐桌面端

这是 `Vex 音乐` 的 Electron 壳，主要做三件事：开一个独立窗口、把网页版打包成 Windows 便携版、用尽量小的权限把本地页面关在窗口里。

## 本地开发

需要 Node.js 18+。

```bash
npm install
npm run start
```

`npm run start` 会先把仓库根目录的 `index.html` 复制到 `desktop/web/index.html`，再启动 Electron。网页端更新后重新运行一次就会同步。

## 打包 Windows 便携版

```bash
npm run dist
```

产物在 `desktop/dist/Vex-Music-1.0.0-portable.exe`。第一次构建时 `electron-builder` 会下载对应版本的 Electron 和打包工具，耗时取决于网络。

也可以不装 Node，直接在仓库的 Actions 页面下载自动构建好的 `Vex-Music-Windows-Portable` Artifact，或者去 Releases 下载最新版。

## 文件说明

- `main.cjs`：主进程、窗口、单例锁、导航拦截、外链处理、权限策略。
- `preload.cjs`：只读的 `window.vexDesktop` 信息桥，不暴露 Node / IPC。
- `scripts/sync-web.mjs`：把根目录 `index.html` 复制到 `web/index.html`，避免仓库里存两份。
- `build/icon.ico` / `build/icon.png`：桌面图标，来自 `assets/logo.png`（用户的 Vex Logo）。

## 安全相关

- 页面在 `contextIsolation: true`、`nodeIntegration: false`、`sandbox: true`、`webSecurity: true` 下运行。
- 只允许加载 `web/index.html`，其他地址的跳转会被拦下来；`http/https` 链接交给系统浏览器。
- 默认拒绝摄像头、麦克风、定位、通知等权限，只允许页面全屏。
- 打包版关闭 DevTools，不引入远程模块。
- 没有做商业代码签名，Windows 可能提示 SmartScreen；只从本仓库 Releases 下载。
