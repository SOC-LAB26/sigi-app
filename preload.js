const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('sigiAPI', {
  getAll: () => ipcRenderer.invoke('store-get-all'),
  saveAll: (data) => ipcRenderer.invoke('store-save-all', data),
});
