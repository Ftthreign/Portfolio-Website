let experiences = [];
let activeCategory = "work";
let selectedExperience = null;

fetch("dist/data/experiences.json")
  .then((res) => res.json())
  .then((data) => {
    experiences = data;
    renderExperiences();
  })
  .catch((err) => console.error("Gagal memuat data pengalaman:", err));

function createExperienceCard(experience) {
  const isSelected = selectedExperience === experience.id;
  const cardHeaderComponent = `<div class="flex items-center gap-4">
                                <div class="w-16 h-16 bg-gradient-to-r ${experience.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                                    <img src=${experience.logo} alt="${experience.title} logo" class="w-8 h-8 object-cover ">
                                </div>
                                <div>
                                    <h3 class="text-lg font-semibold text-slate-800  mb-1 group-hover:text-indigo-600  transition-colors duration-300">
                                        ${experience.title}
                                    </h3>
                                    <div class="flex items-center gap-2 text-slate-600 ">
                                        <i class='bx bxs-business'></i>
                                        <span class="font-semibold">${experience.company}</span>
                                    </div>
                                </div>
                            </div>`;
  const metaInfoComponent = `<div class="flex items-center gap-6 mb-6 text-xs text-slate-500 ">
                            <div class="flex items-center gap-2">
                                <i class='bx bx-calendar-alt' ></i>
                                <span class="">${experience.period}</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <i class='bx bx-timer'></i>
                                <span class="">${experience.duration}</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <i class='bx bx-map-pin' ></i>
                                <span class="">${experience.location}</span>
                            </div>
                        </div>`;

  return `
                <div class="experience-card group relative overflow-hidden transition-all duration-500 cursor-pointer border-0 shadow-lg  hover:shadow-2xl rounded-lg ${
                  isSelected ? "selected shadow-2xl" : ""
                }" 
                     data-id="${experience.id}" onclick="toggleExperience(${
    experience.id
  })">
                    <div class="absolute inset-0 bg-white"></div>

                    <div class="relative p-8 bg-white">
                        <div class="flex items-start justify-between mb-6">
                            ${cardHeaderComponent}

                            <div class="flex flex-col items-end gap-2">                              
                                <svg class="chevron-icon w-5 h-5 text-slate-400 transition-transform duration-300 ${
                                  isSelected ? "rotated" : ""
                                }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                </svg>
                            </div>
                        </div>

                        ${metaInfoComponent}

                        <!-- Description -->
                        <p class="text-slate-600  leading-relaxed mb-6">${
                          experience.description
                        }</p>
                        <div class="expandable-content overflow-hidden transition-all duration-500 ${
                          isSelected ? "expanded" : "collapsed"
                        }">
                            <div class="border-t border-slate-200  pt-6">
                                <div class="mb-6">
                                    <h4 class="font-bold text-slate-800  mb-3 flex items-center gap-2">
                                        <i class='bx bx-git-repo-forked'></i>
                                        Key Achievements
                                    </h4>
                                    <div class="grid gap-2">
                                        ${experience.achievements
                                          .map(
                                            (achievement) => `
                                            <div class="flex items-start gap-3 text-sm text-slate-600 ">
                                                <div class="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-2 flex-shrink-0"></div>
                                                <span>${achievement}</span>
                                            </div>
                                        `
                                          )
                                          .join("")}
                                    </div>
                                </div>

                                <!-- All Skills -->
                                <div>
                                    <h4 class="font-bold text-slate-800  mb-3 flex items-center gap-2">
                                        <i class='bx bx-code' ></i>
                                        Technologies & Skills
                                    </h4>
                                    <div class="flex flex-wrap gap-2">
                                        ${experience.skills
                                          .map(
                                            (skill) => `
                                            <span class="bg-gradient-to-r ${experience.color} text-white border-0 shadow-sm px-3 py-1 rounded-full text-sm">
                                                ${skill}
                                            </span>
                                        `
                                          )
                                          .join("")}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Expand Indicator -->
                        <div class="text-center mt-4">
                            <div class="text-xs text-slate-400  ">
                                ${
                                  isSelected
                                    ? "Click to collapse"
                                    : "Click to expand"
                                }
                            </div>
                        </div>
                    </div>
                </div>
            `;
}

function renderExperiences() {
  const grid = document.getElementById("experience-grid");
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
    btn.classList.remove(
      "active",
      "bg-gradient-to-r",
      "from-yellow-500",
      "to-orange-500",
      "text-white",
      "shadow-lg"
    );
    btn.classList.add("text-slate-600", "hover:text-orange-600");
  });

  const activeBtn = document.querySelector(`[data-category="${category}"]`);
  activeBtn.classList.add(
    "active",
    "bg-gradient-to-r",
    "from-yellow-500",
    "to-orange-500",
    "text-white",
    "shadow-lg"
  );
  activeBtn.classList.remove(
    "text-slate-600",
    "hover:text-orange-600",
    "hover:bg-slate-100"
  );

  renderExperiences();
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".category-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      setActiveCategory(this.dataset.category);
    });
  });

  setActiveCategory("work");
});

window.toggleExperience = toggleExperience;
