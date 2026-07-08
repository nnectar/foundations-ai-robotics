// Resource library: rendering + filtering

(function () {
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  const empty = document.getElementById("empty");
  const search = document.getElementById("search");
  const typeSel = document.getElementById("filter-type");
  const levelSel = document.getElementById("filter-level");
  const chips = Array.from(document.querySelectorAll(".chip"));

  // active chip state: { track: Set, tech: Set, free: Set }
  const active = { track: new Set(), tech: new Set(), free: new Set() };

  const TYPE_LABELS = {
    course: "Course", book: "Book", video: "Video", paper: "Paper",
    essay: "Essay", tool: "Tool", podcast: "Podcast",
    newsletter: "Newsletter", report: "Report", community: "Community",
  };
  const TRACK_LABELS = { ai: "AI", robotics: "Robotics", both: "AI + Robotics" };

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function cardHTML(r) {
    const trackClass = r.track === "ai" ? "t-ai" : r.track === "robotics" ? "t-robo" : "t-both";
    return `
      <div class="res-card">
        <div class="res-meta">
          <span class="tag ${trackClass}">${TRACK_LABELS[r.track]}</span>
          <span class="tag">${TYPE_LABELS[r.type] || r.type}</span>
          <span class="tag">${r.level}</span>
          ${r.free ? '<span class="tag t-free">Free</span>' : ""}
          ${r.technical ? "" : '<span class="tag t-free">Non-technical</span>'}
        </div>
        <h3><a href="${r.url}" target="_blank" rel="noopener">${esc(r.title)}</a></h3>
        <p class="author">${esc(r.author)}</p>
        <p class="desc">${esc(r.desc)}</p>
      </div>`;
  }

  function matches(r) {
    const q = search.value.trim().toLowerCase();
    if (q) {
      const hay = [r.title, r.author, r.desc, r.tags.join(" ")].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (typeSel.value && r.type !== typeSel.value) return false;
    if (levelSel.value && r.level !== levelSel.value && r.level !== "all") return false;
    if (active.track.size) {
      // a resource tagged "both" matches either track chip
      const ok = Array.from(active.track).some((t) => r.track === t || r.track === "both");
      if (!ok) return false;
    }
    if (active.tech.size) {
      const wantTech = active.tech.has("technical");
      const wantNon = active.tech.has("nontechnical");
      if (wantTech && wantNon) { /* both selected = no constraint */ }
      else if (wantTech && !r.technical) return false;
      else if (wantNon && r.technical) return false;
    }
    if (active.free.size && !r.free) return false;
    return true;
  }

  function render() {
    const shown = RESOURCES.filter(matches);
    grid.innerHTML = shown.map(cardHTML).join("");
    count.textContent = `${shown.length} of ${RESOURCES.length} resources`;
    empty.hidden = shown.length > 0;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const set = active[chip.dataset.filter];
      const val = chip.dataset.value;
      if (set.has(val)) { set.delete(val); chip.classList.remove("on"); }
      else { set.add(val); chip.classList.add("on"); }
      render();
    });
  });

  search.addEventListener("input", render);
  typeSel.addEventListener("change", render);
  levelSel.addEventListener("change", render);

  render();
})();
