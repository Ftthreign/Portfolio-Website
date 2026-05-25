import { getNavbarHTML } from "../components/navbar.js";
import { getFooterHTML } from "../components/footer.js";

export function initLayout() {
  const isHomePage = window.location.pathname.endsWith("index.html") || 
                     window.location.pathname === "/" || 
                     !window.location.pathname.includes(".html");

  const activeSection = getActiveSection();

  // 1. Inject Navbar
  const headerPoint = document.getElementById("header-injection-point");
  if (headerPoint) {
    // Standard Header styling
    headerPoint.className = "fixed top-0 left-0 w-full z-50 transition-all duration-300";
    headerPoint.innerHTML = getNavbarHTML(activeSection, isHomePage);
    setupNavbarInteractions();
    setupThemeToggle();
  }

  // 2. Inject Footer
  const footerPoint = document.getElementById("footer-injection-point");
  if (footerPoint) {
    footerPoint.innerHTML = getFooterHTML();

    // Dynamically fetch and sync version from package.json
    fetch("package.json")
      .then((response) => {
        if (response.ok) return response.json();
        throw new Error("Could not load package.json");
      })
      .then((data) => {
        const versionBadge = document.getElementById("footer-version-badge");
        if (versionBadge && data.version) {
          versionBadge.innerText = `v${data.version}`;
        }
      })
      .catch((error) => {
        console.warn("Dynamic version fetching disabled or offline. Using fallback version.", error);
      });
  }
}

function getActiveSection() {
  const path = window.location.pathname;
  if (path.endsWith("certificates.html")) return "portfolio";
  if (path.endsWith("dashboard.html")) return "dashboard";
  if (window.location.hash) return window.location.hash.replace("#", "");
  return "home";
}

function setupNavbarInteractions() {
  const header = document.getElementById("header-injection-point");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const scrollProgress = document.getElementById("scroll-progress");

  if (!header) return;

  // Header background on scroll
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add("bg-obsidian-bg/85", "backdrop-blur-md", "border-b", "border-obsidian-border", "shadow-lg", "shadow-black/20");
    } else {
      header.classList.remove("bg-obsidian-bg/85", "backdrop-blur-md", "border-b", "border-obsidian-border", "shadow-lg", "shadow-black/20");
    }

    // Scroll progress line scaling
    if (scrollProgress) {
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (window.scrollY / docHeight) : 0;
      scrollProgress.style.transform = `scaleX(${scrollPercent})`;
    }
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll(); // Initial check

  // Mobile menu click toggle
  if (menuToggle && mobileMenu) {
    const topLine = menuToggle.querySelector(".top-line");
    const middleLine = menuToggle.querySelector(".middle-line");
    const bottomLine = menuToggle.querySelector(".bottom-line");

    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileMenu.classList.contains("max-h-0");

      mobileMenu.classList.toggle("max-h-[75vh]", !isOpen);
      mobileMenu.classList.toggle("opacity-100", !isOpen);
      mobileMenu.classList.toggle("pointer-events-none", isOpen);
      mobileMenu.classList.toggle("max-h-0", isOpen);
      mobileMenu.classList.toggle("opacity-0", isOpen);

      topLine.classList.toggle("rotate-45", !isOpen);
      topLine.classList.toggle("translate-y-2", !isOpen);
      middleLine.classList.toggle("opacity-0", !isOpen);
      bottomLine.classList.toggle("-rotate-45", !isOpen);
      bottomLine.classList.toggle("-translate-y-2", !isOpen);
    });
  }
}

// Global Dark/Light Theme Switcher Controller
function setupThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("theme-icon-sun");
  const moonIcon = document.getElementById("theme-icon-moon");

  if (!toggleBtn) return;

  const currentTheme = localStorage.getItem("theme") || "dark";

  // Sync icons with initial loaded state
  if (currentTheme === "light") {
    document.documentElement.classList.add("light");
    if (sunIcon) sunIcon.classList.replace("scale-0", "scale-100");
    if (moonIcon) moonIcon.classList.replace("scale-100", "scale-0");
  } else {
    document.documentElement.classList.remove("light");
    if (sunIcon) sunIcon.classList.replace("scale-100", "scale-0");
    if (moonIcon) moonIcon.classList.replace("scale-0", "scale-100");
  }

  toggleBtn.addEventListener("click", () => {
    const isLight = document.documentElement.classList.toggle("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");

    const sun = document.getElementById("theme-icon-sun");
    const moon = document.getElementById("theme-icon-moon");

    if (isLight) {
      if (sun) sun.classList.replace("scale-0", "scale-100");
      if (moon) moon.classList.replace("scale-100", "scale-0");
    } else {
      if (sun) sun.classList.replace("scale-100", "scale-0");
      if (moon) moon.classList.replace("scale-0", "scale-100");
    }
  });
}
