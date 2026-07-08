// Progress tracker — localStorage-backed checkboxes on every roadmap item.
// Pages opt in with <body data-page="ai|robotics|applied|home">.
// Keys are derived from stage id + item link/text, so reordering items is safe;
// rewording an item resets just that item.

(function () {
  const PAGE = document.body.dataset.page;
  if (!PAGE) return;

  const STORE_KEY = "fnd-progress-v1";
  const SUMMARY_KEY = "fnd-summary-v1";

  function load(k) {
    try { return JSON.parse(localStorage.getItem(k)) || {}; }
    catch (e) { return {}; }
  }
  function save(k, v) { localStorage.setItem(k, JSON.stringify(v)); }

  let progress = load(STORE_KEY);

  function hash(s) {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }

  function keyFor(stageId, li) {
    const a = li.querySelector("a");
    const basis = (a ? a.getAttribute("href") : "") + "|" + li.textContent.trim().slice(0, 80);
    return PAGE + ":" + stageId + ":" + hash(basis);
  }

  // ── home dashboard ──
  function renderHome() {
    const el = document.getElementById("home-progress");
    if (!el) return;
    const summary = load(SUMMARY_KEY);
    const paths = [
      { k: "ai", label: "AI Path", href: "ai.html", cls: "t-ai" },
      { k: "robotics", label: "Robotics Path", href: "robotics.html", cls: "t-robo" },
      { k: "applied", label: "Applied AI Path", href: "applied.html", cls: "t-both" },
    ];
    el.innerHTML = paths.map((p) => {
      const s = summary[p.k];
      const pct = s ? s.pct : 0;
      const txt = s ? `${s.done} / ${s.total} · ${pct}%` : "not started";
      return `<div class="hp-card">
        <div class="hp-head"><a href="${p.href}">${p.label}</a><span>${txt}</span></div>
        <div class="progress-bar"><div class="fill ${p.cls}" style="width:${pct}%"></div></div>
      </div>`;
    }).join("");
  }

  if (PAGE === "home") { renderHome(); return; }

  // ── path pages: attach checkboxes ──
  const items = [];
  const stages = Array.from(document.querySelectorAll("article.stage"));

  stages.forEach((stage) => {
    const sid = stage.id;
    const stageItems = [];

    stage.querySelectorAll("li").forEach((li) => {
      const key = keyFor(sid, li);
      const body = document.createElement("div");
      body.className = "li-body";
      while (li.firstChild) body.appendChild(li.firstChild);

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.className = "ck";
      cb.checked = !!progress[key];
      cb.setAttribute("aria-label", "Mark item complete");

      li.classList.add("trackable");
      li.classList.toggle("done", cb.checked);
      li.appendChild(cb);
      li.appendChild(body);

      cb.addEventListener("change", () => {
        if (cb.checked) progress[key] = true;
        else delete progress[key];
        li.classList.toggle("done", cb.checked);
        save(STORE_KEY, progress);
        refresh();
      });

      const rec = { key, li, cb };
      items.push(rec);
      stageItems.push(rec);
    });

    const badge = document.createElement("span");
    badge.className = "stage-count";
    const head = stage.querySelector(".stage-head");
    const dur = head ? head.querySelector(".duration") : null;
    if (head) head.insertBefore(badge, dur);

    stage._update = () => {
      const done = stageItems.filter((r) => progress[r.key]).length;
      badge.textContent = `${done}/${stageItems.length}`;
      badge.classList.toggle("complete", stageItems.length > 0 && done === stageItems.length);
    };
  });

  // ── page-level progress panel ──
  const panel = document.querySelector("[data-progress]");
  let fill = null, label = null;
  if (panel) {
    panel.className = "progress-panel";
    panel.innerHTML =
      '<div class="pp-top"><strong>Your progress</strong><span class="pp-label"></span>' +
      '<button class="pp-reset" type="button">Reset page</button></div>' +
      '<div class="progress-bar"><div class="fill"></div></div>';
    fill = panel.querySelector(".fill");
    label = panel.querySelector(".pp-label");
    panel.querySelector(".pp-reset").addEventListener("click", () => {
      if (!confirm("Clear all saved progress for this page?")) return;
      items.forEach((r) => {
        delete progress[r.key];
        r.cb.checked = false;
        r.li.classList.remove("done");
      });
      save(STORE_KEY, progress);
      refresh();
    });
  }

  function refresh() {
    stages.forEach((s) => s._update && s._update());
    const done = items.filter((r) => progress[r.key]).length;
    const total = items.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    if (fill) {
      fill.style.width = pct + "%";
      label.textContent = `${done} of ${total} complete · ${pct}%`;
    }
    const summary = load(SUMMARY_KEY);
    summary[PAGE] = { done, total, pct, updated: new Date().toISOString() };
    save(SUMMARY_KEY, summary);
  }

  refresh();
})();
