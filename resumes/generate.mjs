// generate.mjs — builds the 10 role-targeted resumes from one fact bank.
// Re-run after edits: node generate.mjs
import fs from "node:fs";

const CONTACT = {
  name: "Lukas Brkovic Leighton",
  email: "lukas.brkovicleighton@snhu.edu",
  phone: "+56 9 4226 3037",
  github: "github.com/LukasCS",
  linkedin: "linkedin.com/in/lukas-brkovic-99357b278",
  site: "aetherseed.duckdns.org",
  line: "Chilean national · open to relocation to the USA · immediately available",
};
const EDUCATION = `<b>B.S. Computer Science — Southern New Hampshire University (SNHU)</b><br/>
Coursework: Data Structures &amp; Algorithms (C++), Computational Graphics (OpenGL), Full-Stack Development (MEAN),
Software Testing &amp; QA (Java/JUnit), Software Security, Client/Server Development (Python/MongoDB), Machine Learning (Q-learning).`;

// ---------- project bullet bank ----------
const P = {
  aether: (extra) => ({
    title: "AetherSeed — live multiplayer 3D MMORPG (solo build)",
    sub: `TypeScript · Node.js · three.js · MongoDB · WebSockets — playable at ${CONTACT.site}`,
    bullets: extra,
  }),
  mean: {
    title: "Full-Stack Travel Application (CS-465)",
    sub: "MongoDB · Express · Angular · Node.js",
    bullets: [
      "Built a customer-facing server-rendered site plus an Angular admin SPA over one Express REST API.",
      "Implemented JWT authentication, protected routes, and MongoDB data modeling with Mongoose.",
    ],
  },
  opengl: {
    title: "3D OpenGL Scene (CS-330)",
    sub: "C++ · OpenGL",
    bullets: [
      "Modeled a textured 3D scene with Phong lighting (ambient/diffuse/specular) and multiple light sources.",
      "Implemented interactive perspective/orthographic camera navigation with keyboard + mouse input.",
    ],
  },
  dsa: {
    title: "Course Planner — Data Structures & Algorithms (CS-300)",
    sub: "C++",
    bullets: [
      "Compared vector, hash-table, and binary-search-tree storage with Big-O analysis to select the shipped design.",
      "Parsed and validated CSV course data; alphanumeric ordered printing and prerequisite lookups.",
    ],
  },
  echo: {
    title: "Produce Tracker (echo-scroll)",
    sub: "C++ · std::map",
    bullets: [
      "File-based tracker loading 500+ items into std::map for O(log n) lookups, with auto-backups and a validated menu UI.",
    ],
  },
  qa: {
    title: "Software Testing & QA Portfolio (CS-320)",
    sub: "Java · JUnit",
    bullets: [
      "Wrote requirement-driven JUnit suites for contact/task/appointment services with full boundary coverage.",
      "Documented testing strategy: unit vs integration trade-offs, coverage goals, and defect reporting.",
    ],
  },
  security: {
    title: "Secure Software Report — Artemis Financial (CS-305)",
    sub: "Java · Software security",
    bullets: [
      "Performed vulnerability assessment and dependency checking; refactored to close findings and re-verified.",
      "Applied secure-coding practices: input validation, cryptographic hashing, HTTPS/cert configuration.",
    ],
  },
  ml: {
    title: "Deep Q-Learning Pathfinding Agent (CS-370)",
    sub: "Python · Jupyter · reinforcement learning",
    bullets: [
      "Trained a deep Q-learning agent to solve a pathfinding environment; tuned exploration/exploitation and rewards.",
    ],
  },
  dash: {
    title: "Client/Server Dashboard (CS-340)",
    sub: "Python · MongoDB · Dash",
    bullets: [
      "Built a reusable Python CRUD module over MongoDB and a filterable Dash dashboard with charts and geolocation.",
    ],
  },
  client: {
    title: "AbogadosChile — real client website",
    sub: "JavaScript · HTML/CSS",
    bullets: ["Designed, built, and delivered a production website for a Chilean law firm."],
  },
  node: {
    title: "Task Manager (task-manager-node-app)",
    sub: "Node.js · database integration",
    bullets: ["Node.js task manager with persistent storage and CRUD endpoints."],
  },
  games: {
    title: "Vanilla JS games (arkanoid-portfolio, tiktaktoe)",
    sub: "JavaScript · Canvas",
    bullets: ["Canvas game loops, collision detection, input handling — no frameworks."],
  },
};

// AetherSeed bullets per flavor
const A = {
  netcode: "Engineered authoritative 30 Hz server with client-side prediction and reconciliation; shared TypeScript physics module runs identical math on client and server.",
  scale: "Runs 963 monsters with per-behavior AI (pack hunts, ranged kiting, fleeing) under interest-managed snapshots (140 m radius) to keep bandwidth flat.",
  ai: "Built an LLM content pipeline (Anthropic + Hugging Face): player wishes become schema-validated game content with power budgets — AI generates data, never code; NPCs have LLM minds with persistent retrieval memories.",
  testing: "Wrote a 16-assertion WebSocket protocol test bot that gates every deploy (login, combat, shops, spells, persistence) — it caught world-breaking bugs pre-release twice.",
  assets: "Automated a 3D asset pipeline: meshopt/WebP compression (300→68 MB), headless Blender rigging for walk/idle animations, and GPU-memory audits that fixed iOS crashes.",
  fullstack: "Shipped accounts (password + Google OAuth), MongoDB Atlas persistence, an in-game economy, quests, and a public site with live highscores APIs.",
  frontend: "First-person three.js client with a custom HUD, mobile touch controls sharing one world with desktop, PWA install, day/night, weather, and a render-to-texture mirror.",
  devops: "Deploys to a Linux droplet via git + systemd with a smoke-test gate; MongoDB Atlas with file-store fallback; build-stamped asset cache-busting.",
  voice: "Voice features: proximity voice chat (WebRTC mesh), speech-recognition spell casting, and TTS NPC voices — all browser-native.",
  graphics: "Terrain splat shaders (onBeforeCompile), instanced foliage with chunked frustum culling, procedural + GLB hybrid rigs, and profiling that fixed 100k-vertex skinned-mesh frame spikes.",
};

// ---------- role definitions ----------
const ROLES = [
  ["fullstack", "Full-Stack Developer",
    "Full-stack developer who shipped a live multiplayer game as a one-person team — client, server, database, auth, and deploy. Equally fast with AI-augmented workflows (expert with Claude) and hand-written code.",
    ["TypeScript/JavaScript", "Node.js + Express", "MongoDB / Atlas", "Angular (MEAN)", "REST + WebSockets", "JWT / Google OAuth", "three.js", "Git, Linux"],
    [P.aether([A.fullstack, A.netcode, A.testing]), P.mean, P.dash, P.node, P.client]],
  ["backend", "Backend Engineer",
    "Backend engineer focused on real-time systems: authoritative game server at 30 Hz, WebSocket protocols, persistence layers, and automated protocol testing. Comfortable owning a Linux box end to end.",
    ["Node.js / TypeScript", "WebSockets, REST", "MongoDB / Atlas", "Auth (JWT, OAuth)", "Linux, systemd, SSH", "Protocol test automation", "Python", "Java"],
    [P.aether([A.netcode, A.scale, A.testing, A.devops]), P.dash, P.node, P.security]],
  ["gamedev", "Game Developer",
    "Game developer who built and operates a live browser MMORPG solo: Gunz-style movement, Tibia-style progression, custom netcode, 3D asset pipeline, and a playerbase-ready deploy. Fluent in game math, prediction, and performance work.",
    ["three.js / WebGL", "Game netcode (prediction/reconciliation)", "TypeScript", "C++ / OpenGL", "C#", "Blender automation", "Game AI (state machines)", "Performance profiling"],
    [P.aether([A.netcode, A.graphics, A.assets, A.voice]), P.opengl, P.games]],
  ["cpp", "C++ Software Engineer",
    "C++ engineer grounded in data structures, algorithmic analysis, and graphics programming — with production TypeScript systems experience that transfers directly to systems design.",
    ["C++ (STL, RAII)", "OpenGL", "Data structures & Big-O", "Algorithms", "TypeScript/Node", "Git", "Linux"],
    [P.opengl, P.dsa, P.echo, P.aether([A.netcode, A.graphics])]],
  ["qa", "QA / Test Automation Engineer",
    "QA-minded engineer who treats tests as the product's immune system: JUnit suites in coursework, and in production a self-built 16-assertion protocol bot that gates every deploy of a live game — it has caught world-breaking regressions twice.",
    ["JUnit / Java", "Test automation (Node bots)", "Puppeteer headless verification", "CI gating", "Boundary & regression testing", "Bug root-cause analysis", "Git"],
    [P.qa, P.aether([A.testing, "Built headless visual-verification tools (screenshot capture, pixel checks, GLB render loops) so changes are proven, not assumed."]), P.security]],
  ["ai", "AI Engineer (Applied LLM)",
    "Applied-AI engineer, expert with Claude and agentic workflows: designed LLM pipelines that generate schema-validated product content, NPC minds with retrieval memory, and verification harnesses that keep AI output honest. Equally strong writing every line by hand.",
    ["LLM APIs (Anthropic, Hugging Face)", "Agent & tool design (Claude expert)", "Prompt engineering", "Schema-validated generation (zod)", "Python + Jupyter, RL basics", "TypeScript/Node", "Embeddings & retrieval"],
    [P.aether([A.ai, "Designed verification-first AI workflows: screenshot loops, protocol bots, and render checks that let AI-built features ship at production quality.", A.testing]), P.ml]],
  ["frontend", "Frontend Developer",
    "Frontend developer who renders worlds: three.js/WebGL first-person client, responsive HUD, mobile touch controls, and PWA install — plus classic Angular SPA work. Obsessive about what users actually see (headless screenshot verification on every visual change).",
    ["JavaScript/TypeScript", "three.js / WebGL / Canvas", "Angular", "Responsive + mobile touch UI", "PWA", "CSS", "Web Audio / Speech APIs"],
    [P.aether([A.frontend, A.graphics, A.voice]), P.mean, P.games, P.client]],
  ["devops", "DevOps / Cloud Engineer (Junior)",
    "Engineer who owns his own production: Linux droplet, systemd services, git-driven deploys behind an automated smoke-test gate, MongoDB Atlas, TLS/DNS — uptime for a live multiplayer game with real users.",
    ["Linux (Ubuntu), systemd, SSH", "Deploy pipelines (git + gates)", "MongoDB Atlas ops", "DNS / TLS", "Node.js services", "Monitoring & logs", "Bash / PowerShell"],
    [P.aether([A.devops, A.testing, "Diagnosed production incidents end to end: GPU-memory crashes on iOS, cache poisoning after deploys, DNS/SRV failures — each fixed with a permanent guard."]), P.security]],
  ["data", "Database / Data Engineer (Junior)",
    "Engineer comfortable across the data layer: MongoDB modeling for a live game (characters, economy, content), reusable Python CRUD modules, and dashboarding — with C++ data-structure fundamentals underneath.",
    ["MongoDB / Atlas", "Python (CRUD, Dash)", "Data modeling", "SQL basics", "Node.js", "C++ data structures", "JSON schema validation"],
    [P.dash, P.aether(["Modeled game persistence in MongoDB Atlas: characters, inventories, quests, generated content — with atomic-write file fallback and cloud hydration on boot.", A.scale]), P.dsa, P.echo]],
  ["junior", "Software Engineer",
    "CS graduate who ships: built and operates a live multiplayer 3D game solo (client, server, database, deploy), on top of solid C++/Java/Python fundamentals. Expert with AI coding tools — and provably strong without them.",
    ["TypeScript/JavaScript, Node.js", "C++, Java, Python, C#", "MongoDB, REST, WebSockets", "three.js / OpenGL", "JUnit + test automation", "Linux, Git", "AI-augmented engineering (Claude expert)"],
    [P.aether([A.netcode, A.ai, A.testing, A.devops]), P.mean, P.dsa, P.qa]],
];

// ---------- template ----------
const page = (roleTitle, summary, skills, projects) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${CONTACT.name} — ${roleTitle}</title>
<style>
  @page{size:letter;margin:0.55in}
  *{margin:0;padding:0;box-sizing:border-box}
  body{font:10.6pt/1.5 "Segoe UI",Calibri,Arial,sans-serif;color:#1c2330;max-width:8in;margin:24px auto;padding:0 18px}
  h1{font-size:21pt;letter-spacing:-.01em}
  .role{font-size:12pt;color:#3b5bd6;font-weight:700;margin:1px 0 4px}
  .contact{font-size:9.3pt;color:#4a5468;border-bottom:2px solid #3b5bd6;padding-bottom:8px;margin-bottom:10px}
  .contact a{color:#3b5bd6;text-decoration:none}
  h2{font-size:10.5pt;text-transform:uppercase;letter-spacing:.12em;color:#3b5bd6;margin:12px 0 5px;border-bottom:1px solid #dfe4f0;padding-bottom:2px}
  .sum{font-size:10.4pt}
  .skills span{display:inline-block;border:1px solid #cdd6ea;border-radius:4px;padding:1px 7px;margin:2px 3px 2px 0;font-size:9.3pt;color:#2a3348}
  .proj{margin:7px 0}
  .proj .t{font-weight:700;font-size:10.8pt}
  .proj .s{font-size:9.2pt;color:#5a6478}
  ul{margin:3px 0 0 17px}
  li{margin:2.5px 0;font-size:10.1pt}
  .foot{margin-top:10px;font-size:9.3pt;color:#4a5468}
  @media print{body{margin:0;padding:0}}
</style></head><body>
<h1>${CONTACT.name}</h1>
<div class="role">${roleTitle}</div>
<div class="contact">${CONTACT.email} · ${CONTACT.phone} · <a href="https://${CONTACT.github}">${CONTACT.github}</a> · <a href="https://www.${CONTACT.linkedin}">${CONTACT.linkedin}</a> · live project: <a href="https://${CONTACT.site}">${CONTACT.site}</a><br/>${CONTACT.line}</div>
<h2>Summary</h2><p class="sum">${summary}</p>
<h2>Skills</h2><div class="skills">${skills.map(s => `<span>${s}</span>`).join("")}</div>
<h2>Projects</h2>
${projects.map(p => `<div class="proj"><div class="t">${p.title}</div><div class="s">${p.sub}</div><ul>${p.bullets.map(b => `<li>${b}</li>`).join("")}</ul></div>`).join("")}
<h2>Education</h2><p style="font-size:10.1pt">${EDUCATION}</p>
<h2>Additional</h2>
<p class="foot">Languages: Spanish (native), English (professional). Expert with AI development tools (Claude, Claude Code, agent workflows) — and equally effective without them; all coursework projects written unassisted. Full portfolio: <a href="https://${CONTACT.github}">${CONTACT.github}</a>.</p>
<script>/* Ctrl+P → Save as PDF */</script>
</body></html>`;

for (const [file, title, summary, skills, projects] of ROLES) {
  fs.writeFileSync(`resume-${file}.html`, page(title, summary, skills, projects));
  console.log(`resume-${file}.html`);
}
console.log("done — open any file and Ctrl+P to save as PDF");
