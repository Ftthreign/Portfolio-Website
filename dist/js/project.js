/**
 * Projects Module (ES Module)
 */

export function initProjects() {
  fetch("dist/data/project.json")
    .then((response) => {
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    })
    .then((data) => {
      renderProjects(data);
      setupModalCloseListeners();
    })
    .catch((error) => console.error("Failed to load projects:", error));
}

function renderProjects(projects) {
  const container = document.getElementById("project-list");
  if (!container) return;
  
  container.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("div");
    card.className = "spotlight-card group relative flex flex-col h-full cursor-pointer";

    // Dynamic categories split
    const categoryBadges = project.category
      .split(",")
      .map((cat) => `<span class="tech-badge">${cat.trim()}</span>`)
      .join("");

    const imageSection = `
      <div class="relative aspect-video overflow-hidden border-b border-obsidian-border bg-black/40">
        <img class="w-full h-full object-cover object-center grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500 ease-out" 
             src="${project.image}" 
             alt="${project.title}" 
             loading="lazy" />
        <div class="absolute inset-0 bg-gradient-to-t from-obsidian-bg/80 to-transparent pointer-events-none"></div>
      </div>
    `;

    const contentSection = `
      <div class="p-6 flex flex-col flex-grow space-y-4">
        <div class="space-y-2">
          <h3 class="font-sans font-semibold text-lg text-white group-hover:text-electric-indigo transition-colors duration-200">${project.title}</h3>
          <p class="text-sm text-slate-400 leading-relaxed font-sans line-clamp-3">${project.description}</p>
        </div>
        
        <!-- Category tags -->
        <div class="flex flex-wrap gap-2 pt-2">
          ${categoryBadges}
        </div>

        <div class="pt-4 border-t border-obsidian-border flex-grow flex items-end">
          ${
            project.link
              ? `
            <a href="${project.link}" target="_blank" rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 bg-obsidian-surface hover:bg-obsidian-elevated border border-obsidian-border hover:border-obsidian-border-active text-slate-200 hover:text-white px-4 py-2.5 rounded-lg text-xs font-semibold font-mono tracking-tight transition-all duration-200">
              <span>View Repository</span>
              <i class="bx bx-git-repo-forked text-sm"></i>
            </a>`
              : `
            <span class="w-full inline-flex items-center justify-center gap-2 bg-obsidian-surface/40 border border-obsidian-border/50 text-slate-500 px-4 py-2.5 rounded-lg text-xs font-semibold font-mono cursor-default">
              <span>Constructing...</span>
              <i class="bx bx-timer text-sm"></i>
            </span>`
          }
        </div>
      </div>
    `;

    // Add ambient hover glow backlight
    const glowBacklight = `<div class="spotlight-glow -top-32 -left-32 group-hover:opacity-100 transition-opacity duration-500"></div>`;

    card.innerHTML = glowBacklight + imageSection + contentSection;
    
    // Add Click listener to open details modal (exclude clicks on actual action buttons/anchors)
    card.addEventListener("click", (e) => {
      if (e.target.closest("a") || e.target.closest("span.cursor-default")) {
        return;
      }
      openProjectModal(project);
    });

    container.appendChild(card);
  });
}

function openProjectModal(project) {
  const modal = document.getElementById("project-detail-modal");
  const modalBox = document.getElementById("project-modal-box");
  
  if (!modal || !modalBox) return;

  // Populate dynamic elements
  document.getElementById("modal-project-image").src = project.image;
  document.getElementById("modal-project-image").alt = project.title;
  document.getElementById("modal-project-title").innerText = project.title;
  document.getElementById("modal-project-date").innerText = project.date || "Ongoing";
  document.getElementById("modal-project-role").innerText = project.role || "Developer";
  document.getElementById("modal-project-long-desc").innerText = project.long_description || project.description;

  // Tech stack rendering
  const techContainer = document.getElementById("modal-project-tech");
  if (techContainer) {
    techContainer.innerHTML = (project.tech_stack || [])
      .map((tech) => `<span class="tech-badge">${tech}</span>`)
      .join("");
  }

  // Key Features rendering
  const featuresContainer = document.getElementById("modal-project-features");
  if (featuresContainer) {
    featuresContainer.innerHTML = (project.features || [])
      .map((feat) => `
        <li class="flex items-start gap-2 leading-relaxed">
          <i class="bx bx-check-circle text-electric-indigo mt-0.5 text-sm flex-shrink-0"></i>
          <span>${feat}</span>
        </li>
      `)
      .join("");
  }

  // Action link rendering
  const actionLink = document.getElementById("modal-project-link");
  if (actionLink) {
    if (project.link) {
      actionLink.href = project.link;
      actionLink.classList.remove("hidden");
    } else {
      actionLink.removeAttribute("href");
      actionLink.classList.add("hidden");
    }
  }

  // Show modal with transition
  modal.classList.remove("opacity-0", "pointer-events-none");
  setTimeout(() => {
    modalBox.classList.remove("scale-95", "opacity-0");
  }, 10);

  // Lock body scroll
  document.body.classList.add("overflow-hidden");
}

function closeProjectModal() {
  const modal = document.getElementById("project-detail-modal");
  const modalBox = document.getElementById("project-modal-box");
  
  if (!modal || !modalBox) return;

  modalBox.classList.add("scale-95", "opacity-0");
  setTimeout(() => {
    modal.classList.add("opacity-0", "pointer-events-none");
    document.body.classList.remove("overflow-hidden");
  }, 250);
}

// Setup close listeners once
function setupModalCloseListeners() {
  const closeTop = document.getElementById("modal-close-btn-top");
  const closeBottom = document.getElementById("modal-close-btn-bottom");
  const backdrop = document.getElementById("project-modal-backdrop");

  [closeTop, closeBottom, backdrop].forEach((el) => {
    if (el) {
      // Avoid duplicate event bindings
      el.replaceWith(el.cloneNode(true));
      const newEl = document.getElementById(el.id);
      if (newEl) {
        newEl.addEventListener("click", closeProjectModal);
      }
    }
  });

  // Keyboard accessibility
  const handleEscKey = (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
    }
  };
  document.removeEventListener("keydown", handleEscKey);
  document.addEventListener("keydown", handleEscKey);
}
