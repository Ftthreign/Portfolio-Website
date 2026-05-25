/**
 * Experience Module (ES Module)
 */

let experiences = [];
let activeCategory = "work";
let selectedExperience = null;

export function initExperience() {
  fetch("dist/data/experiences.json")
    .then((res) => res.json())
    .then((data) => {
      experiences = data;
      renderExperiences();
    })
    .catch((err) => console.error("Failed to load experience data:", err));

  document.querySelectorAll(".category-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      setActiveCategory(this.dataset.category);
    });
  });

  // Set initial active state style manually first
  const initialBtn = document.querySelector(`[data-category="${activeCategory}"]`);
  if (initialBtn) {
    initialBtn.className = "category-btn whitespace-nowrap px-6 py-2.5 sm:px-8 sm:py-3 rounded-xl font-semibold transition-all duration-200 select-none bg-white text-black border border-white shadow-lg shadow-white/5 hover:bg-slate-100 scale-[1.01]";
  }
}

function createExperienceCard(experience) {
  const isSelected = selectedExperience === experience.id;
  const cardHeaderComponent = `
    <div class="flex items-center gap-4">
      <div class="w-14 h-14 bg-obsidian-elevated border border-obsidian-border rounded-xl flex items-center justify-center shadow-lg group-hover:border-electric-indigo/50 group-hover:scale-105 transition-all duration-300">
        <img src="${experience.logo}" alt="${experience.company}" class="w-7 h-7 object-contain opacity-70 group-hover:opacity-100 transition-opacity">
      </div>
      <div>
        <h3 class="text-base font-semibold text-white group-hover:text-electric-indigo transition-colors duration-300">
          ${experience.title}
        </h3>
        <div class="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
          <i class='bx bxs-business'></i>
          <span class="font-semibold">${experience.company}</span>
        </div>
      </div>
    </div>`;

  const metaInfoComponent = `
    <div class="flex flex-wrap gap-x-6 gap-y-2 mb-4 text-xs font-mono text-slate-500 border-b border-obsidian-border pb-4">
      <div class="flex items-center gap-1.5">
        <i class='bx bx-calendar-alt'></i>
        <span>${experience.period}</span>
      </div>
      <div class="flex items-center gap-1.5">
        <i class='bx bx-timer'></i>
        <span>${experience.duration}</span>
      </div>
      <div class="flex items-center gap-1.5">
        <i class='bx bx-map-pin'></i>
        <span>${experience.location}</span>
      </div>
    </div>`;

  return `
    <div class="spotlight-card group relative overflow-hidden transition-all duration-300 cursor-pointer p-6 ${
      isSelected ? "border-obsidian-border-active shadow-lg shadow-electric-indigo/5" : ""
    }" data-id="${experience.id}">
      
      <div class="spotlight-glow -top-32 -left-32 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div class="relative flex flex-col h-full z-10" onclick="window.toggleExperience(${experience.id})">
        <div class="flex items-start justify-between mb-4">
          ${cardHeaderComponent}
          <svg class="chevron-icon w-5 h-5 text-slate-500 group-hover:text-white transition-transform duration-300 ${
            isSelected ? "rotated rotate-90" : ""
          }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </div>

        ${metaInfoComponent}

        <!-- Description -->
        <p class="text-sm text-slate-400 leading-relaxed font-sans">${experience.description}</p>
        
        <div class="expandable-content overflow-hidden transition-all duration-300 ease-out ${
          isSelected ? "max-h-[1000px] opacity-100 mt-4 pt-4 border-t border-obsidian-border" : "max-h-0 opacity-0"
        }">
          <div class="space-y-4">
            <div class="space-y-2">
              <h4 class="text-xs font-bold font-mono tracking-widest text-slate-300 uppercase flex items-center gap-1.5">
                <i class='bx bx-git-repo-forked'></i>
                Key Achievements
              </h4>
              <div class="grid gap-2 pl-1">
                ${experience.achievements
                  .map(
                    (achievement) => `
                    <div class="flex items-start gap-2.5 text-xs font-sans text-slate-400 leading-relaxed">
                      <div class="w-1.5 h-1.5 bg-electric-indigo rounded-full mt-1.5 flex-shrink-0"></div>
                      <span>${achievement}</span>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>

            <!-- All Skills -->
            <div class="space-y-2">
              <h4 class="text-xs font-bold font-mono tracking-widest text-slate-300 uppercase flex items-center gap-1.5">
                <i class='bx bx-code'></i>
                Technologies & Skills
              </h4>
              <div class="flex flex-wrap gap-1.5">
                ${experience.skills
                  .map(
                    (skill) => `
                    <span class="tech-badge">
                      ${skill}
                    </span>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>

        <!-- Expand Indicator -->
        <div class="text-center mt-4 border-t border-obsidian-border/50 pt-2 flex items-center justify-center gap-1 text-[10px] font-mono tracking-wider uppercase ${
          isSelected ? "text-electric-indigo" : "text-slate-500 group-hover:text-slate-300"
        }">
          <span>${isSelected ? "Click to collapse" : "Click to expand"}</span>
        </div>
      </div>
    </div>
  `;
}

function renderExperiences() {
  const grid = document.getElementById("experience-grid");
  if (!grid) return;

  const filteredExps = experiences.filter(
    (experience) => experience.type === activeCategory
  );

  grid.innerHTML = filteredExps
    .map((exp) => createExperienceCard(exp))
    .join("");
}

function toggleExperience(id) {
  selectedExperience = selectedExperience === id ? null : id;
  renderExperiences();
}

function setActiveCategory(category) {
  activeCategory = category;
  selectedExperience = null;

  document.querySelectorAll(".category-btn").forEach((btn) => {
    btn.className = "category-btn whitespace-nowrap px-6 py-2.5 sm:px-8 sm:py-3 rounded-xl font-semibold transition-all duration-200 select-none bg-obsidian-surface border border-obsidian-border text-slate-400 hover:text-white hover:border-obsidian-border-active";
  });

  const activeBtn = document.querySelector(`[data-category="${category}"]`);
  if (activeBtn) {
    activeBtn.className = "category-btn whitespace-nowrap px-6 py-2.5 sm:px-8 sm:py-3 rounded-xl font-semibold transition-all duration-200 select-none bg-white text-black border border-white shadow-lg shadow-white/5 hover:bg-slate-100 scale-[1.01]";
  }

  renderExperiences();
}

window.toggleExperience = toggleExperience;
window.toggleActiveCategory = setActiveCategory;
