const { app, BrowserWindow } = require('electron');

function createWindow() {
    const win = new BrowserWindow({
        width: 400,
        height: 600,
        minWidth: 350,
        minHeight: 550,
        frame: false,
        transparent: true,
        alwaysOnTop: false,
        resizable: true,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        },
        titleBarStyle: 'hiddenInset',
        vibrancy: 'fullscreen-ui'
    });

    win.loadFile('calculator.html');
    
    // Windows 11 window controls
    win.webContents.on('did-finish-load', () => {
        win.webContents.executeJavaScript(`
            document.addEventListener('click', (e) => {
                if (e.target.classList.contains('minimize')) {
                    window.electronAPI.minimize();
                } else if (e.target.classList.contains('maximize')) {
                    window.electronAPI.maximize();
                } else if (e.target.classList.contains('close')) {
                    window.electronAPI.close();
                }
            });
        `);
    });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});