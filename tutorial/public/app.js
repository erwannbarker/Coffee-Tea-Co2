{
  const { PARTS, SETUP, STEPS, KEEP, FACTS, BUGS } = window.COURSE;
  const KEY = "ui-test-course-v1";
  const SHOP = "http://localhost:3000";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const rich = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");

  // ticks, fields and notes are keyed by step number, so keep the order of the steps if you edit them.
  let state = { done: [], ticks: {}, fields: {}, notes: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && Array.isArray(saved.done)) state = { ...state, ...saved };
  } catch { /* Nothing saved, or storage is blocked. */ }
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      $("saved").textContent = "";
    } catch {
      $("saved").textContent = "Your browser blocked storage, so progress won't be saved.";
    }
  };

  const pages = ["start", ...STEPS.map((_, i) => `step-${i + 1}`), "reference"];
  const pageName = (p) => (p === "start" ? "Start here" : p === "reference" ? "Prompts and shop facts" : `${p.slice(5)}. ${STEPS[p.slice(5) - 1].title}`);
  const current = () => (pages.includes(location.hash.slice(1)) ? location.hash.slice(1) : "start");

  /* Prompts with blanks */
  const BLANK = /\[\[(\w+)(?:\|([^|\]]*)\|(\d+)\|([^\]]*))?\]\]/g;
  const labels = (step) => {
    const found = {};
    for (const p of step.prompts) for (const m of p.text.matchAll(BLANK)) if (m[2]) found[m[1]] ??= { id: m[1], label: m[2], rows: m[3], hint: m[4] };
    return found;
  };
  const value = (n, id) => (state.fields[`${n}.${id}`] ?? "").trim();
  const plain = (n, step, text) => { const l = labels(step); return text.replace(BLANK, (_, id) => value(n, id) || `[${l[id].label}]`); };
  const preview = (n, step, text) => {
    const l = labels(step);
    let html = "", at = 0;
    for (const m of text.matchAll(BLANK)) {
      const v = value(n, m[1]);
      html += esc(text.slice(at, m.index)) + `<mark class="${v ? "" : "blank"}">${esc(v || `[${l[m[1]].label}]`)}</mark>`;
      at = m.index + m[0].length;
    }
    return html + esc(text.slice(at));
  };
  const left = (n, text) => new Set([...text.matchAll(BLANK)].map((m) => m[1]).filter((id) => !value(n, id))).size;
  const leftText = (k) => (k ? `${k} ${k === 1 ? "blank" : "blanks"} left to fill in` : "Ready to send");

  const copy = async (text, button) => {
    const was = button.dataset.label ??= button.textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Couldn't copy. Select the text instead";
    }
    setTimeout(() => { button.textContent = was; }, 2000);
  };

  const ticks = (name, items) => `<ul class="ticks">${items.map((t, i) => `<li><label><input type="checkbox" id="t-${name}-${i}" data-tick="${name}.${i}" ${state.ticks[`${name}.${i}`] ? "checked" : ""}><span>${rich(t)}</span></label></li>`).join("")}</ul>`;

  /* Pages */
  const startPage = () => {
    const next = STEPS.findIndex((_, i) => !state.done.includes(i + 1)) + 1;
    return `
    <h1>Learn UI test automation by prompting Claude</h1>
    <p class="lead">Ten steps with Java, Maven and Selenium, using a real shop you can break as often as you like. Each step teaches one testing skill and one prompting skill.</p>
    <p><a class="button go" href="#${next ? `step-${next}` : "reference"}">${state.done.length === 0 ? "Start step 1" : next ? `Carry on with step ${next}` : "See the shop facts and bugs"}</a></p>
    <h2>A good prompt has five parts</h2>
    <p>Claude can't see your screen, your project or what's in your head. Whatever you leave out, it has to guess. If a reply disappoints you, look for the missing part before you rewrite everything.</p>
    <dl class="parts">${PARTS.map(([a, b, c]) => `<div><dt>${a}</dt><dd>${esc(b)}<small>${rich(c)}</small></dd></div>`).join("")}</dl>
    <h2>Get ready</h2>
    ${ticks("setup", SETUP)}
    <h2>Two habits for every step</h2>
    <ol><li>Make a prediction before you run anything: will it pass, and why? Being wrong is where the learning happens.</li>
    <li>Never keep a line of code you can't explain. Ask Claude about it first.</li></ol>
    <p>One or two steps per sitting is plenty. Keep steps 1 to 9 in one chat so Claude remembers the project. If it starts going in circles, open a new chat and paste in your current files.</p>
    <p class="quiet">Your progress, notes and anything you type here stay in this browser, on this computer.</p>`;
  };

  const stepPage = (n) => {
    const s = STEPS[n - 1];
    const fields = Object.values(labels(s));
    const shown = new Set();
    const prompts = s.prompts.map((p, i) => {
      const mine = fields.filter((f) => !shown.has(f.id) && p.text.includes(`[[${f.id}|`));
      mine.forEach((f) => shown.add(f.id));
      return `<h2>${esc(p.label ?? (mine.length ? "Fill in the blanks, then send this" : "Send this"))}</h2>
        ${mine.map((f) => `<div class="field"><label for="f-${f.id}">${esc(f.label)}</label><textarea id="f-${f.id}" data-field="${n}.${f.id}" rows="${f.rows}" placeholder="${esc(f.hint)}" spellcheck="false">${esc(state.fields[`${n}.${f.id}`] ?? "")}</textarea></div>`).join("")}
        <div class="prompt"><pre id="prompt-${i}">${preview(n, s, p.text)}</pre>
        <div class="row"><button class="go" data-copy="${i}">Copy prompt</button><span id="left-${i}" aria-live="polite">${p.text.includes("[[") ? leftText(left(n, p.text)) : ""}</span></div></div>`;
    }).join("");
    return `
    <h1>${n}. ${esc(s.title)}</h1>
    <p class="skills"><span><b>Testing:</b> ${esc(s.test)}</span><span><b>Prompting:</b> ${esc(s.prompt)}</span></p>
    <p class="lead">${rich(s.intro)}</p>
    ${s.exercise ? `<p><a class="button" href="#exercise" data-jump>Warm up with the exercises below</a></p>` : ""}
    ${s.weak ? `<h2>The weak version</h2><p class="weak">${esc(s.weak)}</p><p>Before you read on, what would Claude have to guess?</p>` : ""}
    ${prompts}
    ${s.tip ? `<p class="tip">${rich(s.tip)}</p>` : ""}
    <h2>Check the result</h2>${ticks(`s${n}`, s.checks)}
    <h2>Your turn</h2><p>${rich(s.turn)}</p>
    <div class="field"><label for="notes">Your notes</label><textarea id="notes" data-note="${n}" rows="4" placeholder="Predictions, surprises, questions to ask later">${esc(state.notes[n] ?? "")}</textarea></div>`;
  };

  const referencePage = () => `
    <h1>Prompts and shop facts</h1>
    <h2>Prompts worth keeping</h2>
    <ul class="keep">${KEEP.map(([w, p], i) => `<li><div><b>${esc(w)}</b><p>${esc(p)}</p></div><button data-keep="${i}" aria-label="Copy: ${esc(p)}">Copy</button></li>`).join("")}</ul>
    <h2>What the shop should do</h2>
    <p>Use these to check Claude's work.</p>
    <dl class="facts">${FACTS.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${rich(b)}</dd></div>`).join("")}</dl>
    <h2>Two bugs to find</h2>
    <p>Try to find these by hand before you open the answers. Then ask Claude to help you write each one up as a bug report, and decide whether an automated test is worth having.</p>
    ${BUGS.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}`;

  const drawNav = () => {
    const now = current();
    $("nav").innerHTML = pages.map((p) => {
      const done = state.done.includes(Number(p.slice(5)));
      return `<a href="#${p}" ${p === now ? 'aria-current="page"' : ""}>${esc(pageName(p))}${done ? '<span class="tick" aria-label="done">✓</span>' : ""}</a>`;
    }).join("");
    $("progress").textContent = `${state.done.length} of ${STEPS.length} steps done`;
    const link = $("nav").querySelector("[aria-current]");
    $("nav").scrollLeft = link.offsetLeft - $("nav").offsetLeft - 16;
  };

  const drawFoot = () => {
    const p = current(), n = Number(p.slice(5)), at = pages.indexOf(p);
    const isStep = p.startsWith("step-"), done = state.done.includes(n);
    $("foot").innerHTML = `${at ? `<a class="button" href="#${pages[at - 1]}">Back</a>` : ""}
      ${isStep ? `<button class="${done ? "" : "go"}" id="finish">${done ? "Mark as not done" : "Mark step as done"}</button>` : ""}
      ${at < pages.length - 1 && (!isStep || done) ? `<a class="button go" href="#${pages[at + 1]}">Next: ${esc(pageName(pages[at + 1]))}</a>` : ""}`;
  };

  const draw = (moved) => {
    const p = current(), n = Number(p.slice(5));
    $("page").innerHTML = p === "start" ? startPage() : p === "reference" ? referencePage() : stepPage(n);
    const exercise = p.startsWith("step-") ? STEPS[n - 1].exercise : null;
    for (const id of ["locators", "prompts", "review"]) $(id).hidden = id !== exercise;
    $("exercise").hidden = !exercise;
    document.title = `${pageName(p)} | UI test course`;
    drawNav();
    drawFoot();
    if (moved) { window.scrollTo(0, 0); const h = $("page").querySelector("h1"); h.tabIndex = -1; h.focus({ preventScroll: true }); }
  };

  $("page").addEventListener("input", (e) => {
    const d = e.target.dataset;
    if (d.tick) state.ticks[d.tick] = e.target.checked;
    if (d.note) state.notes[d.note] = e.target.value;
    if (d.field) {
      state.fields[d.field] = e.target.value;
      const n = Number(current().slice(5)), s = STEPS[n - 1];
      s.prompts.forEach((p, i) => { $(`prompt-${i}`).innerHTML = preview(n, s, p.text); if (p.text.includes("[[")) $(`left-${i}`).textContent = leftText(left(n, p.text)); });
    }
    save();
  });
  $("page").addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy],[data-keep],[data-jump]");
    if (!b) return;
    if (b.dataset.keep) return copy(KEEP[b.dataset.keep][1], b);
    if (b.dataset.copy) { const n = Number(current().slice(5)), s = STEPS[n - 1]; return copy(plain(n, s, s.prompts[b.dataset.copy].text), b); }
    e.preventDefault();
    $("exercise").scrollIntoView({ block: "start" });
  });
  $("foot").addEventListener("click", (e) => {
    if (e.target.id !== "finish") return;
    const n = Number(current().slice(5));
    state.done = state.done.includes(n) ? state.done.filter((x) => x !== n) : [...state.done, n];
    save(); drawNav(); drawFoot();
    ($("foot").querySelector("a.go") ?? $("finish")).focus();
  });

  /* Is the shop running? */
  const checkShop = async () => {
    let up = false;
    try { await fetch(`${SHOP}/icon.svg`, { mode: "no-cors", cache: "no-store", signal: AbortSignal.timeout(8000) }); up = true; } catch { /* Not running. */ }
    $("shop").innerHTML = up ? `The shop is running. <a href="${SHOP}" target="_blank" rel="noopener">Open it</a>`
      : "The shop isn't running. In the <b>Coffee-Tea-Co2</b> folder, run <code>npm run dev</code>";
    $("shop").className = up ? "up" : "down";
  };
  // Look often while the shop is off, and only now and then once it's running.
  const watchShop = async () => {
    if (!document.hidden) await checkShop();
    setTimeout(watchShop, $("shop").className === "up" ? 30000 : 4000);
  };
  watchShop();
  window.addEventListener("focus", checkShop);
  window.addEventListener("hashchange", () => draw(true));
  draw(false);
}
