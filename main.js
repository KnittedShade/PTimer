const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');

let mainWindow;
let isAlwaysOnTop = true; // Default to TRUE

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 320,
    height: 480,
    minWidth: 280,
    minHeight: 400,
    maxWidth: 500,
    maxHeight: 700,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    resizable: true,
    alwaysOnTop: true, // Default to TRUE
    titleBarStyle: 'default',
    icon: path.join(__dirname, 'assets/icon.png')
  });

  mainWindow.loadFile('index.html');
  
  // Force always on top immediately with highest priority
  mainWindow.setAlwaysOnTop(true, 'pop-up-menu');
  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  
  // Create menu
  createMenu();
  
  // Handle window closed
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function createMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Settings',
          click: () => {
            mainWindow.webContents.send('open-settings');
          }
        },
        { type: 'separator' },
        {
          role: 'quit'
        }
      ]
    },
    {
      label: 'View',
      submenu: [
        {
          label: 'Always on Top',
          type: 'checkbox',
          checked: true, // Default checked
          click: (item) => {
            toggleAlwaysOnTop(item.checked);
          }
        },
        { type: 'separator' },
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

function toggleAlwaysOnTop(shouldBeOnTop) {
  isAlwaysOnTop = shouldBeOnTop;
  
  // Set always on top with highest level to stay above presentations
  if (isAlwaysOnTop) {
    // Use 'pop-up-menu' level for maximum priority (stays above presentations)
    mainWindow.setAlwaysOnTop(true, 'pop-up-menu');
    
    // Additional settings to ensure it stays on top
    if (process.platform === 'darwin') {
      // On macOS, also set the window level
      mainWindow.setVisibleOnAllWorkspaces(true);
    }
  } else {
    mainWindow.setAlwaysOnTop(false);
    if (process.platform === 'darwin') {
      mainWindow.setVisibleOnAllWorkspaces(false);
    }
  }
  
  // Update menu checkbox
  const menu = Menu.getApplicationMenu();
  const viewMenu = menu.items.find(item => item.label === 'View');
  const alwaysOnTopItem = viewMenu.submenu.items.find(item => item.label === 'Always on Top');
  if (alwaysOnTopItem) {
    alwaysOnTopItem.checked = isAlwaysOnTop;
  }
  
  // Notify renderer process
  mainWindow.webContents.send('always-on-top-changed', isAlwaysOnTop);
}

// IPC handlers
ipcMain.on('toggle-always-on-top', (event, shouldBeOnTop) => {
  toggleAlwaysOnTop(shouldBeOnTop);
});

ipcMain.on('get-always-on-top-status', (event) => {
  event.reply('always-on-top-status', isAlwaysOnTop);
});

// App event handlers
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
