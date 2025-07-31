document.addEventListener("DOMContentLoaded", () => {
  fetch("dist/data/project.json")
    .then((response) => response.json())
    .then((data) => renderProjects(data))
    .catch((error) => console.error("Failed to load projects:", error));
});

function renderProjects(projects) {
  const container = document.getElementById("project-list");
  container.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("div");
    card.className =
      "group rounded-xl overflow-hidden shadow-xl bg-white transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl flex flex-col";

    const imageSection = `
      <div class="relative overflow-hidden">
        <img class="w-full h-48 object-cover object-center transform transition-transform duration-500 group-hover:scale-110" src="${project.image}" alt="${project.title}" loading="lazy" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span class="text-white text-sm font-medium">${project.category}</span>
        </div>
      </div>
    `;

    const contentSection = `
      <div class="px-6 py-4 flex flex-col flex-grow">
        <h3 class="font-bold text-xl mb-2 text-slate-800">${project.title}</h3>
        <p class="text-gray-700 text-base flex-grow">${project.description}</p>
        <div class="mt-4 pt-4 border-t border-slate-200">
          ${
            project.link
              ? `
            <a href="${project.link}" target="_blank" rel="noopener noreferrer"
              class="inline-block px-4 py-2 text-sm text-purple-600 font-semibold rounded-full border border-purple-200 hover:text-white hover:bg-purple-600 hover:border-transparent focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition duration-300">
              Go to ${project.link.includes("github") ? "Repository" : "Site"}
            </a>`
              : `<button class="px-4 py-2 text-sm font-semibold rounded-full border border-purple-300 bg-purple-50 text-purple-800 cursor-default opacity-80">Coming Soon!</button>`
          }
        </div>
      </div>
    `;

    card.innerHTML = imageSection + contentSection;
    container.appendChild(card);
  });
}
