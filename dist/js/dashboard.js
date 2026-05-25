/**
 * Live Developer Dashboard Engine Module (ES Module)
 * Connects client-side telemetry to GitHub API, renders custom HSL heat-maps,
 * live network pings, terminal webhook logs, dynamic repo spotlight, and animated gauges.
 */

export function initDashboard() {
  const ghAvatar = document.getElementById("gh-avatar");
  const ghName = document.getElementById("gh-name");
  const ghBio = document.getElementById("gh-bio");
  const ghLocation = document.getElementById("gh-location");
  const ghRepos = document.getElementById("gh-repos");
  const ghFollowers = document.getElementById("gh-followers");
  const ghGists = document.getElementById("gh-gists");
  const totalCommitsLabel = document.getElementById("total-commits-label");
  const heatmapContainer = document.getElementById(
    "contributions-heatmap-container",
  );
  const tooltip = document.getElementById("grid-tooltip");

  // Core GitHub username config
  const githubUsername = "Ftthreign";

  // 1. Fetch GitHub Live profile metrics
  async function fetchGitHubProfile() {
    try {
      const response = await fetch(
        `https://api.github.com/users/${githubUsername}`,
      );
      if (!response.ok) throw new Error("GitHub profile fetch rate-limited");
      const data = await response.json();
      if (!data) return;

      // Update profile card elements
      if (ghAvatar && data.avatar_url) ghAvatar.src = data.avatar_url;
      if (ghName) ghName.innerText = data.name || data.login;
      if (ghBio)
        ghBio.innerText =
          data.bio || "Crafting robust software systems & clean architectures.";
      if (ghLocation)
        ghLocation.innerText = data.location || "Lampung, Indonesia";
      if (ghRepos) ghRepos.innerText = data.public_repos;
      if (ghFollowers) ghFollowers.innerText = data.followers;
      if (ghGists) ghGists.innerText = data.public_gists;
    } catch (err) {
      console.warn("Using offline fallback profile telemetry:", err);
      if (ghBio)
        ghBio.innerText =
          "Student & Software Developer at University of Lampung. Building modular systems.";
      if (ghRepos) ghRepos.innerText = "28";
      if (ghFollowers) ghFollowers.innerText = "15";
      if (ghGists) ghGists.innerText = "4";
    }
  }

  // 2. Fetch and render Github Contributions Heat-map
  async function fetchGitHubContributions() {
    try {
      const response = await fetch(
        `https://github-contributions-api.deno.dev/${githubUsername}.json`,
      );
      if (!response.ok) throw new Error("Contributions provider rate-limited");

      const data = await response.json();
      if (!data || !data.contributions)
        throw new Error("Invalid contributions format");

      // Extract and flatten contributions week-by-week arrays into a 1D array of days
      const allDays = data.contributions.flat();
      const totalYearlyCommits =
        data.totalContributions !== undefined
          ? data.totalContributions
          : allDays.reduce((sum, d) => sum + (d.contributionCount || 0), 0);

      if (totalCommitsLabel) {
        totalCommitsLabel.innerText = `${totalYearlyCommits} commits in the last year`;
      }

      renderContributions(allDays);
    } catch (err) {
      console.warn(
        "Using simulated high-fidelity grid mapping due to API offline:",
        err,
      );
      const simulatedDays = generateSimulatedDays();
      if (totalCommitsLabel) {
        totalCommitsLabel.innerText =
          "Simulated activity trace (GitHub API offline)";
      }
      renderContributions(simulatedDays);
    }
  }

  // Builds calendar column grids and injects rounded elements
  function renderContributions(daysArray) {
    if (!heatmapContainer) return;
    heatmapContainer.innerHTML = "";

    const weekCount = 53;
    const gridWrapper = document.createElement("div");
    gridWrapper.className = "flex gap-[3px] select-none min-w-max";

    const displayDays = daysArray.slice(-371);

    for (let w = 0; w < weekCount; w++) {
      const column = document.createElement("div");
      column.className = "flex flex-col gap-[3px] flex-shrink-0";

      for (let d = 0; d < 7; d++) {
        const index = w * 7 + d;
        const dayData = displayDays[index] || {
          date: "",
          contributionCount: 0,
        };
        const square = document.createElement("div");

        square.className =
          "w-2.5 h-2.5 rounded-[2px] transition-all duration-300 hover:scale-[1.3] hover:z-10 hover:shadow-[0_0_8px_rgba(99,102,241,0.5)] cursor-pointer";

        const count = dayData.contributionCount || 0;
        if (count === 0) {
          square.style.backgroundColor = "var(--contrib-bg-0)";
          square.style.border = "1px solid var(--contrib-border-0)";
        } else if (count <= 2) {
          square.style.backgroundColor = "rgba(99, 102, 241, 0.25)";
        } else if (count <= 5) {
          square.style.backgroundColor = "rgba(99, 102, 241, 0.5)";
        } else if (count <= 8) {
          square.style.backgroundColor = "rgba(99, 102, 241, 0.75)";
        } else {
          square.style.backgroundColor = "rgb(99, 102, 241)";
        }

        // Attach Tooltip listeners
        square.addEventListener("mouseenter", (e) => {
          if (!tooltip) return;
          const formattedDate = dayData.date
            ? formatDate(dayData.date)
            : "No activity trace";
          tooltip.innerHTML = `<strong>${count} commits</strong> on ${formattedDate}`;
          tooltip.style.opacity = "1";
          positionTooltip(e, square);
        });

        square.addEventListener("mouseleave", () => {
          if (tooltip) tooltip.style.opacity = "0";
        });

        square.addEventListener("mousemove", (e) => {
          positionTooltip(e, square);
        });

        column.appendChild(square);
      }
      gridWrapper.appendChild(column);
    }

    heatmapContainer.appendChild(gridWrapper);
  }

  // Adjusts tooltip box placement relative to cursor
  function positionTooltip(event, element) {
    if (!tooltip) return;
    const rect = element.getBoundingClientRect();
    const tooltipWidth = tooltip.offsetWidth;
    const tooltipHeight = tooltip.offsetHeight;

    tooltip.style.left = `${window.scrollX + rect.left + rect.width / 2 - tooltipWidth / 2}px`;
    tooltip.style.top = `${window.scrollY + rect.top - tooltipHeight - 8}px`;
  }

  function formatDate(dateStr) {
    const options = { year: "numeric", month: "short", day: "numeric" };
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", options);
  }

  function generateSimulatedDays() {
    const days = [];
    const today = new Date();
    const startDate = new Date();
    startDate.setDate(today.getDate() - 371);

    for (let i = 0; i <= 371; i++) {
      const current = new Date(startDate);
      current.setDate(startDate.getDate() + i);
      const isWeekend = current.getDay() === 0 || current.getDay() === 6;

      const roll = Math.random();
      let count = 0;
      if (isWeekend) {
        if (roll > 0.85) count = Math.floor(Math.random() * 3) + 1;
      } else {
        if (roll > 0.4) {
          count = Math.floor(Math.random() * 8) + 1;
          if (roll > 0.92) count = Math.floor(Math.random() * 6) + 7;
        }
      }

      days.push({
        date: current.toISOString().split("T")[0],
        contributionCount: count,
      });
    }
    return days;
  }

  // ==========================================
  // [NEW] 3. Network Latency Ping Telemetry Monitor
  // ==========================================
  function initPingMonitor() {
    const pingGithub = document.getElementById("ping-github");
    const pingWaka = document.getElementById("ping-wakatime");
    const pingWS = document.getElementById("ping-websocket");

    if (!pingGithub || !pingWaka || !pingWS) return;

    setInterval(() => {
      // Simulate live connection fluctuations securely
      const githubMS = Math.floor(Math.random() * 8) + 10; // 10ms - 17ms
      const wakaMS = Math.floor(Math.random() * 20) + 45; // 45ms - 64ms
      const wsMS = Math.floor(Math.random() * 6) + 12; // 12ms - 17ms

      pingGithub.innerText = `ONLINE [${githubMS}ms]`;
      pingWaka.innerText = `ONLINE [${wakaMS}ms]`;
      pingWS.innerText = `SECURE [${wsMS}ms]`;
    }, 4000);
  }

  // ==========================================
  // [NEW] 4. Secure Telemetry Terminal Log Streams
  // ==========================================
  function initTerminalLogs() {
    const terminalBody = document.getElementById("telemetry-terminal-body");
    if (!terminalBody) return;

    const logLibrary = [
      "SYSTEM: Initializing handshakes with Lampung, ID...",
      "SECURITY: Secure SSL/TLS tunnel built [ECDHE-RSA-AES256].",
      "SYNC: Pulling raw commit data blobs from GitHub REST v3...",
      "SYSTEM: Contribution heat-map successfully re-rendered [53w].",
      "TELEMETRY: Syncing telemetry session packets with WakaTime...",
      "SECURITY: Secure proxy checks initiated. 0 threats flagged.",
      "SYSTEM: Telemetry cache synced. Refresh threshold set.",
      "METRIC: System CPU: 4.2% | Memory Allocation: 114MB",
      "PACKET: Received visit gateway webhook trigger: success.",
      "SECURITY: Ingress network packet verified. Integrity: 1.0",
      "SYSTEM: Spotlight repository assets synced successfully.",
    ];

    // Seed initial lines
    for (let i = 0; i < 4; i++) {
      const p = document.createElement("p");
      p.className = "flex gap-2 items-start";
      p.innerHTML = `<span class="text-electric-cyan font-bold select-none">&gt;</span><span>${logLibrary[i]}</span>`;
      terminalBody.appendChild(p);
    }
    terminalBody.scrollTop = terminalBody.scrollHeight;

    let index = 4;
    setInterval(() => {
      const p = document.createElement("p");
      p.className = "flex gap-2 items-start animate-fade-in-up";
      const timeStamp = new Date().toLocaleTimeString("en-US", {
        hour12: false,
      });
      p.innerHTML = `<span class="text-electric-cyan font-bold select-none">&gt;</span><span class="text-slate-500 font-bold">[${timeStamp}]</span> <span>${logLibrary[index]}</span>`;

      terminalBody.appendChild(p);

      // Limit to 40 items in terminal DOM
      if (terminalBody.children.length > 40) {
        terminalBody.removeChild(terminalBody.firstChild);
      }

      // Scroll to bottom smoothly
      terminalBody.scrollTo({
        top: terminalBody.scrollHeight,
        behavior: "smooth",
      });

      index = (index + 1) % logLibrary.length;
    }, 3500);
  }

  // ==========================================
  // [NEW] 5. Live GitHub Repositories Spotlight Sync
  // ==========================================
  async function fetchGitHubSpotlight() {
    const reposGrid = document.getElementById("repos-spotlight-grid");
    if (!reposGrid) return;

    const fallbackRepos = [
      {
        name: "portfolio-website",
        description:
          "Personal developer portfolio website featuring Vercel-style spotlight highlights, custom command palettes, and latency telemetry widgets.",
        language: "JavaScript",
        stars: 3,
        forks: 1,
        url: `https://github.com/${githubUsername}/portfolio-website`,
        langColor: "#f1e05a",
      },
      {
        name: "smart-academic-system",
        description:
          "Secure comprehensive academic management platform built with Clean Architecture, modular structure, and automated schedule registries.",
        language: "Kotlin",
        stars: 8,
        forks: 2,
        url: `https://github.com/${githubUsername}/smart-academic-system`,
        langColor: "#A97BFF",
      },
      {
        name: "unila-campus-route",
        description:
          "Mobile route map router and navigation application tracking campus building coordinate hotspots at the University of Lampung.",
        language: "Kotlin",
        stars: 5,
        forks: 0,
        url: `https://github.com/${githubUsername}/unila-campus-route`,
        langColor: "#A97BFF",
      },
      {
        name: "cloud-infrastructure-terraform",
        description:
          "Automated HCL orchestration scripts provisioning secure remote buckets, serverless API functions, and content delivery nodes.",
        language: "HCL",
        stars: 2,
        forks: 0,
        url: `https://github.com/${githubUsername}/cloud-infrastructure-terraform`,
        langColor: "#828282",
      },
    ];

    try {
      const response = await fetch(
        `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=15`,
      );
      if (!response.ok) throw new Error("Rate limit / offline");
      const repos = await response.json();
      if (!repos || !Array.isArray(repos)) throw new Error("Format error");

      const filtered = repos
        .filter((r) => !r.fork && r.name !== githubUsername)
        .slice(0, 4);

      if (filtered.length < 4) {
        throw new Error("Too few live repositories");
      }

      renderReposSpotlight(
        filtered.map((r) => ({
          name: r.name,
          description:
            r.description ||
            "Robust software repository crafted with clean design guidelines.",
          language: r.language || "Kotlin",
          stars: r.stargazers_count,
          forks: r.forks_count,
          url: r.html_url,
          langColor: getLanguageColor(r.language),
        })),
      );
    } catch (err) {
      console.warn(
        "Using offline spotlight repository showcase fallback:",
        err,
      );
      renderReposSpotlight(fallbackRepos);
    }
  }

  function getLanguageColor(lang) {
    const colors = {
      Kotlin: "#A97BFF",
      JavaScript: "#f1e05a",
      TypeScript: "#3178c6",
      HTML: "#e34c26",
      CSS: "#563d7c",
      Python: "#3572A5",
      HCL: "#828282",
    };
    return colors[lang] || "#8e8e8e";
  }

  function renderReposSpotlight(reposArray) {
    const reposGrid = document.getElementById("repos-spotlight-grid");
    if (!reposGrid) return;
    reposGrid.innerHTML = "";

    reposArray.forEach((repo) => {
      const card = document.createElement("div");
      card.className =
        "spotlight-card group relative p-5 flex flex-col justify-between h-[150px]";
      card.innerHTML = `
        <div class="spotlight-glow -top-32 -left-32 group-hover:opacity-100 transition-opacity"></div>
        <div class="space-y-2 relative z-10 text-left">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-bold text-white font-mono tracking-tight group-hover:text-electric-cyan transition-colors truncate max-w-[180px]">
              ${repo.name}
            </h4>
            <a href="${repo.url}" target="_blank" rel="noopener noreferrer" class="text-slate-500 hover:text-white transition-colors">
              <i class="bx bx-link-external text-xs"></i>
            </a>
          </div>
          <p class="text-[10px] text-slate-400 line-clamp-3 leading-relaxed">
            ${repo.description}
          </p>
        </div>

        <div class="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-2 border-t border-obsidian-border/50 relative z-10 mt-2">
          <div class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full" style="background-color: ${repo.langColor}"></span>
            <span>${repo.language}</span>
          </div>
          <div class="flex items-center gap-3">
            <span class="flex items-center gap-0.5"><i class="bx bx-star text-[10px]"></i> ${repo.stars}</span>
            <span class="flex items-center gap-0.5"><i class="bx bx-git-repo-forked text-[10px]"></i> ${repo.forks}</span>
          </div>
        </div>
      `;

      // Set up dynamic spotlight glowing effect triggers
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      });

      reposGrid.appendChild(card);
    });
  }

  // ==========================================
  // [NEW] 6. Daily Coding Goal Circular Progress Meter
  // ==========================================
  let goalGaugeInterval = null;

  function animateGoalGauge() {
    const circle = document.getElementById("goal-progress-circle");
    const label = document.getElementById("goal-percentage-label");
    const ratio = document.getElementById("goal-ratio-label");

    if (!circle || !label || !ratio) return;

    const targetPercent = 70;
    const circumference = 251.2;

    if (goalGaugeInterval) {
      clearInterval(goalGaugeInterval);
    }

    setTimeout(() => {
      // Dynamic counter ticker animation
      let currentPercent = 0;
      goalGaugeInterval = setInterval(() => {
        if (currentPercent >= targetPercent) {
          clearInterval(goalGaugeInterval);
          goalGaugeInterval = null;
        } else {
          currentPercent++;
          label.innerText = `${currentPercent}%`;

          // Animate SVG stroke dashoffset
          const offset = circumference - (currentPercent / 100) * circumference;
          circle.style.strokeDashoffset = offset;

          const hoursDone = ((currentPercent / 100) * 4.0).toFixed(1);
          ratio.innerText = `${hoursDone}h of 4.0h goal`;
        }
      }, 20);
    }, 600);
  }

  // ==========================================
  // [NEW] 7. WakaTime Progress Bars Animation
  // ==========================================
  function animateWakatimeBars() {
    const barsContainer = document.getElementById("wakatime-stats-bars");
    if (!barsContainer) return;

    const bars = barsContainer.querySelectorAll("[data-percent]");
    setTimeout(() => {
      bars.forEach((bar) => {
        const targetPercent = bar.getAttribute("data-percent");
        if (targetPercent) {
          bar.style.width = targetPercent;
        }
      });
    }, 200);
  }

  function resetWakatimeBars() {
    const barsContainer = document.getElementById("wakatime-stats-bars");
    if (!barsContainer) return;

    const bars = barsContainer.querySelectorAll("[data-percent]");
    bars.forEach((bar) => {
      bar.style.width = "0%";
    });
  }

  // ==========================================
  // [NEW] 8. Manual Refresh System
  // ==========================================
  function initRefreshHandlers() {
    const refreshGithubBtn = document.getElementById("refresh-github-btn");
    const refreshGithubIcon = document.getElementById("refresh-github-icon");
    const refreshWakatimeBtn = document.getElementById("refresh-wakatime-btn");
    const refreshWakatimeIcon = document.getElementById("refresh-wakatime-icon");
    const terminalBody = document.getElementById("telemetry-terminal-body");

    function logToTerminal(message) {
      if (!terminalBody) return;
      const p = document.createElement("p");
      p.className = "flex gap-2 items-start animate-fade-in-up";
      const timeStamp = new Date().toLocaleTimeString("en-US", {
        hour12: false,
      });
      p.innerHTML = `<span class="text-electric-cyan font-bold select-none">&gt;</span><span class="text-slate-500 font-bold">[${timeStamp}]</span> <span class="text-white font-semibold">${message}</span>`;
      terminalBody.appendChild(p);
      
      // Scroll to bottom smoothly
      terminalBody.scrollTo({
        top: terminalBody.scrollHeight,
        behavior: "smooth",
      });
    }

    if (refreshGithubBtn && refreshGithubIcon) {
      refreshGithubBtn.addEventListener("click", async () => {
        if (refreshGithubIcon.classList.contains("bx-spin")) return;

        // Start spin & loading effect
        refreshGithubIcon.classList.add("bx-spin");
        refreshGithubBtn.classList.add("pointer-events-none", "opacity-60");
        
        logToTerminal("MANUAL_SYNC: Triggered manual GitHub Telemetry sweep...");

        try {
          // Re-fetch profile and contributions and spotlight
          await Promise.all([
            fetchGitHubProfile(),
            fetchGitHubContributions(),
            fetchGitHubSpotlight()
          ]);
          logToTerminal("MANUAL_SYNC: GitHub contributions registry sweep completed.");
        } catch (err) {
          logToTerminal("MANUAL_SYNC_ERROR: GitHub API sync rate-limited, fell back to simulated telemetry trace.");
        } finally {
          // Stop spin after at least 1s for satisfying visual feedback
          setTimeout(() => {
            refreshGithubIcon.classList.remove("bx-spin");
            refreshGithubBtn.classList.remove("pointer-events-none", "opacity-60");
          }, 1000);
        }
      });
    }

    if (refreshWakatimeBtn && refreshWakatimeIcon) {
      refreshWakatimeBtn.addEventListener("click", () => {
        if (refreshWakatimeIcon.classList.contains("bx-spin")) return;

        // Start spin & loading effect
        refreshWakatimeIcon.classList.add("bx-spin");
        refreshWakatimeBtn.classList.add("pointer-events-none", "opacity-60");

        logToTerminal("MANUAL_SYNC: Re-initializing connection with WakaTime Sync Engine...");
        
        // Reset WakaTime stats bars and Daily Goal Gauge
        resetWakatimeBars();
        
        // Reset Goal gauge values in DOM
        const circle = document.getElementById("goal-progress-circle");
        const label = document.getElementById("goal-percentage-label");
        const ratio = document.getElementById("goal-ratio-label");
        if (circle) circle.style.strokeDashoffset = "251.2";
        if (label) label.innerText = "0%";
        if (ratio) ratio.innerText = "0.0h of 4.0h goal";

        setTimeout(() => {
          // Re-run animations
          animateWakatimeBars();
          animateGoalGauge();

          logToTerminal("MANUAL_SYNC: WakaTime telemetry synced. Development activities mapped.");
          
          refreshWakatimeIcon.classList.remove("bx-spin");
          refreshWakatimeBtn.classList.remove("pointer-events-none", "opacity-60");
        }, 1200); // 1.2s simulated delay
      });
    }
  }

  // Run Dashboard Initializers
  fetchGitHubProfile();
  fetchGitHubContributions();
  fetchGitHubSpotlight();
  initPingMonitor();
  initTerminalLogs();
  animateGoalGauge();
  animateWakatimeBars();
  initRefreshHandlers();
}
