const certificates = [
  {
    id: 1,
    title: "Responsive Web Design",
    issuer: "FreeCodeCamp",
    date: "2024",
    image: "/dist/img/certificate/certificate-5.jpg",
    category: "Web Development",
    skills: ["HTML5", "CSS3", "Responsive Design"],
    color: "from-blue-500 to-cyan-500",
    issuerLogo: "🏕️",
    credentialUrl: "#",
    description:
      "Comprehensive certification covering modern responsive web design principles and best practices.",
  },
  {
    id: 2,
    title: "Cloud Practitioner Essentials",
    issuer: "Dicoding",
    date: "2024",
    image: "/dist/img/certificate/certificate-2.jpg",
    category: "Cloud Computing",
    skills: ["AWS", "Cloud Architecture", "DevOps"],
    color: "from-orange-500 to-red-500",
    issuerLogo: "☁️",
    credentialUrl: "#",
    description:
      "Essential cloud computing concepts and AWS fundamentals for modern application deployment.",
  },
  {
    id: 3,
    title: "JavaScript Fundamentals",
    issuer: "Dicoding",
    date: "2024",
    image: "/dist/img/certificate/certificate-3.jpg",
    category: "Programming",
    skills: ["JavaScript", "ES6+", "DOM Manipulation"],
    color: "from-yellow-500 to-orange-500",
    issuerLogo: "📚",
    credentialUrl: "#",
    description:
      "Core JavaScript programming concepts including modern ES6+ features and best practices.",
  },
  {
    id: 4,
    title: "Google Analytics Certified",
    issuer: "Great Learning",
    date: "2024",
    image: "/dist/img/certificate/certificate-4.jpg",
    category: "Analytics",
    skills: ["Google Analytics", "Data Analysis", "Web Metrics"],
    color: "from-green-500 to-emerald-500",
    issuerLogo: "📊",
    credentialUrl: "#",
    description:
      "Advanced web analytics and data-driven decision making using Google Analytics platform.",
  },
  {
    id: 5,
    title: "Introduction to Java",
    issuer: "Sololearn",
    date: "2024",
    image: "/dist/img/certificate/certificate-5.jpg",
    category: "Programming",
    skills: ["Java", "OOP", "Software Development"],
    color: "from-purple-500 to-pink-500",
    issuerLogo: "☕",
    credentialUrl: "#",
    description:
      "Object-oriented programming fundamentals and Java development best practices.",
  },
];

const categories = ["All", ...new Set(certificates.map((c) => c.category))];
let activeCategory = "All";

const filtersContainer = document.getElementById("category-filters");
const gridContainer = document.getElementById("certificates-grid");

function renderFilters() {
  filtersContainer.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `rounded-full px-6 py-2 font-medium transition-all duration-300 ${
      activeCategory === cat
        ? "bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg"
        : "bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-white/20 text-slate-700 dark:text-slate-300 hover:bg-yellow-50 dark:hover:bg-slate-700"
    }`;
    btn.textContent = cat;
    btn.onclick = () => {
      activeCategory = cat;
      renderFilters();
      renderGrid();
    };
    filtersContainer.appendChild(btn);
  });
}

function renderGrid() {
  gridContainer.innerHTML = "";
  const filtered = certificates.filter(
    (c) => activeCategory === "All" || c.category === activeCategory
  );
  filtered.forEach((cert) => {
    const card = document.createElement("div");
    card.className = `relative overflow-hidden bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 rounded-lg`;

    card.innerHTML = `
          <div class="aspect-[4/3] relative overflow-hidden">
  <img src="${cert.image}" alt="${
      cert.title
    }" class="w-full h-full object-cover" />
</div>
          <div class="p-6">
            <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-1">${
              cert.title
            }</h3>
            <div class="flex items-center gap-2 text-slate-600 dark:text-slate-300 mb-2">
              <span class="text-lg">${cert.issuerLogo}</span>
              <span class="font-medium">${cert.issuer}</span>
            </div>
            <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">${
              cert.description
            }</p>
            <div class="flex flex-wrap gap-2 mb-4">
              ${cert.skills
                .map(
                  (skill) =>
                    `<span class="text-xs bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1 rounded">${skill}</span>`
                )
                .join("")}
            </div>
            <a href="${
              cert.credentialUrl
            }" target="_blank" class="block w-full text-center bg-gradient-to-r ${
      cert.color
    } text-white py-2 rounded hover:shadow-lg transition-all duration-300">View Credential</a>
          </div>
        `;

    gridContainer.appendChild(card);
  });
}

renderFilters();
renderGrid();
