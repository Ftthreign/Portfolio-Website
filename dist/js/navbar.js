const navItems = [
  { name: "Home", href: "#home", icon: "bx-home" },
  { name: "Profile", href: "#profile", icon: "bx-user" },
  { name: "Skills", href: "#skills", icon: "bx-code-alt" },
  { name: "Projects", href: "#project", icon: "bx-briefcase" },
  { name: "Certificates", href: "#certification", icon: "bx-medal" },
  { name: "Contact", href: "#contact", icon: "bx-mail-send" },
];

const desktopNav = document.getElementById("desktop-nav");
const mobileNav = document.getElementById("mobile-nav");
let activeSection = "home";

function generateNavItems(target, isMobile = false) {
  navItems.forEach((item) => {
    const a = document.createElement("a");
    a.href = item.href;
    a.innerHTML = `
        <i class="bx ${item.icon} w-4 h-4"></i>
        <span>${item.name}</span>
      `;
    a.className = `group relative flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${
      activeSection === item.name.toLowerCase()
        ? isMobile
          ? "text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg scale-105"
          : "text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg"
        : "text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400"
    }`;
    a.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToSection(e, item.name.toLowerCase());
    });

    if (!isMobile) {
      const div = document.createElement("div");
      div.className =
        "absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300 group-hover:w-3/4";
      if (activeSection !== item.name.toLowerCase()) {
        a.appendChild(div);
      }
      target.appendChild(a);
    } else {
      const li = document.createElement("li");
      li.appendChild(a);
      target.appendChild(li);
    }
  });
}

function scrollToSection(e, section) {
  activeSection = section;
  const el = document.querySelector(`#${section}`);
  if (el) el.scrollIntoView({ behavior: "smooth" });
  updateNav();
  closeMenu();
}

function updateNav() {
  desktopNav.innerHTML = "";
  mobileNav.innerHTML = "";
  generateNavItems(desktopNav);
  generateNavItems(mobileNav, true);
}

// Header scroll effect
const header = document.getElementById("navbar-header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.remove("bg-transparent");
    header.classList.add(
      "bg-white/90",
      "dark:bg-slate-900/90",
      "backdrop-blur-md",
      "shadow-lg",
      "border-b",
      "border-white/20"
    );
  } else {
    header.className =
      "fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-transparent";
  }
});

// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const mobileBackdrop = document.getElementById("mobile-backdrop");
const topLine = menuToggle.querySelector(".top-line");
const middleLine = menuToggle.querySelector(".middle-line");
const bottomLine = menuToggle.querySelector(".bottom-line");

menuToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.contains("opacity-100");

  mobileMenu.classList.toggle("max-h-96", !isOpen);
  mobileMenu.classList.toggle("opacity-100", !isOpen);
  mobileMenu.classList.toggle("pointer-events-none", isOpen);
  mobileMenu.classList.toggle("max-h-0", isOpen);
  mobileMenu.classList.toggle("opacity-0", isOpen);

  mobileBackdrop.classList.toggle("hidden", isOpen);

  topLine.classList.toggle("rotate-45", !isOpen);
  topLine.classList.toggle("translate-y-2", !isOpen);
  middleLine.classList.toggle("opacity-0", !isOpen);
  bottomLine.classList.toggle("-rotate-45", !isOpen);
  bottomLine.classList.toggle("-translate-y-2", !isOpen);
});

mobileBackdrop.addEventListener("click", () => {
  closeMenu();
});

function closeMenu() {
  mobileMenu.classList.remove("max-h-96", "opacity-100");
  mobileMenu.classList.add("max-h-0", "opacity-0", "pointer-events-none");
  mobileBackdrop.classList.add("hidden");

  topLine.classList.remove("rotate-45", "translate-y-2");
  middleLine.classList.remove("opacity-0");
  bottomLine.classList.remove("-rotate-45", "-translate-y-2");
}

updateNav();
