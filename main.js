const { app, BrowserWindow, dialog } = require('electron');
const path = require('path');

function createMainWindow() {
  const iconPath = path.join(__dirname, '..', 'build', 'assets', 'amarok-icon.ico');
  const win = new BrowserWindow({
    width: 1120,
    height: 860,
    minWidth: 520,
    minHeight: 300,
    title: 'Amarok Studio Player v11',
    icon: iconPath,
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  const indexPath = path.join(__dirname, 'index.html');
  win.loadFile(indexPath).catch((err) => {
    dialog.showErrorBox('Erro ao abrir Amarok Player', String(err));
  });
}

app.whenReady().then(() => {
  createMainWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
