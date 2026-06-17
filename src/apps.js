// Registry of applications and their detailed window content layouts
export const AppRegistry = {
  notepad: {
    id: 'notepad',
    title: 'About Me - Notepad',
    icon: `<svg class="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"></path></svg>`,
    getContent: () => `
      <div class="h-full flex flex-col bg-slate-900 text-slate-100 font-mono text-sm leading-relaxed">
        <div class="flex items-center space-x-4 px-4 py-1.5 bg-slate-950 border-b border-white/5 text-xs text-white/50">
          <span class="hover:text-white cursor-pointer">File</span>
          <span class="hover:text-white cursor-pointer">Edit</span>
          <span class="hover:text-white cursor-pointer">Format</span>
          <span class="hover:text-white cursor-pointer">View</span>
          <span class="hover:text-white cursor-pointer">Help</span>
        </div>
        <textarea readonly class="flex-grow p-5 bg-transparent outline-none resize-none overflow-y-auto w-full h-full text-slate-300 focus:text-white leading-relaxed select-text cursor-text">
=========================================
ABOUT ME - DEVELOPER JOURNEY & FOCUS
=========================================

Hi there! I am an expert Frontend Developer and UI/UX Designer who specializes in creating fluid, high-performance web environments.

[TECHNICAL PHILOSOPHY]
- Architecture over shortcuts: I write clean, modular, and maintainable styles and scripts.
- Micro-interactions matter: Transitions, hover effects, and crisp alignments create high-end premium experiences.
- Performance is UX: Code-splitting, optimized SVGs, and responsive design systems are non-negotiable.

[CORE STACK]
- Frontend: HTML5, CSS3, Tailwind CSS, Javascript (ES6+)
- Systems: Node.js, Vite, Git, Package Managers
- Custom OS Shell: Responsive Vanilla CSS & Glassmorphic Backdrop Engine

[INTERESTS]
- Creative Coding, Visual Mathematics, WebGL, Shader Art, Fluid Simulation.

Enjoy exploring this Portfolio OS environment! Double-click icons or search in the Start Menu to see more.
        </textarea>
        <div class="h-6 px-4 bg-slate-950 border-t border-white/5 text-[11px] text-white/40 flex justify-between items-center select-none">
          <span>Ln 1, Col 1</span>
          <span>100%</span>
          <span>Windows (CRLF)</span>
          <span>UTF-8</span>
        </div>
      </div>
    `
  },

  explorer: {
    id: 'explorer',
    title: 'File Explorer',
    icon: `<svg class="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"></path></svg>`,
    getContent: () => {
      const projects = [
        {
          name: "E-Commerce Fluent Engine",
          desc: "High-performance React shopping app with immersive, responsive glassmorphism dashboard.",
          tech: ["React", "Tailwind CSS", "Framer Motion"],
          link: "#",
          github: "#"
        },
        {
          name: "Terminal Cloud Space",
          desc: "A remote visual server hosting controller featuring real-time node process monitor graphs.",
          tech: ["NodeJS", "WebSockets", "ChartJS"],
          link: "#",
          github: "#"
        },
        {
          name: "Shader Sandbox Web",
          desc: "Fully interactive GPU shader playground with support for GLSL rendering configurations.",
          tech: ["HTML5", "WebGL", "Three.js"],
          link: "#",
          github: "#"
        },
        {
          name: "Portfolio Win11 OS",
          desc: "Interactive Windows 11 Fluent environment designed entirely in HTML5/Tailwind/Vanilla JS.",
          tech: ["Tailwind v3", "Vite", "Vanilla JS"],
          link: "#",
          github: "#"
        }
      ];

      return `
        <div class="h-full flex flex-col md:flex-row bg-slate-900 text-slate-100 select-none">
          <!-- Left Sidebar -->
          <div class="w-full md:w-48 bg-slate-950 border-b md:border-b-0 md:border-r border-white/5 p-3 flex flex-col space-y-1.5 shrink-0 text-xs">
            <span class="text-white/40 px-2 font-bold uppercase tracking-wider text-[10px]">Quick Access</span>
            <button class="w-full text-left py-1.5 px-2 rounded bg-white/5 text-white flex items-center space-x-2 font-semibold">
              <svg class="w-4 h-4 text-sky-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
              <span>Home</span>
            </button>
            <button class="w-full text-left py-1.5 px-2 rounded hover:bg-white/5 text-white/70 hover:text-white flex items-center space-x-2">
              <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"></path></svg>
              <span>Documents</span>
            </button>
            <button class="w-full text-left py-1.5 px-2 rounded hover:bg-white/5 text-white/70 hover:text-white flex items-center space-x-2">
              <svg class="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4zM4 9a2 2 0 110 4h12a2 2 0 110-4H4zM4 15a2 2 0 100 4h12a2 2 0 100-4H4z"></path></svg>
              <span>Projects Folder</span>
            </button>
          </div>

          <!-- Main Explorer Workspace -->
          <div class="flex-grow flex flex-col min-w-0">
            <!-- Navigation Toolbar -->
            <div class="h-10 bg-slate-950/50 border-b border-white/5 px-4 flex items-center justify-between text-xs text-white/70 select-none flex-shrink-0">
              <div class="flex items-center space-x-3">
                <svg class="w-4 h-4 hover:text-white cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                <svg class="w-4 h-4 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                <div class="flex items-center bg-black/45 border border-white/10 px-3 py-1 rounded space-x-1.5 w-48 sm:w-64 md:w-80 overflow-hidden">
                  <span class="text-white/40">Home</span>
                  <span class="text-white/30">></span>
                  <span class="text-white/80 truncate">Web Projects</span>
                </div>
              </div>
              <span class="font-medium hover:text-white cursor-pointer">4 items</span>
            </div>

            <!-- Grid Content -->
            <div class="flex-grow p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${projects.map((project, idx) => `
                <div class="p-4 rounded-xl bg-slate-950/40 border border-white/5 hover:border-white/15 hover:bg-slate-950/60 transition-all flex flex-col justify-between space-y-3 shadow-md">
                  <div>
                    <div class="flex justify-between items-center mb-1">
                      <span class="text-sm font-semibold text-white truncate pr-2">${project.name}</span>
                      <svg class="w-5 h-5 text-sky-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                    </div>
                    <p class="text-xs text-white/60 leading-relaxed line-clamp-2">${project.desc}</p>
                    <div class="flex flex-wrap gap-1 mt-2.5">
                      ${project.tech.map(t => `<span class="text-[9px] font-bold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/15">${t}</span>`).join('')}
                    </div>
                  </div>
                  <div class="flex items-center space-x-3 pt-2.5 border-t border-white/5 text-xs">
                    <a href="${project.link}" target="_blank" class="text-sky-400 hover:text-sky-300 font-semibold flex items-center space-x-1">
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                      <span>Live Demo</span>
                    </a>
                    <a href="${project.github}" target="_blank" class="text-white/70 hover:text-white font-semibold flex items-center space-x-1">
                      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"></path></svg>
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }
  },

  settings: {
    id: 'settings',
    title: 'Settings',
    icon: `<svg class="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd"></path></svg>`,
    getContent: () => `
      <div class="h-full flex flex-col bg-[#1f1f1f] text-white select-none">
        <!-- Header -->
        <div class="px-6 py-4 bg-[#272727] border-b border-white/5 flex items-center justify-between shrink-0">
          <div class="flex items-center space-x-3">
            <svg class="w-6 h-6 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            <h2 class="text-base font-bold tracking-wide">System Settings</h2>
          </div>
          <span class="text-[11px] px-2 py-0.5 rounded bg-white/10 text-white/80">Windows 11 Home</span>
        </div>

        <!-- Inner Body -->
        <div class="flex-grow flex flex-col md:flex-row overflow-hidden">
          <!-- Settings Sidebar Tabs -->
          <div class="w-full md:w-48 bg-[#272727]/50 p-2 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible md:space-y-1 shrink-0 border-b md:border-b-0 md:border-r border-white/5 space-x-1 md:space-x-0">
            <button onclick="window.switchSettingsTab('frontend')" class="settings-tab-btn text-left py-1.5 px-3 rounded bg-[#333] hover:bg-[#383838] transition-colors text-xs font-semibold text-white whitespace-nowrap" data-tab="frontend">
              Frontend Development
            </button>
            <button onclick="window.switchSettingsTab('backend')" class="settings-tab-btn text-left py-1.5 px-3 rounded hover:bg-[#2e2e2e] transition-colors text-xs text-white/70 hover:text-white whitespace-nowrap" data-tab="backend">
              Backend & Cloud
            </button>
            <button onclick="window.switchSettingsTab('tools')" class="settings-tab-btn text-left py-1.5 px-3 rounded hover:bg-[#2e2e2e] transition-colors text-xs text-white/70 hover:text-white whitespace-nowrap" data-tab="tools">
              Design & Devops
            </button>
          </div>

          <!-- Tab Content Display -->
          <div id="settings-tab-content" class="flex-grow p-6 overflow-y-auto">
            <!-- Default Tab: Frontend -->
            <div id="settings-tab-frontend" class="space-y-5">
              <h3 class="text-sm font-bold text-sky-400">Frontend Stack Details</h3>
              
              <div class="space-y-4">
                <!-- Skill 1 -->
                <div class="space-y-1.5">
                  <div class="flex justify-between items-center text-xs">
                    <span class="font-semibold text-white/90">HTML5 / Semantic Layouts</span>
                    <span class="text-white/50">95%</span>
                  </div>
                  <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div class="bg-sky-500 h-full w-[95%]"></div>
                  </div>
                </div>

                <!-- Skill 2 -->
                <div class="space-y-1.5">
                  <div class="flex justify-between items-center text-xs">
                    <span class="font-semibold text-white/90">CSS3 & Tailwind Integration</span>
                    <span class="text-white/50">90%</span>
                  </div>
                  <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div class="bg-indigo-500 h-full w-[90%]"></div>
                  </div>
                </div>

                <!-- Skill 3 -->
                <div class="space-y-1.5">
                  <div class="flex justify-between items-center text-xs">
                    <span class="font-semibold text-white/90">Vanilla Javascript (ES6+)</span>
                    <span class="text-white/50">85%</span>
                  </div>
                  <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div class="bg-amber-500 h-full w-[85%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  terminal: {
    id: 'terminal',
    title: 'Command Prompt',
    icon: `<svg class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>`,
    getContent: () => `
      <div class="h-full flex flex-col bg-black text-emerald-400 font-mono text-xs p-4 overflow-y-auto leading-relaxed select-text cursor-text" id="terminal-wrapper" onclick="document.getElementById('terminal-input-elem')?.focus()">
        <div class="mb-3 text-emerald-500 select-none">
          Microsoft Windows [Version 10.0.22621]<br>
          (c) Microsoft Corporation. All rights reserved.<br><br>
          Type 'help' to list available system console commands.<br>
        </div>
        <div id="terminal-history" class="space-y-1.5"></div>
        <div class="flex items-center space-x-1.5 mt-2">
          <span class="text-emerald-500 select-none">C:\\Users\\Guest></span>
          <input type="text" id="terminal-input-elem" class="flex-grow bg-transparent outline-none border-none text-emerald-400 font-mono text-xs focus:ring-0 p-0" autocomplete="off" autofocus />
        </div>
      </div>
    `
  },

  browser: {
    id: 'browser',
    title: 'Microsoft Edge',
    icon: `<svg class="w-5 h-5 text-sky-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"></path></svg>`,
    getContent: () => `
      <div class="h-full flex flex-col bg-slate-950 text-white select-none">
        <!-- Address Bar Row -->
        <div class="h-10 bg-slate-900 border-b border-white/5 flex items-center px-4 space-x-3 shrink-0">
          <div class="flex items-center space-x-2 text-white/50 text-xs">
            <svg class="w-4 h-4 cursor-pointer hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            <svg class="w-4 h-4 cursor-pointer hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            <svg class="w-4 h-4 cursor-pointer hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H17.29"></path></svg>
          </div>
          <div class="flex-grow flex items-center bg-black/40 border border-white/10 px-3 py-1 rounded-lg text-xs space-x-2 overflow-hidden">
            <svg class="w-3.5 h-3.5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path></svg>
            <span class="text-white/80 select-text truncate">https://www.portfolio-guest.dev/contact</span>
          </div>
        </div>

        <!-- Webpage Viewport -->
        <div class="flex-grow p-6 sm:p-8 overflow-y-auto bg-slate-900 flex flex-col justify-center items-center select-text">
          <div id="contact-form-container" class="w-full max-w-md bg-slate-950/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div class="mb-5 text-center">
              <h3 class="text-xl font-bold text-white tracking-wide">Contact Me</h3>
              <p class="text-xs text-white/50 mt-1.5">Drop a message to initiate a collaboration!</p>
            </div>
            
            <form id="contact-form" class="space-y-4" onsubmit="event.preventDefault(); window.sendContactMessage();">
              <div class="space-y-1">
                <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Your Name</label>
                <input type="text" id="contact-name" required class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-sky-500 focus:outline-none rounded-lg text-white" placeholder="John Doe" />
              </div>
              <div class="space-y-1">
                <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Email Address</label>
                <input type="email" id="contact-email" required class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-sky-500 focus:outline-none rounded-lg text-white" placeholder="johndoe@example.com" />
              </div>
              <div class="space-y-1">
                <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Message Description</label>
                <textarea id="contact-message" required rows="3" class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-sky-500 focus:outline-none rounded-lg text-white resize-none" placeholder="Hey! Let's talk about building our new project..."></textarea>
              </div>
              
              <button type="submit" class="w-full py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-lg font-bold text-xs shadow-md transition-colors select-none">
                Submit Message
              </button>
            </form>
          </div>
        </div>
      </div>
    `
  }
};

// Sub-Tab Switcher inside Settings App
window.switchSettingsTab = (tabId) => {
  const container = document.getElementById('settings-tab-content');
  if (!container) return;

  // Deactivate all button styles
  document.querySelectorAll('.settings-tab-btn').forEach(btn => {
    btn.classList.remove('bg-[#333]', 'font-semibold');
    btn.classList.add('text-white/70');
  });

  // Highlight selected tab button
  const activeBtn = document.querySelector(`.settings-tab-btn[data-tab="${tabId}"]`);
  if (activeBtn) {
    activeBtn.classList.add('bg-[#333]', 'font-semibold');
    activeBtn.classList.remove('text-white/70');
  }

  // Populate dynamic HTML configurations based on selected category tab
  if (tabId === 'frontend') {
    container.innerHTML = `
      <div id="settings-tab-frontend" class="space-y-5 animate-fade-in">
        <h3 class="text-sm font-bold text-sky-400">Frontend Stack Details</h3>
        <div class="space-y-4">
          <div class="space-y-1.5">
            <div class="flex justify-between items-center text-xs">
              <span class="font-semibold text-white/90">HTML5 / Semantic Layouts</span>
              <span class="text-white/50">95%</span>
            </div>
            <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div class="bg-sky-500 h-full w-[95%]"></div>
            </div>
          </div>
          <div class="space-y-1.5">
            <div class="flex justify-between items-center text-xs">
              <span class="font-semibold text-white/90">CSS3 & Tailwind Integration</span>
              <span class="text-white/50">90%</span>
            </div>
            <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div class="bg-indigo-500 h-full w-[90%]"></div>
            </div>
          </div>
          <div class="space-y-1.5">
            <div class="flex justify-between items-center text-xs">
              <span class="font-semibold text-white/90">Vanilla Javascript (ES6+)</span>
              <span class="text-white/50">85%</span>
            </div>
            <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div class="bg-amber-500 h-full w-[85%]"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (tabId === 'backend') {
    container.innerHTML = `
      <div id="settings-tab-backend" class="space-y-5 animate-fade-in">
        <h3 class="text-sm font-bold text-emerald-400">Backend & Cloud Stack Details</h3>
        <div class="space-y-4">
          <div class="space-y-1.5">
            <div class="flex justify-between items-center text-xs">
              <span class="font-semibold text-white/90">NodeJS / Express Engine</span>
              <span class="text-white/50">80%</span>
            </div>
            <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div class="bg-emerald-500 h-full w-[80%]"></div>
            </div>
          </div>
          <div class="space-y-1.5">
            <div class="flex justify-between items-center text-xs">
              <span class="font-semibold text-white/90">SQL / PostgreSQL Databases</span>
              <span class="text-white/50">75%</span>
            </div>
            <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div class="bg-cyan-500 h-full w-[75%]"></div>
            </div>
          </div>
          <div class="space-y-1.5">
            <div class="flex justify-between items-center text-xs">
              <span class="font-semibold text-white/90">REST API Integration / GraphQL</span>
              <span class="text-white/50">85%</span>
            </div>
            <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div class="bg-teal-500 h-full w-[85%]"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (tabId === 'tools') {
    container.innerHTML = `
      <div id="settings-tab-tools" class="space-y-5 animate-fade-in">
        <h3 class="text-sm font-bold text-fuchsia-400">Design & DevOps Stack Details</h3>
        <div class="space-y-4">
          <div class="space-y-1.5">
            <div class="flex justify-between items-center text-xs">
              <span class="font-semibold text-white/90">Git Version Control</span>
              <span class="text-white/50">90%</span>
            </div>
            <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div class="bg-fuchsia-500 h-full w-[90%]"></div>
            </div>
          </div>
          <div class="space-y-1.5">
            <div class="flex justify-between items-center text-xs">
              <span class="font-semibold text-white/90">Figma / UI Mockup Prototyping</span>
              <span class="text-white/50">85%</span>
            </div>
            <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div class="bg-rose-500 h-full w-[85%]"></div>
            </div>
          </div>
          <div class="space-y-1.5">
            <div class="flex justify-between items-center text-xs">
              <span class="font-semibold text-white/90">Docker / Containerization</span>
              <span class="text-white/50">60%</span>
            </div>
            <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div class="bg-violet-500 h-full w-[60%]"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

// Edge Contact Form send action simulation
window.sendContactMessage = () => {
  const container = document.getElementById('contact-form-container');
  if (!container) return;

  const nameVal = document.getElementById('contact-name')?.value || "Guest";

  container.innerHTML = `
    <div class="flex flex-col items-center justify-center space-y-4 text-center py-6 animate-fade-in select-none">
      <div class="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
      </div>
      <div class="space-y-1">
        <h3 class="text-base font-bold text-white">Message Sent Successfully!</h3>
        <p class="text-xs text-white/60">Thank you for reaching out, ${nameVal}. I will get back to you shortly.</p>
      </div>
      <button onclick="window.resetContactForm()" class="px-5 py-1.5 mt-2 bg-slate-900 border border-white/10 hover:border-white/20 text-white/80 hover:text-white rounded-lg text-xs font-semibold transition-colors">
        Send Another Message
      </button>
    </div>
  `;
};

// Reset Edge form container back to initial state
window.resetContactForm = () => {
  const container = document.getElementById('contact-form-container');
  if (!container) return;

  container.innerHTML = `
    <div class="mb-5 text-center">
      <h3 class="text-xl font-bold text-white tracking-wide">Contact Me</h3>
      <p class="text-xs text-white/50 mt-1.5">Drop a message to initiate a collaboration!</p>
    </div>
    
    <form id="contact-form" class="space-y-4" onsubmit="event.preventDefault(); window.sendContactMessage();">
      <div class="space-y-1">
        <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Your Name</label>
        <input type="text" id="contact-name" required class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-sky-500 focus:outline-none rounded-lg text-white" placeholder="John Doe" />
      </div>
      <div class="space-y-1">
        <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Email Address</label>
        <input type="email" id="contact-email" required class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-sky-500 focus:outline-none rounded-lg text-white" placeholder="johndoe@example.com" />
      </div>
      <div class="space-y-1">
        <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Message Description</label>
        <textarea id="contact-message" required rows="3" class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-sky-500 focus:outline-none rounded-lg text-white resize-none" placeholder="Hey! Let's talk about building our new project..."></textarea>
      </div>
      
      <button type="submit" class="w-full py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-lg font-bold text-xs shadow-md transition-colors select-none">
        Submit Message
      </button>
    </form>
  `;
};
