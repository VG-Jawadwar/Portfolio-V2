// ================= THEME TOGGLE LOGIC =================
function initTheme() {
  const savedTheme = localStorage.getItem("theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

// Call theme init immediately to prevent page flash
initTheme();

// ================= MOBILE DEVICE DETECTION (DESKTOP SITE FIX) =================
function isMobileUser() {
  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobi|Tablet/i;
  const isMobileUA = mobileRegex.test(navigator.userAgent || navigator.vendor || window.opera);
  const hasTouchScreen = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0);
  const isCoarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const isIPadDesktop = /Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 0;

  return isMobileUA || isIPadDesktop || (hasTouchScreen && isCoarsePointer);
}

if (isMobileUser()) {
  document.documentElement.classList.add("is-mobile-device");
}

// ================= PRELOADER LOGIC =================
const diagnosticMessages = [
  "CONNECTING TO SECURE CLIENT PORTAL...",
  "ACQUIRING INTERFACE METADATA...",
  "DECRYPTING CORE VAULT ASSETS...",
  "ESTABLISHING 3D GLASS LAYER...",
  "CALIBRATING NEOMORPHIC BASE SHADOWS...",
  "VERIFYING SESSION DECRYPTION KEYS...",
  "SESSION INITIALIZED. AWAITING BIOMETRIC VERIFICATION."
];

const preloaderConsole = document.getElementById("preloader-console");
const preloaderBtn = document.getElementById("preloader-btn");
const preloaderBtnLabel = document.getElementById("preloader-btn-label");

let messageIndex = 0;

function printDiagnostic() {
  if (messageIndex < diagnosticMessages.length) {
    const line = document.createElement("div");
    line.className = "preloader-line mt-1 opacity-90";
    line.textContent = `> ${diagnosticMessages[messageIndex]}`;
    preloaderConsole.appendChild(line);
    preloaderConsole.scrollTop = preloaderConsole.scrollHeight;

    // Play a mechanical clicking sound effect or animate line appearance
    gsap.from(line, { opacity: 0, x: -10, duration: 0.2 });

    messageIndex++;
    setTimeout(printDiagnostic, Math.random() * 350 + 150);
  } else {
    // Console complete, keep showing "Decrypting..." until auto-trigger
  }
}

// Preloader Entry Transition
function enterWebsite() {
  preloaderBtnLabel.textContent = "SYSTEM DECRYPTED";

  // opening animation sequence
  const tl = gsap.timeline({
    onComplete: () => {
      document.getElementById("preloader").style.display = "none";
    }
  });

  tl.to("#preloader .dynamic-glass", { scale: 0.9, opacity: 0, duration: 0.4, ease: "power2.in" })
    .to("#preloader", { opacity: 0, duration: 0.6, ease: "power3.inOut" }, "-=0.2")
    // Slide Navbar and Footer in
    .to("#navbar", { translateY: "0%", duration: 0.8, ease: "power4.out" }, "-=0.3")
    .to("#footer", { translateY: "0%", duration: 0.8, ease: "power4.out" }, "-=0.8")
    // Animate hero text
    .from("#home-section h1", { y: 50, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.4")
    .from("#home-section p", { x: -30, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.6")
    .from("#tech-scroller-container", { scale: 0.9, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6");
}

function alignTrackLine() {
  const experienceSection = document.getElementById("experience-section");
  if (!experienceSection || experienceSection.classList.contains("hidden")) return;

  const firstLogo = document.querySelector('.experience-media[data-index="0"] .experience-logo');
  const trackLine = document.getElementById('experience-scroll-track');
  const stickyContainer = document.getElementById('experience-sticky-container');
  const mediaPlaceholder = document.getElementById('experience-media-placeholder');

  if (firstLogo && trackLine && stickyContainer && mediaPlaceholder) {
    const logoRect = firstLogo.getBoundingClientRect();
    const stickyRect = stickyContainer.getBoundingClientRect();
    const mediaRect = mediaPlaceholder.getBoundingClientRect();

    // Top of line: 50px above logo center
    const relativeTop = logoRect.top - stickyRect.top;
    const lineTop = relativeTop + logoRect.height / 2 - 50;

    // Bottom of line: 60px above the bottom of the media placeholder
    const relativeBottom = mediaRect.bottom - stickyRect.top;
    const lineBottom = relativeBottom - 40;

    const lineHeight = Math.max(100, lineBottom - lineTop);

    trackLine.style.top = `${lineTop}px`;
    trackLine.style.height = `${lineHeight}px`;
    trackLine.style.bottom = 'auto'; // override default bottom-0 class
  }
}

function handleExperienceResize() {
  const experienceSection = document.getElementById("experience-section");
  if (!experienceSection) return;
  if (window.innerWidth >= 768) {
    experienceSection.style.minHeight = "100vh";
    experienceSection.style.height = "100vh";
    if (isExperienceActive) {
      document.body.style.overflow = "hidden";
      const footer = document.getElementById("footer");
      if (footer) footer.classList.add("fixed-footer");
    }
    setTimeout(alignTrackLine, 50);
  } else {
    experienceSection.style.minHeight = "auto";
    experienceSection.style.height = "auto";
    document.body.style.overflow = ""; // Restore scrolling on mobile sizes
    const footer = document.getElementById("footer");
    if (footer) footer.classList.remove("fixed-footer");
  }
}

// Start printing console logs on load
window.addEventListener("DOMContentLoaded", () => {
  setTimeout(printDiagnostic, 500);

  // Auto enter after 7 seconds delay
  setTimeout(enterWebsite, 7000);

  handleExperienceResize();
});

window.addEventListener("resize", handleExperienceResize);


// ================= NAVIGATION ROUTER =================
const sections = {
  home: document.getElementById("home-section"),
  projects: document.getElementById("projects-section"),
  skills: document.getElementById("skills-section"),
  experience: document.getElementById("experience-section"),
  education: document.getElementById("education-section"),
  terminal: document.getElementById("terminal-section")
};

const navButtons = document.querySelectorAll(".nav-link");
const mobileNavButtons = document.querySelectorAll(".mobile-nav-link");

function updateActiveNav(sectionId) {
  const activeLabel = getNavLabel(sectionId);
  navButtons.forEach(btn => {
    if (btn.textContent.trim().toLowerCase() === activeLabel) {
      btn.classList.add("nav-link-active");
    } else {
      btn.classList.remove("nav-link-active");
    }
  });

  mobileNavButtons.forEach(btn => {
    const text = btn.textContent.trim().toLowerCase();
    if (text.includes(activeLabel)) {
      btn.classList.add("mobile-nav-link-active");
    } else {
      btn.classList.remove("mobile-nav-link-active");
    }
  });
}

function navigateTo(sectionId) {
  if (!sections[sectionId]) return;

  // Toggle active styling on Nav links
  updateActiveNav(sectionId);

  // Hide all sections and show active section
  Object.keys(sections).forEach(key => {
    if (key === sectionId) {
      sections[key].classList.remove("hidden");
      // Trigger section entrance animations
      gsap.fromTo(sections[key],
        { opacity: 0, y: 30, filter: "blur(4px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: "power2.out" }
      );

      // Stagger animations for child cards inside the section
      const cards = sections[key].querySelectorAll(".skill-card, .project-card, #education-section .dynamic-glass, #terminal-section .dynamic-glass");
      if (cards.length > 0) {
        gsap.fromTo(cards,
          { opacity: 0, y: 20, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: "power2.out", delay: 0.1 }
        );
      }
    } else {
      sections[key].classList.add("hidden");
    }
  });

  // Trigger special focus or alignment
  if (sectionId === "terminal") {
    setTimeout(() => {
      const inputEl = document.getElementById("terminal-cmd-input");
      if (inputEl) inputEl.focus();
    }, 100);
  } else if (sectionId === "experience") {
    setTimeout(alignTrackLine, 100);
  }

  // Explicitly restore scroll and footer position when leaving experience
  if (sectionId !== "experience") {
    document.body.style.overflow = "";
    const footer = document.getElementById("footer");
    if (footer) footer.classList.remove("fixed-footer");
  }
}

function getNavLabel(sectionId) {
  const mapping = {
    home: "welcome",
    projects: "vault",
    skills: "sphere",
    experience: "internships",
    education: "education",
    terminal: "contact"
  };
  return mapping[sectionId] || "";
}

// ================= MOBILE NAVIGATION MENU =================
function toggleMobileMenu() {
  const menu = document.getElementById("mobile-menu-overlay");
  const icon = document.getElementById("mobile-menu-icon");
  if (!menu) return;
  const isOpen = menu.classList.contains("opacity-100");
  if (isOpen) {
    menu.classList.remove("opacity-100", "pointer-events-auto", "translate-y-0");
    menu.classList.add("opacity-0", "pointer-events-none", "-translate-y-4");
    if (icon) icon.textContent = "menu";
  } else {
    menu.classList.remove("opacity-0", "pointer-events-none", "-translate-y-4");
    menu.classList.add("opacity-100", "pointer-events-auto", "translate-y-0");
    if (icon) icon.textContent = "close";
  }
}

function navigateToMobile(sectionId) {
  toggleMobileMenu();
  navigateTo(sectionId);
}




// ================= SKILLS FILTERING =================
function filterSkills(category) {
  const categories = ['all', 'lang', 'frameworks', 'db-cloud', 'tools'];

  // Update category buttons active state
  categories.forEach(cat => {
    const btn = document.getElementById(`skill-filter-${cat}`);
    if (!btn) return;
    if (cat === category) {
      btn.className = "px-5 py-2 rounded-lg font-medium text-primary text-sm whitespace-nowrap dynamic-glass-inset transition-all duration-300";
    } else {
      btn.className = "px-5 py-2 rounded-lg font-medium text-on-surface-variant text-sm whitespace-nowrap hover:text-primary transition-colors duration-300";
    }
  });

  // Update clear button highlight
  const clearBtn = document.getElementById("skill-filter-clear");
  if (clearBtn) {
    if (category !== 'all') {
      clearBtn.className = "p-2.5 rounded-xl dynamic-glass text-primary border-primary/40 hover:text-error hover:scale-110 active:scale-95 transition-all duration-300 flex-shrink-0 flex items-center justify-center cursor-pointer shadow-sm";
    } else {
      clearBtn.className = "p-2.5 rounded-xl dynamic-glass text-on-surface-variant hover:text-error hover:scale-110 active:scale-95 transition-all duration-300 flex-shrink-0 flex items-center justify-center cursor-pointer";
    }
  }

  // Display filter card components
  const cards = document.querySelectorAll(".skill-card");
  cards.forEach(card => {
    if (category === 'all' || card.classList.contains(`${category}-skill`)) {
      card.style.display = "flex";
      gsap.fromTo(card,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.35, ease: "power2.out" }
      );
    } else {
      card.style.display = "none";
    }
  });
}


// ================= RESUME DOWNLOAD & CONTACT HANDLERS =================
function downloadResume() {
  const resumeUrl = "https://drive.google.com/uc?export=download&id=1Rrr59nFIjP3XMlM2hZs_Bm8uCyYIBFzz";
  window.open(resumeUrl, "_blank");
}

const terminalOutput = document.getElementById("terminal-output");
const cmdInput = document.getElementById("terminal-cmd-input");
const contactForm = document.getElementById("contact-form");

const commandDatabase = {
  help: `
Available commands:<br>
  - <span class="text-white font-semibold">about</span>      : Learn about Vaibhav's vision<br>
  - <span class="text-white font-semibold">skills</span>     : Display core proficiencies<br>
  - <span class="text-white font-semibold">projects</span>   : Inspect project portfolio showcase<br>
  - <span class="text-white font-semibold">contact</span>    : Retrieve direct communications links<br>
  - <span class="text-white font-semibold">clear</span>      : Reset terminal display buffer<br>
  - <span class="text-white font-semibold">exit</span>       : Return to Split Hero Entry view
  `,
  about: `
[VISION PROFILE]: Vaibhav Jawadwar<br>
Synthesizing advanced engineering with interactive design systems.<br>
Belief: Code should be as tangible and responsive as physical material.<br>
Specializations: Microservices (Go/Rust), Web Apps (React/Next), Interactive Spaces.
  `,
  skills: `
[KNOWLEDGE SPHERE PROFICIENCIES]:<br>
  - Frontend Engineering  : [████████████████░░] 88%<br>
  - UI/UX & Spatial Design: [██████████████░░░░] 78%<br>
  - Backend & APIs        : [█████████████████░] 92%<br>
  - Database Architectures : [███████████████░░░] 82%<br>
  - Cloud Deployment / SRE : [██████████████░░░░] 78%
  `,
  projects: `
[PORTFOLIO WORKS DIRECTORY]:<br>
  1. <span class="text-white font-semibold">FinTech Neomorphic Dashboard</span>: Custom analytical graphics with React/D3.<br>
  2. <span class="text-white font-semibold">Cloud Synapse</span>: Distributed file visualizer with WebSockets.<br>
  3. <span class="text-white font-semibold">Motion Core</span>: Physics-based animation library for WebGL.<br>
  4. <span class="text-white font-semibold">Aura Commerce</span>: High performance headless shop with Next.js.
  `,
  contact: `
[COMMUNICATION PAYLOAD LINKS]:<br>
  - Email   : vaibhavjawadwar5@gmail.com<br>
  - Github  : github.com/VG-Jawadwar<br>
  - LinkedIn: linkedin.com/in/vaibhav-jawadwar
  `
};

if (cmdInput) {
  cmdInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const command = cmdInput.value.trim().toLowerCase();
      cmdInput.value = "";

      // Print command input
      const userLine = document.createElement("div");
      userLine.innerHTML = `<span class="text-primary font-bold">user@studio.dev:~$</span> ${command}`;
      if (terminalOutput) terminalOutput.appendChild(userLine);

      // Process Output
      const responseLine = document.createElement("div");
      responseLine.className = "opacity-95 leading-relaxed";

      if (command === "clear" && terminalOutput) {
        terminalOutput.innerHTML = "";
      } else if (command === "exit") {
        navigateTo("home");
      } else if (commandDatabase[command] && terminalOutput) {
        responseLine.innerHTML = commandDatabase[command];
        terminalOutput.appendChild(responseLine);
      } else if (command !== "" && terminalOutput) {
        responseLine.innerHTML = `[Error]: Command "${command}" not recognized. Type <span class="text-tertiary font-bold">help</span> for valid inputs.`;
        terminalOutput.appendChild(responseLine);
      }

      if (terminalOutput) terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
  });
}

// Form Submission handling
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("form-name").value;
    const email = document.getElementById("form-email").value;
    const msg = document.getElementById("form-message").value;

    const submitCommand = document.createElement("div");
    submitCommand.innerHTML = `<span class="text-primary font-bold">user@studio.dev:~$</span> ./transmit_payload.sh --name="${name}" --email="${email}"`;
    if (terminalOutput) terminalOutput.appendChild(submitCommand);

    const transmissionLog = document.createElement("div");
    transmissionLog.className = "opacity-80 blinking-cursor text-yellow-500 font-mono";
    transmissionLog.innerHTML = `[System]: Initiating packet transmission to vaibhavjawadwar5@gmail.com...`;
    if (terminalOutput) {
      terminalOutput.appendChild(transmissionLog);
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    setTimeout(() => {
      transmissionLog.classList.remove("blinking-cursor");
      transmissionLog.classList.remove("text-yellow-500");
      transmissionLog.classList.add("text-green-500");
      transmissionLog.innerHTML = `[System]: Packet successfully encrypted and transmitted. ID: TX-${Math.floor(Math.random() * 900000 + 100000)}`;

      const promptLine = document.createElement("div");
      promptLine.className = "mt-2";
      promptLine.innerHTML = `<span class="text-primary font-bold">user@studio.dev:~$</span> <span class="blinking-cursor"></span>`;
      if (terminalOutput) {
        terminalOutput.appendChild(promptLine);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
      }

      // Reset form fields
      contactForm.reset();
    }, 1800);
  });
}

// ================= EVERVAULT 3D SCROLLER ENGINE =================
const evTechData = [
  {
    name: "Java",
    color: "#f89820",
    svg: `<svg viewBox="0 0 24 24" class="ev-icon" fill="#f89820"><path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149m-.575-2.627s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218m4.84-4.458c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573m6.214 9.029s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892m7.824 4.374c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639"/></svg>`
  },
  {
    name: "Python",
    color: "#3776AB",
    svg: `<svg viewBox="0 0 15 15" class="ev-icon" fill="none" stroke="#3776AB" stroke-width="0.8"><path d="M6 2.5H7M4.5 4V1.5C4.5 0.947715 4.94772 0.5 5.5 0.5H9.5C10.0523 0.5 10.5 0.947715 10.5 1.5V6.5C10.5 7.05228 10.0523 7.5 9.5 7.5H5.5C4.94772 7.5 4.5 7.94772 4.5 8.5V13.5C4.5 14.0523 4.94772 14.5 5.5 14.5H9.5C10.0523 14.5 10.5 14.0523 10.5 13.5V11M8 4.5H1.5C0.947715 4.5 0.5 4.94772 0.5 5.5V10.5C0.5 11.0523 0.947715 11.5 1.5 11.5H4.5M7 10.5H13.5C14.0523 10.5 14.5 10.0523 14.5 9.5V4.5C14.5 3.94772 14.0523 3.5 13.5 3.5H10.5M8 12.5H9"/></svg>`
  },
  {
    name: "Docker",
    color: "#2496ED",
    svg: `<svg viewBox="0 0 15 15" class="ev-icon" fill="none"><path d="M0.5 5.5V5H0V5.5H0.5ZM2.5 3.5V3H2V3.5H2.5ZM6.5 1.5V1H6V1.5H6.5ZM8.5 1.5H9V1H8.5V1.5ZM12.5 7.5H12V8H12.5V7.5ZM1 7.5V5.5H0V7.5H1ZM3 7.5V3.5H2V7.5H3ZM2.5 4H8.5V3H2.5V4ZM8 3.5V7.5H9V3.5H8ZM5 7.5V3.5H4V7.5H5ZM7 7.5V1.5H6V7.5H7ZM6.5 2H8.5V1H6.5V2ZM8 1.5V3.5H9V1.5H8ZM13.7361 10H15V9H13.7361V10ZM10 5V5.5H11V5H10ZM12 6.5V7.5H13V6.5H12ZM12.5 8H13.5V7H12.5V8ZM14 8.5V9.5H15V8.5H14ZM13.5 8C13.7761 8 14 8.22386 14 8.5H15C15 7.67157 14.3284 7 13.5 7V8ZM11.5 6C11.7761 6 12 6.22386 12 6.5H13C13 5.67157 12.3284 5 11.5 5V6ZM3 10H4V9H3V10ZM8.5 7H0.5V8H8.5V7ZM0 7.5V8.5H1V7.5H0ZM5.5 14H6.02786V13H5.5V14ZM6.02786 14C8.51265 14 10.8164 12.8096 12.2585 10.8496L11.4531 10.257C10.1974 11.9636 8.19126 13 6.02786 13V14ZM0 8.5C0 11.5376 2.46243 14 5.5 14V13C3.01472 13 1 10.9853 1 8.5H0ZM0.5 6H11.5V5H0.5V6ZM10 5.5C10 6.32843 9.32843 7 8.5 7V8C9.88071 8 11 6.88071 11 5.5H10ZM13.7361 9C12.7762 9 11.9673 9.55817 11.4531 10.257L12.2585 10.8496C12.6423 10.3281 13.1808 10 13.7361 10V9Z" fill="#2496ED"/></svg>`
  },
  {
    name: "AWS",
    color: "#FF9900",
    svg: `<svg viewBox="0 0 24 24" class="ev-icon" fill="#FF9900"><path d="m12.248 6.685c-.656 2.694-.614 2.55-1.209 5.014-.013.227-.201.406-.43.406-.025 0-.05-.002-.074-.006h.003-.675c-.02.004-.044.006-.067.006-.203 0-.37-.151-.396-.346v-.002c-.577-1.846-1.35-4.41-1.87-6.125-.192-.633-.066-.618.436-.605.174.005.342 0 .515 0 .012-.001.026-.002.041-.002.196 0 .358.145.385.333v.002c.169.605.281 1.069 1.246 4.88.018.075.042.146.066.215h.051c.023-.094.051-.182.075-.277q.548-2.313 1.092-4.63c.113-.48.314-.525.8-.525h.356c.32.005.422.07.502.389.281 1.097 1.102 4.77 1.251 5.174.24-.858-.084.37 1.336-5.108.098-.379.192-.454.577-.454h.591c.253.005.328.084.267.333-.113.446-.136.464-1.935 6.228-.146.464-.197.506-.684.506h-.497c-.342 0-.431-.061-.515-.394-.202-.759-1.092-4.485-1.238-5.01zm-6.364 5.211c.068.139.208.233.37.233.114 0 .216-.046.291-.121l.295-.197c.32-.211.342-.295.169-.633-.186-.354-.296-.773-.296-1.218 0-.015 0-.03 0-.045v.002c0-.146.028-2.61-.042-3.13-.062-.87-.665-1.584-1.471-1.811l-.014-.003c-.353-.098-.758-.154-1.177-.154-.126 0-.252.005-.375.015l.016-.001c-.736.029-1.42.224-2.025.547l.025-.012c-.091.049-.159.13-.191.227l-.001.003c-.026.118-.041.254-.041.393 0 .061.003.122.008.182l-.001-.008c.028.277.122.328.384.24.24-.08.469-.182.708-.253.345-.128.743-.202 1.159-.202.323 0 .635.045.931.128l-.024-.006c.317.095.564.334.668.639l.002.007c.077.258.122.554.122.861 0 .094-.004.188-.012.28l.001-.012c0 .258-.005.258-.258.211-.43-.107-.923-.169-1.431-.169-.187 0-.373.008-.556.025l.024-.002c-.726.053-1.36.406-1.787.933l-.004.005c-.26.36-.416.811-.416 1.298 0 .197.025.387.073.569l-.003-.016c.104.682.588 1.228 1.225 1.422l.012.003c.28.1.603.158.94.158.667 0 1.282-.227 1.77-.608l-.006.005c.178-.131.338-.29.52-.446.146.234.272.454.417.656zm-.72-2.887h.005c.111 0 .201.09.201.201 0 .014-.001.027-.004.041v-.001c-.01.178.005.356-.014.534-.05.523-.377.959-.83 1.164l-.009.004c-.294.154-.641.245-1.01.245-.075 0-.149-.004-.222-.011l.009.001c-.529-.031-.946-.467-.946-1.001 0-.082.01-.162.029-.239l-.001.007c.026-.548.46-.987 1.004-1.021h.003c.21-.034.452-.053.698-.053.388 0 .766.048 1.126.138l-.032-.007zm16.346 3.051c.825-.277 1.408-1.043 1.408-1.945 0-.141-.014-.279-.041-.412l.002.013c-.107-.653-.564-1.177-1.169-1.379l-.012-.004c-.912-.286-1.659-.575-2.383-.905l.129.053c-.209-.105-.351-.315-.356-.559v-.001c-.006-.037-.009-.079-.009-.122 0-.419.318-.763.726-.805h.003c.211-.05.453-.078.702-.078.217 0 .43.022.635.063l-.02-.003c.342.066.67.197 1.003.295.131.042.277.098.366-.075.046-.097.073-.211.073-.33 0-.298-.166-.557-.411-.689l-.004-.002c-.494-.236-1.074-.373-1.686-.373-.546 0-1.066.11-1.54.308l.026-.01c-.725.288-1.228.984-1.228 1.797 0 .779.462 1.451 1.127 1.755l.012.005c.361.174.754.277 1.134.417s.759.272 1.13.426c.256.142.427.411.427.72 0 .286-.146.537-.368.684l-.003.002c-1.298.72-3.04-.113-3.243-.178-.154-.051-.248.01-.295.174-.038.089-.06.193-.06.302 0 .369.255.679.599.761l.005.001c.531.213 1.146.336 1.79.336.546 0 1.072-.089 1.563-.253l-.035.01zm-7.634 7.625c2.498-.268 4.766-1.052 6.763-2.244l-.076.042c.375-.22.726-.48 1.082-.736.342-.24.15-.862-.53-.572-2.344 1.029-5.066 1.687-7.925 1.821l-.051.002c-.3.015-.651.023-1.004.023-1.152 0-2.284-.088-3.389-.258l.123.016c-3.117-.449-5.924-1.458-8.429-2.927l.109.059c-.088-.059-.189-.107-.297-.139l-.008-.002c-.23-.051-.361.22-.113.454 3.069 2.838 7.189 4.578 11.716 4.578h.014-.001c.675-.038 1.35-.042 2.015-.117zm8.187-4.32c.694.038.909.277.736.946-.178.694-.436 1.369-.651 2.053-.042.136-.197.295-.038.413.174.122.305-.047.422-.154.455-.433.813-.962 1.044-1.555l.01-.029c.258-.564.408-1.224.408-1.919 0-.016 0-.031 0-.047v.002c-.01-.29-.084-.413-.366-.492-.224-.069-.487-.122-.757-.148l-.016-.001c-.183-.023-.394-.036-.609-.036-.836 0-1.626.197-2.327.546l.03-.014c-.155.084-.289.176-.412.28l.004-.003c-.051.042-.15.248.113.286.024.002.053.003.081.003.069 0 .137-.006.202-.018l-.007.001c.526-.075 1.134-.118 1.751-.118.134 0 .267.002.4.006h-.019z"/></svg>`
  },
  {
    name: "Flutter",
    color: "#f21158",
    svg: `<svg viewBox="0 0 32 32" class="ev-icon" version="1.1" fill ="#f21158"><path d="M18.909 14.84l-8.086 8.070 8.085 8.085h9.214l-8.073-8.083 8.073-8.073h-9.212zM18.892 1.004l-15.013 14.996 4.624 4.624 19.599-19.603h-9.194z"></path></svg>`
  },
  {
    name: "GIT",
    color: "#11f2a0",
    svg: `<svg viewBox="0 0 15 15" class="ev-icon" fill="#11f2a0"> <path d="M6.43943 0.853525C7.02522 0.267739 7.97497 0.267737 8.56075 0.853524L14.1465 6.43931C14.7323 7.0251 14.7323 7.97484 14.1465 8.56063L8.56075 14.1464C7.97497 14.7322 7.02522 14.7322 6.43943 14.1464L0.853647 8.56063C0.267861 7.97485 0.267859 7.0251 0.853646 6.43931L4.79293 2.50003L6.14619 3.85329C6.05248 4.04911 6 4.26843 6 4.5C6 5.15311 6.4174 5.70873 7 5.91465V9.08535C6.4174 9.29127 6 9.84689 6 10.5C6 11.3284 6.67157 12 7.5 12C8.32843 12 9 11.3284 9 10.5C9 9.84689 8.5826 9.29127 8 9.08535V5.91465C8.05018 5.89691 8.09914 5.87658 8.14671 5.85381L9.14618 6.85329C9.05248 7.04911 9 7.26843 9 7.5C9 8.32843 9.67157 9 10.5 9C11.3284 9 12 8.32843 12 7.5C12 6.67157 11.3284 6 10.5 6C10.2684 6 10.0491 6.05248 9.85329 6.14619L8.85382 5.14671C8.94752 4.95089 9 4.73157 9 4.5C9 3.67157 8.32843 3 7.5 3C7.26843 3 7.04911 3.05248 6.85329 3.14619L5.50003 1.79293L6.43943 0.853525Z"/></svg>`
  }
];

class EvervaultScroller {
  constructor() {
    this.container = document.getElementById("tech-scroller-container");
    if (!this.container) return;

    this.tracks = [
      document.getElementById("ev-track-1")
    ];

    // Design parameters
    this.spacing = 180; // card width (100px) + gap (80px)
    this.numCards = 28; // increased card count to fully cover wide screens and ultrawide/4K monitors
    this.totalWidth = this.numCards * this.spacing;

    // Center beam proximity parameters
    this.containerWidth = this.container.offsetWidth;
    this.rowOffsets = [0];

    // Constant speed scrolling right: completes a full loop over ~1000px in 10 seconds
    this.rowSpeed = 1000 / (10 * 60);

    this.cards = [];
    this.bubbles = [];
    this.initTracks();
    this.initParticles();
    this.startLoop();

    // Listen to resize
    window.addEventListener("resize", () => {
      if (this.container) {
        this.containerWidth = this.container.offsetWidth;
      }
    });
  }

  initTracks() {
    const track = this.tracks[0];
    if (!track) return;
    track.innerHTML = "";

    // Set performance triggers directly on track style
    track.style.willChange = "transform";

    for (let i = 0; i < this.numCards; i++) {
      const tech = evTechData[i % evTechData.length];

      const cardEl = document.createElement("div");
      cardEl.className = "ev-card";
      cardEl.style.background = "transparent";
      cardEl.style.border = "none";
      cardEl.style.boxShadow = "none";

      const iconContainer = document.createElement("div");
      iconContainer.className = "ev-icon-container flex items-center justify-center";
      iconContainer.style.width = "100%";
      iconContainer.style.height = "100%";
      iconContainer.innerHTML = tech.svg;

      const binaryContainer = document.createElement("div");
      binaryContainer.className = "ev-binary";
      binaryContainer.style.opacity = "0";

      cardEl.appendChild(iconContainer);
      cardEl.appendChild(binaryContainer);
      track.appendChild(cardEl);

      const cardObj = {
        element: cardEl,
        iconContainer: iconContainer,
        binaryContainer: binaryContainer,
        baseX: i * this.spacing,

        // Hover state
        isHovered: false,

        // Matrix update timers
        lastBinaryUpdate: 0
      };

      // Interactive hover scale boosts
      cardEl.addEventListener("mouseenter", () => {
        cardObj.isHovered = true;
      });
      cardEl.addEventListener("mouseleave", () => {
        cardObj.isHovered = false;
      });

      this.cards.push(cardObj);
    }
  }

  initParticles() {
    const container = document.getElementById("ev-particles-container");
    if (!container) return;
    container.innerHTML = "";

    this.particles = [];
    const numParticles = 300;

    for (let i = 0; i < numParticles; i++) {
      const pEl = document.createElement("div");
      pEl.className = "absolute rounded-full pointer-events-none";
      pEl.style.backgroundColor = "#7c3aed";

      const size = 1.2 + Math.random() * 2.5;
      pEl.style.width = `${size}px`;
      pEl.style.height = `${size}px`;

      const pObj = {
        element: pEl,
        x: Math.random() * 100, // percentage
        y: Math.random() * 100, // percentage
        speed: 0.08 + Math.random() * 0.22,
        opacity: 0.05 + Math.random() * 0.45
      };

      pEl.style.left = `${pObj.x}%`;
      pEl.style.top = `${pObj.y}%`;
      pEl.style.opacity = pObj.opacity;
      // Ambient blur
      pEl.style.filter = `blur(${Math.random() * 1.5}px)`;

      container.appendChild(pEl);
      this.particles.push(pObj);
    }
  }

  spawnBubble(startX) {
    const bubbleEl = document.createElement("div");
    bubbleEl.className = "absolute rounded-full pointer-events-none z-30";
    bubbleEl.style.left = "0";
    bubbleEl.style.top = "0";

    const size = 6 + Math.random() * 7;
    bubbleEl.style.width = `${size}px`;
    bubbleEl.style.height = `${size}px`;
    bubbleEl.style.border = "1px solid rgba(192, 132, 252, 0.7)";
    bubbleEl.style.background = "radial-gradient(circle, rgba(167, 139, 250, 0.35) 0%, transparent 85%)";
    bubbleEl.style.boxShadow = "0 0 10px rgba(167, 139, 250, 0.5)";

    // Spawn centered around the card vertical position (110px)
    const startY = 110 + (Math.random() - 0.5) * 80;

    const bubbleObj = {
      element: bubbleEl,
      x: startX,
      y: startY,
      vx: 1.2 + Math.random() * 1.8,         // positive X speed to flow towards the right side
      vy: (Math.random() - 0.5) * 1.2,       // small vertical dispersion drift
      scale: 0.2,
      targetScale: 0.8 + Math.random() * 0.8,
      opacity: 1.0,
      decay: 0.012 + Math.random() * 0.008   // standard decay rate
    };

    bubbleEl.style.transform = `translate3d(${bubbleObj.x}px, ${bubbleObj.y}px, 0px) scale(${bubbleObj.scale})`;
    bubbleEl.style.opacity = bubbleObj.opacity;

    this.container.appendChild(bubbleEl);
    this.bubbles.push(bubbleObj);
  }

  startLoop() {
    // Generate randomized matrix block (5 lines of 6 binary bits)
    const generateBinaryBlock = () => {
      let str = "";
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 6; c++) {
          str += Math.random() > 0.5 ? "1" : "0";
        }
        if (r < 4) str += "\n";
      }
      return str;
    };

    const tick = () => {
      const t = Date.now();

      // 1. Move the track offsets continuously
      this.rowOffsets[0] += this.rowSpeed;

      // 2. Loop through all cards and execute matrix logic
      this.cards.forEach(card => {
        // Compute wrapped modular position relative to track length
        let x = ((card.baseX + this.rowOffsets[0]) % this.totalWidth + this.totalWidth) % this.totalWidth;

        // Visual draw position (shifted to support overflow left and right)
        let drawX = x - 260;

        // Proximity calculation relative to center beam
        let cardCenterX = drawX + 50; // center coordinate of the card (half of 100px)
        let containerCenterX = this.containerWidth / 2;
        let distanceToCenter = Math.abs(cardCenterX - containerCenterX);

        // Active encryption beam range (52px on either side, corresponding to card half-width of 50px + beam half-width of 2px)
        const activeRange = 52;
        let progress = 0;
        if (distanceToCenter < activeRange) {
          progress = 1 - (distanceToCenter / activeRange);
        }

        // Encryption progress (persistent after passing the center beam)
        let encryptionProgress = 0;
        if (cardCenterX >= containerCenterX) {
          encryptionProgress = 1;
        } else if (distanceToCenter < activeRange) {
          encryptionProgress = 1 - (distanceToCenter / activeRange);
        } else {
          encryptionProgress = 0;
        }

        // Smooth step transition logic for premium feel
        let smoothProgress = progress * progress * (3 - 2 * progress);
        let smoothEncryptionProgress = encryptionProgress * encryptionProgress * (3 - 2 * encryptionProgress);

        // Update binary characters every 50ms while inside active zone
        if (encryptionProgress > 0 && t - card.lastBinaryUpdate > 50) {
          card.binaryContainer.textContent = generateBinaryBlock();
          card.lastBinaryUpdate = t;
        }

        // Cross-fade SVG vs Binary based on encryption progress
        card.iconContainer.style.opacity = (1 - smoothEncryptionProgress).toFixed(3);

        // High frequency encryption flicker within the core beam area
        let flicker = 1.0;
        if (progress > 0.65) {
          flicker = 0.75 + Math.random() * 0.25;
        }
        card.binaryContainer.style.opacity = (smoothEncryptionProgress * flicker).toFixed(3);

        // Scale and Z-depth adjustments based on distance from center
        let scaleVal = 1.0 + progress * 0.16;
        let depthZ = progress * 40;

        // Custom Hover overlay boost
        if (card.isHovered) {
          scaleVal = 1.25;
          depthZ = 60;
        }

        // GPU accelerated 3D transform positioning
        card.element.style.transform = `translate3d(${drawX}px, 0px, ${depthZ}px) scale(${scaleVal})`;

        // Glow effects (bloom, purple glow) only near the beam
        if (progress > 0) {
          let blurVal = progress * 1.5;
          let dropShadowAlpha = progress * 0.85;
          let dropShadowBlur = progress * 16;

          // Apply blur to the card element
          card.element.style.filter = `blur(${blurVal}px)`;

          // Apply drop-shadow filters on contents to create path-aligned bloom glow
          card.iconContainer.style.filter = `drop-shadow(0 0 ${dropShadowBlur}px rgba(167, 139, 250, ${dropShadowAlpha}))`;
          card.binaryContainer.style.filter = `drop-shadow(0 0 ${dropShadowBlur}px rgba(192, 132, 252, ${dropShadowAlpha}))`;
        } else {
          card.element.style.filter = "none";
          card.iconContainer.style.filter = "none";
          card.binaryContainer.style.filter = "none";
        }

        // Emit purple bubbles when card overlaps the center beam (highly dense spawning)
        if (progress > 0) {
          const numToSpawn = Math.random() < 0.5 ? 2 : 1;
          for (let i = 0; i < numToSpawn; i++) {
            this.spawnBubble(containerCenterX);
          }
        }
      });

      // 3. Drifting particles animation
      if (this.particles) {
        this.particles.forEach(p => {
          p.y -= p.speed;
          if (p.y < -5) {
            p.y = 105;
            p.x = Math.random() * 100;
            p.element.style.left = `${p.x}%`;
          }
          p.element.style.top = `${p.y}%`;
        });
      }

      // 4. Update and render active bubbles
      if (this.bubbles) {
        for (let i = this.bubbles.length - 1; i >= 0; i--) {
          const b = this.bubbles[i];
          b.x += b.vx;
          b.y += b.vy;
          b.scale += (b.targetScale - b.scale) * 0.08;
          b.opacity -= b.decay;

          if (b.opacity <= 0) {
            b.element.remove();
            this.bubbles.splice(i, 1);
          } else {
            b.element.style.transform = `translate3d(${b.x}px, ${b.y}px, 0px) scale(${b.scale})`;
            b.element.style.opacity = b.opacity.toFixed(3);
          }
        }
      }

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }
}

// Initialize Evervault scroller on load
window.addEventListener("DOMContentLoaded", () => {
  new EvervaultScroller();
});

// ================= CINEMATIC EXPERIENCE ENGINE =================
let isExperienceActive = false;
let experienceAnimFrameId = null;
let virtualScrollY = 0;

// Listen to wheel event and hijack it when experience section is active (DESKTOP ONLY)
window.addEventListener("wheel", (e) => {
  if (isExperienceActive && !isMobileUser() && window.innerWidth >= 768) {
    e.preventDefault();
    const scrollSpeed = 0.85; // smooth scrolling
    const numSlides = document.querySelectorAll('.experience-content').length;
    const maxScroll = Math.max(0, (numSlides - 1) * window.innerHeight);
    virtualScrollY = Math.max(0, Math.min(maxScroll, virtualScrollY + e.deltaY * scrollSpeed));
  }
}, { passive: false });

function initExperienceEngine() {
  const experienceSection = document.getElementById("experience-section");
  if (!experienceSection) return;

  const experienceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isExperienceActive = true;
        virtualScrollY = 0; // Reset scroll position on enter
        if (!isMobileUser() && window.innerWidth >= 768) {
          document.body.style.overflow = "hidden"; // Hide body scrollbars on desktop
          const footer = document.getElementById("footer");
          if (footer) footer.classList.add("fixed-footer");
        }
        setTimeout(alignTrackLine, 50); // Ensure layout bounds are ready
        startExperienceLoop();
      } else {
        isExperienceActive = false;
        document.body.style.overflow = ""; // Restore scrollbar
        const footer = document.getElementById("footer");
        if (footer) footer.classList.remove("fixed-footer");
        stopExperienceLoop();
      }
    });
  }, { threshold: 0.01 });

  experienceObserver.observe(experienceSection);
}

function startExperienceLoop() {
  if (!experienceAnimFrameId) {
    experienceAnimFrameId = requestAnimationFrame(updateExperienceFrame);
  }
}

function stopExperienceLoop() {
  if (experienceAnimFrameId) {
    cancelAnimationFrame(experienceAnimFrameId);
    experienceAnimFrameId = null;
  }
}

function experienceInterpolate(value, inMin, inMax, outMin, outMax) {
  const clamped = Math.max(inMin, Math.min(inMax, value));
  return outMin + ((clamped - inMin) / (inMax - inMin)) * (outMax - outMin);
}

function updateExperienceFrame() {
  if (!isExperienceActive) return;

  const experienceSection = document.getElementById("experience-section");
  if (!experienceSection) return;

  const rect = experienceSection.getBoundingClientRect();

  let scrollOffset = 0;
  let totalHeight = 0;
  const numSlides = document.querySelectorAll('.experience-content').length;
  if (!isMobileUser() && window.innerWidth >= 768) {
    scrollOffset = virtualScrollY;
    totalHeight = Math.max(window.innerHeight, (numSlides - 1) * window.innerHeight);
  } else {
    scrollOffset = -rect.top;
    totalHeight = rect.height - window.innerHeight;
  }

  // Calculate total section progress (0 to 1)
  const totalProgress = totalHeight > 0 ? Math.max(0, Math.min(1, scrollOffset / totalHeight)) : 0;

  // Render tracker node on desktop/tablet
  const trackerNode = document.getElementById("experience-tracker-node");
  const trackLine = document.getElementById("experience-scroll-track");
  if (trackerNode && trackLine && !isMobileUser() && window.innerWidth >= 768) {
    const trackHeight = trackLine.getBoundingClientRect().height;
    // Map total scroll progress (0 to 1) to the track line's height, subtracting the circle height (32px) to keep it within bounds
    const maxTravel = Math.max(0, trackHeight - 32);
    const yPos = totalProgress * maxTravel;
    trackerNode.style.transform = `translate3d(-50%, ${yPos}px, 0)`;
  }

  // Handle Desktop sticky scroll animations
  if (!isMobileUser() && window.innerWidth >= 768) {
    for (let i = 0; i < numSlides; i++) {
      const slideContent = document.querySelector(`.experience-content[data-index="${i}"]`);
      const slideMedia = document.querySelector(`.experience-media[data-index="${i}"]`);
      if (!slideContent || !slideMedia) continue;

      const slideCenter = i * window.innerHeight;
      const slideDist = scrollOffset - slideCenter;
      const localProgress = slideDist / window.innerHeight;

      // Clean check to hide out of bound slides
      if (localProgress < -1.1 || localProgress > 1.1) {
        slideContent.style.opacity = 0;
        slideContent.style.pointerEvents = "none";
        slideMedia.style.opacity = 0;
        slideMedia.style.pointerEvents = "none";
        continue;
      }

      // Pointer event boundaries
      slideContent.style.pointerEvents = (localProgress > -0.5 && localProgress < 0.5) ? "auto" : "none";
      slideMedia.style.pointerEvents = (localProgress > -0.5 && localProgress < 0.5) ? "auto" : "none";

      // --- Media Animations ---
      let mediaOpacity = 0;
      let mediaScale = 1;
      let mediaY = 0;
      let logoY = 0;
      let imgY = 0;
      let vidY = 0;

      if (localProgress < 0) { // Entrance
        mediaOpacity = experienceInterpolate(localProgress, -1.0, -0.2, 0, 1);
        mediaScale = experienceInterpolate(localProgress, -1.0, 0, 0.85, 1);
        mediaY = experienceInterpolate(localProgress, -1.0, 0, 80, 0);
        // Parallax offsets
        logoY = experienceInterpolate(localProgress, -1.0, 0, 40, 0);
        imgY = experienceInterpolate(localProgress, -1.0, 0, 20, 0);
        vidY = experienceInterpolate(localProgress, -1.0, 0, 10, 0);
      } else { // Exit
        mediaOpacity = experienceInterpolate(localProgress, 0.2, 1.0, 1, 0);
        mediaScale = experienceInterpolate(localProgress, 0, 1.0, 1, 1.08);
        mediaY = experienceInterpolate(localProgress, 0, 1.0, 0, -80);
        // Parallax offsets
        logoY = experienceInterpolate(localProgress, 0, 1.0, 0, -40);
        imgY = experienceInterpolate(localProgress, 0, 1.0, 0, -20);
        vidY = experienceInterpolate(localProgress, 0, 1.0, 0, -10);
      }

      slideMedia.style.opacity = mediaOpacity.toFixed(3);
      slideMedia.style.transform = `translate3d(0, ${mediaY.toFixed(1)}px, 0) scale(${mediaScale.toFixed(3)})`;

      // Apply parallax shifts to child elements
      const logoEl = slideMedia.children[0];
      const imgEl = slideMedia.children[1];
      const vidEl = slideMedia.children[2];

      if (logoEl) logoEl.style.transform = `translate3d(0, ${logoY.toFixed(1)}px, 0)`;
      if (imgEl) imgEl.style.transform = `translate3d(0, ${imgY.toFixed(1)}px, 0)`;
      if (vidEl) vidEl.style.transform = `translate3d(0, ${vidY.toFixed(1)}px, 0)`;

      // --- Stagger elements inside the text slide ---
      const animEls = slideContent.querySelectorAll(".experience-anim-el");
      animEls.forEach((el, index) => {
        const staggerDelay = index * 0.07;

        const entStart = -1.0 + staggerDelay;
        const entEnd = -0.3 + staggerDelay;

        const exStart = 0.2 + staggerDelay;
        const exEnd = 0.9 + staggerDelay;

        let opacity = 0;
        let y = 0;
        let blurVal = 0;

        if (localProgress < 0) { // Entrance
          opacity = experienceInterpolate(localProgress, entStart, entEnd, 0, 1);
          y = experienceInterpolate(localProgress, entStart, entEnd, 45, 0);
          blurVal = experienceInterpolate(localProgress, entStart, entEnd, 8, 0);
        } else { // Exit
          opacity = experienceInterpolate(localProgress, exStart, exEnd, 1, 0);
          y = experienceInterpolate(localProgress, exStart, exEnd, 0, -45);
          blurVal = experienceInterpolate(localProgress, exStart, exEnd, 0, 8);
        }

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        el.style.filter = blurVal > 0.1 ? `blur(${blurVal.toFixed(1)}px)` : "none";
      });

      // Overall content slide opacity
      slideContent.style.opacity = localProgress < 0
        ? experienceInterpolate(localProgress, -1.0, -0.85, 0, 1).toFixed(3)
        : experienceInterpolate(localProgress, 0.85, 1.0, 1, 0).toFixed(3);
    }
  }
  // else {
  //   // Mobile scroll animation logic
  //   const cards = document.querySelectorAll(".mobile-experience-card");
  //   cards.forEach((card) => {
  //     const cardRect = card.getBoundingClientRect()});

  // } 
  else {
    // Mobile View: Scroll-triggered reveal observer controls card entrance
    const mobileCards = document.querySelectorAll(".mobile-experience-card");
    mobileCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        card.classList.add("mobile-card-visible");
      }
    });
  }

  // Loop again
  experienceAnimFrameId = requestAnimationFrame(updateExperienceFrame);
}

function initMobileExperienceObserver() {
  const mobileCards = document.querySelectorAll(".mobile-experience-card");
  if (!mobileCards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("mobile-card-visible");
      }
    });
  }, { threshold: 0.1 });

  mobileCards.forEach(card => observer.observe(card));
}

function playInternshipVideo(container, videoId) {
  if (!container || !videoId) return;
  const host = window.location.hostname;
  const isLocalIpOrFile = window.location.protocol === "file:" || host === "127.0.0.1" || host === "0.0.0.0";

  // YouTube embed rejects raw IP origins (e.g. 127.0.0.1) and file:// with "This video is unavailable".
  if (isLocalIpOrFile) {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank", "noopener,noreferrer");
    return;
  }

  const iframe = document.createElement("iframe");
  iframe.className = "w-full h-full relative z-10 border-0";
  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  iframe.title = "YouTube video player";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allowFullscreen = true;

  container.innerHTML = "";
  container.appendChild(iframe);
}

window.addEventListener("DOMContentLoaded", () => {
  initExperienceEngine();
  initMobileExperienceObserver();
});
