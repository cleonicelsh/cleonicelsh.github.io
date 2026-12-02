/* ==========================================================================
   CLEONICE LIM — PORTFOLIO SCRIPT
   You normally don't need to edit this file. All text lives in content.js.
   This file builds the page from content.js and runs the animations.
   ========================================================================== */
(function () {
  "use strict";
  const C = CONTENT;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const set = (id, html) => { const n = document.getElementById(id); if (n) n.innerHTML = html; };

  /* ---------------- document + hero ---------------- */
  document.title = C.meta.title;
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = C.meta.description;
  set("navName", C.person.name);
  set("heroStatus", C.person.status);
  set("heroEyebrow", C.person.eyebrow);
  set("heroHeadline", C.person.headline);
  set("heroLead", C.person.lead);
  set("heroSub", C.person.sub);
  set("heroCards", C.hero.cards.map((c, i) => `<div class="hc hc--${i + 1}" style="--d:${[16, 28, 22][i] || 20}"><span class="hc__l">${c.label}</span>${c.big ? `<b class="hc__big">${c.big}</b>` : `<div class="hc__chips">${c.chips.map(x => `<i>${x}</i>`).join("")}</div>`}<span class="hc__t">${c.text}</span></div>`).join(""));
  const mail = "mailto:" + C.person.email;
  $("#heroEmail").href = mail; $("#contactEmail").href = mail;
  $("#contactLinkedin").href = C.person.linkedin;
  $("#contactEmail").textContent = C.person.email;

  /* ---------------- marquee ---------------- */
  (function () {
    const items = C.marquee.map(t => `<span>${t}</span>`).join("");
    set("marquee", items + items);
  })();

  /* ---------------- stats ---------------- */
  set("statsGrid", C.stats.map(s => {
    const num = s.parts.map(p => p.num != null
      ? `<span class="cnt" data-to="${p.num}" data-dec="${p.dec || 0}">${(0).toFixed(p.dec || 0)}</span>`
      : `<span>${p.txt}</span>`).join("");
    return `<div class="stat reveal"><div class="stat__num" aria-label="${s.parts.map(p => p.num != null ? p.num : p.txt).join("")}">${num}</div><div class="stat__label">${s.label}</div><div class="stat__note">${s.note}</div></div>`;
  }).join(""));

  /* ---------------- AI section ---------------- */
  set("aiLabel", C.ai.label); set("aiTitle", C.ai.title); set("aiIntro", C.ai.intro);

  function visual(p) {
    if (p.visual === "copy") {
      return `<div class="win" data-demo="copy">
        <div class="win__bar"><i></i><i></i><i></i><em>copy-hub · request → draft</em></div>
        <div class="win__body">
          <div class="tabs" role="tablist" aria-label="Channel"></div>
          <div class="req"></div>
          <div class="gen">
            <div class="gen__c"><div class="gen__v"><span>V1</span><span class="conf"></span></div><div class="gen__h"></div><div class="gen__b"></div></div>
            <div class="gen__c"><div class="gen__v"><span>V2</span><span class="conf"></span></div><div class="gen__h"></div><div class="gen__b"></div></div>
          </div>
          <div class="gen__meta"><span class="ok">✔ checked against brand voice</span><span class="ok">✔ within length target</span><span class="ok">✔ human approves before launch</span>
            <span class="legend"><span><i style="background:#3ddc84"></i>verified</span><span><i style="background:#ffc933"></i>partial</span><span><i style="background:#ff5c5c"></i>unconfirmed</span></span></div>
          <p class="demo-note">Illustrative sample using a fictional title. Not real campaign copy.</p>
        </div>
      </div>
      <div class="steps">${p.steps.map((s, i) => `<div class="step"><small>0${i + 1}</small><b>${s.t}</b>${s.d}</div>`).join("")}</div>`;
    }
    if (p.visual === "terminal") {
      return `<div class="win" data-demo="terminal">
        <div class="win__bar"><i></i><i></i><i></i><em>zsh — jira-sync</em><button class="replay" type="button">↻ replay</button></div>
        <div class="win__body"><div class="term" aria-live="off"></div>
          <div class="vs">
            <div class="vs__row"><span>Manual</span><div class="vs__bar"><i class="a" data-w="100"></i></div><span>~2 hrs</span></div>
            <div class="vs__row"><span>Automated</span><div class="vs__bar"><i class="b" data-w="4.2"></i></div><span>~5 min</span></div>
          </div>
        </div>
      </div>`;
    }
    if (p.visual === "pipeline") {
      const nodes = [
        ["1", "Airtable", "Pull every send flagged “pending”.", "READ"],
        ["2", "Claravine", "Build the import, upload it, read back the generated codes.", "BUILD"],
        ["3", "Campaign platform", "Enter each code in the right market and channel field.", "FILE"],
        ["4", "Airtable", "Log the IDs, then verify everything saved.", "VERIFY"]
      ];
      return `<div class="win" data-demo="pipeline"><div class="win__bar"><i></i><i></i><i></i><em>agentic workflow · one request</em></div>
        <div class="win__body"><div class="pipe">${nodes.map(n => `<div class="pipe__n"><div class="pipe__ico">${n[0]}</div><div><span class="pipe__badge">${n[3]}</span><div class="pipe__t">${n[1]}</div><div class="pipe__d">${n[2]}</div></div></div>`).join("")}</div></div></div>`;
    }
    return "";
  }

  set("aiProjects", C.ai.projects.map(p => `
    <article class="proj reveal">
      <div class="proj__num" aria-hidden="true">${p.num}</div>
      <div class="proj__text">
        <div class="proj__kick">${p.kicker}</div>
        <h3 class="proj__title">${p.title}</h3>
        <p class="proj__sum">${p.summary}</p>
        <div class="proj__res">${p.result}</div>
        <ul class="proj__bul">${p.bullets.map(b => `<li>${b}</li>`).join("")}</ul>
        <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      </div>
      <div class="proj__vis">${visual(p)}</div>
    </article>`).join(""));

  set("aiMore", `
    <div class="more__box"><h3>${C.ai.more.title}</h3><div class="more__items">${C.ai.more.items.map(i => `<div class="more__item"><b>${i.t}</b><p>${i.d}</p></div>`).join("")}</div></div>`);

  /* ---------------- growth ---------------- */
  set("growthLabel", C.growth.label); set("growthTitle", C.growth.title);
  set("growthCards", C.growth.cards.map(c => `<div class="card reveal"><div class="card__big">${c.big}</div><h3>${c.head}</h3><p>${c.body}</p></div>`).join(""));

  /* ---------------- testimonial ---------------- */
  set("quoteLabel", C.testimonial.label);
  set("quoteWho", C.testimonial.who); set("quoteRole", C.testimonial.role);
  (function () {
    const q = $("#quoteText"), dots = $("#quoteDots"); let i = 0, timer;
    C.testimonial.quotes.forEach((_, n) => { const b = el("button"); b.setAttribute("role", "tab"); b.setAttribute("aria-label", "Quote " + (n + 1)); b.onclick = () => show(n, true); dots.appendChild(b); });
    function show(n, manual) {
      i = n; q.classList.add("swap");
      setTimeout(() => {
        q.textContent = "“" + C.testimonial.quotes[n] + "”"; q.classList.remove("swap");
        $$("button", dots).forEach((b, k) => { b.setAttribute("aria-selected", k === n); b.style.animation = "none"; void b.offsetWidth; b.style.animation = ""; });
      }, manual ? 180 : 350);
      clearInterval(timer);
      if (!reduce) timer = setInterval(() => show((i + 1) % C.testimonial.quotes.length), 7000);
    }
    q.textContent = "“" + C.testimonial.quotes[0] + "”";
    show(0);
  })();

  /* ---------------- experience ---------------- */
  set("expLabel", C.experience.label); set("expTitle", C.experience.title);
  set("timeline", C.experience.jobs.map((j, n) => `
    <div class="job reveal ${n === 0 ? "open" : ""}">
      <button class="job__head" aria-expanded="${n === 0}">
        <span class="job__when">${j.when}</span>
        <span><span class="job__role">${j.role}</span><span class="job__org" style="display:flex"><b>${j.org}</b>${j.ai ? '<span class="pill">AI builder</span>' : ""}</span></span>
        <span class="job__plus" aria-hidden="true">+</span>
      </button>
      <div class="job__body"><div><div class="job__team">${j.team}</div><ul>${j.points.map(p => `<li>${p}</li>`).join("")}</ul></div></div>
    </div>`).join(""));
  $$(".job__head").forEach(b => b.addEventListener("click", () => {
    const job = b.parentElement, open = job.classList.toggle("open"); b.setAttribute("aria-expanded", open);
  }));
  set("edu", C.experience.education.map(e => `<div><b>${e.t}</b><span>${e.d}</span></div>`).join(""));

  /* ---------------- campaign work ---------------- */
  set("workLabel", C.work.label); set("workTitle", C.work.title);
  set("workGroups", C.work.groups.map(g => `
    <div class="wgroup reveal">
      <div class="wgroup__head"><div><span class="wgroup__tag">${g.tag}</span><div class="wgroup__name">${g.name}</div></div><p>${g.blurb}</p></div>
      <div class="strip">${g.imgs.map(im => im.video
        ? `<figure class="shot shot--video"><video src="${im.video}" poster="${im.src}" muted loop autoplay playsinline preload="metadata" aria-label="${im.alt}"></video><figcaption>${im.cap}</figcaption></figure>`
        : `<figure class="shot" tabindex="0" role="button" aria-label="Enlarge: ${im.alt}" data-src="${im.src}" data-cap="${im.cap}"><img src="${im.src}" alt="${im.alt}" loading="lazy"><figcaption>${im.cap}</figcaption></figure>`).join("")}</div>
    </div>`).join(""));

  const lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("p", lb);
  function openLb(src, cap, alt) { lbImg.src = src; lbImg.alt = alt || cap; lbCap.textContent = cap; lb.hidden = false; $(".lightbox__close", lb).focus(); }
  function closeLb() { lb.hidden = true; lbImg.src = ""; }
  $$(".shot:not(.shot--video)").forEach(s => {
    const go = () => openLb(s.dataset.src, s.dataset.cap, $("img", s).alt);
    s.addEventListener("click", go);
    s.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });
  lb.addEventListener("click", e => { if (e.target !== lbImg) closeLb(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  /* ---------------- skills + contact + footer ---------------- */
  set("skillsLabel", C.skills.label);
  set("skillsGrid", C.skills.groups.map(g => `<div class="sg reveal"><h3>${g.name}</h3><ul>${g.items.map(i => `<li>${i}</li>`).join("")}</ul></div>`).join(""));
  set("skillsFoot", `<span><b>Certifications</b> — ${C.skills.certs.join(" · ")}</span><span><b>Languages</b> — ${C.skills.languages}</span>`);
  set("contactLabel", C.contact.label); set("contactTitle", C.contact.title); set("contactNote", C.contact.note);
  set("footLeft", `© ${new Date().getFullYear()} ${C.person.name} · ${C.person.location}`);
  $("#copyEmail").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(C.person.email); b.textContent = "Copied ✓"; }
    catch (_) { b.textContent = C.person.email; }
    setTimeout(() => b.textContent = "Copy email", 2200);
  });

  /* ---------------- reveal + counters ---------------- */
  function countUp(node) {
    const to = parseFloat(node.dataset.to), dec = parseInt(node.dataset.dec, 10) || 0;
    if (reduce) { node.textContent = to.toFixed(dec); return; }
    const t0 = performance.now(), dur = 1500;
    (function tick(t) {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      node.textContent = (to * e).toFixed(dec);
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    $$(".cnt", e.target).forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: .14, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach((n, i) => { n.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(n); });
  // Safety net: if observers never fire (e.g. printing / very old browsers), show everything.
  setTimeout(() => { if (!("IntersectionObserver" in window)) $$(".reveal").forEach(n => n.classList.add("in")); }, 600);

  /* ---------------- scroll progress, nav theme, active link, glow ---------------- */
  const nav = $("#nav"), prog = $("#progress");
  const darkSecs = $$(".ai,.quote,.contact");
  const links = $$(".nav__links a");
  const secs = links.map(a => $(a.getAttribute("href")));
  function onScroll() {
    const h = document.documentElement;
    prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
    const y = 40;
    nav.classList.toggle("on-dark", darkSecs.some(s => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }));
    let cur = -1; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= innerHeight * .4) cur = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === cur));
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const aiSec = $("#ai");
  aiSec.addEventListener("pointermove", e => { const r = aiSec.getBoundingClientRect(); aiSec.style.setProperty("--mx", (e.clientX - r.left) + "px"); aiSec.style.setProperty("--my", (e.clientY - r.top) + "px"); });

  /* magnetic buttons */
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    $$(".magnetic").forEach(b => {
      b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      b.addEventListener("pointerleave", () => b.style.transform = "");
    });
  }

  /* ---------------- hero parallax ---------------- */
  (function () {
    const hv = $("#heroVisual"); if (!hv || reduce || !matchMedia("(pointer:fine)").matches) return;
    addEventListener("pointermove", e => {
      hv.style.setProperty("--px", ((e.clientX / innerWidth) - .5).toFixed(3));
      hv.style.setProperty("--py", ((e.clientY / innerHeight) - .5).toFixed(3));
    }, { passive: true });
  })();

  /* ---------------- demo 1: copy hub ---------------- */
  (function () {
    const root = $('[data-demo="copy"]'); if (!root) return;
    // Illustrative, fictional sample copy. Edit freely.
    const SAMPLES = {
      "Push":   { req: "PUSH-001 · <b>Push</b> · Retargeting · “Midnight Harbor” S2", conf: ["verified", "verified"],
                  v: [["The tide is turning", "One secret too many. Season 2 is streaming now."], ["Back to the harbor", "The truth is surfacing. Pick up where you left off."]] },
      "Email":  { req: "EMAIL-001 · <b>Email</b> · Coming Soon · all subscribers", conf: ["verified", "partial"],
                  v: [["Your watchlist just got fuller", "Three new arrivals land this month — and one has your name on it."], ["Here’s what’s coming next", "Fresh movies and shows to add before they drop."]] },
      "In-App": { req: "INAPP-002 · <b>In-App</b> · Carousel · Coming Soon", conf: ["verified", "verified"],
                  v: [["Coming in March", "A new season, a darker secret. Add it to your list."], ["Mark your calendar", "Midnight Harbor returns. Be first in line."]] },
      "CTV":    { req: "CTV-001 · <b>CTV</b> · Coming Soon · all subscribers", conf: ["partial", "verified"],
                  v: [["This month on screen", "New seasons and fresh arrivals — all in one place."], ["Big month ahead", "Your next binge starts here."]] }
    };
    const tabs = $(".tabs", root), req = $(".req", root), cards = $$(".gen__c", root);
    const color = { verified: "#3ddc84", partial: "#ffc933", unconfirmed: "#ff5c5c" };
    let token = 0;
    Object.keys(SAMPLES).forEach((k, i) => {
      const b = el("button", "", k); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", i === 0);
      b.onclick = () => { $$("button", tabs).forEach(x => x.setAttribute("aria-selected", x === b)); play(k); }; tabs.appendChild(b);
    });
    function type(node, text, tk, speed) {
      return new Promise(res => {
        if (reduce) { node.textContent = text; return res(); }
        node.textContent = ""; node.classList.add("caret"); let i = 0;
        (function step() {
          if (tk !== token) { node.classList.remove("caret"); return res(); }
          node.textContent = text.slice(0, ++i);
          if (i < text.length) setTimeout(step, speed); else { node.classList.remove("caret"); res(); }
        })();
      });
    }
    async function play(k) {
      const my = ++token, s = SAMPLES[k];
      req.innerHTML = "> " + s.req;
      cards.forEach((c, n) => { $(".gen__h", c).textContent = ""; $(".gen__b", c).textContent = ""; const cf = $(".conf", c); cf.innerHTML = `<i style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${color[s.conf[n]]};margin-right:5px"></i>${s.conf[n]}`; cf.style.color = color[s.conf[n]]; });
      for (let n = 0; n < 2; n++) {
        await type($(".gen__h", cards[n]), s.v[n][0], my, 22);
        await type($(".gen__b", cards[n]), s.v[n][1], my, 11);
      }
    }
    // steps light up in sequence
    const steps = $$(".step", root.parentElement); let si = 0;
    if (steps.length && !reduce) setInterval(() => { steps.forEach((s, i) => s.classList.toggle("lit", i === si)); si = (si + 1) % steps.length; }, 1700);
    let started = false;
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting && !started) { started = true; play("Push"); o.disconnect(); } }, { threshold: .35 }).observe(root);
    if (reduce) { play("Push"); }
  })();

  /* ---------------- demo 2: terminal ---------------- */
  (function () {
    const root = $('[data-demo="terminal"]'); if (!root) return;
    const term = $(".term", root), bars = $$(".vs__bar i", root);
    const lines = [
      ['<span class="p">$</span> <span class="w">python3 sync_jira_sea.py</span>', 350],
      ['<span class="d">Connecting to Airtable and Jira…</span>', 700],
      ['<span class="g">✔</span> Reading the campaign calendar (next 2 months)', 700],
      ['<span class="p">?</span> Preview first, or apply changes now?  <span class="w">› preview</span>', 900],
      ['<span class="d">  [preview] Campaign A → create ticket</span>', 380],
      ['<span class="d">  [preview] Campaign B → create ticket</span>', 380],
      ['<span class="d">  [preview] Campaign C → update ticket</span>', 380],
      ['<span class="d">  …</span>', 380],
      ['<span class="p">?</span> Looks right — create / update tickets?  <span class="w">› yes</span>', 900],
      ['<span class="g">✔</span> Tickets created and linked back to Airtable', 700],
      ['<span class="w">Done.</span> <span class="g">A 2-hour manual job, finished in about 5 minutes.</span>', 0]
    ];
    let run = 0;
    function play() {
      const my = ++run; term.innerHTML = ""; bars.forEach(b => b.style.width = "0");
      let i = 0;
      (function next() {
        if (my !== run) return;
        if (i >= lines.length) { bars.forEach(b => b.style.width = b.dataset.w + "%"); return; }
        const [html, wait] = lines[i++]; const s = el("span", "ln", html); term.appendChild(s);
        if (reduce) return next();
        setTimeout(next, wait);
      })();
    }
    $(".replay", root).addEventListener("click", play);
    let started = false;
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting && !started) { started = true; play(); o.disconnect(); } }, { threshold: .4 }).observe(root);
  })();

  /* ---------------- demo 3: pipeline ---------------- */
  (function () {
    const root = $('[data-demo="pipeline"]'); if (!root) return;
    const nodes = $$(".pipe__n", root); let i = 0, timer;
    function tick() {
      nodes.forEach((n, k) => { n.classList.toggle("lit", k === i); n.classList.toggle("done", k < i); });
      i = (i + 1) % (nodes.length + 1);
      if (i === 0) nodes.forEach(n => n.classList.remove("done"));
    }
    new IntersectionObserver(e => {
      clearInterval(timer);
      if (e[0].isIntersecting) { if (reduce) { nodes.forEach(n => n.classList.add("done")); } else { tick(); timer = setInterval(tick, 1500); } }
    }, { threshold: .3 }).observe(root);
  })();

})();
