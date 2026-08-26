const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

function getDataPath() {
  return path.join(app.getPath('userData'), 'sigi-data.json');
}

function loadData() {
  const p = getDataPath();
  if (!fs.existsSync(p)) {
    return { produits: [], ventes: [], clients: [], transactionsMM: [] };
  }
  try {
    return JSON.parse(fs.readFileSync(p, 'utf-8'));
  } catch (e) {
    // Fichier corrompu ou illisible : on garde une sauvegarde et on repart propre
    try { fs.copyFileSync(p, p + '.backup-' + Date.now()); } catch (e2) {}
    return { produits: [], ventes: [], clients: [], transactionsMM: [] };
  }
}

function saveData(data) {
  const p = getDataPath();
  fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf-8');
}

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1300,
    height: 820,
    minWidth: 1000,
    minHeight: 640,
    title: 'Sigi — Gestion de vente',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

ipcMain.handle('store-get-all', async () => loadData());
ipcMain.handle('store-save-all', async (event, data) => {
  saveData(data);
  return true;
});
