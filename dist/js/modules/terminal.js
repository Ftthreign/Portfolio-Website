/**
 * Interactive BASH Terminal Emulator Module (ES Module)
 * Features an automated demonstration typist loop that pauses instantly on user interaction.
 */

export function initTerminal() {
  const container = document.getElementById("terminal-container");
  const screen = document.getElementById("terminal-screen");
  const history = document.getElementById("terminal-history");
  const input = document.getElementById("terminal-input");

  if (!container || !screen || !history || !input) return;

  let isUserInteracting = false;
  let activeTimers = [];

  // Registers setTimeout IDs to cancel them easily
  function registerTimer(timerId) {
    activeTimers.push(timerId);
  }

  // Gracefully halts the automatic typist demo to yield 100% manual control
  function stopAutoDemo() {
    if (isUserInteracting) return;
    isUserInteracting = true;
    
    // Clear all scheduled typing and execution timeouts
    activeTimers.forEach(clearTimeout);
    activeTimers = [];
    
    input.value = "";
    input.placeholder = "Type command...";
    input.focus();
  }

  // Yield manual control on clicks, focuses, and keyboard events
  container.addEventListener("click", stopAutoDemo);
  input.addEventListener("focus", stopAutoDemo);
  input.addEventListener("keydown", stopAutoDemo);

  const commands = {
    help: () => `
<div class="text-white font-semibold mb-1">Available commands:</div>
  <span class="text-electric-indigo font-bold">whoami</span>       - Display personal bio and profile information.
  <span class="text-electric-indigo font-bold">skills</span>       - List technical languages, frameworks, and databases.
  <span class="text-electric-indigo font-bold">projects</span>     - Display verified featured project works.
  <span class="text-electric-indigo font-bold">certificates</span> - View professional certified achievements.
  <span class="text-electric-indigo font-bold">contact</span>      - Display verified transmission channels.
  <span class="text-electric-indigo font-bold">clear</span>        - Clear terminal buffer screen.
`,
    whoami: () => `
<div class="text-white font-semibold mb-1">fadhil@bio:~$ whoami</div>
  Name   : Fadhil Abdul Fattah
  Role   : Informatics Engineering Student & Developer
  Univ   : University of Lampung
  Loc    : Lampung, Indonesia
  Status : <span class="text-electric-emerald">Available for collaboration</span>
  Quote  : "The experience you create with technology is everything."
`,
    skills: () => `
<div class="text-white font-semibold mb-1">fadhil@bio:~$ skills --list</div>
  Languages  : Kotlin, JavaScript, TypeScript, Java, Python, C++, Dart, PHP
  Frameworks : React.js, Next.js, Node.js, Flutter, NestJS, Laravel, Hapi.js, Tailwind
  Databases  : MySQL, PostgreSQL, MongoDB, Redis, Prisma
  Tools      : Git, Docker, Figma, Postman, Android Studio, WebStorm, Neovim
`,
    projects: () => `
<div class="text-white font-semibold mb-1">fadhil@bio:~$ projects --featured</div>
  1. <span class="text-white font-bold">MateCritics - Film</span> (React / TypeScript)
     - Dynamic anime and movie search ratings system with zero session locks.
     - URL: <a href="https://matecritic-film.vercel.app/" target="_blank" class="text-electric-cyan hover:underline">matecritic-film.vercel.app</a>
  2. <span class="text-white font-bold">Image Processing Tool</span> (Python / Computer Vision)
     - High-precision filters, edge detection, and visual asset enhancement tool.
     - Repo: <a href="https://github.com/Ftthreign/image-processing-python" target="_blank" class="text-electric-cyan hover:underline">github.com/Ftthreign/image-processing-python</a>
  3. <span class="text-white font-bold">Comic Workspace</span> (HTML5 / CSS3 / JavaScript)
     - Interactive and responsive platform exhibiting recommended comic reading titles.
`,
    certificates: () => `
<div class="text-white font-semibold mb-1">fadhil@bio:~$ certificates --verified</div>
  1. <span class="text-white font-bold">Belajar Fundamental Back-End dengan Javascript</span> (Dicoding - 2025)
     - Systems: Hapi.js server, RabbitMQ broker, Redis cache.
  2. <span class="text-white font-bold">Belajar Fundamental Aplikasi Web dengan React</span> (Dicoding - 2025)
     - State management, SPA architectures, and context routers.
  3. <span class="text-white font-bold">Belajar Pengembangan Aplikasi Android Intermediate</span> (Dicoding - 2024)
     - Advanced SDK: Background threads, Android API connection, Security.
  4. <span class="text-white font-bold">Cloud Practitioner Essentials</span> (Dicoding - AWS - 2024)
     - AWS services, virtualization models, and standard cloud architecture.
`,
    contact: () => `
<div class="text-white font-semibold mb-1">fadhil@bio:~$ contact --verify</div>
  WhatsApp : <a href="https://wa.me/6281369051268" target="_blank" class="text-electric-cyan hover:underline">wa.me/6281369051268</a>
  Email    : <span class="text-white font-bold">fadhilfattah4393@gmail.com</span>
  LinkedIn : <a href="https://www.linkedin.com/in/fadhil-abdul-fattah/" target="_blank" class="text-electric-cyan hover:underline">linkedin.com/in/fadhil-abdul-fattah</a>
`,
    clear: () => {
      history.innerHTML = `
        <div class="text-slate-500">// Terminal history cleared.</div>
        <div>Type <span class="text-electric-indigo font-bold">help</span> to explore available commands.</div>
      `;
      return "";
    }
  };

  // Setup certs alias
  commands.certs = commands.certificates;

  // Single Core Command Executor
  function executeCommand(rawInput) {
    const commandName = rawInput.toLowerCase().trim();
    if (commandName === "") return;

    // 1. Output original prompt line to history
    const promptLine = document.createElement("div");
    promptLine.className = "flex items-center gap-2 pt-2 border-t border-obsidian-border/20";
    promptLine.innerHTML = `
      <span class="text-electric-indigo font-bold">fadhil@bash:~$</span>
      <span class="text-white">${rawInput}</span>
    `;
    history.appendChild(promptLine);

    // 2. Process command output
    let outputHTML = "";
    if (commands[commandName]) {
      outputHTML = commands[commandName]();
    } else {
      outputHTML = `
        <div class="text-red-500 font-mono">
          bash: command not found: ${rawInput}. Type <span class="text-white font-bold underline">help</span> for assistance.
        </div>
      `;
    }

    // 3. Append response to history (unless it was cleared)
    if (commandName !== "clear" && outputHTML !== "") {
      const responseLine = document.createElement("div");
      responseLine.className = "pl-4 text-slate-400 space-y-1 font-mono";
      responseLine.innerHTML = outputHTML;
      history.appendChild(responseLine);
    }

    // 4. Instantly scroll screen to the bottom
    setTimeout(() => {
      screen.scrollTop = screen.scrollHeight;
    }, 20);
  }

  // Keydown execution binding
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const rawInput = input.value;
      if (rawInput.trim() !== "") {
        executeCommand(rawInput);
        input.value = "";
      }
    }
  });

  // ==========================================
  // AUTOMATED TYPIST DEMO SYSTEM
  // ==========================================
  
  // Animates keyboard typing sequence letter-by-letter
  async function typeAndExecute(cmdText) {
    if (isUserInteracting) return;
    
    input.placeholder = "";
    input.value = "";

    for (let i = 0; i < cmdText.length; i++) {
      if (isUserInteracting) return;
      input.value += cmdText[i];
      
      // Delay between keystrokes
      await new Promise((resolve) => {
        const t = setTimeout(resolve, 80 + Math.random() * 60);
        registerTimer(t);
      });
    }

    if (isUserInteracting) return;

    // Wait slightly before pressing enter
    await new Promise((resolve) => {
      const t = setTimeout(() => {
        if (!isUserInteracting) {
          executeCommand(input.value);
          input.value = "";
        }
        resolve();
      }, 350);
      registerTimer(t);
    });
  }

  // Perpetual Demonstration Cycle
  async function runDemoCycle() {
    const demoSequence = ["whoami", "projects", "skills"];
    let currentIndex = 0;

    async function step() {
      if (isUserInteracting) return;

      const currentCmd = demoSequence[currentIndex];
      await typeAndExecute(currentCmd);

      if (isUserInteracting) return;

      // Keep command results visible for 4.5 seconds
      await new Promise((resolve) => {
        const t = setTimeout(resolve, 4500);
        registerTimer(t);
      });

      if (isUserInteracting) return;

      // Clear output history
      executeCommand("clear");

      // Pause briefly after clearing screen
      await new Promise((resolve) => {
        const t = setTimeout(resolve, 1000);
        registerTimer(t);
      });

      if (isUserInteracting) return;

      // Loop forward
      currentIndex = (currentIndex + 1) % demoSequence.length;
      step();
    }

    // Begin loop after 2.5 seconds initially
    const initTimer = setTimeout(step, 2500);
    registerTimer(initTimer);
  }

  // Trigger the Typist Demo
  runDemoCycle();
}
