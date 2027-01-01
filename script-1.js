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
    "meta.description": "Ronei Costa Soares — Software Engineer · .NET, Cloud, Microservices & AI.",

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
    "hero.resume": "Currículo",
    "hero.photoAlt": "Retrato de Ronei Costa Soares",

    "skills.title": "Competências",
    "skills.hard.title": "Hard Skills",
    "skills.hard.backend": "Back-end & APIs",
    "skills.hard.cloud": "Cloud, DevOps & Mensageria",
    "skills.hard.data": "Bancos de Dados",
    "skills.hard.frontend": "Front-end & Scripting",
    "skills.soft.title": "Soft Skills",
    "skills.principles.title": "Principles",

    "cert.title": "Certificações",
    "cert.anthropic.date": "Dez 2026 — 2027",
    "cert.az900.date": "Abr 2025",

    "edu.title": "Formação & Cursos",
    "edu.unip.title": "Análise e Desenvolvimento de Sistemas",
    "edu.people.title": "Programação em C#",
    "edu.monitor.title": "Técnico em Informática",
    "edu.bradesco.title": "CSS, HTML e Fundamentos de Rede",

    "modal.title": "Enviar e-mail",
    "modal.gmail": "Abrir no Gmail",
    "modal.outlook": "Abrir no Outlook",
    "modal.defaultMail": "Aplicativo de e-mail padrão",
    "modal.copyEmail": "Copiar endereço de e-mail",

    "common.location": "Borda da Mata, MG · Brasil (UTC-3)",
    "toast.copiedEmail": "E-mail copiado!",
  },

  en: {
    "meta.title": "Ronei Costa Soares — Software Engineer",
    "meta.description": "Ronei Costa Soares — Software Engineer · .NET, Cloud, Microservices & AI.",

    "nav.menu": "Menu",
    "nav.close": "Close",
    "nav.skills": "Skills",
    "nav.certifications": "Certifications",
    "nav.education": "Education",

    "menu.resumeLabel": "Resume —",
    "menu.locationLabel": "Location —",

    "hero.kicker": "Borda da Mata, BR · UTC-3",
    "hero.role": "Software Engineer · .NET & Cloud",
    "hero.summary": "Software engineer focused on back-end, microservices, messaging, and cloud.",
    "hero.resume": "Resume",
    "hero.photoAlt": "Portrait of Ronei Costa Soares",

    "skills.title": "Skills",
    "skills.hard.title": "Hard Skills",
    "skills.hard.backend": "Back-end & APIs",
    "skills.hard.cloud": "Cloud, DevOps & Messaging",
    "skills.hard.data": "Databases",
    "skills.hard.frontend": "Front-end & Scripting",
    "skills.soft.title": "Soft Skills",
    "skills.principles.title": "Principles",

    "cert.title": "Certifications",
    "cert.anthropic.date": "Dec 2026 — 2027",
    "cert.az900.date": "Apr 2025",

    "edu.title": "Education & Courses",
    "edu.unip.title": "Systems Analysis and Development (Associate Degree)",
    "edu.people.title": "C# Programming",
    "edu.monitor.title": "IT Technical Diploma",
    "edu.bradesco.title": "CSS, HTML & Networking Fundamentals",

    "modal.title": "Send an email",
    "modal.gmail": "Open in Gmail",
    "modal.outlook": "Open in Outlook",
    "modal.defaultMail": "Default email app",
    "modal.copyEmail": "Copy email address",

    "common.location": "Borda da Mata, MG · Brazil (UTC-3)",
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
   ROLE DO HERO: DIGITAÇÃO COM "|" SÓ ENQUANTO DIGITA
   + PONTO AZUL EM ".NET" (SÓ NO HERO)
   ========================================================= */
let roleTypingTimer = null;

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatHeroRole(str) {
  return escapeHtml(str).replace(".NET", `<span class="dot">.</span>NET`);
}

function typeHeroRole(text, startDelay = 260) {
  const roleWrap = document.getElementById("heroRole");
  const roleEl = document.getElementById("roleText");
  if (!roleWrap || !roleEl) return;

  clearTimeout(roleTypingTimer);
  roleEl.textContent = "";
  roleWrap.classList.add("is-typing");

  let i = 0;
  const step = () => {
    i += 1;
    roleEl.innerHTML = formatHeroRole(text.slice(0, i));
    if (i < text.length) {
      roleTypingTimer = setTimeout(step, 44);
    } else {
      roleWrap.classList.remove("is-typing");
    }
  };

  roleTypingTimer = setTimeout(step, startDelay);
}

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

function applyLang(lang, persist = true, animateRole = false) {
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

  // Role do Hero (com ponto azul no .NET)
  if (animateRole) {
    typeHeroRole(dict["hero.role"], persist ? 60 : 260);
  } else {
    const roleEl = document.getElementById("roleText");
    if (roleEl) roleEl.innerHTML = formatHeroRole(dict["hero.role"]);
  }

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

async function copyText(text) {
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
  showToast(TRANSLATIONS[currentLang]["toast.copiedEmail"]);
}

/* =========================================================
   INIT
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  applyLang(detectInitialLang(), false, true);
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang, true, true));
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
    btn.addEventListener("click", () => copyText(btn.dataset.copy));
  });

  // 1. Progresso de scroll no topo (cresce ao descer, diminui ao subir)
  const updateProgress = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / max));
    document.documentElement.style.setProperty("--progress", p.toFixed(4));
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();

  // 2. Parallax + Mouse drift (2.5D) no Hero
  const hero = document.getElementById("hero");
  const heroDisplay = document.getElementById("heroDisplay");
  const displayDrift = document.getElementById("displayDrift");
  const heroCopy = document.getElementById("heroCopy");
  const heroPortrait = document.getElementById("heroPortrait");
  const portraitDrift = document.getElementById("portraitDrift");

  if (hero && heroDisplay && heroCopy && heroPortrait) {
    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      const r = hero.getBoundingClientRect();
      const h = Math.max(r.height, 1);
      const hp = Math.min(1, Math.max(0, -r.top / h));
      const factor = window.innerWidth <= 820 ? 0.45 : 1;

      heroDisplay.style.transform = `translate3d(${(hp * 58 * factor).toFixed(2)}px, ${(hp * 16 * factor).toFixed(2)}px, 0)`;
      heroDisplay.style.opacity = (1 - hp * (window.innerWidth <= 820 ? 0.35 : 0.6)).toFixed(3);
      heroCopy.style.transform = `translate3d(0, ${(hp * 24 * factor).toFixed(2)}px, 0)`;
      heroPortrait.style.transform = `translate3d(0, ${(hp * 42 * factor).toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateParallax();

    if (displayDrift && portraitDrift) {
      hero.addEventListener(
        "pointermove",
        (e) => {
          const r = hero.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          displayDrift.style.transform = `translate3d(${(nx * -28).toFixed(1)}px, ${(ny * -14).toFixed(1)}px, 0)`;
          portraitDrift.style.transform = `translate3d(${(nx * 18).toFixed(1)}px, ${(ny * 12).toFixed(1)}px, 0)`;
        },
        { passive: true }
      );

      hero.addEventListener("pointerleave", () => {
        displayDrift.style.transform = "";
        portraitDrift.style.transform = "";
      });
    }
  }

  // 3. Botão Currículo Magnético
  const heroResumeBtn = document.getElementById("heroResumeBtn");
  if (heroResumeBtn) {
    heroResumeBtn.addEventListener("pointermove", (e) => {
      const r = heroResumeBtn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
      heroResumeBtn.style.setProperty("--tx", `${dx.toFixed(1)}px`);
      heroResumeBtn.style.setProperty("--ty", `${dy.toFixed(1)}px`);
    });

    heroResumeBtn.addEventListener("pointerleave", () => {
      heroResumeBtn.style.setProperty("--tx", "0px");
      heroResumeBtn.style.setProperty("--ty", "0px");
    });
  }

  // 4. Posição do cursor para "Borda viva" (Competências) e "Holofote" (Linhas)
  document.querySelectorAll("[data-cursor]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // 5. Reveal suave ao rolar (Fade-up + Blur + Cortina + Linhas)
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add("visible");
            const rawD = getComputedStyle(el).getPropertyValue("--d").trim();
            const delay = rawD.endsWith("ms") ? parseFloat(rawD) : 0;
            setTimeout(() => el.classList.add("reveal-done"), delay + 720);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.05 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible", "reveal-done"));
  }
});