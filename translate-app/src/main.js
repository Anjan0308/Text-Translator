const { app, BrowserWindow, ipcMain, safeStorage } = require('electron');
const path = require('path');
const fs = require('fs');

const CONFIG_PATH = path.join(app.getPath('userData'), 'config.json');

function readConfig() {
  try {
    const raw = fs.readFileSync(CONFIG_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    return {};
  }
}

function writeConfig(config) {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config), 'utf-8');
}

function createWindow() {
  const win = new BrowserWindow({
    width: 920,
    height: 680,
    minWidth: 640,
    minHeight: 480,
    backgroundColor: '#f5f4f0',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    titleBarStyle: 'hiddenInset',
    autoHideMenuBar: true
  });

  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Securely store the API key using OS-level encryption (Keychain / DPAPI / libsecret)
ipcMain.handle('save-api-key', (event, key) => {
  const config = readConfig();
  if (!key) {
    delete config.encryptedApiKey;
    writeConfig(config);
    return { ok: true };
  }
  if (safeStorage.isEncryptionAvailable()) {
    const encrypted = safeStorage.encryptString(key);
    config.encryptedApiKey = encrypted.toString('base64');
  } else {
    // Fallback: store as-is if OS encryption isn't available (rare)
    config.plainApiKey = key;
  }
  writeConfig(config);
  return { ok: true };
});

ipcMain.handle('get-api-key', () => {
  const config = readConfig();
  if (config.encryptedApiKey && safeStorage.isEncryptionAvailable()) {
    try {
      const buf = Buffer.from(config.encryptedApiKey, 'base64');
      return safeStorage.decryptString(buf);
    } catch (e) {
      return null;
    }
  }
  return config.plainApiKey || null;
});

ipcMain.handle('has-api-key', () => {
  const config = readConfig();
  return Boolean(config.encryptedApiKey || config.plainApiKey);
});

ipcMain.handle('get-mode', () => {
  const config = readConfig();
  return config.mode || 'free';
});

ipcMain.handle('save-mode', (event, mode) => {
  const config = readConfig();
  config.mode = mode;
  writeConfig(config);
  return { ok: true };
});

ipcMain.handle('get-prefs', () => {
  const config = readConfig();
  return {
    sourceLang: config.sourceLang || 'auto',
    targetLang: config.targetLang || 'Spanish'
  };
});

ipcMain.handle('save-prefs', (event, prefs) => {
  const config = readConfig();
  config.sourceLang = prefs.sourceLang;
  config.targetLang = prefs.targetLang;
  writeConfig(config);
  return { ok: true };
});
