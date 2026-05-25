export function initCommandPalette() {
  const paletteHTML = `
    <div id="cmd-palette" class="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 opacity-0 pointer-events-none transition-all duration-300 backdrop-blur-sm bg-black/60">
      <div id="cmd-palette-box" class="w-full max-w-lg bg-[#0B0D10]/95 border border-[#181C24] rounded-2xl shadow-2xl overflow-hidden transform scale-95 transition-all duration-300 flex flex-col max-h-[450px]">
        
        <!-- Search Prompt -->
        <div class="flex items-center gap-3 px-4 py-3.5 border-b border-obsidian-border/50 bg-obsidian-elevated/40">
          <i class="bx bx-search text-slate-500 text-lg"></i>
          <input
            id="cmd-search"
            type="text"
            placeholder="Search navigation shortcuts... (Arrow keys to traverse)"
            class="bg-transparent border-none outline-none text-sm text-white placeholder-slate-500 flex-1 font-sans"
            autocomplete="off"
            spellcheck="false"
          />
          <kbd class="hidden sm:inline-block px-1.5 py-0.5 font-mono text-[10px] text-slate-400 bg-obsidian-surface border border-obsidian-border rounded">ESC</kbd>
        </div>

        <!-- Shortcut list container -->
        <div id="cmd-list" class="flex-1 overflow-y-auto p-2 space-y-1 scroll-smooth">
          <!-- Items populated below -->
        </div>

        <!-- Footer -->
        <div class="px-4 py-2 bg-obsidian-elevated/20 border-t border-obsidian-border/30 flex items-center justify-between text-[10px] text-slate-500 font-mono">
          <div class="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
          </div>
          <span>Ctrl + K to toggle</span>
        </div>

      </div>
    </div>
  `;

  // Append overlay to DOM
  const wrapper = document.createElement("div");
  wrapper.innerHTML = paletteHTML.trim();
  document.body.appendChild(wrapper.firstChild);

  // Append FAB guide button to DOM
  const fabHTML = `
    <div id="cmd-fab" class="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90]">
      <button
        id="cmd-fab-btn"
        class="flex items-center justify-center gap-2.5 p-3.5 sm:px-4 sm:py-3 bg-[#0B0D10]/95 backdrop-blur-md border border-[#181C24] hover:border-electric-indigo/40 rounded-full shadow-lg shadow-black/40 text-slate-400 hover:text-white transition-all duration-300 group hover:scale-105 active:scale-95 text-xs font-semibold select-none font-sans"
      >
        <i class="bx bx-terminal text-xl sm:text-sm text-electric-indigo group-hover:animate-pulse"></i>
        <span class="hidden sm:inline">Command Center</span>
        <kbd class="hidden sm:inline-block px-1.5 py-0.5 font-mono text-[9px] text-slate-400 bg-[#050607] border border-[#181C24] rounded group-hover:border-electric-indigo/30">Ctrl + K</kbd>
      </button>
    </div>
  `;
  const fabWrapper = document.createElement("div");
  fabWrapper.innerHTML = fabHTML.trim();
  document.body.appendChild(fabWrapper.firstChild);

  // DOM Elements
  const palette = document.getElementById("cmd-palette");
  const box = document.getElementById("cmd-palette-box");
  const searchInput = document.getElementById("cmd-search");
  const listContainer = document.getElementById("cmd-list");
  const fabBtn = document.getElementById("cmd-fab-btn");

  if (!palette || !box || !searchInput || !listContainer) return;

  // Click handler for the floating FAB button to trigger navigation palette
  if (fabBtn) {
    fabBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePalette();
    });
  }

  const isHomePage = !window.location.pathname.endsWith("certificates.html");

  // Navigation Items Registry
  const items = [
    {
      title: "Jump to Home",
      category: "Navigation",
      href: isHomePage ? "#home" : "index.html#home",
      icon: "bx-home",
    },
    {
      title: "Jump to About / Profile",
      category: "Navigation",
      href: isHomePage ? "#profile" : "index.html#profile",
      icon: "bx-user",
    },
    {
      title: "Jump to Technical Skills",
      category: "Navigation",
      href: isHomePage ? "#skills" : "index.html#skills",
      icon: "bx-code-alt",
    },
    {
      title: "Jump to Featured Projects",
      category: "Navigation",
      href: isHomePage ? "#project" : "index.html#project",
      icon: "bx-briefcase",
    },
    {
      title: "Jump to System Architecture",
      category: "Navigation",
      href: isHomePage ? "#architecture" : "index.html#architecture",
      icon: "bx-radar",
    },
    {
      title: "Jump to Contact Form",
      category: "Navigation",
      href: isHomePage ? "#contact" : "index.html#contact",
      icon: "bx-mail-send",
    },
    {
      title: "Go to Achievements & Certifications Portal",
      category: "Sub-Portal",
      href: "certificates.html",
      icon: "bx-medal",
    },
    {
      title: "Go to Live Developer Dashboard",
      category: "Sub-Portal",
      href: "dashboard.html",
      icon: "bx-grid-alt",
    },
    {
      title: "Direct WhatsApp Message",
      category: "Verified Transmission",
      href: "https://wa.me/6281369051268",
      icon: "bx-brand-whatsapp",
      isExternal: true,
    },
    {
      title: "Send direct Email",
      category: "Verified Transmission",
      href: "mailto:fadhilfattah4393@gmail.com",
      icon: "bx-envelope",
      isExternal: true,
    },
    {
      title: "Review LinkedIn Profile",
      category: "External Network",
      href: "https://www.linkedin.com/in/fadhil-abdul-fattah/",
      icon: "bx-brand-linkedin",
      isExternal: true,
    },
  ];

  let selectedIndex = 0;
  let activeItems = [...items];

  // Function to render items in the list
  function renderList() {
    listContainer.innerHTML = "";

    if (activeItems.length === 0) {
      listContainer.innerHTML = `
        <div class="text-center py-8 text-xs text-slate-500 font-mono">
          No shortcuts matched your search query.
        </div>
      `;
      return;
    }

    activeItems.forEach((item, idx) => {
      const isSelected = idx === selectedIndex;
      const selectionClass = isSelected
        ? "bg-electric-indigo/10 border-electric-indigo/35 text-white"
        : "border-transparent text-slate-400 hover:text-white hover:bg-obsidian-surface/60";

      const itemEl = document.createElement("div");
      itemEl.className = `flex items-center justify-between px-3 py-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all duration-150 ${selectionClass}`;
      itemEl.innerHTML = `
        <div class="flex items-center gap-3">
          <i class="bx ${item.icon} text-base ${isSelected ? "text-electric-indigo" : "text-slate-500"}"></i>
          <span>${item.title}</span>
        </div>
        <span class="text-[9px] font-mono tracking-widest text-slate-500 uppercase bg-obsidian-surface px-1.5 py-0.5 rounded border border-obsidian-border/50">${item.category}</span>
      `;

      itemEl.addEventListener("click", () => {
        triggerAction(item);
      });

      listContainer.appendChild(itemEl);
    });

    // Auto-scroll selected element into view
    const selectedChild = listContainer.children[selectedIndex];
    if (selectedChild) {
      selectedChild.scrollIntoView({ block: "nearest" });
    }
  }

  // Toggle Palette Visibility
  function togglePalette() {
    const isClosed = palette.classList.contains("opacity-0");
    if (isClosed) {
      // Open
      palette.classList.remove("opacity-0", "pointer-events-none");
      box.classList.remove("scale-95");
      box.classList.add("scale-100");
      searchInput.value = "";
      activeItems = [...items];
      selectedIndex = 0;
      renderList();
      setTimeout(() => searchInput.focus(), 50);
    } else {
      // Close
      palette.classList.add("opacity-0", "pointer-events-none");
      box.classList.remove("scale-100");
      box.classList.add("scale-95");
      searchInput.blur();
    }
  }

  // Trigger link or action execution
  function triggerAction(item) {
    togglePalette();
    if (item.isExternal) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = item.href;
    }
  }

  // Global Keydown bindings
  window.addEventListener("keydown", (e) => {
    // 1. Toggle with Ctrl + K
    if (e.ctrlKey && e.key.toLowerCase() === "k") {
      e.preventDefault();
      togglePalette();
      return;
    }

    // If palette is closed, ignore other controls
    if (palette.classList.contains("opacity-0")) return;

    // 2. Escape to close
    if (e.key === "Escape") {
      e.preventDefault();
      togglePalette();
      return;
    }

    // 3. Arrow Down traversal
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % activeItems.length;
      renderList();
      return;
    }

    // 4. Arrow Up traversal
    if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIndex =
        (selectedIndex - 1 + activeItems.length) % activeItems.length;
      renderList();
      return;
    }

    // 5. Enter to select
    if (e.key === "Enter") {
      e.preventDefault();
      if (activeItems[selectedIndex]) {
        triggerAction(activeItems[selectedIndex]);
      }
      return;
    }
  });

  // Filter list on search input typing
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();
    if (query === "") {
      activeItems = [...items];
    } else {
      activeItems = items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query),
      );
    }
    selectedIndex = 0;
    renderList();
  });

  // Close when clicking backdrop blur area
  palette.addEventListener("mousedown", (e) => {
    if (e.target === palette) {
      togglePalette();
    }
  });
}
