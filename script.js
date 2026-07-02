/* ==========================================================================
   DR. CREATUR — script.js
   Nessun backend, nessun database: tutto client-side.
   Per aggiungere/modificare un evento basta editare l'array EVENTS qui sotto.
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;

  /* --------------------------------------------------------------------
     0. FEATURE DETECTION — Scroll-Driven Animations native
     Se il browser supporta animation-timeline, lasciamo fare a CSS puro
     (vedi @supports in style.css). Altrimenti usiamo i fallback JS sotto.
     -------------------------------------------------------------------- */
  const supportsScrollDriven =
    typeof CSS !== "undefined" && CSS.supports && CSS.supports("animation-timeline: scroll()");

  if (supportsScrollDriven) root.classList.add("sda");

  /* --------------------------------------------------------------------
     1. HEADER dinamico — trasparente sull'hero, pieno dopo
     -------------------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const hero = document.getElementById("home");

  if (header && hero) {
    const headerObserver = new IntersectionObserver(
      ([entry]) => header.classList.toggle("scrolled", !entry.isIntersecting),
      { rootMargin: "-10% 0px 0px 0px", threshold: 0 }
    );
    headerObserver.observe(hero);
  }

  /* --------------------------------------------------------------------
     2. MENU MOBILE (hamburger)
     -------------------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("nav-open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mainNav.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", () => {
        mainNav.classList.remove("nav-open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* --------------------------------------------------------------------
     3. LINEA VITALE — scroll progress bar (fallback JS, rAF-throttled)
     Se il browser supporta le scroll-driven animation native, la barra
     è già gestita via CSS (animation-timeline: scroll(root)) e questo
     blocco si limita a non toccare il transform.
     -------------------------------------------------------------------- */
  const heartbeatFill = document.getElementById("heartbeatFill");
  const heartbeatBlip = document.getElementById("heartbeatBlip");
  let ticking = false;

  function updateHeartbeat() {
    const scrollTop = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0;

    if (!supportsScrollDriven && heartbeatFill) {
      heartbeatFill.style.transform = `scaleX(${progress})`;
    }
    if (heartbeatBlip) {
      heartbeatBlip.style.left = `${progress * 100}%`;
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateHeartbeat);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateHeartbeat();

  /* "Il polso si accende" quando si entra nella sezione Live Music */
  const liveSection = document.getElementById("anima-live");
  if (liveSection) {
    const liveObserver = new IntersectionObserver(
      ([entry]) => document.body.classList.toggle("pulse-hot", entry.isIntersecting),
      { threshold: 0.4 }
    );
    liveObserver.observe(liveSection);
  }

  /* --------------------------------------------------------------------
     4. REVEAL ON SCROLL — fallback universale via IntersectionObserver
     Funziona sempre, indipendentemente dal supporto a animation-timeline:
     è la garanzia che l'animazione sia "fluida" ovunque, come richiesto.
     -------------------------------------------------------------------- */
  const revealTargets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    // Browser molto datati: mostra tutto subito, nessuna animazione.
    revealTargets.forEach((el) => el.classList.add("in-view"));
  }

  /* --------------------------------------------------------------------
     5. MENU A TAB — Griglia / Pizze / Birre / Drink
     -------------------------------------------------------------------- */
  const menuTabs = document.querySelectorAll(".menu-tab");
  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.dataset.target;

      menuTabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });

      document.querySelectorAll(".menu-panel").forEach((panel) => {
        const show = panel.id === targetId;
        panel.hidden = !show;
        panel.classList.toggle("active", show);
      });
    });
  });

  /* --------------------------------------------------------------------
     6. PALINSESTO EVENTI + CALENDARIO (.ics generato al volo, no backend)
     -------------------------------------------------------------------- */
  const MESI = ["GEN","FEB","MAR","APR","MAG","GIU","LUG","AGO","SET","OTT","NOV","DIC"];
  const MESI_LUNGHI = ["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];

  const LOCATION = "Dr. Creatur Disco Pub, Via Lampugnani 119, 20832 Desio (MB)";

  // Le date sono espresse in orario locale (Europe/Rome): new Date(anno, meseIndex0based, giorno, ore, minuti)
  const EVENTS = [
    {
      id: "rookie-fuzz",
      tag: "Live Music",
      title: "Rookie Fuzz — Live Rock/Grunge",
      description: "Power trio bergamasco, distorsioni a manetta e un cantante che urla meglio di quanto parli.",
      start: new Date(2026, 6, 10, 21, 30),
      end: new Date(2026, 6, 10, 23, 30),
    },
    {
      id: "torneo-scarabeo",
      tag: "Ludoteca 2.0",
      title: "Torneo di Scarabeo Estremo",
      description: "Sfida a colpi di lettere e bestemmie sottovoce. Iscrizioni al bancone, premio a sorpresa.",
      start: new Date(2026, 6, 15, 20, 30),
      end: new Date(2026, 6, 15, 23, 30),
    },
    {
      id: "quiz-cinema-90",
      tag: "Quiz Night",
      title: "Quiz Night: Cinema Anni '90",
      description: "Squadre da 4 persone, in palio una cena e l'eterna gloria da bar.",
      start: new Date(2026, 6, 17, 21, 0),
      end: new Date(2026, 6, 17, 23, 30),
    },
    {
      id: "bocca-di-rosa",
      tag: "Live Music",
      title: "\"Bocca di Rosa\" Cover Band — Omaggio a De André",
      description: "Live acustico in veranda, sotto le stelle, con tutto il repertorio che meritate.",
      start: new Date(2026, 6, 25, 21, 30),
      end: new Date(2026, 6, 25, 23, 45),
    },
    {
      id: "notte-gdr",
      tag: "Ludoteca 2.0",
      title: "Notte del Gioco di Ruolo",
      description: "One-shot di D&D per principianti, master forniti dalla casa. Bastano curiosità e un dado.",
      start: new Date(2026, 6, 31, 20, 0),
      end: new Date(2026, 7, 1, 0, 0),
    },
  ];

  const eventiList = document.getElementById("eventiList");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  // Converte una Date locale in formato ICS/Google UTC: YYYYMMDDTHHMMSSZ
  function toICSDate(date) {
    return (
      date.getUTCFullYear() +
      pad(date.getUTCMonth() + 1) +
      pad(date.getUTCDate()) +
      "T" +
      pad(date.getUTCHours()) +
      pad(date.getUTCMinutes()) +
      "00Z"
    );
  }

  function escapeICS(str) {
    return String(str).replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
  }

  function buildICS(event) {
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Dr. Creatur Disco Pub//Eventi//IT",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${event.id}@drcreatur.it`,
      `DTSTAMP:${toICSDate(new Date())}`,
      `DTSTART:${toICSDate(event.start)}`,
      `DTEND:${toICSDate(event.end)}`,
      `SUMMARY:${escapeICS(event.title)}`,
      `DESCRIPTION:${escapeICS(event.description)}`,
      `LOCATION:${escapeICS(LOCATION)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    return lines.join("\r\n");
  }

  function downloadICS(event) {
    const blob = new Blob([buildICS(event)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${event.id}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function googleCalendarUrl(event) {
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: event.title,
      dates: `${toICSDate(event.start)}/${toICSDate(event.end)}`,
      details: event.description,
      location: LOCATION,
    });
    return `https://www.google.com/calendar/render?${params.toString()}`;
  }

  function renderEvents() {
    if (!eventiList) return;

    EVENTS.forEach((event) => {
      const card = document.createElement("article");
      card.className = "evento-card";
      card.innerHTML = `
        <div class="evento-data" aria-hidden="true">
          <span class="giorno">${pad(event.start.getDate())}</span>
          <span class="mese">${MESI[event.start.getMonth()]}</span>
        </div>
        <div class="evento-body">
          <span class="evento-tag">${event.tag}</span>
          <h3>${event.title}</h3>
          <p>${event.description}</p>
          <p class="sr-only">
            <time datetime="${event.start.toISOString()}">
              ${event.start.getDate()} ${MESI_LUNGHI[event.start.getMonth()]} ${event.start.getFullYear()}
            </time>
          </p>
        </div>
        <div class="evento-actions">
          <button type="button" class="btn btn-primary btn-ics">Scarica .ics</button>
          <a href="${googleCalendarUrl(event)}" target="_blank" rel="noopener" class="btn btn-ghost">Google Calendar</a>
        </div>
      `;
      card.querySelector(".btn-ics").addEventListener("click", () => downloadICS(event));
      eventiList.appendChild(card);
    });
  }

  renderEvents();

  /* Se ci sono nuove card .evento-card generate dopo il primo giro di
     osservazione reveal, le agganciamo comunque all'animazione fade-in. */
  const eventiListReveal = document.getElementById("eventiList");
  if (eventiListReveal && "IntersectionObserver" in window) {
    const io2 = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io2.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    io2.observe(eventiListReveal);
  }
})();
