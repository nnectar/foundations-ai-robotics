# Foundations — Learn AI & Robotics

A static, dependency-free learning site: three structured self-study roadmaps plus a
filterable library of 123 curated resources — courses, textbooks, videos, landmark
papers, tools, podcasts, newsletters, and communities, both technical and non-technical.
Every resource and assignment has a checkbox; progress is saved in the browser
(localStorage) and summarized on the home page.

## Running it

No build step. Either:

- Open `index.html` directly in a browser, or
- Serve it: `python3 -m http.server 8000` then visit http://localhost:8000

## The paths

| Path | Covers |
|---|---|
| `ai.html` | Six stages: math → classical ML → deep learning → transformers & LLMs → RL → alignment/ethics/staying current |
| `robotics.html` | Six stages: electronics → kinematics & dynamics → control theory → perception & SLAM → ROS 2 & simulation → robot learning |
| `applied.html` | Seven modules: AI for business → personal AI workflows → advanced business workflows → applied AI engineering → ML in production → theory & philosophy of intelligence → capstone |

Every stage/module has: a goal, primary + alternative resources, a non-technical
companion, and an **Assignments** block (things to do, build, write, and tools to master).

## Files

| File | Purpose |
|---|---|
| `index.html` | Home — progress dashboard, path overview, study principles |
| `resources.html` + `app.js` | Filterable library UI (search + track/format/level/technical/free filters) |
| `resources.js` | All resource data — add entries here; they appear in the library automatically |
| `tracker.js` | Progress tracker — auto-attaches checkboxes to every `li` inside `article.stage` on pages with `<body data-page="…">`; stores state under `fnd-progress-v1` |
| `styles.css` | Design system (light/dark via `prefers-color-scheme`) |

## Adding a resource

Append an object to `RESOURCES` in `resources.js`:

```js
{
  title: "…", author: "…", url: "…",
  type: "course|book|video|paper|essay|tool|podcast|newsletter|report|community",
  track: "ai|robotics|both",
  level: "beginner|intermediate|advanced|all",
  technical: true, free: true,
  desc: "One or two sentences on why it earned its spot.",
  tags: ["…"]
}
```

## Adding an assignment or stage

Add `li` items inside any `article.stage` — the tracker picks them up automatically.
Progress keys derive from the stage `id` + the item's link/text, so reordering is safe;
rewording an item resets just that item's checkbox.
