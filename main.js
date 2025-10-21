// main.js - Main Process (Electron entry point)
const { app, BrowserWindow } = require('electron');

app.disableHardwareAcceleration();

let mainWindow;

// ฟังก์ชันสร้าง BrowserWindow
function createWindow() {
  console.log('🚀 กำลังสร้าง window...');

  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // โหลดไฟล์ HTML
  mainWindow.loadFile('index.html');

  // เมื่อ window ถูกปิด
  mainWindow.on('closed', () => {
    console.log('❌ Window ถูกปิดแล้ว');
    mainWindow = null;
  });

  console.log('✅ สร้าง window สำเร็จ!');
}

// เมื่อ Electron พร้อมทำงาน
app.whenReady().then(() => {
  console.log('⚡ Electron พร้อมทำงาน');
  createWindow();
});

// เมื่อปิด window ทั้งหมด
app.on('window-all-closed', () => {
  console.log('🔴 ปิด window ทั้งหมดแล้ว');
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// macOS: เมื่อคลิก dock icon
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
