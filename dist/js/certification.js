/**
 * Certifications Module (ES Module)
 */

let certificates = [];
let activeCategory = "All";
let showAll = false;

export function initCertificates() {
  setupScrollProgress();
  setupScrollSpy();

  fetch("dist/data/certificates.json")
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return res.json();
    })
    .then((data) => {
      certificates = data;
      const categories = [
        "All",
        ...new Set(certificates.map((c) => c.category)),
      ];
      renderFilters(categories);
      renderGrid();
      toggleLoadMoreText();

      const loadMoreBtn = document.getElementById("load-more");
      if (loadMoreBtn) {
        loadMoreBtn.addEventListener("click", () => {
          showAll = !showAll;
          renderGrid();
          toggleLoadMoreText();
        });
      }
    })
    .catch((err) => {
      console.error("Failed to load certifications data:", err);
    });
}

function renderFilters(categories) {
  const container = document.getElementById("category-filters");
  if (!container) return;
  
  container.innerHTML = "";

  categories.forEach((category) => {
    const btn = document.createElement("button");
    btn.textContent = category;

    const baseClass = "rounded-xl px-5 py-2.5 text-sm font-semibold tracking-tight transition-all duration-200 select-none font-sans";
    const activeClass = "bg-white text-black border border-white shadow-lg shadow-white/5 hover:bg-slate-100 scale-[1.01]";
    const inactiveClass = "bg-obsidian-surface border border-obsidian-border text-slate-400 hover:text-white hover:border-obsidian-border-active";

    btn.className = `${baseClass} ${
      activeCategory === category ? activeClass : inactiveClass
    }`;

    btn.addEventListener("click", () => {
      activeCategory = category;
      showAll = false;
      renderGrid();
      renderFilters(categories);
      toggleLoadMoreText();
    });

    container.appendChild(btn);
  });
}

function renderGrid() {
  const gridContainer = document.getElementById("certificates-grid");
  if (!gridContainer) return;

  gridContainer.innerHTML = "";

  const filtered =
    activeCategory === "All"
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  const displayItems = showAll ? filtered : filtered.slice(0, 6);

  displayItems.forEach((cert) => {
    const card = document.createElement("div");
    card.className = "spotlight-card group relative flex flex-col h-full";

    const skillsBadges = cert.skills
      .map(
        (skill) => `
        <span class="tech-badge">
          ${skill}
        </span>`
      )
      .join("");

    card.innerHTML = `
      <div class="spotlight-glow -top-32 -left-32 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div class="aspect-[4/3] relative overflow-hidden bg-black/40 border-b border-obsidian-border">
        <img src="${cert.image}" alt="${cert.title}" class="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-95 transition-all duration-300" />
      </div>
      <div class="p-6 flex flex-col flex-grow space-y-4">
        <div class="space-y-1">
          <h3 class="font-sans font-semibold text-lg text-white group-hover:text-electric-indigo transition-colors duration-200">${cert.title}</h3>
          <div class="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <span class="text-base">${cert.issuerLogo}</span>
            <span class="font-medium">${cert.issuer}</span>
          </div>
        </div>
        <div class="flex flex-wrap gap-2 pt-2 flex-grow items-end">
          ${skillsBadges}
        </div>
      </div>
    `;

    gridContainer.appendChild(card);
  });
}

function toggleLoadMoreText() {
  const loadMoreBtn = document.getElementById("load-more");
  if (!loadMoreBtn) return;

  const filtered =
    activeCategory === "All"
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  loadMoreBtn.style.display = filtered.length > 6 ? "block" : "none";
  loadMoreBtn.className = "bg-obsidian-surface border border-obsidian-border text-slate-300 hover:text-white hover:border-obsidian-border-active rounded-full px-8 py-3 font-semibold text-sm transition-all duration-200 select-none shadow-md shadow-black/20 hover:scale-[1.01]";
  loadMoreBtn.textContent = showAll ? "Load Few" : "Load More";
}

function setupScrollProgress() {
  const progressBar = document.getElementById("progressBar");
  const progressPercentage = document.getElementById("progressPercentage");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
    if (progressBar) progressBar.style.width = `${scrollPercent}%`;
    if (progressPercentage)
      progressPercentage.textContent = `${Math.round(scrollPercent)}%`;
  });
}

function setupScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("aside ul li a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (
        window.pageYOffset >= sectionTop &&
        window.pageYOffset < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.className = "block hover:text-white transition duration-200 font-mono text-xs tracking-wider uppercase";
      
      if (href === `#${current}`) {
        link.className = "block text-electric-indigo font-bold transition duration-200 font-mono text-xs tracking-wider uppercase";
      } else {
        link.className = "block text-slate-400 hover:text-white transition duration-200 font-mono text-xs tracking-wider uppercase";
      }
    });
  });
}
