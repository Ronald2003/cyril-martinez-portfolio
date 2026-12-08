/* ============================================================
   CYRIL MARTINEZ — PCK 2 PORTFOLIO
   Tabs, run log, filter, lightbox, soundtrack
   ============================================================ */
(() => {
  "use strict";

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ----------------------------------------------------------
     DATA — 13 runs
     ---------------------------------------------------------- */
  const RUNS = [
    {
      n: 1, title: "Experiential Learning Survey", tag: "Survey",
      cat: "module", thumb: "a01-2",
      blurb: "How an educator’s years in the field shape their practical classroom tech use — and their take on guiding student-led integration.",
      full: "This study looks into how an educator’s years of experience in the field relate to their practical use of classroom technology, alongside their views on allowing and guiding student-led tech integration. The findings aim to surface real-world patterns, advantages, and hurdles found in today’s digital classrooms.",
      imgs: ["a01-1", "a01-2", "a01-3"],
      pdfs: [{ title: "Survey Presentation", src: "assets/docs/a01-experiential-learning-survey.pdf" }]
    },
    {
      n: 2, title: "Teachable Machine", tag: "AI tool",
      cat: "ai", thumb: "a02-1",
      blurb: "Training a live recognition model in the browser — teddy bears, webcams, and instant labels.",
      full: "Using Google’s Teachable Machine, this task explores hands-on artificial intelligence by training a custom recognition model through a webcam. Everyday objects — such as a small teddy bear — are shown to the camera so the system learns to identify and label each item live.",
      imgs: ["a02-1", "a02-2", "a02-3", "a02-4"]
    },
    {
      n: 3, title: "AI Generated Lesson Plan", tag: "AI tool",
      cat: "ai", thumb: "a03-1",
      blurb: "Prompt by prompt, a basic idea becomes a classroom-ready lesson plan.",
      full: "This task showcases a step-by-step prompting process with generative AI to build a lesson plan. Starting from a basic prompt on a chosen topic, the instructions are progressively refined for greater structure and depth before the final draft is reviewed and checked for classroom readiness.",
      imgs: ["a03-1", "a03-2"],
      pdfs: [{ title: "DepEd DLP — Grade 9 Skill-Related Fitness", src: "assets/docs/a03-lesson-plan.pdf" }]
    },
    {
      n: 4, title: "AI Generated Image", tag: "AI tool",
      cat: "ai", thumb: "a04-2",
      blurb: "A personal photo reimagined in Studio Ghibli style through descriptive prompting.",
      full: "Focusing on AI-driven image transformation, this activity takes a personal photograph and applies a descriptive prompt to reimagine it in a Studio Ghibli-inspired art style. It demonstrates how real-life snapshots can be stylized into distinct visual aesthetics through generative tools.",
      imgs: ["a04-1", "a04-2", "a04-3", "a04-4"]
    },
    {
      n: 5, title: "AI Generated PowerPoint Presentation", tag: "AI tool",
      cat: "ai", thumb: "a05-1",
      blurb: "Lesson material rebuilt as a visual deck in Gamma — clean, fast, presentable.",
      full: "Here, written lesson material from Activity 3 is turned into a visual slide deck using Gamma. The process shows how AI presentation tools can organize content cleanly and save prep time while creating more engaging visuals for learners.",
      imgs: ["a05-1", "a05-2", "a05-3"],
      pdfs: [{ title: "Mastering Skill-Related Fitness Deck", src: "assets/docs/a05-powerpoint-deck.pdf" }]
    },
    {
      n: 6, title: "AI Generated Application", tag: "AI tool",
      cat: "ai", thumb: "a06-1",
      blurb: "An interactive learning app built on the same lesson theme — animated and active.",
      full: "Building on the lesson theme from Activities 3 and 4, this activity uses AI to design an interactive web-based learning app. With animated elements and active features, it transforms standard lesson ideas into an engaging digital tool that supports deeper comprehension.",
      imgs: ["a06-1", "a06-2"],
      video: {
        title: "AI-Generated Application Demo",
        embed: "https://drive.google.com/file/d/1NEZVWvLdX8xwGxe9ch3pX2EfUJ-OScFG/preview",
        url: "https://drive.google.com/file/d/1NEZVWvLdX8xwGxe9ch3pX2EfUJ-OScFG/view?usp=sharing"
      }
    },
    {
      n: 7, title: "Seminar-Workshop “Navigating The Digital Age”", tag: "Seminar",
      cat: "room", thumb: "a07-1",
      blurb: "Representing UCN at Sorsogon State University’s seminar-workshop with Sir Jake Asis.",
      full: "This entry captures the student’s participation in the “Navigating the Digital Age” seminar-workshop at Sorsogon State University, where Sir Jake Asis spoke as one of the resource persons. Attending as one of only two representatives from UCN made it a standout opportunity to gain practical perspectives on navigating modern digital shifts.",
      imgs: ["a07-1", "a07-2", "a07-3"],
      pdfs: [
        { title: "Seminar-Workshop E-Certificate", src: "assets/docs/a07-e-certificate.pdf" },
        { title: "Workshop 3 Output", src: "assets/docs/a07-workshop3.pdf" }
      ]
    },
    {
      n: 8, title: "Online Community of Learning Through FutureLearn", tag: "Online course",
      cat: "module", thumb: null,
      blurb: "A full FutureLearn course completed in a single day, with peers across the platform.",
      full: "Completing a full FutureLearn course in a single day highlights self-paced professional growth. Interacting with fellow participants and educators across the platform added valuable insights, shared experiences, and varied viewpoints.",
      imgs: [], doc: "CERTIFICATE",
      pdfs: [{ title: "FutureLearn Certificate of Achievement", src: "assets/docs/a08-futurelearn-certificate.pdf" }]
    },
    {
      n: 9, title: "World Café", tag: "Workshop",
      cat: "room", thumb: "a09-3",
      blurb: "Hosting a table through the TPACK framework for rotating groups of peers.",
      full: "During the World Café session, the presenter stepped up as a table host guiding rotating small groups through the TPACK framework. Breaking down how technological, pedagogical, and content knowledge work together helped build confidence and pride in communicating clear ideas to peers.",
      imgs: ["a09-1", "a09-2", "a09-3", "a09-4"]
    },
    {
      n: 10, title: "Innovative Technologies for Teaching, Learning, and Assessment", tag: "Module",
      cat: "module", thumb: null,
      blurb: "All five tasks done, 6/6 on the knowledge check, closing with a reflection.",
      full: "This milestone marks finishing the “Innovative Technologies for Teaching, Learning, and Assessment” module, completing all 5 required tasks and scoring 6/6 on the knowledge check. A closing reflection ties together key takeaways on pairing modern tools with effective teaching and evaluation.",
      imgs: [], doc: "MODULE 6/6",
      pdfs: [{ title: "Unit 6 — Innovative Technologies Module", src: "assets/docs/a10-unit6-module.pdf" }]
    },
    {
      n: 11, title: "Social, Ethical, and Legal Responsibilities in Technologies Use", tag: "Module",
      cat: "module", thumb: null,
      blurb: "Six tasks done, 7/7 on the knowledge check — digital citizenship, ethics, and law.",
      full: "This entry reflects completing the “Social, Ethical, and Legal Responsibilities in Technology Use” module, finishing all 6 required tasks with a perfect 7/7 knowledge check score. A final reflection summarizes essential lessons on digital citizenship, ethics, and legal responsibilities in tech-supported learning.",
      imgs: [], doc: "MODULE 7/7",
      pdfs: [{ title: "Unit 7 — Ethics & Legal Responsibility Module", src: "assets/docs/a11-unit7-module.pdf" }]
    },
    {
      n: 12, title: "Advocacy Campaign", tag: "Advocacy",
      cat: "advocacy", thumb: "a12-1",
      blurb: "An advocacy campaign on how corruption dominoes through every part of economic growth.",
      full: "This final entry centers on producing an advocacy campaign addressing a national issue under the title “Mahirap na Katotohanan,” which unpacks how corruption sets off a domino effect across every aspect of economic growth.",
      imgs: ["a12-1", "a12-2", "a12-3"],
      video: {
        title: "Advocacy Campaign — Mahirap na Katotohanan",
        embed: "https://drive.google.com/file/d/1cdW1RZl8wxvnneR7HWjrxmrr2RvJtPgu/preview",
        url: "https://drive.google.com/file/d/1cdW1RZl8wxvnneR7HWjrxmrr2RvJtPgu/view?usp=sharing"
      }
    },
    {
      n: 13, title: "Week Talk “Deal or No Deal”", tag: "Week Talk",
      cat: "room", thumb: "a13-1",
      blurb: "Pick a number, take the question, answer on the spot — public speaking under the lights.",
      full: "This entry highlights taking on a public speaking challenge during the Week Talk “Deal or No Deal” segment by picking number 2 and answering the question confidently using knowledge built throughout the course.",
      imgs: ["a13-1", "a13-2", "a13-3", "a13-4"]
    }
  ];

  const CAT_LABEL = { ai: "AI & digital", room: "Seminars & talks", module: "Modules", advocacy: "Advocacy" };

  /* ----------------------------------------------------------
     TABS
     ---------------------------------------------------------- */
  const views = $$(".view");
  const tabs = $$(".tab");
  let currentView = "home";

  function activate(id, opts = {}) {
    const target = document.getElementById(id);
    if (!target) return;
    currentView = id;

    views.forEach(v => {
      const on = v.id === id;
      v.hidden = !on;
      v.classList.toggle("is-active", on);
    });

    tabs.forEach(t => {
      const on = t.dataset.tab === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });

    if (opts.hash !== false) history.replaceState(null, "", "#" + id);
    const active = tabs.find(t => t.dataset.tab === id);
    const nav = active && active.parentElement;
    if (active && nav && nav.scrollWidth > nav.clientWidth + 4) {
      nav.scrollTo({ left: Math.max(0, active.offsetLeft - 24), behavior: "smooth" });
    }
    if (opts.scroll !== false) window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    if (opts.focus) target.focus({ preventScroll: true });
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => activate(tab.dataset.tab));
    tab.addEventListener("keydown", e => {
      const i = tabs.indexOf(tab);
      let next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft")  next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home")       next = tabs[0];
      if (e.key === "End")        next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.focus(); activate(next.dataset.tab, { focus: false }); }
    });
  });

  $$("[data-goto]").forEach(btn => {
    btn.addEventListener("click", () => activate(btn.dataset.goto));
  });

  window.addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    if (id && id !== currentView && document.getElementById(id)) activate(id, { hash: false });
  });

  /* ----------------------------------------------------------
     RUN LOG
     ---------------------------------------------------------- */
  const runsEl = $("#runs");
  const countEl = $("#log-count");
  const chipEls = $$(".chip[data-filter]");
  let filter = "all";
  let visible = [...RUNS];

  // keep chip counters honest
  chipEls.forEach(chip => {
    const f = chip.dataset.filter;
    const n = f === "all" ? RUNS.length : RUNS.filter(r => r.cat === f).length;
    const span = chip.querySelector("span");
    if (span) span.textContent = String(n).padStart(2, "0");
  });

  function imgTag(name, alt, cls = "") {
    return `<img src="assets/img/t/${name}.webp" alt="${alt}" loading="lazy" decoding="async" width="640" height="800"${cls ? ` class="${cls}"` : ""}>`;
  }

  function badgeHtml(run) {
    if (run.video) return `<span class="run-badge run-badge--video">VIDEO</span>`;
    if (run.pdfs && run.pdfs.length) {
      return `<span class="run-badge run-badge--pdf">${run.pdfs.length > 1 ? `${run.pdfs.length} PDFS` : "PDF"}</span>`;
    }
    return "";
  }

  function card(run, i) {
    const badge = badgeHtml(run);
    const media = run.thumb
      ? `<div class="run-media">${imgTag(run.thumb, run.title + " — activity screenshot")}
           <span class="run-num">${String(run.n).padStart(2, "0")}</span>
           ${badge}
           <span class="run-tag">${run.tag}</span>
         </div>`
      : `<div class="run-media run-media--doc">
           <span class="kanji-ghost" aria-hidden="true">記録</span>
           <span class="doc"><b>${String(run.n).padStart(2, "0")}</b><small>${run.doc || "DOCUMENT"}</small></span>
           ${badge}
           <span class="run-tag">${run.tag}</span>
         </div>`;

    return `<article class="run" style="animation-delay:${Math.min(i * 35, 420)}ms">
      ${media}
      <div class="run-body">
        <h3>${run.title}</h3>
        <p>${run.blurb}</p>
        <span class="run-open" aria-hidden="true"><span>OPEN RUN</span><span>▸</span></span>
      </div>
      <button class="run-hit" data-run="${run.n}" aria-label="Open run ${String(run.n).padStart(2, "0")}: ${run.title}"></button>
    </article>`;
  }

  function render() {
    visible = filter === "all" ? [...RUNS] : RUNS.filter(r => r.cat === filter);
    runsEl.innerHTML = visible.map(card).join("");
    countEl.textContent = `Showing ${visible.length} of ${RUNS.length}`;
    runsEl.querySelectorAll(".run-hit").forEach(btn => {
      btn.addEventListener("click", () => openModal(Number(btn.dataset.run)));
    });
  }

  chipEls.forEach(chip => {
    chip.addEventListener("click", () => {
      filter = chip.dataset.filter;
      chipEls.forEach(c => c.classList.toggle("is-on", c === chip));
      render();
    });
  });

  /* ----------------------------------------------------------
     MODAL
     ---------------------------------------------------------- */
  const modal = $("#modal");
  const stage = $("#modal-stage");
  const mTitle = $("#modal-title");
  const mTag = $("#modal-tag");
  const mDesc = $("#modal-desc");
  const mHint = $("#modal-hint");
  const mSpec = $("#modal-spec");
  let openNo = null;
  let lastFocus = null;

  function formatSummary(run) {
    const bits = [];
    if (run.video) bits.push("Video");
    if (run.pdfs && run.pdfs.length) {
      bits.push(run.pdfs.length > 1 ? `${run.pdfs.length} PDFs` : "PDF document");
    }
    if (run.imgs && run.imgs.length) {
      bits.push(`${run.imgs.length} screenshot${run.imgs.length > 1 ? "s" : ""}`);
    }
    return bits.length ? bits.join(" + ") : "Document submission";
  }

  function openModal(no) {
    const run = RUNS.find(r => r.n === no);
    if (!run) return;
    openNo = no;
    lastFocus = document.activeElement;

    mTag.textContent = `RUN ${String(run.n).padStart(2, "0")} / 13 · ${CAT_LABEL[run.cat]}`;
    mTitle.textContent = run.title;
    mDesc.textContent = run.full;
    mSpec.innerHTML = `
      <div><dt>Category</dt><dd>${CAT_LABEL[run.cat]}</dd></div>
      <div><dt>Format</dt><dd>${formatSummary(run)}</dd></div>
      <div><dt>Course</dt><dd>PCK 2 · BPEd 3A</dd></div>
      <div><dt>Author</dt><dd>Cyril Nica O. Martinez</dd></div>`;

    const parts = [];
    const hasRichMedia = Boolean(run.video || (run.pdfs && run.pdfs.length));

    if (run.video) {
      parts.push(`
        <section class="media-block media-block--video" aria-label="${run.video.title}">
          <div class="media-head">
            <div class="media-head-copy">
              <span class="media-kind">VIDEO PREVIEW</span>
              <strong class="media-title">${run.video.title}</strong>
            </div>
            <div class="media-actions">
              <a class="media-btn" href="${run.video.url}" target="_blank" rel="noopener noreferrer">Open in Drive ↗</a>
            </div>
          </div>
          <div class="video-frame">
            <iframe src="${run.video.embed}" title="${run.video.title}" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>
          </div>
        </section>
      `);
    }

    if (run.pdfs && run.pdfs.length) {
      run.pdfs.forEach(pdf => {
        parts.push(`
          <section class="media-block media-block--pdf" aria-label="${pdf.title}">
            <div class="media-head">
              <div class="media-head-copy">
                <span class="media-kind">PDF PREVIEW</span>
                <strong class="media-title">${pdf.title}</strong>
              </div>
              <div class="media-actions">
                <a class="media-btn" href="${pdf.src}" target="_blank" rel="noopener noreferrer">Open PDF ↗</a>
                <a class="media-btn media-btn--ghost" href="${pdf.src}" download>Download ↓</a>
              </div>
            </div>
            <div class="pdf-frame">
              <iframe src="${pdf.src}#view=FitH" title="${pdf.title}" loading="lazy"></iframe>
            </div>
          </section>
        `);
      });
    }

    if (run.imgs && run.imgs.length) {
      if (hasRichMedia) {
        parts.push(`<div class="media-divider">SCREENSHOTS · ${run.imgs.length} IMAGE${run.imgs.length > 1 ? "S" : ""}</div>`);
      }
      parts.push(`<div class="stage-imgs">${run.imgs.map((name, i) =>
        `<img src="assets/img/${name}.webp" alt="${run.title} — image ${i + 1} of ${run.imgs.length}" loading="lazy" decoding="async">`
      ).join("")}</div>`);
    } else if (!hasRichMedia) {
      parts.push(`<div class="doc-stage"><div><b>${run.doc || "DOCUMENT"}</b><small>Submitted as a document · ${run.title.toUpperCase()}</small></div></div>`);
    }

    stage.innerHTML = parts.join("");
    mHint.textContent = "Use ← → keys or buttons above to change run";

    modal.hidden = false;
    document.body.classList.add("is-locked");
    $(".modal-x").focus({ preventScroll: true });

    const mediaPane = $(".modal-media");
    if (mediaPane) mediaPane.scrollTop = 0;
    const modalBody = $(".modal-body");
    if (modalBody) modalBody.scrollTop = 0;
    $(".modal-box").scrollTop = 0;
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("is-locked");
    stage.innerHTML = "";
    openNo = null;
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  function step(dir) {
    const idx = visible.findIndex(r => r.n === openNo);
    if (idx === -1) return;
    const next = visible[(idx + dir + visible.length) % visible.length];
    openModal(next.n);
  }

  modal.addEventListener("click", e => {
    if (e.target.closest("[data-close]")) closeModal();
    const nav = e.target.closest("[data-step]");
    if (nav) step(Number(nav.dataset.step));
  });

  document.addEventListener("keydown", e => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "Tab") {
      const f = $$("button, [href], [tabindex]:not([tabindex='-1'])", modal)
        .filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  render();
  activate(location.hash.slice(1) || "home", { hash: false, scroll: false });

  // deep link: ?run=7 opens that run inside the activity log
  const deepRun = Number(new URLSearchParams(location.search).get("run"));
  if (deepRun) {
    activate("activity", { hash: false, scroll: false });
    openModal(deepRun);
  }

  /* ----------------------------------------------------------
     SOUNDTRACK
     ---------------------------------------------------------- */
  const audio = $("#drift-audio");
  const engine = $("#engine");
  const engineLabel = $(".engine-label", engine);

  audio.volume = 0.45;

  engine.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        engine.setAttribute("aria-pressed", "true");
        engineLabel.textContent = "KILL ENGINE";
      } catch (err) {
        engineLabel.textContent = "AUDIO BLOCKED";
        setTimeout(() => { engineLabel.textContent = "START ENGINE"; }, 1800);
      }
    } else {
      audio.pause();
      engine.setAttribute("aria-pressed", "false");
      engineLabel.textContent = "START ENGINE";
    }
  });

  audio.addEventListener("ended", () => {
    engine.setAttribute("aria-pressed", "false");
    engineLabel.textContent = "START ENGINE";
  });
})();
