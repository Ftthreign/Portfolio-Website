/**
 * Reusable Navbar Component Template
 */

export function getNavbarHTML(activeSection, isHomePage) {
  const navItems = [
    { name: "Home", href: isHomePage ? "#home" : "index.html#home", icon: "bx-home" },
    { name: "Profile", href: isHomePage ? "#profile" : "index.html#profile", icon: "bx-user" },
    { name: "Skills", href: isHomePage ? "#skills" : "index.html#skills", icon: "bx-code-alt" },
    { name: "Project", href: isHomePage ? "#project" : "index.html#project", icon: "bx-briefcase" },
    { name: "Contact", href: isHomePage ? "#contact" : "index.html#contact", icon: "bx-mail-send" },
    { name: "Portfolio", href: "certificates.html", icon: "bx-medal", isPage: true },
    { name: "Dashboard", href: "dashboard.html", icon: "bx-grid-alt", isPage: true },
  ];

  const desktopLinks = navItems
    .map((item) => {
      const isCurrent = activeSection === item.name.toLowerCase();
      
      if (item.isPage) {
        // Distinct styling for external page link "Portfolio"
        const activePageClass = isCurrent
          ? "text-white bg-electric-indigo/15 border-electric-indigo/40 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
          : "text-electric-indigo bg-electric-indigo/5 border-electric-indigo/20 hover:bg-electric-indigo/10 hover:border-electric-indigo/40";
          
        return `
          <a href="${item.href}" class="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-semibold tracking-tight transition-all duration-200 border ${activePageClass}">
            <i class="bx ${item.icon} text-base"></i>
            <span>${item.name}</span>
            <i class="bx bx-chevron-right text-xs opacity-75 group-hover:translate-x-0.5 transition-transform"></i>
          </a>
        `;
      }

      const activeClass = isCurrent
        ? "text-white bg-obsidian-elevated border border-obsidian-border-active shadow-md"
        : "text-slate-400 hover:text-white border border-transparent hover:border-obsidian-border hover:bg-obsidian-surface/50";

      return `
        <a href="${item.href}" class="flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${activeClass}">
          <i class="bx ${item.icon} text-base"></i>
          <span>${item.name}</span>
        </a>
      `;
    })
    .join("");

  const mobileLinks = navItems
    .map((item) => {
      const isCurrent = activeSection === item.name.toLowerCase();

      if (item.isPage) {
        const activePageClass = isCurrent
          ? "text-white bg-electric-indigo/15 border-electric-indigo/40 shadow-md"
          : "text-electric-indigo bg-electric-indigo/5 border-electric-indigo/20 hover:bg-electric-indigo/10 hover:border-electric-indigo/40";
          
        return `
          <li>
            <a href="${item.href}" class="flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-bold transition-all duration-200 border ${activePageClass}">
              <div class="flex items-center gap-3">
                <i class="bx ${item.icon} text-lg"></i>
                <span>${item.name}</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-[9px] font-mono tracking-widest uppercase bg-electric-indigo/25 text-white px-1.5 py-0.5 rounded">PORTAL</span>
                <i class="bx bx-right-arrow-alt text-base"></i>
              </div>
            </a>
          </li>
        `;
      }

      const activeClass = isCurrent
        ? "text-white bg-obsidian-elevated border border-obsidian-border-active shadow-md"
        : "text-slate-400 hover:text-white border border-transparent hover:border-obsidian-border hover:bg-obsidian-surface/50";

      return `
        <li>
          <a href="${item.href}" class="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${activeClass}">
            <i class="bx ${item.icon} text-lg"></i>
            <span>${item.name}</span>
          </a>
        </li>
      `;
    })
    .join("");

  return `
    <nav class="container mx-auto px-4 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        <!-- Logo -->
        <a href="${isHomePage ? '#home' : 'index.html#home'}" class="group flex items-center gap-3 text-lg font-bold text-white tracking-tight">
          <div class="relative w-8 h-8 rounded-lg bg-obsidian-surface border border-obsidian-border flex items-center justify-center transition-all duration-300 group-hover:border-electric-indigo/50">
            <img src="dist/img/svg/personal_icon.svg" alt="Icon" class="w-4 h-4 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
            <div class="absolute -inset-px rounded-lg border border-electric-indigo/20 blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <span class="font-sans font-semibold tracking-tight text-white hover:text-slate-200 transition-all">Ftthreign</span>
        </a>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center gap-1.5 bg-obsidian-surface/60 border border-obsidian-border p-1 rounded-xl">
          ${desktopLinks}
        </div>

        <!-- Action Items (Theme Toggle & Mobile menu toggle) -->
        <div class="flex items-center gap-2.5">
          <!-- Dynamic Theme Toggle Button -->
          <button id="theme-toggle" class="relative w-10 h-10 flex items-center justify-center rounded-xl bg-obsidian-surface border border-obsidian-border hover:border-obsidian-border-active text-slate-300 hover:text-white transition-all duration-300 active:scale-95 cursor-pointer shadow-md" aria-label="Toggle theme">
            <!-- Sun Icon (visible in Light mode) -->
            <i class="bx bx-sun text-lg text-[#F59E0B] absolute transform scale-0 transition-all duration-300" id="theme-icon-sun"></i>
            <!-- Moon Icon (visible in Dark mode) -->
            <i class="bx bx-moon text-lg text-electric-indigo absolute transform scale-100 transition-all duration-300" id="theme-icon-moon"></i>
          </button>

          <!-- Mobile Menu Button -->
          <button id="menu-toggle" class="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-xl bg-obsidian-surface border border-obsidian-border hover:border-obsidian-border-active text-slate-300 transition-all" aria-label="Toggle menu">
            <div class="relative w-6 h-6 flex flex-col justify-center items-center gap-1.5">
              <span class="top-line w-5 h-0.5 bg-slate-300 rounded-full transition-all duration-300"></span>
              <span class="middle-line w-5 h-0.5 bg-slate-300 rounded-full transition-all duration-300"></span>
              <span class="bottom-line w-5 h-0.5 bg-slate-300 rounded-full transition-all duration-300"></span>
            </div>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      <div id="mobile-menu" class="lg:hidden max-h-0 overflow-y-auto opacity-0 pointer-events-none transition-all duration-300 pb-4">
        <ul class="space-y-1.5 bg-obsidian-surface border border-obsidian-border p-3 rounded-2xl shadow-xl shadow-black/40">
          ${mobileLinks}
        </ul>
      </div>
    </nav>

    <!-- Scroll Progress Line -->
    <div id="scroll-progress" class="absolute bottom-0 left-0 w-full h-[1px] bg-electric-indigo origin-left scale-x-0 transition-transform duration-100"></div>
  `;
}
