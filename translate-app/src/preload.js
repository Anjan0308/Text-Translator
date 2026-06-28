const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
  saveApiKey: (key) => ipcRenderer.invoke('save-api-key', key),
  getApiKey: () => ipcRenderer.invoke('get-api-key'),
  hasApiKey: () => ipcRenderer.invoke('has-api-key'),
  getMode: () => ipcRenderer.invoke('get-mode'),
  saveMode: (mode) => ipcRenderer.invoke('save-mode', mode),
  getPrefs: () => ipcRenderer.invoke('get-prefs'),
  savePrefs: (prefs) => ipcRenderer.invoke('save-prefs', prefs)
});
