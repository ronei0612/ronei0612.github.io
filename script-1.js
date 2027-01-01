/* =========================================================
   CONFIGURAÇÃO FÁCIL DE EDITAR
   ========================================================= */
const CONFIG = {
  email: "ronei0612@gmail.com",
  // Quando os PDFs ATS finais estiverem prontos, atualize os links abaixo:
  resumeUrl: {
    pt: "https://drive.google.com/file/d/1cc8Gv8R4YquhvCYCVejLDkEPmab-4d6m/view",
    en: "https://drive.google.com/file/d/1cc8Gv8R4YquhvCYCVejLDkEPmab-4d6m/view", // <-- TODO: substituir pelo link do Resume ATS em inglês
  },
};

/* =========================================================
   TEXTOS BILÍNGUES (PT-BR / EN)
   ========================================================= */
const TRANSLATIONS = {
  pt: {
    "meta.title": "Ronei Costa Soares — Software Engineer",
    "meta.description": "Ronei Costa Soares — Engenheiro de Software focado em .NET 8, C#, Microsserviços, Azure e IA.",

    "nav.menu": "Menu",
    "nav.close": "Fechar",
    "nav.skills": "Competências",
    "nav.certifications": "Certificações",
    "nav.education": "Formação",

    "menu.resumeLabel": "Currículo —",
    "menu.locationLabel": "Localização —",

    "hero.kicker": "Borda da Mata, BR · UTC-3",
    "hero.role": "Software Engineer · .NET & Cloud",
    "hero.summary": "Engenheiro de software focado em back-end, microsserviços, mensageria e cloud.",
    "hero.personalNote": "Fora do código, também sou músico.",
    "hero.resume": "Currículo",
    "hero.photoAlt": "Retrato de Ronei Costa Soares",

    "skills.title": "Competências",
    "skills.subtitle": "Stack técnica, habilidades interpessoais e princípios de engenharia.",
    "skills.hard.title": "Hard Skills",
    "skills.hard.backend": "Back-end & APIs",
    "skills.hard.cloud": "Cloud, DevOps & Mensageria",
    "skills.hard.data": "Bancos de Dados",
    "skills.hard.frontend": "Front-end & Scripting",
    "skills.soft.title": "Soft Skills",
    "skills.principles.title": "Principles",

    "cert.title": "Certificações",
    "cert.subtitle": "Credenciais oficiais com código e link direto de verificação.",
    "cert.verify": "Verificar",
    "cert.number": "Nº",
    "cert.anthropic.date": "Dez 2026 — 2027",
    "cert.az900.date": "Abr 2025",

    "edu.title": "Formação & Cursos",
    "edu.subtitle": "Base acadêmica e cursos complementares em tecnologia.",
    "edu.code": "Código",
    "edu.diploma": "Diploma digital",
    "edu.certificate": "Certificado",
    "edu.unip.title": "Análise e Desenvolvimento de Sistemas",
    "edu.people.title": "Programação em C#",
    "edu.monitor.title": "Técnico em Informática",
    "edu.bradesco.title": "CSS, HTML e Fundamentos de Rede",

    "modal.title": "Enviar e-mail",
    "modal.gmail": "Abrir no Gmail",
    "modal.outlook": "Abrir no Outlook",
    "modal.defaultMail": "Aplicativo de e-mail padrão",
    "modal.copyEmail": "Copiar endereço de e-mail",

    "common.copy": "Copiar",
    "common.location": "Borda da Mata, MG · Brasil (UTC-3)",
    "toast.copiedId": "Código copiado!",
    "toast.copiedEmail": "E-mail copiado!",
  },

  en: {
    "meta.title": "Ronei Costa Soares — Software Engineer",
    "meta.description": "Ronei Costa Soares — Software Engineer focused on .NET 8, C#, Microservices, Azure, and AI.",

    "nav.menu": "Menu",
    "nav.close": "Close",
    "nav.skills": "Skills",
    "nav.certifications": "Certifications",
    "nav.education": "Education",

    "menu.resumeLabel": "Resume —",
    "menu.locationLabel": "Location —",

    "hero.kicker": "Borda da Mata, BR · UTC-3",
    "hero.role": "Software Engineer · .NET & Cloud",
    "hero.summary": "Software engineer focused on back-end, microservices, messaging and cloud.",
    "hero.personalNote": "Outside of code, I'm also a musician.",
    "hero.resume": "Resume",
    "hero.photoAlt": "Portrait of Ronei Costa Soares",

    "skills.title": "Skills",
    "skills.subtitle": "Technical stack, interpersonal strengths, and engineering principles.",
    "skills.hard.title": "Hard Skills",
    "skills.hard.backend": "Back-end & APIs",
    "skills.hard.cloud": "Cloud, DevOps & Messaging",
    "skills.hard.data": "Databases",
    "skills.hard.frontend": "Front-end & Scripting",
    "skills.soft.title": "Soft Skills",
    "skills.principles.title": "Principles",

    "cert.title": "Certifications",
    "cert.subtitle": "Official credentials with verification IDs and direct links.",
    "cert.verify": "Verify",
    "cert.number": "No.",
    "cert.anthropic.date": "Dec 2026 — 2027",
    "cert.az900.date": "Apr 2025",

    "edu.title": "Education & Courses",
    "edu.subtitle": "Academic background and complementary technology courses.",
    "edu.code": "Code",
    "edu.diploma": "Digital diploma",
    "edu.certificate": "Certificate",
    "edu.unip.title": "Systems Analysis and Development (Associate Degree)",
    "edu.people.title": "C# Programming",
    "edu.monitor.title": "IT Technical Diploma",
    "edu.bradesco.title": "CSS, HTML & Networking Fundamentals",

    "modal.title": "Send an email",
    "modal.gmail": "Open in Gmail",
    "modal.outlook": "Open in Outlook",
    "modal.defaultMail": "Default email app",
    "modal.copyEmail": "Copy email address",

    "common.copy": "Copy",
    "common.location": "Borda da Mata, MG · Brazil (UTC-3)",
    "toast.copiedId": "Credential ID copied!",
    "toast.copiedEmail": "Email copied!",
  },
};

const LIST_TRANSLATIONS = {
  pt: {
    "skills.soft.items": [
      "Proatividade & Iniciativa",
      "Comunicação & Colaboração",
      "Adaptabilidade & Resiliência",
      "Criatividade na solução de problemas",
      "Liderança & Confiabilidade",
      "Comprometimento com qualidade",
      "Cultura de feedback",
      "Autodisciplina & Evolução contínua",
    ],
    "skills.principles.items": [
      "Clean Code & SOLID",
      "Clean Architecture",
      "Arquitetura Hexagonal",
      "Microsserviços",
      "Arquitetura Orientada a Eventos",
      "Design Patterns",
      "Entrega contínua (CI/CD)",
      "Metodologias Ágeis (Scrum / Kanban)",
      "Engenharia assistida por IA (Claude)",
    ],
  },
  en: {
    "skills.soft.items": [
      "Proactivity & Ownership",
      "Communication & Collaboration",
      "Adaptability & Resilience",
      "Creative problem solving",
      "Leadership & Reliability",
      "Commitment to quality",
      "Feedback culture",
      "Self-discipline & Continuous learning",
    ],
    "skills.principles.items": [
      "Clean Code & SOLID",
      "Clean Architecture",
      "Hexagonal Architecture",
      "Microservices",
      "Event-Driven Architecture",
      "Design Patterns",
      "Continuous Delivery (CI/CD)",
      "Agile Methodologies (Scrum / Kanban)",
      "AI-Assisted Engineering (Claude)",
    ],
  },
};

/* =========================================================
   IDIOMA: ?lang= > localStorage > navigator.languages
   ========================================================= */
let currentLang = "pt";

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang")?.toLowerCase();
  if (urlLang === "pt" || urlLang === "en") return urlLang;

  const saved = localStorage.getItem("ronei_lang");
  if (saved === "pt" || saved === "en") return saved;

  const langs = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || "en"];

  return langs.some((l) => l.toLowerCase().startsWith("pt")) ? "pt" : "en";
}

function applyLang(lang, persist = true) {
  currentLang = lang;
  const dict = TRANSLATIONS[lang];
  const lists = LIST_TRANSLATIONS[lang];

  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.title = dict["meta.title"];

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict["meta.description"]);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.dataset.i18nAlt;
    if (dict[key]) el.setAttribute("alt", dict[key]);
  });

  document.querySelectorAll("[data-i18n-list]").forEach((listEl) => {
    const items = lists[listEl.dataset.i18nList];
    if (!items) return;
    listEl.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
  });

  document.querySelectorAll(".js-resume-link").forEach((link) => {
    link.href = CONFIG.resumeUrl[lang];
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  if (persist) {
    localStorage.setItem("ronei_lang", lang);
  }
}

/* =========================================================
   MENU OVERLAY
   ========================================================= */
function setupMenuOverlay() {
  const openBtn = document.getElementById("menuOpen");
  const closeBtn = document.getElementById("menuClose");
  const overlay = document.getElementById("menuOverlay");
  if (!openBtn || !closeBtn || !overlay) return;

  const openMenu = () => {
    overlay.hidden = false;
    overlay.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => overlay.classList.add("open"));
  };

  const closeMenu = () => {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
    setTimeout(() => {
      if (!overlay.classList.contains("open")) overlay.hidden = true;
    }, 280);
  };

  openBtn.addEventListener("click", openMenu);
  closeBtn.addEventListener("click", closeMenu);

  overlay.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("open")) {
      closeMenu();
    }
  });
}

/* =========================================================
   TOAST & CÓPIA
   ========================================================= */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

async function copyText(text, type = "id") {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const tmp = document.createElement("textarea");
    tmp.value = text;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    tmp.remove();
  }
  const key = type === "email" ? "toast.copiedEmail" : "toast.copiedId";
  showToast(TRANSLATIONS[currentLang][key]);
}

/* =========================================================
   INIT
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  applyLang(detectInitialLang(), false);
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang, true));
  });

  setupMenuOverlay();

  const dialog = document.getElementById("emailDialog");
  const closeDialog = document.getElementById("closeDialog");
  document.querySelectorAll("[data-open-email]").forEach((btn) => {
    btn.addEventListener("click", () => dialog?.showModal());
  });
  closeDialog?.addEventListener("click", () => dialog?.close());
  dialog?.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.dataset.copy, btn.dataset.copyType || "id");
    });
  });

  // Reveal suave ao rolar
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
});