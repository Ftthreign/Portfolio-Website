const currentPage = window.location.pathname;
const isHomePage = currentPage.endsWith("index.html") || currentPage === "/";
const navItems = [
  {
    name: "Home",
    href: isHomePage ? "#home" : "index.html#home",
    icon: "bx-home",
  },
  {
    name: "Profile",
    href: isHomePage ? "#profile" : "index.html#profile",
    icon: "bx-user",
  },
  {
    name: "Skills",
    href: isHomePage ? "#skills" : "index.html#skills",
    icon: "bx-code-alt",
  },
  { name: "Projects", href: "#project", icon: "bx-briefcase" },
  { name: "Certificates", href: "certificates.html", icon: "bx-medal" },
  {
    name: "Contact",
    href: isHomePage ? "#contact" : "index.html#contact",
    icon: "bx-mail-send",
  },
];

const desktopNav = document.getElementById("desktop-nav");
const mobileNav = document.getElementById("mobile-nav");
let activeSection = getActiveSection();

function getActiveSection() {
  const path = window.location.pathname;

  if (path.endsWith("certificates.html")) return "certificates";

  if (window.location.hash) return window.location.hash.replace("#", "");

  return "home";
}

function generateNavItems(target, isMobile = false) {
  navItems.forEach((item) => {
    if (item.children) {
      // ⬇️ Dropdown wrapper
      const wrapper = document.createElement(isMobile ? "li" : "div");
      wrapper.className = isMobile
        ? "space-y-1"
        : "relative group dropdown inline-block";

      // ⬇️ Parent item (label)
      const parent = document.createElement("a");
      parent.href = "#";
      parent.className =
        "group flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400";
      parent.innerHTML = `<i class="bx ${item.icon}"></i><span>${item.name}</span>`;

      // ⬇️ Dropdown menu
      const dropdown = document.createElement(isMobile ? "ul" : "div");
      dropdown.className = isMobile
        ? "pl-6 space-y-1"
        : "absolute z-50 hidden group-hover:block mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-2 space-y-1";

      item.children.forEach((child) => {
        const childItem = document.createElement("a");
        childItem.href = child.href;
        childItem.className =
          "flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-all duration-300 text-slate-700 dark:text-slate-300 hover:bg-purple-100 dark:hover:bg-slate-700";
        childItem.innerHTML = `<i class="bx ${child.icon}"></i><span>${child.name}</span>`;

        childItem.addEventListener("click", (e) => {
          if (child.href.endsWith(".html") || child.href.includes("index.html"))
            return;
          e.preventDefault();
          scrollToSection(e, child.name.toLowerCase());
        });

        if (isMobile) {
          const li = document.createElement("li");
          li.appendChild(childItem);
          dropdown.appendChild(li);
        } else {
          dropdown.appendChild(childItem);
        }
      });

      wrapper.appendChild(parent);
      wrapper.appendChild(dropdown);
      target.appendChild(wrapper);
    } else {
      // ⬇️ Normal item (tanpa children)
      const a = document.createElement("a");
      a.href = item.href;
      a.innerHTML = `<i class="bx ${item.icon} w-4 h-4"></i><span>${item.name}</span>`;
      a.className = `group relative flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${
        activeSection === item.name.toLowerCase()
          ? isMobile
            ? "text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg scale-105"
            : "text-white bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg"
          : "text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400"
      }`;

      a.addEventListener("click", (e) => {
        if (item.href.endsWith(".html") || item.href.includes("index.html"))
          return;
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
  const isOpen = !mobileMenu.classList.contains("max-h-0");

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

// Progress bar setup
const scrollProgressBar = document.getElementById("scroll-progress");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;

  scrollProgressBar.style.transform = `scaleX(${scrollPercent / 100})`;
});
