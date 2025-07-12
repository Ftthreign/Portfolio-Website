(() => {
  let certificates = [];
  let activeCategory = "All";
  let showAll = false;

  function renderFilters(categories) {
    const container = document.getElementById("category-filters");
    container.innerHTML = "";

    categories.forEach((category) => {
      const btn = document.createElement("button");
      btn.textContent = category;

      const baseClass =
        "rounded-full px-6 py-2 font-medium transition-all duration-300";
      const activeClass =
        "bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg";
      const inactiveClass =
        "bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-white/20 text-slate-700 dark:text-slate-300 hover:bg-yellow-50 dark:hover:bg-slate-700";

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
      card.className =
        "relative overflow-hidden bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 rounded-lg";

      card.innerHTML = `
        <div class="aspect-[4/3] relative overflow-hidden">
          <img src="${cert.image}" alt="${
        cert.title
      }" class="w-full h-full object-cover" />
        </div>
        <div class="p-6">
          <h3 class="text-xl font-bold text-slate-800 mb-1">${cert.title}</h3>
          <div class="flex items-center gap-2 text-slate-600 mb-2">
            <span class="text-lg">${cert.issuerLogo}</span>
            <span class="font-medium">${cert.issuer}</span>
          </div>
          <p class="text-slate-600 text-sm leading-relaxed mb-4">${
            cert.description
          }</p>
          <div class="flex flex-wrap gap-2 mb-4">
            ${cert.skills
              .map(
                (skill) => `
              <span class="inline-block text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-100 shadow hover:shadow-md hover:scale-105 transition-transform duration-300 ease-in-out">
                ${skill}
              </span>`
              )
              .join("")}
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
    loadMoreBtn.textContent = showAll ? "Load Few" : "Load More";
  }

  function setupScrollProgress() {
    const progressBar = document.getElementById("progressBar");
    const progressPercentage = document.getElementById("progressPercentage");

    window.addEventListener("scroll", () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = Math.min((scrollTop / docHeight) * 100, 100);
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
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (
          pageYOffset >= sectionTop &&
          pageYOffset < sectionTop + sectionHeight
        ) {
          current = section.getAttribute("id");
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.remove("text-orange-600", "font-semibold");

        if (href === `#${current}`) {
          link.classList.add("text-orange-600", "font-semibold");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupScrollProgress();
    setupScrollSpy();

    fetch("/dist/data/certificates.json")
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
        console.error("Gagal memuat data sertifikat:", err);
      });
  });
})();
