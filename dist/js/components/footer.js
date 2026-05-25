/**
 * Reusable Footer Component Template
 */

export function getFooterHTML() {
  const currentYear = new Date().getFullYear();

  return `
    <div class="border-t border-obsidian-border bg-obsidian-surface/30">
      <div class="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          
          <!-- Brand Column -->
          <div class="space-y-4">
            <a href="#home" class="group flex items-center gap-3 text-lg font-bold text-white tracking-tight">
              <div class="w-8 h-8 rounded-lg bg-obsidian-surface border border-obsidian-border flex items-center justify-center">
                <img src="dist/img/svg/personal_icon.svg" alt="Icon" class="w-4 h-4 opacity-80" />
              </div>
              <span class="font-sans font-semibold tracking-tight text-white">Ftthreign</span>
            </a>
            <p class="text-sm text-slate-400 leading-relaxed max-w-sm">
              Informatics Engineering Student & Software Developer passionate about constructing high-fidelity web and mobile application experiences.
            </p>
          </div>

          <!-- Quick Links Column -->
          <div class="space-y-4">
            <h4 class="text-sm font-semibold text-white uppercase tracking-wider font-mono">Quick Links</h4>
            <div class="grid grid-cols-2 gap-2 text-sm">
              <a href="index.html#home" class="text-slate-400 hover:text-white transition-colors duration-200">Home</a>
              <a href="index.html#profile" class="text-slate-400 hover:text-white transition-colors duration-200">Profile</a>
              <a href="index.html#skills" class="text-slate-400 hover:text-white transition-colors duration-200">Skills</a>
              <a href="index.html#project" class="text-slate-400 hover:text-white transition-colors duration-200">Projects</a>
              <a href="certificates.html" class="text-slate-400 hover:text-white transition-colors duration-200">Certificates</a>
              <a href="index.html#contact" class="text-slate-400 hover:text-white transition-colors duration-200">Contact</a>
            </div>
          </div>

          <!-- Social Links Column -->
          <div class="space-y-4">
            <h4 class="text-sm font-semibold text-white uppercase tracking-wider font-mono">Connect</h4>
            <div class="flex items-center gap-3">
              <a href="https://www.instagram.com/fadhil_fattah/" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-lg bg-obsidian-surface border border-obsidian-border flex items-center justify-center text-slate-400 hover:text-white hover:border-obsidian-border-active transition-all duration-200" aria-label="Instagram">
                <i class="bx bxl-instagram text-lg"></i>
              </a>
              <a href="https://github.com/Ftthreign" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-lg bg-obsidian-surface border border-obsidian-border flex items-center justify-center text-slate-400 hover:text-white hover:border-obsidian-border-active transition-all duration-200" aria-label="GitHub">
                <i class="bx bxl-github text-lg"></i>
              </a>
              <a href="https://www.linkedin.com/in/fadhil-abdul-fattah/" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-lg bg-obsidian-surface border border-obsidian-border flex items-center justify-center text-slate-400 hover:text-white hover:border-obsidian-border-active transition-all duration-200" aria-label="LinkedIn">
                <i class="bx bxl-linkedin text-lg"></i>
              </a>
            </div>
            <div class="text-xs text-slate-500 font-mono">
              fadhilfattah4393@gmail.com
            </div>
          </div>

        </div>

        <!-- Copyright Row -->
        <div class="border-t border-obsidian-border/50 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <div class="flex flex-wrap items-center gap-2">
            <span>&copy; 2023 - ${currentYear} Fadhil Abdul Fattah. All rights reserved.</span>
            <span id="footer-version-badge" class="px-1.5 py-0.5 rounded-md bg-obsidian-surface border border-obsidian-border text-[9px] font-semibold text-slate-400 font-mono tracking-tight transition-colors duration-300">v2.0.0</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span>Constructed with</span>
            <i class="bx bxs-heart text-red-500 animate-pulse"></i>
          </div>
        </div>
      </div>
    </div>
  `;
}
