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

function getStatusConfig(status) {
  switch (status) {
    case "Current":
      return {
        color: "bg-green-500",
        textColor: "text-green-700 ",
        bgColor: "bg-green-100 ",
        pulse: true,
      };
    case "Completed":
      return {
        color: "bg-blue-500",
        textColor: "text-blue-700 ",
        bgColor: "bg-blue-100 ",
        pulse: false,
      };
    default:
      return {
        color: "bg-gray-500",
        textColor: "text-gray-700 ",
        bgColor: "bg-gray-100 ",
        pulse: false,
      };
  }
}

function createExperienceCard(experience) {
  const statusConfig = getStatusConfig(experience.status);
  const isSelected = selectedExperience === experience.id;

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
                            <div class="flex items-center gap-4">
                                <div class="w-16 h-16 bg-gradient-to-r ${
                                  experience.color
                                } rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                                    <span class="text-2xl">${
                                      experience.logo
                                    }</span>
                                </div>
                                <div>
                                    <h3 class="text-2xl font-bold text-slate-800  mb-1 group-hover:text-indigo-600  transition-colors duration-300">
                                        ${experience.title}
                                    </h3>
                                    <div class="flex items-center gap-2 text-slate-600 ">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-6m-8 0H3m2 0h6m0 0v-3.5a2 2 0 011.5-1.5h3a2 2 0 011.5 1.5V21m-6 0h6"></path>
                                        </svg>
                                        <span class="font-semibold">${
                                          experience.company
                                        }</span>
                                        ${
                                          experience.website
                                            ? `
                                            <a href="${experience.website}" target="_blank" rel="noopener noreferrer" class="ml-1" onclick="event.stopPropagation()">
                                                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                                                </svg>
                                            </a>
                                        `
                                            : ""
                                        }
                                    </div>
                                </div>
                            </div>

                            <div class="flex flex-col items-end gap-2">
                                <span class="${statusConfig.bgColor} ${
    statusConfig.textColor
  } border-0 font-semibold px-3 py-1 rounded-full text-sm">
                                    <div class="inline-block w-2 h-2 ${
                                      statusConfig.color
                                    } rounded-full mr-2 ${
    statusConfig.pulse ? "animate-pulse" : ""
  }"></div>
                                    ${experience.status}
                                </span>
                                <svg class="chevron-icon w-5 h-5 text-slate-400 transition-transform duration-300 ${
                                  isSelected ? "rotated" : ""
                                }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                </svg>
                            </div>
                        </div>

                        <!-- Meta Info -->
                        <div class="flex items-center gap-6 mb-6 text-sm text-slate-500 ">
                            <div class="flex items-center gap-2">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                </svg>
                                <span class="font-medium">${
                                  experience.period
                                }</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                <span class="font-medium">${
                                  experience.duration
                                }</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                </svg>
                                <span class="font-medium">${
                                  experience.location
                                }</span>
                            </div>
                        </div>

                        <!-- Description -->
                        <p class="text-slate-600  leading-relaxed mb-6">${
                          experience.description
                        }</p>

                        <!-- Skills Preview -->
                        <div class="flex flex-wrap gap-2 mb-6">
                            ${experience.skills
                              .slice(0, 3)
                              .map(
                                (skill) => `
                                <span class="bg-white/80  text-slate-700  border-0 px-3 py-1 rounded-full text-sm">
                                    ${skill}
                                </span>
                            `
                              )
                              .join("")}
                            ${
                              experience.skills.length > 3
                                ? `
                                <span class="bg-white/80  text-slate-500  border-0 px-3 py-1 rounded-full text-sm">
                                    +${experience.skills.length - 3} more
                                </span>
                            `
                                : ""
                            }
                        </div>

                        <div class="expandable-content overflow-hidden transition-all duration-500 ${
                          isSelected ? "expanded" : "collapsed"
                        }">
                            <div class="border-t border-slate-200  pt-6">
                                <div class="mb-6">
                                    <h4 class="font-bold text-slate-800  mb-3 flex items-center gap-2">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                                        </svg>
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
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                                        </svg>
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
                            <div class="text-xs text-slate-400  font-medium">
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

function filterExperiences() {
  return experiences.filter((exp) => exp.type === activeCategory);
}

function renderExperiences() {
  const grid = document.getElementById("experience-grid");
  const filteredExps = filterExperiences();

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
