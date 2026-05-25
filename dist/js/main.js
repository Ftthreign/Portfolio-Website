/**
 * Main Orchestration Entry Point (ES Modules)
 */

import { initLayout } from "./modules/layout.js";
import { initSpotlights } from "./modules/spotlight.js";
import { initCommandPalette } from "./modules/palette.js";

document.addEventListener("DOMContentLoaded", async () => {
  // 1. Core global layout injection (Navbar, Footer, Progress Trackers)
  initLayout();

  // 2. Initialize cursor-following card spotlights globally
  initSpotlights();

  // 3. Initialize global keyboard navigation command palette
  initCommandPalette();

  // 4. Dynamic Routing based on current filename
  const pathname = window.location.pathname;
  const isCertificatesPage = pathname.endsWith("certificates.html");
  const isDashboardPage = pathname.endsWith("dashboard.html");

  if (isCertificatesPage) {
    // Dynamically load certificates page modules
    try {
      const { initCertificates } = await import("./certification.js");
      const { initExperience } = await import("./experience.js");

      initCertificates();
      initExperience();
    } catch (err) {
      console.error("Failed to load certificates modules:", err);
    }
  } else if (isDashboardPage) {
    // Dynamically load dashboard modules
    try {
      const { initDashboard } = await import("./dashboard.js");
      initDashboard();
    } catch (err) {
      console.error("Failed to load dashboard modules:", err);
    }
  } else {
    // Default is Home / index.html
    try {
      const { initProjects } = await import("./project.js");
      const { initContact } = await import("./contact.js");
      const { initWebhook } = await import("./webhook.js");
      const { initTerminal } = await import("./modules/terminal.js");

      initProjects();
      initContact();
      initWebhook();
      initTerminal();
    } catch (err) {
      console.error("Failed to load portfolio modules:", err);
    }
  }
});
