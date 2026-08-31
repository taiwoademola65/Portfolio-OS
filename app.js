/* ============================================================
   Portfolio-OS — Main Application Script
   Author: Ademola Sunday Taiwo
   ============================================================ */

// ============================================================
// 1. APPLICATION REGISTRY
//    Data + content templates for every app window
// ============================================================
const AppRegistry = {

  // ── About Me ─────────────────────────────────────────────
  notepad: {
    id: 'notepad',
    title: 'About Me',
    icon: `<i class="fa-solid fa-user-tie text-teal-400 text-2xl"></i>`,
    getContent: () => `
      <div class="h-full flex flex-col md:flex-row bg-[#0b0f19] text-slate-100 overflow-hidden select-text">
        <!-- Left Side: Profile Card -->
        <div class="w-full md:w-60 bg-slate-950/40 md:border-r border-white/5 p-5 flex flex-col items-center justify-between shrink-0 text-center select-none space-y-4">
          <div class="flex flex-col items-center space-y-3">
            <!-- Profile Image -->
            <div class="relative group">
              <div class="absolute -inset-0.5 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
              <img src="profile_avatar.jpg" alt="Ademola Sunday Taiwo" class="relative w-28 h-28 rounded-full border-2 border-white/10 shadow-lg object-cover" />
            </div>
            <!-- Profile Info -->
            <div class="space-y-1">
              <h2 class="text-sm font-bold text-white tracking-wide">Ademola Sunday Taiwo</h2>
              <p class="text-xs text-teal-400 font-medium">Full Stack Developer</p>
              <p class="text-[10px] text-white/40 flex items-center justify-center space-x-1">
                <i class="fa-solid fa-location-dot text-emerald-400"></i>
                <span>Ogbomoso, Nigeria</span>
              </p>
            </div>
          </div>
          
          <!-- Quick Action / Socials -->
          <div class="w-full space-y-2">
            <a href="https://github.com/taiwoademola65" target="_blank" class="w-full py-1.5 px-3 rounded-lg bg-slate-900 border border-white/10 hover:border-white/25 text-white/80 hover:text-white flex items-center justify-center space-x-2 text-[10px] font-semibold transition-all hover:bg-slate-800">
              <i class="fa-brands fa-github text-white"></i>
              <span>GitHub Profile</span>
            </a>
            <a href="https://www.linkedin.com/in/taiwoademola65" target="_blank" class="w-full py-1.5 px-3 rounded-lg bg-sky-950/30 border border-sky-500/20 hover:border-sky-500/40 text-sky-400 hover:text-sky-300 flex items-center justify-center space-x-2 text-[10px] font-semibold transition-all hover:bg-sky-950/50">
              <i class="fa-brands fa-linkedin text-sky-400"></i>
              <span>LinkedIn Connection</span>
            </a>
            <button onclick="window.openAppById('browser')" class="w-full py-1.5 px-3 rounded-lg bg-teal-600 hover:bg-teal-500 text-white flex items-center justify-center space-x-2 text-[10px] font-semibold transition-all shadow-md">
              <i class="fa-solid fa-paper-plane text-white"></i>
              <span>Contact Me</span>
            </button>
          </div>
        </div>

        <!-- Right Side: Details & Biography (Scrollable) -->
        <div class="flex-grow p-5 overflow-y-auto space-y-5 flex flex-col min-w-0">
          <!-- Biography Section -->
          <div class="space-y-2">
            <h3 class="text-xs font-bold text-teal-400 uppercase tracking-wider">About Me</h3>
            <p class="text-xs text-white/70 leading-relaxed">
              I build reliable, resilient, and enterprise-grade software that solves real-world challenges. Focus areas include clean code conventions, robust backend integrations, database architecture optimizations, and high-performance frontend interfaces.
            </p>
          </div>

          <div class="h-px bg-white/5 w-full"></div>

          <!-- Academic Profile / Credentials -->
          <div class="space-y-3">
            <h3 class="text-xs font-bold text-teal-400 uppercase tracking-wider">Academic & Professional Profile</h3>
            <div class="grid grid-cols-1 gap-3">
              <!-- Education 1: B.tech Microbiology -->
              <div class="p-3 bg-white/5 border border-white/5 hover:border-teal-500/20 hover:bg-white/[0.08] transition-all rounded-xl flex items-start space-x-3.5">
                <div class="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <i class="fa-solid fa-microscope text-base"></i>
                </div>
                <div class="space-y-0.5">
                  <h4 class="text-xs font-bold text-white">B.Tech in Microbiology</h4>
                  <p class="text-[10px] text-white/50">Ladoke Akintola University of Technology</p>
                  <p class="text-[10px] text-white/60 leading-relaxed mt-1">
                    Developed strong analytical research methodology, data tracking protocols, and precision lab analyses.
                  </p>
                </div>
              </div>

              <!-- Education 2: SQI College of ICT -->
              <div class="p-3 bg-white/5 border border-white/5 hover:border-teal-500/20 hover:bg-white/[0.08] transition-all rounded-xl flex items-start space-x-3.5">
                <div class="w-9 h-9 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
                  <i class="fa-solid fa-graduation-cap text-base"></i>
                </div>
                <div class="space-y-0.5">
                  <h4 class="text-xs font-bold text-white">Full Stack Software Developer</h4>
                  <p class="text-[10px] text-white/50">SQI College of ICT</p>
                  <p class="text-[10px] text-white/60 leading-relaxed mt-1">
                    Specialized in scalable backend architectures, PHP core logic, databases (SQL/PostgreSQL), and modular frontend frameworks (Angular/Tailwind).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ── File Explorer ─────────────────────────────────────────
  explorer: {
    id: 'explorer',
    title: 'File Explorer',
    icon: `<i class="fa-solid fa-folder-open text-yellow-500 text-2xl"></i>`,
    getContent: () => {
      const projects = [
        {
          name: "Academic Performance Portal",
          desc: "A centralized platform checking grades, rankings, and school performances in real-time.",
          tech: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
          link: "https://nigeria-grading-system.vercel.app/"
        },
        {
          name: "Discover Nigerian Dishes",
          desc: "Browse a rich collection of Nigerian meals with recipes, detailed menus, and categories.",
          tech: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
          link: "https://nigerian-food-api.vercel.app/"
        },
        {
          name: "Air Jordan Clone",
          desc: "Immersive landing page cloning of Jordan e-commerce layouts featuring enhanced UX.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          link: "https://air-jordan-landing-page.vercel.app/"
        },
        {
          name: "Bookdiverse E-Store",
          desc: "Cross-platform visual e-commerce bookstore solution designed with robust structures.",
          tech: ["HTML5", "CSS3", "Bootstrap"],
          link: "https://level-one-project-ochre.vercel.app/"
        },
        {
          name: "Printivo E-commerce Clone",
          desc: "Detailed front-end clone showcasing modular layout systems and custom responsive alignments.",
          tech: ["HTML5", "CSS3"],
          link: "https://printivo-web-page.vercel.app/"
        },
        {
          name: "Conditional Statements Practice",
          desc: "Interactive question platform testing user syntax capabilities on conditional layouts.",
          tech: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
          link: "https://practice-questions-on-condition.vercel.app/"
        }
      ];

      return `
        <div class="h-full flex flex-col md:flex-row bg-slate-900 text-slate-100 select-none">
          <!-- Sidebar -->
          <div class="w-full md:w-48 bg-slate-950 border-b md:border-b-0 md:border-r border-white/5 p-3 flex flex-col space-y-1.5 shrink-0 text-xs">
            <span class="text-white/40 px-2 font-bold uppercase tracking-wider text-[10px]">Folders</span>
            <button class="w-full text-left py-1.5 px-2 rounded bg-white/5 text-white flex items-center space-x-2 font-semibold">
              <i class="fa-solid fa-star text-teal-400"></i>
              <span>Featured Projects</span>
            </button>
            <button class="w-full text-left py-1.5 px-2 rounded hover:bg-white/5 text-white/70 hover:text-white flex items-center space-x-2">
              <i class="fa-solid fa-code text-indigo-400"></i>
              <span>Source Code</span>
            </button>
          </div>

          <!-- Main Content -->
          <div class="flex-grow flex flex-col min-w-0">
            <!-- Toolbar -->
            <div class="h-10 bg-slate-950/50 border-b border-white/5 px-4 flex items-center justify-between text-xs text-white/70 flex-shrink-0">
              <div class="flex items-center space-x-3">
                <i class="fa-solid fa-arrow-left hover:text-white cursor-pointer"></i>
                <div class="flex items-center bg-black/45 border border-white/10 px-3 py-1 rounded space-x-1.5 w-48 sm:w-64 md:w-80 overflow-hidden">
                  <span class="text-white/40">Home</span>
                  <span class="text-white/30">></span>
                  <span class="text-white/80 truncate">Featured Projects</span>
                </div>
              </div>
            </div>

            <!-- Project Cards -->
            <div class="flex-grow p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${projects.map(project => `
                <div class="p-4 rounded-xl bg-slate-950/40 border border-white/5 hover:border-teal-500/30 hover:bg-slate-950/60 transition-all flex flex-col justify-between space-y-3 shadow-md group">
                  <div>
                    <div class="flex justify-between items-center mb-1">
                      <span class="text-sm font-semibold text-white truncate pr-2 group-hover:text-teal-400 transition-colors">${project.name}</span>
                      <i class="fa-solid fa-up-right-from-square text-teal-400 shrink-0"></i>
                    </div>
                    <p class="text-xs text-white/60 leading-relaxed line-clamp-2">${project.desc}</p>
                    <div class="flex flex-wrap gap-1 mt-2.5">
                      ${project.tech.map(t => `<span class="text-[9px] font-bold px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-500/15">${t}</span>`).join('')}
                    </div>
                  </div>
                  <div class="flex items-center space-x-3 pt-2.5 border-t border-white/5 text-xs">
                    <a href="${project.link}" target="_blank" class="text-teal-400 hover:text-teal-300 font-semibold flex items-center space-x-1">
                      <i class="fa-solid fa-eye text-xs"></i>
                      <span>View Live</span>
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

  // ── Settings ──────────────────────────────────────────────
  settings: {
    id: 'settings',
    title: 'Settings',
    icon: `<i class="fa-solid fa-gear text-gray-400 text-2xl"></i>`,
    getContent: () => `
      <div class="h-full flex flex-col bg-[#1f1f1f] text-white select-none">
        <!-- Header -->
        <div class="px-6 py-4 bg-[#272727] border-b border-white/5 flex items-center justify-between shrink-0">
          <div class="flex items-center space-x-3">
            <i class="fa-solid fa-sliders text-teal-400"></i>
            <h2 class="text-base font-bold tracking-wide">System Settings</h2>
          </div>
          <span class="text-[11px] px-2 py-0.5 rounded bg-white/10 text-white/80">Windows 11 Home</span>
        </div>

        <!-- Body -->
        <div class="flex-grow flex flex-col md:flex-row overflow-hidden">
          <!-- Sidebar Tabs -->
          <div class="w-full md:w-48 bg-[#272727]/50 p-2 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible md:space-y-1 shrink-0 border-b md:border-b-0 md:border-r border-white/5 space-x-1 md:space-x-0">
            <button onclick="window.switchSettingsTab('frontend')"      class="settings-tab-btn text-left py-1.5 px-3 rounded bg-[#333] hover:bg-[#383838] transition-colors text-xs font-semibold text-white whitespace-nowrap" data-tab="frontend">Technical Stack</button>
            <button onclick="window.switchSettingsTab('personalization')" class="settings-tab-btn text-left py-1.5 px-3 rounded hover:bg-[#2e2e2e] transition-colors text-xs text-white/70 hover:text-white whitespace-nowrap" data-tab="personalization">Personalization</button>
            <button onclick="window.switchSettingsTab('system')"        class="settings-tab-btn text-left py-1.5 px-3 rounded hover:bg-[#2e2e2e] transition-colors text-xs text-white/70 hover:text-white whitespace-nowrap" data-tab="system">System Information</button>
          </div>

          <!-- Tab Content -->
          <div id="settings-tab-content" class="flex-grow p-6 overflow-y-auto">
            <div id="settings-tab-frontend" class="space-y-5">
              <h3 class="text-sm font-bold text-teal-400">Engineering Technologies</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${[
                  { label: 'HTML5 & CSS3',              pct: 95 },
                  { label: 'Tailwind CSS / Bootstrap',  pct: 90 },
                  { label: 'JavaScript / TypeScript',   pct: 90 },
                  { label: 'Angular Framework',         pct: 85 },
                  { label: 'PHP Core Logic',            pct: 80 },
                  { label: 'SQL / Postgres Databases',  pct: 85 },
                ].map(s => `
                  <div class="p-3 bg-white/5 rounded-lg border border-white/5 space-y-2">
                    <div class="flex justify-between items-center text-xs">
                      <span class="font-semibold">${s.label}</span>
                      <span class="text-teal-400">${s.pct}%</span>
                    </div>
                    <div class="w-full h-1.5 bg-white/10 rounded-full"><div class="bg-teal-500 h-full" style="width:${s.pct}%"></div></div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },

  // ── Terminal ──────────────────────────────────────────────
  terminal: {
    id: 'terminal',
    title: 'Command Prompt',
    icon: `<i class="fa-solid fa-terminal text-emerald-400 text-2xl"></i>`,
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

  // ── Browser / Edge ────────────────────────────────────────
  browser: {
    id: 'browser',
    title: 'Microsoft Edge',
    icon: `<i class="fa-brands fa-edge text-sky-500 text-2xl"></i>`,
    getContent: () => `
      <div class="h-full flex flex-col bg-slate-955 text-white select-none">
        <!-- Address Bar -->
        <div class="h-10 bg-slate-900 border-b border-white/5 flex items-center px-4 space-x-3 shrink-0">
          <div class="flex items-center space-x-2 text-white/50 text-xs">
            <i class="fa-solid fa-arrow-left  cursor-pointer hover:text-white"></i>
            <i class="fa-solid fa-arrow-right cursor-pointer hover:text-white"></i>
            <i class="fa-solid fa-rotate-right cursor-pointer hover:text-white"></i>
          </div>
          <div class="flex-grow flex items-center bg-black/40 border border-white/10 px-3 py-1 rounded-lg text-xs space-x-2 overflow-hidden">
            <i class="fa-solid fa-lock text-emerald-400"></i>
            <span class="text-white/80 select-text truncate">https://www.ademola-taiwo.dev/contact</span>
          </div>
        </div>

        <!-- Viewport -->
        <div class="flex-grow p-6 sm:p-8 overflow-y-auto bg-slate-900 flex flex-col justify-center items-center select-text">
          <div id="contact-form-container" class="w-full max-w-md bg-slate-950/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div class="mb-5 text-center">
              <h3 class="text-xl font-bold text-white tracking-wide">Contact Ademola</h3>
              <p class="text-xs text-white/50 mt-1.5">Drop a message or get direct redirect links below.</p>
            </div>

            <form id="contact-form" class="space-y-4" onsubmit="event.preventDefault(); window.sendContactMessage();">
              <div class="space-y-1">
                <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Your Name</label>
                <input type="text" id="contact-name" required class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-teal-500 focus:outline-none rounded-lg text-white" placeholder="John Doe" />
              </div>
              <div class="space-y-1">
                <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Email Address</label>
                <input type="email" id="contact-email" required class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-teal-500 focus:outline-none rounded-lg text-white" placeholder="johndoe@example.com" />
              </div>
              <div class="space-y-1">
                <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Message Description</label>
                <textarea id="contact-message" required rows="3" class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-teal-500 focus:outline-none rounded-lg text-white resize-none" placeholder="Hey Ademola! Let's talk about building..."></textarea>
              </div>
              <button type="submit" class="w-full py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg font-bold text-xs shadow-md transition-colors select-none">
                Submit Message
              </button>
            </form>

            <div class="mt-4 pt-4 border-t border-white/5 flex justify-around text-xs text-white/60">
              <a href="https://wa.me/2348100165722?text=Hi!%20I%27m%20interested%20in%20building%20a%20scalable%2C%20high-performance%20web%20solution." target="_blank" class="hover:text-teal-400 flex items-center space-x-1">
                <i class="fa-brands fa-whatsapp text-green-500"></i> <span>WhatsApp</span>
              </a>
              <a href="mailto:taiwoademola065@gmail.com" class="hover:text-teal-400 flex items-center space-x-1">
                <i class="fa-solid fa-envelope text-red-400"></i> <span>Email</span>
              </a>
              <a href="tel:+2348100165722" class="hover:text-teal-400 flex items-center space-x-1">
                <i class="fa-solid fa-phone text-sky-400"></i> <span>Call</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    `
  }
};


// ============================================================
// 2. SETTINGS TAB SWITCHER
// ============================================================
window.switchSettingsTab = (tabId) => {
  const container = document.getElementById('settings-tab-content');
  if (!container) return;

  // Reset all tab buttons
  document.querySelectorAll('.settings-tab-btn').forEach(btn => {
    btn.classList.remove('bg-[#333]', 'font-semibold');
    btn.classList.add('text-white/70');
  });

  // Activate clicked tab button
  const activeBtn = document.querySelector(`.settings-tab-btn[data-tab="${tabId}"]`);
  if (activeBtn) {
    activeBtn.classList.add('bg-[#333]', 'font-semibold');
    activeBtn.classList.remove('text-white/70');
  }

  // Skill bars helper
  const skillBar = (label, pct) => `
    <div class="p-3 bg-white/5 rounded-lg border border-white/5 space-y-2">
      <div class="flex justify-between items-center text-xs">
        <span class="font-semibold">${label}</span>
        <span class="text-teal-400">${pct}%</span>
      </div>
      <div class="w-full h-1.5 bg-white/10 rounded-full"><div class="bg-teal-500 h-full" style="width:${pct}%"></div></div>
    </div>`;

  if (tabId === 'frontend') {
    container.innerHTML = `
      <div id="settings-tab-frontend" class="space-y-5 animate-fade-in">
        <h3 class="text-sm font-bold text-teal-400">Engineering Technologies</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${skillBar('HTML5 & CSS3', 95)}
          ${skillBar('Tailwind CSS / Bootstrap', 90)}
          ${skillBar('JavaScript / TypeScript', 90)}
          ${skillBar('Angular Framework', 85)}
          ${skillBar('PHP Core Logic', 80)}
          ${skillBar('SQL / Postgres Databases', 85)}
        </div>
      </div>`;

  } else if (tabId === 'personalization') {
    container.innerHTML = `
      <div id="settings-tab-personalization" class="space-y-5 animate-fade-in">
        <h3 class="text-sm font-bold text-teal-400">Change Desktop Wallpaper</h3>
        <p class="text-xs text-white/50">Pick a background to dynamically redraw the mesh configurations.</p>
        <div class="grid grid-cols-3 gap-3">
          <button onclick="window.changeWallpaper('blue')" class="p-2 border border-white/10 rounded-lg hover:border-teal-500 bg-slate-900/60 flex flex-col items-center">
            <div class="w-full h-12 rounded bg-gradient-to-tr from-blue-900 via-[#0f162e] to-black"></div>
            <span class="text-[10px] mt-1 text-white/80">Classic Blue</span>
          </button>
          <button onclick="window.changeWallpaper('dark')" class="p-2 border border-white/10 rounded-lg hover:border-teal-500 bg-slate-900/60 flex flex-col items-center">
            <div class="w-full h-12 rounded bg-gradient-to-tr from-[#111] via-[#222] to-black"></div>
            <span class="text-[10px] mt-1 text-white/80">Dark Bloom</span>
          </button>
          <button onclick="window.changeWallpaper('sunset')" class="p-2 border border-white/10 rounded-lg hover:border-teal-500 bg-slate-900/60 flex flex-col items-center">
            <div class="w-full h-12 rounded bg-gradient-to-tr from-amber-900 via-rose-950 to-black"></div>
            <span class="text-[10px] mt-1 text-white/80">Sunset Bloom</span>
          </button>
        </div>
      </div>`;

  } else if (tabId === 'system') {
    container.innerHTML = `
      <div id="settings-tab-system" class="space-y-4 animate-fade-in">
        <h3 class="text-sm font-bold text-teal-400">System Specifications</h3>
        <div class="space-y-2.5 text-xs text-white/80">
          <div class="flex justify-between border-b border-white/5 pb-1.5"><span class="text-white/50">Developer</span><span class="font-semibold text-white/95">Ademola Sunday Taiwo</span></div>
          <div class="flex justify-between border-b border-white/5 pb-1.5"><span class="text-white/50">Location</span><span class="font-semibold text-white/95">Ogbomoso, Nigeria</span></div>
          <div class="flex justify-between border-b border-white/5 pb-1.5"><span class="text-white/50">Institution</span><span class="font-semibold text-white/95">SQI College of ICT</span></div>
          <div class="flex justify-between border-b border-white/5 pb-1.5"><span class="text-white/50">Status</span><span class="text-emerald-400 font-semibold flex items-center"><i class="fa-solid fa-circle text-[6px] mr-1.5 animate-pulse"></i>Active / Open for Hire</span></div>
        </div>
      </div>`;
  }
};


// ============================================================
// 3. WALLPAPER CHANGER
// ============================================================
window.changeWallpaper = (styleName) => {
  const container = document.getElementById('wallpaper-container');
  if (!container) return;

  const svgBase = (body) =>
    `<svg class="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">${body}</svg>`;

  const wallpapers = {
    blue: svgBase(`
      <rect width="100%" height="100%" fill="url(#bg-glow)" />
      <circle cx="400" cy="350" r="600" fill="url(#bloom-blue)" />
      <circle cx="1000" cy="250" r="500" fill="url(#bloom-cyan)" />
      <circle cx="700" cy="500" r="500" fill="url(#bloom-pink)" />
    `),
    dark: svgBase(`
      <rect width="100%" height="100%" fill="#0a0a0a" />
      <circle cx="500" cy="400" r="500" fill="rgba(255,255,255,0.03)" />
      <circle cx="900" cy="200" r="400" fill="rgba(14,165,233,0.05)" />
    `),
    sunset: svgBase(`
      <rect width="100%" height="100%" fill="#0c070c" />
      <circle cx="400" cy="450" r="600" fill="rgba(244,63,94,0.15)" />
      <circle cx="1000" cy="200" r="500" fill="rgba(245,158,11,0.1)" />
    `)
  };

  container.innerHTML = wallpapers[styleName] ?? container.innerHTML;
};


// ============================================================
// 4. CONTACT FORM HELPERS
// ============================================================
window.sendContactMessage = () => {
  const container = document.getElementById('contact-form-container');
  if (!container) return;
  const nameVal = document.getElementById('contact-name')?.value || 'Guest';
  container.innerHTML = `
    <div class="flex flex-col items-center justify-center space-y-4 text-center py-6 select-none">
      <div class="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
        <i class="fa-solid fa-circle-check text-2xl"></i>
      </div>
      <div class="space-y-1">
        <h3 class="text-base font-bold text-white">Message Sent!</h3>
        <p class="text-xs text-white/60">Thank you, ${nameVal}. I will get back to you shortly.</p>
      </div>
      <button onclick="window.resetContactForm()" class="px-5 py-1.5 mt-2 bg-slate-900 border border-white/10 hover:border-white/20 text-white/80 hover:text-white rounded-lg text-xs font-semibold transition-colors">
        Send Another
      </button>
    </div>
  `;
};

window.resetContactForm = () => {
  const container = document.getElementById('contact-form-container');
  if (!container) return;
  container.innerHTML = `
    <div class="mb-5 text-center">
      <h3 class="text-xl font-bold text-white tracking-wide">Contact Ademola</h3>
      <p class="text-xs text-white/50 mt-1.5">Drop a message or get direct redirect links below.</p>
    </div>
    <form id="contact-form" class="space-y-4" onsubmit="event.preventDefault(); window.sendContactMessage();">
      <div class="space-y-1">
        <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Your Name</label>
        <input type="text" id="contact-name" required class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-teal-500 focus:outline-none rounded-lg text-white" placeholder="John Doe" />
      </div>
      <div class="space-y-1">
        <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Email Address</label>
        <input type="email" id="contact-email" required class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-teal-500 focus:outline-none rounded-lg text-white" placeholder="johndoe@example.com" />
      </div>
      <div class="space-y-1">
        <label class="text-[10px] uppercase font-bold text-white/55 tracking-wider">Message Description</label>
        <textarea id="contact-message" required rows="3" class="w-full px-3.5 py-2 text-xs bg-slate-900 border border-white/10 hover:border-white/20 focus:border-teal-500 focus:outline-none rounded-lg text-white resize-none" placeholder="Hey Ademola! Let's talk about building..."></textarea>
      </div>
      <button type="submit" class="w-full py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg font-bold text-xs shadow-md transition-colors select-none">Submit Message</button>
    </form>
    <div class="mt-4 pt-4 border-t border-white/5 flex justify-around text-xs text-white/60">
      <a href="https://wa.me/2348100165722?text=Hi!%20I%27m%20interested%20in%20building%20a%20scalable%2C%20high-performance%20web%20solution." target="_blank" class="hover:text-teal-400 flex items-center space-x-1"><i class="fa-brands fa-whatsapp text-green-500"></i> <span>WhatsApp</span></a>
      <a href="mailto:taiwoademola065@gmail.com" class="hover:text-teal-400 flex items-center space-x-1"><i class="fa-solid fa-envelope text-red-400"></i> <span>Email</span></a>
      <a href="tel:+2348100165722" class="hover:text-teal-400 flex items-center space-x-1"><i class="fa-solid fa-phone text-sky-400"></i> <span>Call</span></a>
    </div>
  `;
};

window.openAppById = (appId) => {
  if (window.wm && AppRegistry[appId]) {
    window.wm.openApp(AppRegistry[appId]);
  } else if (typeof wm !== 'undefined' && AppRegistry[appId]) {
    wm.openApp(AppRegistry[appId]);
  }
};


// ============================================================
// 5. WINDOW MANAGER
// ============================================================
class WindowManager {
  constructor() {
    this.windows          = [];
    this.activeWindow     = null;
    this.zIndexCounter    = 100;
    this.desktopArea      = document.getElementById('desktop-area');
    this.taskbarShortcuts = document.getElementById('taskbar-shortcuts');
    this.showDesktopState = false;
    this.minimizedCache   = [];
  }

  openApp(appConfig) {
    let existingWin = this.windows.find(w => w.id === appConfig.id);
    if (existingWin) {
      existingWin.minimized ? this.restoreWindow(existingWin) : this.focusWindow(existingWin);
      return;
    }

    const { id, title, icon } = appConfig;
    const content   = appConfig.getContent();
    const isMobile  = window.innerWidth < 768;
    const width     = isMobile ? window.innerWidth  * 0.95 : 680;
    const height    = isMobile ? window.innerHeight * 0.75 : 460;
    const x         = isMobile ? (window.innerWidth  - width)  / 2 : 120 + this.windows.length * 30;
    const y         = isMobile ? 20                               : 60  + this.windows.length * 20;

    const winElement = document.createElement('div');
    winElement.id        = `window-${id}`;
    winElement.className = 'absolute win-glass rounded-xl overflow-hidden shadow-win flex flex-col window-transition select-none';
    winElement.style.cssText = `width:${width}px; height:${height}px; left:${x}px; top:${y}px; z-index:${++this.zIndexCounter}`;

    winElement.innerHTML = `
      <div class="window-header h-10 px-4 flex items-center justify-between bg-black/20 border-b border-white/5 cursor-move flex-shrink-0">
        <div class="flex items-center space-x-2.5 pointer-events-none">
          ${icon}
          <span class="text-xs font-semibold text-white/90 truncate max-w-[180px] sm:max-w-[300px]">${title}</span>
        </div>
        <div class="flex items-center space-x-1">
          <button class="win-btn-min w-7 h-7 flex items-center justify-center rounded hover:bg-white/10 transition-colors text-white/80 hover:text-white">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/></svg>
          </button>
          <button class="win-btn-max w-7 h-7 flex items-center justify-center rounded hover:bg-white/10 transition-colors text-white/80 hover:text-white">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4h16v16H4V4z"/></svg>
          </button>
          <button class="win-btn-close w-7 h-7 flex items-center justify-center rounded hover:bg-red-600 transition-colors text-white/80 hover:text-white">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
      <div class="window-body flex-grow overflow-hidden relative bg-[#1e2640]/90">${content}</div>
      <div class="resizer resizer-r"></div>
      <div class="resizer resizer-b"></div>
      <div class="resizer resizer-rb"></div>
      <div class="resizer resizer-l"></div>
      <div class="resizer resizer-t"></div>
    `;

    this.desktopArea.appendChild(winElement);

    const winObj = { id, element: winElement, minimized: false, maximized: false, prevRect: { width, height, x, y } };
    this.windows.push(winObj);
    this.focusWindow(winObj);

    // Window control button bindings
    winElement.querySelector('.win-btn-min').addEventListener('click', e => { e.stopPropagation(); this.minimizeWindow(winObj); });
    winElement.querySelector('.win-btn-max').addEventListener('click', e => { e.stopPropagation(); this.maximizeWindow(winObj); });
    winElement.querySelector('.win-btn-close').addEventListener('click', e => { e.stopPropagation(); this.closeWindow(winObj); });

    // Double-click header to toggle maximize
    winElement.querySelector('.window-header').addEventListener('dblclick', e => {
      if (!e.target.closest('button')) this.maximizeWindow(winObj);
    });

    winElement.addEventListener('pointerdown', () => this.focusWindow(winObj));

    this.setupWindowInteractions(winObj);
    this.updateTaskbarShortcutState(winObj, 'open');

    if (id === 'terminal') {
      setTimeout(() => document.getElementById('terminal-input-elem')?.focus(), 250);
    }
  }

  focusWindow(win) {
    if (this.activeWindow) this.activeWindow.element.classList.remove('window-active');
    win.element.style.zIndex = ++this.zIndexCounter;
    win.element.classList.add('window-active');
    this.activeWindow = win;

    document.querySelectorAll('.taskbar-app-icon').forEach(icon => icon.classList.remove('border-b-2', 'border-sky-400'));
    document.querySelector(`.taskbar-app-icon[data-app-id="${win.id}"]`)?.classList.add('border-b-2', 'border-sky-400');
  }

  minimizeWindow(win) {
    win.minimized = true;
    win.element.classList.add('window-minimized');
    this.updateTaskbarShortcutState(win, 'minimized');
  }

  restoreWindow(win) {
    win.minimized = false;
    win.element.classList.remove('window-minimized');
    this.focusWindow(win);
    this.updateTaskbarShortcutState(win, 'open');
  }

  maximizeWindow(win) {
    win.element.classList.remove('window-transition');
    if (win.maximized) {
      win.element.style.width  = `${win.prevRect.width}px`;
      win.element.style.height = `${win.prevRect.height}px`;
      win.element.style.left   = `${win.prevRect.x}px`;
      win.element.style.top    = `${win.prevRect.y}px`;
      win.maximized = false;
      win.element.querySelector('.win-btn-max svg').innerHTML = `<rect x="4" y="4" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"/>`;
    } else {
      win.prevRect = {
        width:  parseInt(win.element.style.width),
        height: parseInt(win.element.style.height),
        x:      parseInt(win.element.style.left),
        y:      parseInt(win.element.style.top)
      };
      win.element.style.width  = '100vw';
      win.element.style.height = 'calc(100vh - 48px)';
      win.element.style.left   = '0px';
      win.element.style.top    = '0px';
      win.maximized = true;
      win.element.querySelector('.win-btn-max svg').innerHTML = `<path stroke="currentColor" stroke-width="2" d="M17 3H5a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2zM9 9h6v6H9V9z" fill="none"/>`;
    }
    setTimeout(() => win.element.classList.add('window-transition'), 50);
    this.focusWindow(win);
  }

  closeWindow(win) {
    win.element.classList.add('scale-out');
    setTimeout(() => {
      win.element.remove();
      this.windows = this.windows.filter(w => w.id !== win.id);
      this.updateTaskbarShortcutState(win, 'closed');
      if (this.windows.length > 0) {
        const remaining = [...this.windows].sort((a, b) => b.element.style.zIndex - a.element.style.zIndex);
        this.focusWindow(remaining[0]);
      } else {
        this.activeWindow = null;
      }
    }, 150);
  }

  toggleShowDesktop() {
    if (this.showDesktopState) {
      this.minimizedCache.forEach(win => this.restoreWindow(win));
      this.minimizedCache   = [];
      this.showDesktopState = false;
    } else {
      this.minimizedCache = this.windows.filter(w => !w.minimized);
      this.minimizedCache.forEach(win => this.minimizeWindow(win));
      this.showDesktopState = true;
    }
  }

  minimizeAll() {
    this.windows.forEach(win => { if (!win.minimized) this.minimizeWindow(win); });
  }

  setupWindowInteractions(win) {
    const el     = win.element;
    const header = el.querySelector('.window-header');

    // Drag
    header.addEventListener('pointerdown', e => {
      if (win.maximized || e.target.closest('button')) return;
      el.classList.remove('window-transition');

      const startX = e.clientX, startY = e.clientY;
      const initX  = parseInt(el.style.left) || 0;
      const initY  = parseInt(el.style.top)  || 0;

      const onMove = eMove => {
        let newY = initY + (eMove.clientY - startY);
        if (newY < 0) newY = 0;
        if (newY > window.innerHeight - 80) newY = window.innerHeight - 80;
        el.style.left = `${initX + (eMove.clientX - startX)}px`;
        el.style.top  = `${newY}px`;
      };
      const onUp = () => {
        el.classList.add('window-transition');
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp);
      };
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
    });

    // Resize
    el.querySelectorAll('.resizer').forEach(resizer => {
      resizer.addEventListener('pointerdown', e => {
        e.stopPropagation();
        el.classList.remove('window-transition');

        const isRight  = resizer.classList.contains('resizer-r');
        const isBottom = resizer.classList.contains('resizer-b');
        const isCorner = resizer.classList.contains('resizer-rb');
        const isLeft   = resizer.classList.contains('resizer-l');
        const isTop    = resizer.classList.contains('resizer-t');

        const startW    = parseInt(el.style.width);
        const startH    = parseInt(el.style.height);
        const startX    = e.clientX;
        const startY    = e.clientY;
        const startLeft = parseInt(el.style.left);
        const startTop  = parseInt(el.style.top);

        const onMove = eMove => {
          const dx = eMove.clientX - startX;
          const dy = eMove.clientY - startY;
          if ((isRight  || isCorner) && startW + dx > 280) el.style.width  = `${startW + dx}px`;
          if ((isBottom || isCorner) && startH + dy > 200) el.style.height = `${startH + dy}px`;
          if (isLeft && startW - dx > 280) { el.style.width = `${startW - dx}px`; el.style.left = `${startLeft + dx}px`; }
          if (isTop  && startH - dy > 200) { el.style.height = `${startH - dy}px`; el.style.top  = `${startTop  + dy}px`; }
        };
        const onUp = () => {
          el.classList.add('window-transition');
          document.removeEventListener('pointermove', onMove);
          document.removeEventListener('pointerup', onUp);
        };
        document.addEventListener('pointermove', onMove);
        document.addEventListener('pointerup', onUp);
      });
    });
  }

  updateTaskbarShortcutState(win, state) {
    const iconBtn = document.querySelector(`.taskbar-app-icon[data-app-id="${win.id}"]`);
    if (!iconBtn) return;
    if      (state === 'open')      { iconBtn.classList.remove('opacity-60'); iconBtn.classList.add('border-b-2', 'border-sky-400'); }
    else if (state === 'minimized') { iconBtn.classList.remove('border-sky-400'); iconBtn.classList.add('border-b-2', 'border-gray-500'); }
    else if (state === 'closed')    { iconBtn.classList.remove('border-b-2', 'border-sky-400', 'border-gray-500'); iconBtn.classList.add('opacity-60'); }
  }
}


// ============================================================
// 6. MAIN RUNTIME
// ============================================================
const wm             = new WindowManager();
window.wm            = wm;
const bootScreen     = document.getElementById('boot-screen');
const lockScreen     = document.getElementById('lock-screen');
const desktopShell   = document.getElementById('desktop-shell');
const startMenu      = document.getElementById('start-menu');
const actionCenter   = document.getElementById('action-center');
const calendarFlyout = document.getElementById('calendar-flyout');
const contextMenu    = document.getElementById('desktop-context-menu');

window.addEventListener('DOMContentLoaded', () => {
  // Boot sequence fade-out
  setTimeout(() => {
    bootScreen.style.opacity = '0';
    setTimeout(() => bootScreen.classList.add('hidden'), 500);
  }, 1800);

  updateClock();
  setInterval(updateClock, 1000);
  initBattery();
  renderDesktopIcons();
  renderTaskbarShortcuts();
  renderStartMenuPinned();
  setupGlobalListeners();
  populateCalendarGrid();
});


// ── Clock ─────────────────────────────────────────────────
function updateClock() {
  const now     = new Date();
  let   hours   = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm    = hours >= 12 ? 'PM' : 'AM';
  hours = (hours % 12) || 12;
  const timeStr = `${hours}:${minutes} ${ampm}`;

  const weekdays = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months   = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  const lockTime = document.getElementById('lock-time');
  const lockDate = document.getElementById('lock-date');
  if (lockTime) lockTime.textContent = `${hours}:${minutes}`;
  if (lockDate) lockDate.textContent = `${weekdays[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;

  const trayTime = document.getElementById('tray-time');
  const trayDate = document.getElementById('tray-date');
  if (trayTime) trayTime.textContent = timeStr;
  if (trayDate) trayDate.textContent = `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear()}`;
}


// ── Battery ───────────────────────────────────────────────
function initBattery() {
  const batteryPct  = document.getElementById('action-battery-percent');
  const batteryIcon = document.getElementById('battery-status');

  const updateUI = (level, charging) => {
    const pct = Math.round(level * 100);
    if (batteryPct)  batteryPct.textContent = `${pct}% ${charging ? '(Charging)' : ''}`;
    if (batteryIcon) batteryIcon.innerHTML = `
      <span class="text-[10px] font-semibold mr-1">${pct}%</span>
      <i class="fa-solid fa-battery-full ${charging ? 'text-green-400' : 'text-white/80'}"></i>
    `;
  };

  if ('getBattery' in navigator) {
    navigator.getBattery().then(b => {
      updateUI(b.level, b.charging);
      b.addEventListener('levelchange',   () => updateUI(b.level, b.charging));
      b.addEventListener('chargingchange',() => updateUI(b.level, b.charging));
    });
  } else {
    updateUI(0.85, false);
  }
}


// ── Calendar Grid ─────────────────────────────────────────
function populateCalendarGrid() {
  const grid      = document.getElementById('calendar-grid');
  const monthYear = document.getElementById('cal-month-year');
  if (!grid) return;

  const now    = new Date();
  const year   = now.getFullYear();
  const month  = now.getMonth();
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  monthYear.textContent = `${months[month]} ${year}`;

  const firstDayIndex = new Date(year, month, 1).getDay();
  const lastDay       = new Date(year, month + 1, 0).getDate();

  grid.innerHTML = '';
  for (let i = 0; i < firstDayIndex; i++) grid.innerHTML += `<span class="opacity-0"></span>`;
  for (let day = 1; day <= lastDay; day++) {
    const isToday   = day === now.getDate();
    const cls       = isToday ? 'bg-teal-600 font-bold text-white rounded-full' : 'hover:bg-white/10 rounded-full';
    grid.innerHTML += `<span class="h-6 w-6 flex items-center justify-center cursor-pointer ${cls}">${day}</span>`;
  }
}


// ── Lock Screen ───────────────────────────────────────────
lockScreen.addEventListener('click', () => {
  const loginBox = document.getElementById('lock-login-box');
  const hint     = document.getElementById('lock-hint');
  if (loginBox.classList.contains('hidden')) {
    hint.classList.add('hidden');
    loginBox.classList.remove('hidden');
  }
});

document.getElementById('btn-signin').addEventListener('click', e => {
  e.stopPropagation();
  lockScreen.classList.add('animate-slide-up-lock');
  desktopShell.classList.remove('hidden');
  setTimeout(() => lockScreen.classList.add('hidden'), 800);
});


// ── Desktop Icon Renderer ─────────────────────────────────
function renderDesktopIcons() {
  const desktopArea = document.getElementById('desktop-area');
  desktopArea.innerHTML = '';

  const shortcuts = [
    { name: 'About Me',         appId: 'notepad',   icon: AppRegistry.notepad.icon   },
    { name: 'Projects',         appId: 'explorer',  icon: AppRegistry.explorer.icon  },
    { name: 'Settings',         appId: 'settings',  icon: AppRegistry.settings.icon  },
    { name: 'Terminal Console', appId: 'terminal',  icon: AppRegistry.terminal.icon  },
    { name: 'Contact Edge',     appId: 'browser',   icon: AppRegistry.browser.icon   }
  ];

  shortcuts.forEach(s => {
    const div = document.createElement('div');
    div.className = 'w-20 sm:w-24 p-2 flex flex-col items-center text-center space-y-1.5 rounded-lg border border-transparent hover:bg-white/5 hover:border-white/10 active:bg-white/10 transition-all cursor-pointer group';
    div.innerHTML = `
      <div class="w-12 h-12 flex items-center justify-center filter drop-shadow group-hover:scale-105 transition-transform">${s.icon}</div>
      <span class="text-xs text-white drop-shadow-md font-medium tracking-wide truncate w-full px-1">${s.name}</span>
    `;
    div.addEventListener('click', e => {
      e.stopPropagation();
      document.querySelectorAll('#desktop-area > div').forEach(node => node.classList.remove('desktop-icon-selected'));
      div.classList.add('desktop-icon-selected');
    });
    div.addEventListener('dblclick',  ()  => wm.openApp(AppRegistry[s.appId]));
    div.addEventListener('touchend',  ()  => { if (window.innerWidth < 768) wm.openApp(AppRegistry[s.appId]); });
    desktopArea.appendChild(div);
  });
}


// ── Taskbar Shortcut Renderer ─────────────────────────────
function renderTaskbarShortcuts() {
  const container = document.getElementById('taskbar-shortcuts');
  const apps = [
    { id: 'explorer', icon: AppRegistry.explorer.icon, title: 'File Explorer'   },
    { id: 'browser',  icon: AppRegistry.browser.icon,  title: 'Microsoft Edge'  },
    { id: 'settings', icon: AppRegistry.settings.icon, title: 'Settings'        },
    { id: 'notepad',  icon: AppRegistry.notepad.icon,  title: 'About Me'        },
    { id: 'terminal', icon: AppRegistry.terminal.icon, title: 'Terminal'        }
  ];

  apps.forEach(app => {
    const btn = document.createElement('button');
    btn.className       = 'taskbar-app-icon w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 active:scale-95 transition-all text-white relative opacity-60';
    btn.dataset.appId   = app.id;
    btn.title           = app.title;
    btn.innerHTML       = app.icon;
    btn.addEventListener('click', () => {
      const win = wm.windows.find(w => w.id === app.id);
      if (win) {
        if      (win.minimized)          wm.restoreWindow(win);
        else if (wm.activeWindow === win) wm.minimizeWindow(win);
        else                              wm.focusWindow(win);
      } else {
        wm.openApp(AppRegistry[app.id]);
      }
    });
    container.appendChild(btn);
  });
}


// ── Start Menu Pinned Grid ────────────────────────────────
function renderStartMenuPinned() {
  const grid = document.getElementById('start-pinned-grid');
  grid.innerHTML = '';

  const apps = [
    { name: 'About Me',     appId: 'notepad',  icon: AppRegistry.notepad.icon  },
    { name: 'Projects',     appId: 'explorer', icon: AppRegistry.explorer.icon },
    { name: 'Settings',     appId: 'settings', icon: AppRegistry.settings.icon },
    { name: 'Console',      appId: 'terminal', icon: AppRegistry.terminal.icon },
    { name: 'Edge Browser', appId: 'browser',  icon: AppRegistry.browser.icon  }
  ];

  apps.forEach(app => {
    const btn = document.createElement('button');
    btn.className = 'w-16 h-20 flex flex-col items-center justify-center rounded-xl hover:bg-white/5 hover:border border-white/5 transition-all space-y-2 group';
    btn.innerHTML = `
      <div class="w-10 h-10 flex items-center justify-center filter drop-shadow group-hover:scale-105 transition-transform">${app.icon}</div>
      <span class="text-[10px] text-white/90 truncate w-full text-center">${app.name}</span>
    `;
    btn.addEventListener('click', () => {
      toggleStartMenu();
      wm.openApp(AppRegistry[app.appId]);
    });
    grid.appendChild(btn);
  });
}


// ── Flyout Toggles ────────────────────────────────────────
function toggleStartMenu() {
  if (startMenu.classList.contains('hidden')) {
    startMenu.classList.remove('hidden');
    setTimeout(() => { startMenu.classList.add('scale-100', 'opacity-100'); startMenu.classList.remove('scale-95', 'opacity-0'); }, 10);
  } else {
    startMenu.classList.add('scale-95', 'opacity-0');
    startMenu.classList.remove('scale-100', 'opacity-100');
    setTimeout(() => startMenu.classList.add('hidden'), 150);
  }
}

function toggleActionCenter() {
  if (actionCenter.classList.contains('hidden')) {
    actionCenter.classList.remove('hidden');
    setTimeout(() => { actionCenter.classList.add('scale-100', 'opacity-100'); actionCenter.classList.remove('scale-95', 'opacity-0'); }, 10);
  } else {
    actionCenter.classList.add('scale-95', 'opacity-0');
    actionCenter.classList.remove('scale-100', 'opacity-100');
    setTimeout(() => actionCenter.classList.add('hidden'), 150);
  }
}

function toggleCalendarFlyout() {
  if (calendarFlyout.classList.contains('hidden')) {
    calendarFlyout.classList.remove('hidden');
    setTimeout(() => { calendarFlyout.classList.add('scale-100', 'opacity-100'); calendarFlyout.classList.remove('scale-95', 'opacity-0'); }, 10);
  } else {
    calendarFlyout.classList.add('scale-95', 'opacity-0');
    calendarFlyout.classList.remove('scale-100', 'opacity-100');
    setTimeout(() => calendarFlyout.classList.add('hidden'), 150);
  }
}


// ── Context Menu ──────────────────────────────────────────
window.contextAction = (action) => {
  contextMenu.classList.add('hidden');
  if      (action === 'refresh')     renderDesktopIcons();
  else if (action === 'terminal')    wm.openApp(AppRegistry.terminal);
  else if (action === 'personalize') {
    wm.openApp(AppRegistry.settings);
    setTimeout(() => window.switchSettingsTab('personalization'), 100);
  }
};


// ── Global Event Listeners ────────────────────────────────
function setupGlobalListeners() {
  // Right-click context menu on desktop
  document.getElementById('desktop-area').addEventListener('contextmenu', e => {
    e.preventDefault();
    contextMenu.style.left = `${e.clientX}px`;
    contextMenu.style.top  = `${e.clientY}px`;
    contextMenu.classList.remove('hidden');
  });

  document.addEventListener('click', () => contextMenu.classList.add('hidden'));

  document.getElementById('task-start').addEventListener('click', e => {
    e.stopPropagation();
    actionCenter.classList.add('hidden', 'scale-95', 'opacity-0');
    calendarFlyout.classList.add('hidden', 'scale-95', 'opacity-0');
    toggleStartMenu();
  });

  document.getElementById('btn-tray-settings').addEventListener('click', e => {
    e.stopPropagation();
    startMenu.classList.add('hidden', 'scale-95', 'opacity-0');
    calendarFlyout.classList.add('hidden', 'scale-95', 'opacity-0');
    toggleActionCenter();
  });

  document.getElementById('btn-tray-calendar').addEventListener('click', e => {
    e.stopPropagation();
    startMenu.classList.add('hidden', 'scale-95', 'opacity-0');
    actionCenter.classList.add('hidden', 'scale-95', 'opacity-0');
    toggleCalendarFlyout();
  });

  // Start menu search filter
  startMenu.querySelector('input').addEventListener('input', e => {
    const query = e.target.value.toLowerCase();
    document.querySelectorAll('#start-pinned-grid button').forEach(btn => {
      btn.classList.toggle('hidden', !btn.textContent.toLowerCase().includes(query));
    });
  });

  // Theme toggle
  const themeToggle = document.getElementById('toggle-theme-dark');
  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    themeToggle.classList.toggle('bg-teal-600',   isDark);
    themeToggle.classList.toggle('text-white',     isDark);
    themeToggle.classList.toggle('bg-white/5',     !isDark);
    themeToggle.classList.toggle('text-white/80',  !isDark);
    themeToggle.querySelector('span').textContent = isDark ? 'Dark Mode' : 'Light Mode';
  });

  // Power / shut-down
  document.getElementById('btn-power').addEventListener('click', () => {
    toggleStartMenu();
    const overlay = document.getElementById('shutdown-overlay');
    overlay.classList.remove('hidden');
    setTimeout(() => overlay.classList.add('opacity-100'), 50);
    setTimeout(() => {
      overlay.classList.remove('opacity-100');
      overlay.classList.add('hidden');
      lockScreen.classList.remove('hidden', 'animate-slide-up-lock');
      desktopShell.classList.add('hidden');
      document.getElementById('lock-login-box').classList.add('hidden');
      document.getElementById('lock-hint').classList.remove('hidden');
    }, 1800);
  });

  // Close flyouts / deselect icons on outside click
  document.addEventListener('click', e => {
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
    if (!calendarFlyout.contains(e.target) && !e.target.closest('#btn-tray-calendar')) {
      calendarFlyout.classList.add('scale-95', 'opacity-0');
      calendarFlyout.classList.remove('scale-100', 'opacity-100');
      setTimeout(() => calendarFlyout.classList.add('hidden'), 150);
    }
    if (!e.target.closest('#desktop-area') && !e.target.closest('#taskbar')) {
      document.querySelectorAll('#desktop-area > div').forEach(node => node.classList.remove('desktop-icon-selected'));
    }
  });

  // Show desktop toggle
  document.getElementById('btn-show-desktop').addEventListener('click', () => wm.toggleShowDesktop());

  // Terminal keyboard input
  document.addEventListener('keydown', e => {
    const input = document.getElementById('terminal-input-elem');
    if (!input || document.activeElement !== input) return;
    if (e.key === 'Enter') {
      const cmd = input.value.trim();
      input.value = '';
      executeTerminalCommand(cmd);
    }
  });
}


// ── Terminal Command Engine ───────────────────────────────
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
  const args     = cleanCmd.split(' ');

  switch (args[0]) {
    case 'help':
      responseText.innerHTML = `
  Available Commands:
  =======================================================
  help            - List all console commands
  about           - Open About Me profile screen
  projects        - Open File Explorer projects folder
  skills          - Open System Settings skill grid
  contact         - Open Edge web browser contact form
  clear           - Refresh the command console logs
  wallpaper [val] - Change theme wallpaper (blue / dark / sunset)
  exit            - Close the console program window`;
      break;
    case 'about':
      responseText.textContent = 'Opening About Me...';
      wm.openApp(AppRegistry.notepad);
      break;
    case 'projects':
      responseText.textContent = 'Opening File Explorer...';
      wm.openApp(AppRegistry.explorer);
      break;
    case 'skills':
      responseText.textContent = 'Opening Settings...';
      wm.openApp(AppRegistry.settings);
      break;
    case 'contact':
      responseText.textContent = 'Opening Microsoft Edge Browser...';
      wm.openApp(AppRegistry.browser);
      break;
    case 'clear':
      history.innerHTML = '';
      outputRow.remove();
      return;
    case 'wallpaper':
      if (['blue', 'dark', 'sunset'].includes(args[1])) {
        window.changeWallpaper(args[1]);
        responseText.textContent = `Wallpaper theme set to: ${args[1]}`;
      } else {
        responseText.textContent = 'Syntax: wallpaper [blue | dark | sunset]';
      }
      break;
    case 'exit': {
      const term = wm.windows.find(w => w.id === 'terminal');
      if (term) wm.closeWindow(term);
      break;
    }
    case '':
      break;
    default:
      responseText.textContent = `'${args[0]}' is not recognized. Type 'help' for options.`;
  }

  outputRow.appendChild(responseText);
  history.appendChild(outputRow);
  if (wrapper) wrapper.scrollTop = wrapper.scrollHeight;
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, tag => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[tag] || tag));
}
