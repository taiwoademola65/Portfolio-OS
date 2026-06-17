// Window Manager Module
export class WindowManager {
  constructor() {
    this.windows = [];
    this.activeWindow = null;
    this.zIndexCounter = 100;
    this.desktopArea = document.getElementById('desktop-area');
    this.taskbarShortcuts = document.getElementById('taskbar-shortcuts');
  }

  // Create or restore a window
  openApp(appConfig) {
    // Check if window already exists
    let existingWin = this.windows.find(w => w.id === appConfig.id);
    if (existingWin) {
      if (existingWin.minimized) {
        this.restoreWindow(existingWin);
      } else {
        this.focusWindow(existingWin);
      }
      return;
    }

    // Window defaults
    const id = appConfig.id;
    const title = appConfig.title;
    const content = appConfig.getContent();
    const icon = appConfig.icon;

    // Create window DOM node
    const winElement = document.createElement('div');
    winElement.id = `window-${id}`;
    winElement.className = 'absolute win-glass rounded-xl overflow-hidden shadow-win flex flex-col window-transition select-none';
    
    // Set initial size and position (centered-ish on desktop)
    const isMobile = window.innerWidth < 768;
    const width = isMobile ? window.innerWidth * 0.95 : 680;
    const height = isMobile ? window.innerHeight * 0.75 : 460;
    const x = isMobile ? (window.innerWidth - width) / 2 : 120 + (this.windows.length * 30);
    const y = isMobile ? 20 : 60 + (this.windows.length * 20);

    winElement.style.width = `${width}px`;
    winElement.style.height = `${height}px`;
    winElement.style.left = `${x}px`;
    winElement.style.top = `${y}px`;
    winElement.style.zIndex = ++this.zIndexCounter;

    // Layout frame
    winElement.innerHTML = `
      <!-- Window Title Bar -->
      <div class="window-header h-10 px-4 flex items-center justify-between bg-black/20 border-b border-white/5 cursor-move flex-shrink-0">
        <div class="flex items-center space-x-2.5 pointer-events-none">
          ${icon}
          <span class="text-xs font-semibold text-white/90 truncate max-w-[180px] sm:max-w-[300px]">${title}</span>
        </div>
        <!-- Window Controls -->
        <div class="flex items-center space-x-1">
          <button class="win-btn-min w-7 h-7 flex items-center justify-center rounded hover:bg-white/10 transition-colors text-white/80 hover:text-white">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path></svg>
          </button>
          <button class="win-btn-max w-7 h-7 flex items-center justify-center rounded hover:bg-white/10 transition-colors text-white/80 hover:text-white">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4h16v16H4V4z"></path></svg>
          </button>
          <button class="win-btn-close w-7 h-7 flex items-center justify-center rounded hover:bg-red-600 transition-colors text-white/80 hover:text-white">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
      </div>

      <!-- App Body Container -->
      <div class="window-body flex-grow overflow-hidden relative bg-[#1e2640]/90">
        ${content}
      </div>

      <!-- Resize Handles (Only for non-mobile sizes) -->
      <div class="resizer resizer-r"></div>
      <div class="resizer resizer-b"></div>
      <div class="resizer resizer-rb"></div>
      <div class="resizer resizer-l"></div>
      <div class="resizer resizer-t"></div>
    `;

    this.desktopArea.appendChild(winElement);

    const winObj = {
      id,
      element: winElement,
      minimized: false,
      maximized: false,
      prevRect: { width, height, x, y }
    };

    this.windows.push(winObj);
    this.focusWindow(winObj);

    // Setup Window Controls listeners
    winElement.querySelector('.win-btn-min').addEventListener('click', (e) => {
      e.stopPropagation();
      this.minimizeWindow(winObj);
    });

    winElement.querySelector('.win-btn-max').addEventListener('click', (e) => {
      e.stopPropagation();
      this.maximizeWindow(winObj);
    });

    winElement.querySelector('.win-btn-close').addEventListener('click', (e) => {
      e.stopPropagation();
      this.closeWindow(winObj);
    });

    // Make window focused on header/body click
    winElement.addEventListener('pointerdown', () => {
      this.focusWindow(winObj);
    });

    // Wire up Drag and Resize mechanics
    this.setupWindowInteractions(winObj);
    
    // Create/update active icon indicator in Taskbar
    this.updateTaskbarShortcutState(winObj, 'open');

    // App-specific initialization (e.g. CLI focus)
    if (id === 'terminal') {
      setTimeout(() => document.getElementById('terminal-input-elem')?.focus(), 250);
    }
  }

  // Brings a window to the foreground
  focusWindow(win) {
    if (this.activeWindow) {
      this.activeWindow.element.classList.remove('window-active');
    }
    
    this.zIndexCounter++;
    win.element.style.zIndex = this.zIndexCounter;
    win.element.classList.add('window-active');
    this.activeWindow = win;

    // Trigger visual selection in taskbar
    document.querySelectorAll('.taskbar-app-icon').forEach(icon => {
      icon.classList.remove('border-b-2', 'border-sky-400');
    });
    const activeIcon = document.querySelector(`.taskbar-app-icon[data-app-id="${win.id}"]`);
    if (activeIcon) {
      activeIcon.classList.add('border-b-2', 'border-sky-400');
    }
  }

  // Minimizes window down into taskbar
  minimizeWindow(win) {
    win.minimized = true;
    win.element.classList.add('window-minimized');
    this.updateTaskbarShortcutState(win, 'minimized');
  }

  // Restores window size and focus
  restoreWindow(win) {
    win.minimized = false;
    win.element.classList.remove('window-minimized');
    this.focusWindow(win);
    this.updateTaskbarShortcutState(win, 'open');
  }

  // Maximizes window to full screen dimensions
  maximizeWindow(win) {
    win.element.classList.remove('window-transition');
    if (win.maximized) {
      // Restore size
      win.element.style.width = `${win.prevRect.width}px`;
      win.element.style.height = `${win.prevRect.height}px`;
      win.element.style.left = `${win.prevRect.x}px`;
      win.element.style.top = `${win.prevRect.y}px`;
      win.maximized = false;
      win.element.querySelector('.win-btn-max svg').innerHTML = `<rect x="4" y="4" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" />`;
    } else {
      // Save current rect configuration
      win.prevRect = {
        width: parseInt(win.element.style.width),
        height: parseInt(win.element.style.height),
        x: parseInt(win.element.style.left),
        y: parseInt(win.element.style.top)
      };
      
      // Expand window
      win.element.style.width = '100vw';
      win.element.style.height = 'calc(100vh - 48px)';
      win.element.style.left = '0px';
      win.element.style.top = '0px';
      win.maximized = true;
      // Change icon to restore boxes
      win.element.querySelector('.win-btn-max svg').innerHTML = `<path stroke="currentColor" stroke-width="2" d="M17 3H5a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2zM9 9h6v6H9V9z" fill="none"/>`;
    }
    
    // Re-enable animation class after reposition
    setTimeout(() => win.element.classList.add('window-transition'), 50);
    this.focusWindow(win);
  }

  // Closes window and cleanup
  closeWindow(win) {
    win.element.classList.add('scale-out');
    setTimeout(() => {
      win.element.remove();
      this.windows = this.windows.filter(w => w.id !== win.id);
      this.updateTaskbarShortcutState(win, 'closed');
      
      // Transfer active window focus to the next top window
      if (this.windows.length > 0) {
        const remaining = [...this.windows].sort((a,b) => b.element.style.zIndex - a.element.style.zIndex);
        this.focusWindow(remaining[0]);
      } else {
        this.activeWindow = null;
      }
    }, 150);
  }

  // Close or minimize all open windows
  minimizeAll() {
    this.windows.forEach(win => {
      if (!win.minimized) this.minimizeWindow(win);
    });
  }

  // Pointer dragging and resizing orchestration
  setupWindowInteractions(win) {
    const el = win.element;
    const header = el.querySelector('.window-header');

    // DRAG LOGIC
    header.addEventListener('pointerdown', (e) => {
      if (win.maximized || e.target.closest('button')) return;
      el.classList.remove('window-transition');

      let startX = e.clientX;
      let startY = e.clientY;
      let initX = parseInt(el.style.left) || 0;
      let initY = parseInt(el.style.top) || 0;

      const handlePointerMove = (eMove) => {
        let deltaX = eMove.clientX - startX;
        let deltaY = eMove.clientY - startY;
        
        let newX = initX + deltaX;
        let newY = initY + deltaY;

        // Boundaries: Top bar should not go under taskbar or off top
        if (newY < 0) newY = 0;
        if (newY > window.innerHeight - 80) newY = window.innerHeight - 80;

        el.style.left = `${newX}px`;
        el.style.top = `${newY}px`;
      };

      const handlePointerUp = () => {
        el.classList.add('window-transition');
        document.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerup', handlePointerUp);
      };

      document.addEventListener('pointermove', handlePointerMove);
      document.addEventListener('pointerup', handlePointerUp);
    });

    // RESIZE LOGIC
    const resizers = el.querySelectorAll('.resizer');
    resizers.forEach(resizer => {
      resizer.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        el.classList.remove('window-transition');

        const isRight = resizer.classList.contains('resizer-r');
        const isBottom = resizer.classList.contains('resizer-b');
        const isCorner = resizer.classList.contains('resizer-rb');
        const isLeft = resizer.classList.contains('resizer-l');
        const isTop = resizer.classList.contains('resizer-t');

        let startWidth = parseInt(el.style.width);
        let startHeight = parseInt(el.style.height);
        let startX = e.clientX;
        let startY = e.clientY;
        let startLeft = parseInt(el.style.left);
        let startTop = parseInt(el.style.top);

        const handleResizeMove = (eMove) => {
          let deltaX = eMove.clientX - startX;
          let deltaY = eMove.clientY - startY;

          if (isRight || isCorner) {
            let newWidth = startWidth + deltaX;
            if (newWidth > 280) el.style.width = `${newWidth}px`;
          }
          if (isBottom || isCorner) {
            let newHeight = startHeight + deltaY;
            if (newHeight > 200) el.style.height = `${newHeight}px`;
          }
          if (isLeft) {
            let newWidth = startWidth - deltaX;
            if (newWidth > 280) {
              el.style.width = `${newWidth}px`;
              el.style.left = `${startLeft + deltaX}px`;
            }
          }
          if (isTop) {
            let newHeight = startHeight - deltaY;
            if (newHeight > 200) {
              el.style.height = `${newHeight}px`;
              el.style.top = `${startTop + deltaY}px`;
            }
          }
        };

        const handleResizeUp = () => {
          el.classList.add('window-transition');
          document.removeEventListener('pointermove', handleResizeMove);
          document.removeEventListener('pointerup', handleResizeUp);
        };

        document.addEventListener('pointermove', handleResizeMove);
        document.addEventListener('pointerup', handleResizeUp);
      });
    });
  }

  // Update visual indicators of icons inside bottom taskbar
  updateTaskbarShortcutState(win, state) {
    const iconBtn = document.querySelector(`.taskbar-app-icon[data-app-id="${win.id}"]`);
    if (!iconBtn) return;

    if (state === 'open') {
      iconBtn.classList.remove('opacity-60');
      iconBtn.classList.add('border-b-2', 'border-sky-400');
    } else if (state === 'minimized') {
      iconBtn.classList.remove('border-sky-400');
      iconBtn.classList.add('border-b-2', 'border-gray-500');
    } else if (state === 'closed') {
      iconBtn.classList.remove('border-b-2', 'border-sky-400', 'border-gray-500');
      // If it's a dynamic icon and not a standard launch shortcut, remove it. But we'll keep standard ones fixed.
    }
  }
}
