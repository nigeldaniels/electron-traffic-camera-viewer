const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let mainWindow;
let yoloProcess = null;

// Start YOLO server automatically
function startYoloServer() {
  // Handle both development and packaged app paths
  let yoloScript;
  if (app.isPackaged) {
    // In packaged app, it's in Resources
    yoloScript = path.join(process.resourcesPath, 'yolo_server.py');
  } else {
    // In development
    yoloScript = path.join(__dirname, 'yolo_server.py');
  }
  
  console.log('🚗 Starting YOLO server from:', yoloScript);
  
  // Kill any existing YOLO server
  if (yoloProcess) {
    yoloProcess.kill();
    yoloProcess = null;
  }
  
  // Spawn Python process
  yoloProcess = spawn('python3', [yoloScript], {
    cwd: __dirname,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  
  yoloProcess.stdout.on('data', (data) => {
    console.log(`[YOLO] ${data.toString().trim()}`);
  });
  
  yoloProcess.stderr.on('data', (data) => {
    console.error(`[YOLO ERROR] ${data.toString().trim()}`);
  });
  
  yoloProcess.on('error', (err) => {
    console.error('Failed to start YOLO server:', err.message);
  });
  
  yoloProcess.on('close', (code) => {
    console.log(`YOLO server exited with code ${code}`);
    yoloProcess = null;
  });
}

// Stop YOLO server
function stopYoloServer() {
  if (yoloProcess) {
    console.log('🛑 Stopping YOLO server...');
    yoloProcess.kill('SIGTERM');
    yoloProcess = null;
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1600,
    height: 1000,
    minWidth: 1200,
    minHeight: 800,
    backgroundColor: '#0a0a0f',
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 20, y: 20 },
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webSecurity: false // Allow loading external camera feeds
    },
    icon: path.join(__dirname, 'assets/icon.png')
  });

  mainWindow.loadFile('index.html');

  // Create application menu
  const template = [
    {
      label: app.name,
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        { role: 'services' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    {
      label: 'Window',
      submenu: [
        { role: 'minimize' },
        { role: 'zoom' },
        { type: 'separator' },
        { role: 'front' }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  // Start YOLO server first
  startYoloServer();
  
  // Wait a moment for server to initialize, then create window
  setTimeout(createWindow, 2000);
});

app.on('window-all-closed', () => {
  stopYoloServer();
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  stopYoloServer();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
