import './style.css';
import { AppRegistry } from './apps.js';
import { WindowManager } from './windowManager.js';

// Initialize Window Manager
const wm = new WindowManager();

// Global DOM references
const bootScreen = document.getElementById('boot-screen');
const lockScreen = document.getElementById('lock-screen');
const desktopShell = document.getElementById('desktop-shell');
const startMenu = document.getElementById('start-menu');
const actionCenter = document.getElementById('action-center');

// 1. BOOT SEQUENCE
window.addEventListener('DOMContentLoaded', () => {
  // Simulate 1.8 seconds Windows 11 boot logo animation
  setTimeout(() => {
    bootScreen.classList.add('opacity-0');
    setTimeout(() => bootScreen.classList.add('hidden'), 500);
  }, 1800);
  
  // Initialize dynamic loops
  updateClock();
  setInterval(updateClock, 1000);
  initBattery();
  renderDesktopIcons();
  renderTaskbarShortcuts();
  renderStartMenuPinned();
  setupGlobalListeners();
});

// 2. LIVE CLOCK & SYSTEM DATE
function updateClock() {
  const now = new Date();
  
  // Format Time
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // the hour '0' should be '12'
  const timeStr = `${hours}:${minutes} ${ampm}`;
  
  // Format Date (Weekday, Month Day)
  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  const dayName = weekdays[now.getDay()];
  const monthName = months[now.getMonth()];
  const dateNum = now.getDate();
  const dateStr = `${dayName}, ${monthName} ${dateNum}`;

  // Update Lock Screen Clock
  const lockTime = document.getElementById('lock-time');
  const lockDate = document.getElementById('lock-date');
  if (lockTime) lockTime.textContent = `${hours}:${minutes}`;
  if (lockDate) lockDate.textContent = dateStr;

  // Update Taskbar System Tray Clock
  const trayTime = document.getElementById('tray-time');
  const trayDate = document.getElementById('tray-date');
  if (trayTime) trayTime.textContent = timeStr;
  if (trayDate) trayDate.textContent = `${now.getMonth() + 1}/${dateNum}/${now.getFullYear()}`;
}

// 3. BATTERY STATUS API
function initBattery() {
  const batteryPct = document.getElementById('action-battery-percent');
  const batteryIcon = document.getElementById('battery-status');

  const updateBatteryUI = (level, charging) => {
    const pct = Math.round(level * 100);
    if (batteryPct) batteryPct.textContent = `${pct}% ${charging ? '(Charging)' : ''}`;
    if (batteryIcon) {
      batteryIcon.innerHTML = `
        <span class="text-[10px] font-semibold mr-1">${pct}%</span>
        <svg class="w-4 h-4 text-white/80 ${charging ? 'text-green-400' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
        </svg>
      `;
    }
  };

  if ('getBattery' in navigator) {
    navigator.getBattery().then(battery => {
      updateBatteryUI(battery.level, battery.charging);
      battery.addEventListener('levelchange', () => updateBatteryUI(battery.level, battery.charging));
      battery.addEventListener('chargingchange', () => updateBatteryUI(battery.level, battery.charging));
    });
  } else {
    // Fallback standard mockup
    updateBatteryUI(0.85, false);
  }
}

// 4. LOCK SCREEN TRANSITIONS
lockScreen.addEventListener('click', (e) => {
  const loginBox = document.getElementById('lock-login-box');
  const hint = document.getElementById('lock-hint');
  
  if (loginBox.classList.contains('hidden')) {
    hint.classList.add('hidden');
    loginBox.classList.remove('hidden');
  }
});

document.getElementById('btn-signin').addEventListener('click', (e) => {
  e.stopPropagation();
  lockScreen.classList.add('animate-slide-up-lock');
  desktopShell.classList.remove('hidden');
  
  // Fully unmount lockscreen layer after transition finishes
  setTimeout(() => {
    lockScreen.classList.add('hidden');
  }, 800);
});

// 5. DESKTOP SHORTCUTS GENERATION
function renderDesktopIcons() {
  const desktopArea = document.getElementById('desktop-area');
  desktopArea.innerHTML = ''; // Clear existing

  const shortcuts = [
    { name: 'About Me.txt', appId: 'notepad', icon: AppRegistry.notepad.icon },
    { name: 'Projects', appId: 'explorer', icon: AppRegistry.explorer.icon },
    { name: 'Skills', appId: 'settings', icon: AppRegistry.settings.icon },
    { name: 'Terminal Console', appId: 'terminal', icon: AppRegistry.terminal.icon },
    { name: 'Contact Me', appId: 'browser', icon: AppRegistry.browser.icon }
  ];

  shortcuts.forEach(shortcut => {
    const iconWrapper = document.createElement('div');
    iconWrapper.className = 'w-20 sm:w-24 p-2 flex flex-col items-center text-center space-y-1.5 rounded-lg border border-transparent hover:bg-white/5 hover:border-white/10 active:bg-white/10 transition-all cursor-pointer group select-none';
    iconWrapper.dataset.appId = shortcut.appId;
    
    iconWrapper.innerHTML = `
      <div class="w-12 h-12 flex items-center justify-center filter drop-shadow group-hover:scale-105 transition-transform">
        ${shortcut.icon}
      </div>
      <span class="text-xs text-white drop-shadow-md font-medium tracking-wide truncate w-full px-1">${shortcut.name}</span>
    `;

    // Click handler to outline/focus icon (single click)
    iconWrapper.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('#desktop-area > div').forEach(node => node.classList.remove('desktop-icon-selected'));
      iconWrapper.classList.add('desktop-icon-selected');
    });

    // Double click handler to open application window
    iconWrapper.addEventListener('dblclick', () => {
      wm.openApp(AppRegistry[shortcut.appId]);
    });
    
    // Support mobile single touch to launch
    iconWrapper.addEventListener('touchend', (e) => {
      if (window.innerWidth < 768) {
        wm.openApp(AppRegistry[shortcut.appId]);
      }
    });

    desktopArea.appendChild(iconWrapper);
  });
}

// 6. TASKBAR LAUNCH SHORTCUTS
function renderTaskbarShortcuts() {
  const container = document.getElementById('taskbar-shortcuts');
  
  // Standard app list
  const apps = [
    { id: 'explorer', icon: AppRegistry.explorer.icon, title: 'File Explorer' },
    { id: 'browser', icon: AppRegistry.browser.icon, title: 'Microsoft Edge' },
    { id: 'settings', icon: AppRegistry.settings.icon, title: 'Settings' },
    { id: 'notepad', icon: AppRegistry.notepad.icon, title: 'Notepad' },
    { id: 'terminal', icon: AppRegistry.terminal.icon, title: 'Terminal' }
  ];

  apps.forEach(app => {
    const btn = document.createElement('button');
    btn.className = 'taskbar-app-icon w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 active:scale-95 transition-all text-white relative opacity-60';
    btn.dataset.appId = app.id;
    btn.title = app.title;
    btn.innerHTML = app.icon;

    btn.addEventListener('click', () => {
      const win = wm.windows.find(w => w.id === app.id);
      if (win) {
        if (win.minimized) {
          wm.restoreWindow(win);
        } else if (wm.activeWindow === win) {
          wm.minimizeWindow(win);
        } else {
          wm.focusWindow(win);
        }
      } else {
        wm.openApp(AppRegistry[app.id]);
      }
    });

    container.appendChild(btn);
  });
}

// 7. START MENU PINNED APPS
function renderStartMenuPinned() {
  const grid = document.getElementById('start-pinned-grid');
  grid.innerHTML = '';

  const apps = [
    { name: 'About Me', appId: 'notepad', icon: AppRegistry.notepad.icon },
    { name: 'Projects', appId: 'explorer', icon: AppRegistry.explorer.icon },
    { name: 'Skills', appId: 'settings', icon: AppRegistry.settings.icon },
    { name: 'Console', appId: 'terminal', icon: AppRegistry.terminal.icon },
    { name: 'Edge Browser', appId: 'browser', icon: AppRegistry.browser.icon }
  ];

  apps.forEach(app => {
    const item = document.createElement('button');
    item.className = 'w-16 h-20 flex flex-col items-center justify-center rounded-xl hover:bg-white/5 hover:border border-white/5 transition-all space-y-2 select-none group';
    item.innerHTML = `
      <div class="w-10 h-10 flex items-center justify-center filter drop-shadow group-hover:scale-105 transition-transform">
        ${app.icon}
      </div>
      <span class="text-[10px] text-white/90 truncate w-full text-center">${app.name}</span>
    `;

    item.addEventListener('click', () => {
      toggleStartMenu();
      wm.openApp(AppRegistry[app.appId]);
    });

    grid.appendChild(item);
  });
}

// 8. START MENU / QUICK ACTION CONTROLS
function toggleStartMenu() {
  if (startMenu.classList.contains('hidden')) {
    startMenu.classList.remove('hidden');
    // Force browser rendering cycle
    setTimeout(() => {
      startMenu.classList.add('scale-100', 'opacity-100');
      startMenu.classList.remove('scale-95', 'opacity-0');
    }, 10);
  } else {
    startMenu.classList.add('scale-95', 'opacity-0');
    startMenu.classList.remove('scale-100', 'opacity-100');
    setTimeout(() => startMenu.classList.add('hidden'), 150);
  }
}

function toggleActionCenter() {
  if (actionCenter.classList.contains('hidden')) {
    actionCenter.classList.remove('hidden');
    setTimeout(() => {
      actionCenter.classList.add('scale-100', 'opacity-100');
      actionCenter.classList.remove('scale-95', 'opacity-0');
    }, 10);
  } else {
    actionCenter.classList.add('scale-95', 'opacity-0');
    actionCenter.classList.remove('scale-100', 'opacity-100');
    setTimeout(() => actionCenter.classList.add('hidden'), 150);
  }
}

// Global UI clicks dispatch
function setupGlobalListeners() {
  // Start menu trigger click
  document.getElementById('task-start').addEventListener('click', (e) => {
    e.stopPropagation();
    actionCenter.classList.add('hidden', 'scale-95', 'opacity-0');
    toggleStartMenu();
  });

  // Action Center settings click
  document.getElementById('btn-tray-settings').addEventListener('click', (e) => {
    e.stopPropagation();
    startMenu.classList.add('hidden', 'scale-95', 'opacity-0');
    toggleActionCenter();
  });

  // Dynamic search input filter inside Start Menu
  const searchInput = startMenu.querySelector('input');
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    document.querySelectorAll('#start-pinned-grid button').forEach(btn => {
      const text = btn.textContent.toLowerCase();
      if (text.includes(query)) {
        btn.classList.remove('hidden');
      } else {
        btn.classList.add('hidden');
      }
    });
  });

  // Light/Dark Theme toggle button
  const themeToggle = document.getElementById('toggle-theme-dark');
  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    
    // Update theme toggle styling in action center
    if (isDark) {
      themeToggle.classList.add('bg-winDark-accent', 'text-white');
      themeToggle.classList.remove('bg-white/5', 'text-white/80');
      themeToggle.querySelector('span').textContent = 'Dark Mode';
    } else {
      themeToggle.classList.remove('bg-winDark-accent', 'text-white');
      themeToggle.classList.add('bg-white/5', 'text-white/80');
      themeToggle.querySelector('span').textContent = 'Light Mode';
    }
  });

  // Power off / Return to lock screen
  document.getElementById('btn-power').addEventListener('click', () => {
    toggleStartMenu();
    lockScreen.classList.remove('hidden', 'animate-slide-up-lock');
    desktopShell.classList.add('hidden');
    // Reset login hints
    document.getElementById('lock-login-box').classList.add('hidden');
    document.getElementById('lock-hint').classList.remove('hidden');
  });

  // Close menus when clicking outside
  document.addEventListener('click', (e) => {
    if (!startMenu.contains(e.target) && e.target.id !== 'task-start') {
      startMenu.classList.add('scale-95', 'opacity-0');
      startMenu.classList.remove('scale-100', 'opacity-100');
      setTimeout(() => startMenu.classList.add('hidden'), 150);
    }
    if (!actionCenter.contains(e.target) && !e.target.closest('#btn-tray-settings')) {
      actionCenter.classList.add('scale-95', 'opacity-0');
      actionCenter.classList.remove('scale-100', 'opacity-100');
      setTimeout(() => actionCenter.classList.add('hidden'), 150);
    }
    // Remove desktop highlights
    if (!e.target.closest('#desktop-area') && !e.target.closest('#taskbar')) {
      document.querySelectorAll('#desktop-area > div').forEach(node => node.classList.remove('desktop-icon-selected'));
    }
  });

  // Show Desktop click handler
  document.getElementById('btn-show-desktop').addEventListener('click', () => {
    wm.minimizeAll();
  });

  // Terminal Input Key dispatcher
  document.addEventListener('keydown', (e) => {
    const input = document.getElementById('terminal-input-elem');
    if (!input || document.activeElement !== input) return;

    if (e.key === 'Enter') {
      const cmd = input.value.trim();
      input.value = '';
      executeTerminalCommand(cmd);
    }
  });
}

// 9. INTERACTIVE COMMAND PROMPT / TERMINAL PARSER
function executeTerminalCommand(cmd) {
  const history = document.getElementById('terminal-history');
  const wrapper = document.getElementById('terminal-wrapper');
  if (!history) return;

  const outputRow = document.createElement('div');
  outputRow.className = 'space-y-1';
  outputRow.innerHTML = `<span class="text-white/60">C:\\Users\\Guest></span> <span>${escapeHTML(cmd)}</span>`;

  const responseText = document.createElement('div');
  responseText.className = 'text-emerald-500 whitespace-pre-wrap pl-2 leading-relaxed';

  const cleanCmd = cmd.toLowerCase().trim();
  const args = cleanCmd.split(' ');

  switch (args[0]) {
    case 'help':
      responseText.innerHTML = `
Available Portfolio Commands:
=========================================
help      - Displays this commands list
about     - Opens About Me text editor
projects  - Opens Projects File Explorer
skills    - Opens Settings Skill dashboard
contact   - Opens Edge Browser contact page
theme     - Toggles theme (usage: theme light / theme dark)
clear     - Clears the console logs history
exit      - Closes the command prompt window`;
      break;

    case 'about':
      responseText.textContent = 'Launching Notepad: About Me...';
      wm.openApp(AppRegistry.notepad);
      break;

    case 'projects':
      responseText.textContent = 'Opening File Explorer: Projects Folder...';
      wm.openApp(AppRegistry.explorer);
      break;

    case 'skills':
      responseText.textContent = 'Opening System Settings: Skills Module...';
      wm.openApp(AppRegistry.settings);
      break;

    case 'contact':
      responseText.textContent = 'Opening Microsoft Edge: Contact Page...';
      wm.openApp(AppRegistry.browser);
      break;

    case 'clear':
      history.innerHTML = '';
      outputRow.remove();
      return;

    case 'theme':
      if (args[1] === 'light') {
        document.documentElement.classList.remove('dark');
        responseText.textContent = 'Theme mode updated: Light Mode';
      } else if (args[1] === 'dark') {
        document.documentElement.classList.add('dark');
        responseText.textContent = 'Theme mode updated: Dark Mode';
      } else {
        responseText.textContent = 'Invalid command syntax. Use: theme light | theme dark';
      }
      break;

    case 'exit':
      responseText.textContent = 'Exiting process...';
      const termWin = wm.windows.find(w => w.id === 'terminal');
      if (termWin) wm.closeWindow(termWin);
      break;

    case '':
      // Empty enter
      break;

    default:
      responseText.textContent = `'${args[0]}' is not recognized as an internal or external command, operable program or batch file. Type 'help' for instructions.`;
      break;
  }

  outputRow.appendChild(responseText);
  history.appendChild(outputRow);

  // Auto-scroll to bottom of command prompt
  if (wrapper) {
    wrapper.scrollTop = wrapper.scrollHeight;
  }
}

// Simple HTML escaper
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
