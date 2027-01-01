'use strict';

const { app, BrowserWindow, Menu, dialog, shell, session } = require('electron');
const path = require('node:path');
const fs = require('node:fs');

const APP_TITLE = 'Vex 音乐';
app.setName(APP_TITLE);
// 和网页端保持一致：首次用户手势前不创建 / 解锁音频上下文
app.commandLine.appendSwitch('autoplay-policy', 'user-gesture-required');

let mainWindow = null;
const gotLock = app.requestSingleInstanceLock();

if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  });

  app.on('web-contents-created', (_event, contents) => {
    // 禁止内嵌 webview
    contents.on('will-attach-webview', (event) => event.preventDefault());

    // 只允许停留在应用自己的本地页面；外链交给系统浏览器
    contents.on('will-navigate', (event, targetUrl) => {
      const current = contents.getURL();
      const base = current.split('#')[0];
      const targetBase = String(targetUrl || '').split('#')[0];
      if (targetBase === base) return;
      event.preventDefault();
      if (/^https?:\/\//i.test(targetUrl || '')) {
        shell.openExternal(targetUrl).catch(() => {});
      }
    });

    contents.setWindowOpenHandler(({ url }) => {
      if (/^https?:\/\//i.test(url || '')) {
        shell.openExternal(url).catch(() => {});
      }
      return { action: 'deny' };
    });
  });

  app.whenReady().then(() => {
    // 权限最小化：只保留网页全屏，其余摄像头 / 麦克风 / 定位 / 通知等一律拒绝
    const ses = session.defaultSession;
    ses.setPermissionRequestHandler((_wc, permission, callback) => {
      callback(permission === 'fullscreen');
    });
    ses.setPermissionCheckHandler((_wc, permission) => permission === 'fullscreen');

    createWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}

function createWindow() {
  const indexPath = path.join(__dirname, 'web', 'index.html');
  if (!fs.existsSync(indexPath)) {
    dialog.showErrorBox(
      '找不到页面文件',
      '请先在 desktop 目录运行 npm run sync-web，把根目录的 index.html 同步进来。'
    );
    app.quit();
    return;
  }

  Menu.setApplicationMenu(null);

  mainWindow = new BrowserWindow({
    width: 1360,
    height: 860,
    minWidth: 960,
    minHeight: 600,
    title: APP_TITLE,
    backgroundColor: '#efe6d6',
    show: false,
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', process.platform === 'win32' ? 'icon.ico' : 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      devTools: !app.isPackaged
    }
  });

  mainWindow.once('ready-to-show', () => {
    if (mainWindow) mainWindow.show();
  });

  mainWindow.loadFile(indexPath).catch((err) => {
    console.error('[vex] 加载本地页面失败:', err);
    dialog.showErrorBox('页面加载失败', '请重新下载或重新构建桌面端。');
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}
