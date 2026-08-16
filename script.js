const githubUser = "uditdeval";
const cacheKey = "uditdeval-public-repositories-v2";
const cacheLifetime = 30 * 60 * 1000;
const themeStorageKey = "uditdeval-theme";
const mobileViewport = window.matchMedia("(max-width: 760px)").matches;
const isLargeScreen = window.matchMedia("(min-width: 1024px)").matches;
const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !mobileViewport;
const finePointer = (window.matchMedia("(pointer: fine)").matches || isLargeScreen) && !mobileViewport;

const curatedProjects = {
  studyai: { title: "StudyAI", category: "Featured / Education", liveUrl: "https://uditdeval.github.io/StudyAI/", repoUrl: "https://github.com/uditdeval/StudyAI" },
  skinsafe: { title: "SkinSafe", category: "Featured / Healthcare", liveUrl: "https://uditdeval.github.io/SkinSafe/", repoUrl: "https://github.com/uditdeval/SkinSafe" },
  "credit-risk-ml-app": { title: "Credit Risk ML App", category: "Featured / Predictive Modelling", liveUrl: "https://uditdeval.github.io/credit-risk-ml-app/", repoUrl: "https://github.com/uditdeval/credit-risk-ml-app" },
  "cryptocurrency-price-forcasting": { title: "Cryptocurrency Price Forecasting", category: "Selected / Financial Data", repoUrl: "https://github.com/uditdeval/CryptoCurrency-Price-Forcasting" },
  "advertising-sales-prediction-app": { title: "Advertising Sales Prediction", category: "Selected / ML Web App", repoUrl: "https://github.com/uditdeval/Advertising-Sales-Prediction-App" },
  "customer-churn-analysis-using-powerbi": { title: "Customer Churn Analysis", category: "Supporting / Analytics", repoUrl: "https://github.com/uditdeval/Customer-Churn-Analysis-using-PowerBI" },
  "blogisland-": { title: "BlogIsland", category: "Origin Project", liveUrl: "https://uditdeval.github.io/BlogIsland-/", repoUrl: "https://github.com/uditdeval/BlogIsland-" }
};

const featuredRepositories = new Set(Object.keys(curatedProjects).map((key) => key.toLowerCase()));

const repositoryCategories = {
  "netfilx-frontend-clone": "web",
  "energy-consumption-descriptive-analysis": "data",
  "snake-game": "experiment"
};

const repoCacheKey = "uditdeval-public-repositories-v4";
const repoCacheLifetime = 12 * 60 * 1000;
const recentRepoWindow = 1000 * 60 * 60 * 24 * 45;

const projectSignals = [
  `<svg viewBox="0 0 320 240" fill="none" aria-hidden="true"><path d="M30 166l62-52 54 39 63-75 71 58 38-31"/><path class="signal-path" d="M30 186l62-56 54 35 63-63 71 46 38-18"/><circle cx="30" cy="166" r="6"/><circle cx="92" cy="114" r="6"/><circle cx="146" cy="153" r="7"/><circle cx="209" cy="78" r="6"/><circle cx="280" cy="136" r="7"/><circle cx="318" cy="105" r="5"/></svg>`,
  `<svg viewBox="0 0 320 240" fill="none" aria-hidden="true"><circle cx="160" cy="118" r="72"/><circle cx="160" cy="118" r="42"/><path d="M48 118h224M160 34v168M85 58l150 120M235 58L85 178"/><path class="signal-path" d="M100 36c30 25 32 90 60 90s34-66 61-66 30 40 57 54"/><circle cx="218" cy="76" r="5"/><circle cx="98" cy="170" r="5"/></svg>`,
  `<svg viewBox="0 0 320 240" fill="none" aria-hidden="true"><path d="M38 31v178h244"/><path d="M60 176h31v-26h31V101h31v27h31V74h31v59h31V37h31v139"/><path class="signal-path" d="M60 160l31-20 31 9 31-42 31 18 31-30 31 45 31-64"/><circle cx="247" cy="52" r="7"/><circle cx="170" cy="117" r="6"/></svg>`,
  `<svg viewBox="0 0 320 240" fill="none" aria-hidden="true"><path d="M30 182C68 130 78 207 116 135s46 38 82-54 53 82 92-48"/><path class="signal-path" d="M30 167C68 115 78 192 116 120s46 38 82-54 53 82 92-48"/><path d="M30 36v176h260"/><circle cx="292" cy="18" r="6"/><circle cx="238" cy="130" r="5"/></svg>`,
  `<svg viewBox="0 0 320 240" fill="none" aria-hidden="true"><path d="M42 186V95h42v91M122 186V58h42v128M202 186v-72h42v72M264 186V32h42v154"/><path class="signal-path" d="M36 82c49-40 69 0 110-18s79-52 138-24"/><circle cx="278" cy="32" r="6"/></svg>`,
  `<svg viewBox="0 0 320 240" fill="none" aria-hidden="true"><path d="M64 154l54-84 50 67 40-50 50 67 42-58"/><path class="signal-path" d="M60 78l54 74 50-62 40 48 50-71 42 70"/><path d="M42 182c29-76 51-106 92-120 34-12 67 20 93 19 35-1 57-28 93-22"/><circle cx="155" cy="128" r="8"/><circle cx="204" cy="109" r="6"/><circle cx="255" cy="175" r="8"/></svg>`
];

const sectionVisualConfigs = {
  distributed: { maxNodes: 38, connectionRange: 112, pointerRange: 170, pointerInfluence: 0.0008, linkAlpha: 0.18, nodeAlpha: 0.35, nodeRadius: 1.15, vx: 0.045, vy: 0.035 },
  structured: { maxNodes: 30, connectionRange: 98, pointerRange: 154, pointerInfluence: 0.0007, linkAlpha: 0.16, nodeAlpha: 0.32, nodeRadius: 1.05, vx: 0.04, vy: 0.03 },
  network: { maxNodes: 32, connectionRange: 132, pointerRange: 164, pointerInfluence: 0.0009, linkAlpha: 0.22, nodeAlpha: 0.38, nodeRadius: 1.2, vx: 0.05, vy: 0.04 },
  directional: { maxNodes: 28, connectionRange: 96, pointerRange: 150, pointerInfluence: 0.00075, linkAlpha: 0.14, nodeAlpha: 0.28, nodeRadius: 1.05, vx: 0.032, vy: 0.024 },
  resolved: { maxNodes: 26, connectionRange: 88, pointerRange: 138, pointerInfluence: 0.0007, linkAlpha: 0.12, nodeAlpha: 0.26, nodeRadius: 0.98, vx: 0.028, vy: 0.018 }
};

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function colorWithAlpha(source, alpha) {
  const value = String(source || "").trim();
  if (!value) return `rgba(197, 255, 61, ${alpha})`;
  const rgbMatch = value.match(/rgba?\(([^)]+)\)/i) || value.match(/#([\da-f]{3,8})/i);
  if (rgbMatch) {
    if (rgbMatch[0].startsWith("#")) {
      const hex = rgbMatch[1];
      const normalized = hex.length === 3 ? hex.split("").map((char) => char + char).join("") : hex;
      const blue = Number.parseInt(normalized.slice(4, 6), 16);
      const green = Number.parseInt(normalized.slice(2, 4), 16);
      const red = Number.parseInt(normalized.slice(0, 2), 16);
      return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
    }
    const channels = rgbMatch[1].split(",").map((channel) => Number.parseFloat(channel.trim()));
    if (channels.length >= 3) return `rgba(${channels[0]}, ${channels[1]}, ${channels[2]}, ${alpha})`;
  }
  return `rgba(197, 255, 61, ${alpha})`;
}

function setupSectionVisuals() {
  const sections = [...document.querySelectorAll("main section[data-visual]")];
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const updateTheme = () => {
    const current = sections
      .filter((section) => section.getBoundingClientRect().top < window.innerHeight * 0.7)
      .sort((left, right) => Math.abs(left.getBoundingClientRect().top) - Math.abs(right.getBoundingClientRect().top))[0];
    const theme = current?.dataset.visual || "distributed";
    document.body.dataset.sectionTheme = theme;
  };

  updateTheme();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) updateTheme();
    });
  }, { threshold: 0.3, rootMargin: "-15% 0px -20% 0px" });
  sections.forEach((section) => observer.observe(section));
  window.addEventListener("scroll", updateTheme, { passive: true });
}

function setupSystemMap() {
  const map = document.querySelector("[data-system-map]");
  if (!map) return;
  const nodes = [...map.querySelectorAll(".system-node")];
  const list = map.querySelector(".system-projects ul");
  if (!list) return;

  const syncProjects = (node) => {
    const projects = (node?.dataset.projects || "").split(",").map((item) => item.trim()).filter(Boolean);
    if (!projects.length) return;
    list.replaceChildren(...projects.map((project) => {
      const item = document.createElement("li");
      item.textContent = project;
      return item;
    }));
    map.dataset.state = (node.dataset.name || "web").toLowerCase();
  };

  // Light-mode enforcement for system map visuals to ensure high contrast
  const applyThemeMapStyles = () => {
    try {
      const theme = document.documentElement.getAttribute('data-theme');
      const techLine = getComputedStyle(document.documentElement).getPropertyValue('--tech-line') || '#30372D';
      const nodeBorder = getComputedStyle(document.documentElement).getPropertyValue('--node-border') || '#566044';
      const nodeFill = getComputedStyle(document.documentElement).getPropertyValue('--node-fill') || '#EAE9E1';
      const muted = getComputedStyle(document.documentElement).getPropertyValue('--muted') || '#454941';
      const paths = map.querySelectorAll('.system-links path');
      const nodeEls = nodes;
      if (theme === 'light') {
        paths.forEach((p) => {
          p.style.stroke = techLine.trim();
          p.style.strokeOpacity = '0.95';
        });
        nodeEls.forEach((n) => {
          const c = n.querySelector('circle');
          const t = n.querySelector('text');
          if (c) {
            c.style.fill = nodeFill.trim();
            c.style.stroke = nodeBorder.trim();
            c.style.strokeWidth = '1.2';
          }
          if (t) t.style.fill = muted.trim();
        });
      } else {
        // revert inline styles for dark mode
        paths.forEach((p) => { p.style.stroke = ''; p.style.strokeOpacity = ''; });
        nodeEls.forEach((n) => {
          const c = n.querySelector('circle');
          const t = n.querySelector('text');
          if (c) { c.style.fill = ''; c.style.stroke = ''; c.style.strokeWidth = ''; }
          if (t) t.style.fill = '';
        });
      }
    } catch (e) {
      // no-op
    }
  };

  // observe theme changes to reapply map styles
  const themeObserver = new MutationObserver(() => applyThemeMapStyles());
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  // initial apply
  applyThemeMapStyles();

  const activate = (node) => {
    nodes.forEach((item) => item.classList.toggle("is-active", item === node));
    syncProjects(node);
  };

  nodes.forEach((node) => {
    node.addEventListener("pointerenter", () => activate(node));
    node.addEventListener("focus", () => activate(node));
    node.addEventListener("pointerleave", () => {
      const selected = nodes.find((item) => item.classList.contains("is-active"));
      if (selected) syncProjects(selected);
    });
    node.addEventListener("blur", () => {
      const selected = nodes.find((item) => item.classList.contains("is-active"));
      if (selected) syncProjects(selected);
    });
  });

  activate(nodes[0] || null);
}

function enhanceNavigation() {
  const navigation = document.querySelector(".site-header nav");
  if (!navigation) return;
  const destinations = [
    ["INDEX", "top"], ["WORK", "work"], ["REPERTOIRE", "repertoire"],
    ["TRAJECTORY", "trajectory"], ["CREDENTIALS", "credentials"], ["CONTACT", "contact"]
  ];
  navigation.replaceChildren();
  destinations.forEach(([label, id]) => {
    const link = document.createElement("a");
    link.href = `#${id}`;
    link.dataset.sectionNav = id;
    link.textContent = label;
    navigation.append(link);
  });

  const progress = createElement("div", "scroll-progress");
  progress.setAttribute("aria-hidden", "true");
  progress.append(createElement("span"));
  document.body.prepend(progress);

  const header = document.querySelector(".site-header");
  const updateScrollState = () => {
    const position = window.scrollY;
    const extent = document.documentElement.scrollHeight - window.innerHeight;
    progress.firstElementChild.style.transform = `scaleX(${extent > 0 ? position / extent : 0})`;
    header.classList.toggle("is-scrolled", position > 40);
  };
  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  if ("IntersectionObserver" in window) {
    const navLinks = [...document.querySelectorAll("[data-section-nav]")];
    const navObserver = new IntersectionObserver((entries) => {
      const active = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!active) return;
      navLinks.forEach((link) => link.removeAttribute("aria-current"));
      const current = navLinks.find((link) => link.dataset.sectionNav === active.target.id);
      if (current) current.setAttribute("aria-current", "page");
    }, { rootMargin: "-32% 0px -56% 0px", threshold: [0.05, 0.25, 0.5] });
    document.querySelectorAll("main section[id]").forEach((section) => navObserver.observe(section));
  }
}

function enhanceHero() {
  const hero = document.querySelector(".hero");
  const heroFoot = hero?.querySelector(".hero-foot");
  const oldAction = heroFoot?.querySelector(".round-link");
  if (!hero || !heroFoot || !oldAction) return;

  const actions = createElement("div", "hero-actions");
  const primary = document.createElement("a");
  primary.href = "#work";
  primary.className = "magnetic-button magnetic-primary";
  primary.dataset.magnetic = "";
  primary.dataset.cursor = "EXPLORE";
  primary.innerHTML = "<span>Explore selected work</span><b aria-hidden=\"true\">↗</b>";
  const secondary = document.createElement("a");
  secondary.href = "https://github.com/uditdeval";
  secondary.target = "_blank";
  secondary.rel = "noreferrer";
  secondary.className = "magnetic-button magnetic-secondary";
  secondary.dataset.magnetic = "";
  secondary.dataset.cursor = "EXTERNAL";
  secondary.innerHTML = "<span>Inspect codebase</span><b aria-hidden=\"true\">↗</b>";
  const resume = document.createElement("a");
  resume.href = "Udit-Deval-Resume.pdf";
  resume.target = "_blank";
  resume.rel = "noreferrer";
  resume.className = "magnetic-button magnetic-tertiary";
  resume.dataset.magnetic = "";
  resume.dataset.cursor = "EXTERNAL";
  resume.dataset.resumeLink = "true";
  resume.innerHTML = "<span>View resume</span><b aria-hidden=\"true\">↗</b>";

  actions.append(primary, secondary, resume);
  oldAction.replaceWith(actions);

  const field = document.createElement("canvas");
  field.className = "hero-field";
  field.setAttribute("aria-hidden", "true");
  hero.prepend(field);
  // Start the canvas topology on capable devices or large screens; respect reduced-motion
  if (motionAllowed && (finePointer || isLargeScreen)) {
    startTopologyField(field, hero);
  }

  // Initialize a richer 3D shell on fine pointers or large screens when motion is allowed
  if (motionAllowed && (finePointer || isLargeScreen) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setupHeroSpatialObject(hero);
  }
}

function setupHeroSpatialObject(hero) {
  if (!hero) return;
  const isLargeScreenLocal = window.matchMedia("(min-width: 1024px)").matches;
  const prefersFineLocal = window.matchMedia("(pointer: fine)").matches;
  // Allow initialization on fine pointers or large screens; otherwise skip to preserve performance on small/touch devices
  if (!prefersFineLocal && !isLargeScreenLocal) return;

  const shell = createElement("div", "hero-3d-shell");
  shell.setAttribute("aria-hidden", "true");

  const object = createElement("div", "hero-3d-object");
  const core = createElement("div", "hero-3d-core");
  const rings = [
    "ring-1",
    "ring-2",
    "ring-3",
    "ring-4"
  ].map((name) => {
    const ring = createElement("div", `hero-3d-ring ${name}`);
    ring.setAttribute("aria-hidden", "true");
    return ring;
  });

  const particles = [
    { name: "p-a", left: "18%", top: "32%" },
    { name: "p-b", left: "48%", top: "18%" },
    { name: "p-c", left: "74%", top: "52%" },
    { name: "p-d", left: "62%", top: "72%" },
    { name: "p-e", left: "34%", top: "74%" },
    { name: "p-f", left: "82%", top: "30%" }
  ].map((particle) => {
    const item = createElement("span", `hero-3d-particle ${particle.name}`);
    item.style.left = particle.left;
    item.style.top = particle.top;
    return item;
  });

  const signal = createElement("div", "hero-3d-signal");
  signal.setAttribute("aria-hidden", "true");
  signal.innerHTML = "<span class=\"signal-dot dot-a\"></span><span class=\"signal-dot dot-b\"></span><span class=\"signal-dot dot-c\"></span>";

  object.append(core, ...rings, ...particles, signal);
  shell.append(object);
  hero.append(shell);

  const state = {
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    driftX: 0,
    driftY: 0
  };

  let frameId = 0;

  const animate = () => {
    state.x += (state.targetX - state.x) * 0.08;
    state.y += (state.targetY - state.y) * 0.08;
    state.driftX += 0.006;
    state.driftY += 0.008;
    const rotateX = 18 + Math.sin(state.driftY) * 12 + state.y * 1.4;
    const rotateY = 18 + Math.cos(state.driftX) * 16 + state.x * 1.2;
    object.style.transform = `translate3d(${state.x * 11}px, ${state.y * 11}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    frameId = requestAnimationFrame(animate);
  };

  const handlePointerMove = (event) => {
    const bounds = hero.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width;
    const py = (event.clientY - bounds.top) / bounds.height;
    state.targetX = (px - 0.5) * 4.5;
    state.targetY = (0.5 - py) * 4.5;
  };

  const reset = () => {
    state.targetX = 0;
    state.targetY = 0;
  };

  hero.addEventListener("pointermove", handlePointerMove, { passive: true });
  hero.addEventListener("pointerleave", reset, { passive: true });
  window.addEventListener("pagehide", () => cancelAnimationFrame(frameId), { once: true });
  frameId = requestAnimationFrame(animate);
}

function startTopologyField(canvas, hero) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const pointer = { x: -999, y: -999 };
  let nodes = [];
  let frameId = 0;
  let active = true;
  const resolveTheme = () => sectionVisualConfigs[document.body.dataset.sectionTheme || "distributed"] || sectionVisualConfigs.distributed;

  const getPalette = () => {
    const styles = getComputedStyle(document.documentElement);
    return {
      accent: styles.getPropertyValue("--accent").trim() || "#c5ff3d",
      ink: styles.getPropertyValue("--ink").trim() || "#eceae1",
      paper: styles.getPropertyValue("--paper").trim() || "#090c0e",
      techLine: styles.getPropertyValue("--tech-line").trim() || "#30372D",
      nodeBorder: styles.getPropertyValue("--node-border").trim() || "#566044",
      nodeFill: styles.getPropertyValue("--node-fill").trim() || "#151b1e"
    };
  };

  const resize = () => {
    const bounds = hero.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(bounds.width * scale);
    canvas.height = Math.round(bounds.height * scale);
    canvas.style.width = `${bounds.width}px`;
    canvas.style.height = `${bounds.height}px`;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    const config = resolveTheme();
    const count = Math.min(config.maxNodes, Math.max(18, Math.floor(bounds.width / 36)));
    nodes = Array.from({ length: count }, (_, index) => ({
      x: (index * 83 + 47) % bounds.width,
      y: (index * 131 + 79) % bounds.height,
      vx: ((index % 5) - 2) * config.vx,
      vy: ((index % 7) - 3) * config.vy
    }));
  };

  const draw = () => {
    if (!active) return;
    const config = resolveTheme();
    const palette = getPalette();
    const width = canvas.width / Math.min(window.devicePixelRatio || 1, 1.5);
    const height = canvas.height / Math.min(window.devicePixelRatio || 1, 1.5);
    context.clearRect(0, 0, width, height);

    nodes.forEach((node) => {
      const dx = node.x - pointer.x;
      const dy = node.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < config.pointerRange && distance > 1) {
        node.vx += (dx / distance) * config.pointerInfluence;
        node.vy += (dy / distance) * config.pointerInfluence;
      }
      node.x = (node.x + node.vx + width) % width;
      node.y = (node.y + node.vy + height) % height;
      node.vx *= 0.994;
      node.vy *= 0.994;
    });

    context.lineWidth = 0.55;
    for (let first = 0; first < nodes.length; first += 1) {
      for (let second = first + 1; second < nodes.length; second += 1) {
        const dx = nodes[first].x - nodes[second].x;
        const dy = nodes[first].y - nodes[second].y;
        const distance = Math.hypot(dx, dy);
        if (distance < config.connectionRange) {
        // use a dedicated technical line color in light mode to improve contrast
        context.strokeStyle = colorWithAlpha(palette.techLine || palette.accent, (1 - distance / config.connectionRange) * config.linkAlpha);
        context.beginPath();
        context.moveTo(nodes[first].x, nodes[first].y);
        context.lineTo(nodes[second].x, nodes[second].y);
        context.stroke();
        }
      }
    }

    nodes.forEach((node) => {
      // draw node body with a warmer surface and a dark border for contrast in light mode
      context.beginPath();
      context.arc(node.x, node.y, config.nodeRadius, 0, Math.PI * 2);
      context.fillStyle = colorWithAlpha(palette.nodeFill || palette.ink, Math.max(0.6, config.nodeAlpha));
      context.fill();
      context.lineWidth = 1.0;
      context.strokeStyle = colorWithAlpha(palette.nodeBorder || palette.techLine, 0.9);
      context.stroke();
    });
    frameId = requestAnimationFrame(draw);
  };

  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
  }, { passive: true });
  window.addEventListener("resize", resize, { passive: true });
  resize();
  draw();
  const observer = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    if (active && !frameId) draw();
    if (!active) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }, { threshold: 0 });
  observer.observe(hero);
}

function decorateProjects() {
  document.querySelectorAll(".project-record").forEach((record, index) => {
    record.dataset.cursor = "PROJECT";
    record.classList.toggle("project-featured", index < 3);

    const scene = createElement("div", `project-depth-scene scene-${(index % 4) + 1}`);
    scene.setAttribute("aria-hidden", "true");
    scene.innerHTML = `
      <span class="project-depth-layer depth-back"></span>
      <span class="project-depth-layer depth-mid"></span>
      <span class="project-depth-layer depth-front"></span>
      <span class="project-depth-node node-one"></span>
      <span class="project-depth-node node-two"></span>
      <span class="project-depth-node node-three"></span>
    `;

    const signal = createElement("div", `project-signal signal-${index + 1}`);
    signal.setAttribute("aria-hidden", "true");
    signal.innerHTML = projectSignals[index] || projectSignals[0];

    record.prepend(scene, signal);
  });
}

function addVisualDetails() {
  const philosophy = document.querySelector(".philosophy-content");
  if (philosophy) {
    const words = createElement("p", "process-words");
    words.setAttribute("aria-label", "Build. Explore. Iterate. Refine. Engineer.");
    ["BUILD", "EXPLORE", "ITERATE", "REFINE", "ENGINEER"].forEach((word) => words.append(createElement("span", "", word)));
    philosophy.append(words);
  }
  const repoCount = document.querySelector(".repo-count");
  if (repoCount) {
    const metadata = createElement("span", "repo-live-meta", "LIVE INDEX / AUTO / PUBLIC API");
    repoCount.append(metadata);
  }
  const footer = document.querySelector(".site-footer");
  if (footer) {
    const manifesto = createElement("p", "footer-manifesto", "Build technology that makes difficult problems a little easier to solve.");
    footer.prepend(manifesto);
  }
}

function setupRevealsAndTimeline() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!motionAllowed || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  revealItems.forEach((item) => observer.observe(item));

  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-active", entry.isIntersecting));
  }, { rootMargin: "-35% 0px -46% 0px", threshold: .01 });
  document.querySelectorAll(".timeline li").forEach((item) => timelineObserver.observe(item));
}

function setupCommandMenu() {
  const menu = document.querySelector("[data-command-menu]");
  if (!menu) return;
  const open = () => menu.showModal();
  const close = () => menu.close();
  document.querySelector("[data-command-open]").addEventListener("click", open);
  document.querySelector("[data-command-close]").addEventListener("click", close);
  document.querySelectorAll("[data-command-link]").forEach((link) => link.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      menu.open ? close() : open();
    }
    if (menu.open && /^[1-5]$/.test(event.key)) {
      const link = document.querySelectorAll("[data-command-link]")[Number(event.key) - 1];
      if (link) link.click();
    }
  });
}

async function setupResumeLink() {
  const resumeLinks = document.querySelectorAll("[data-resume-link]");
  if (!resumeLinks.length) return;

  await Promise.all(Array.from(resumeLinks).map(async (link) => {
    try {
      const response = await fetch(link.href, { method: "HEAD" });
      if (!response.ok) link.hidden = true;
    } catch {
      link.hidden = true;
    }
  }));
}

function setupMagneticButtons() {
  if (!motionAllowed || !finePointer) return;
  document.querySelectorAll("[data-magnetic]").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      element.style.transform = `translate(${x * 6}px, ${y * 5}px)`;
    });
    element.addEventListener("pointerleave", () => { element.style.transform = ""; });
  });
}

function setupThemeToggle() {
  const toggle = document.querySelector("[data-theme-toggle]");
  const value = document.querySelector("[data-theme-value]");
  if (!toggle || !value) return;

  const applyTheme = (nextTheme) => {
    const resolvedTheme = nextTheme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", resolvedTheme);
    document.documentElement.style.colorScheme = resolvedTheme === "light" ? "light" : "dark";
    const themeMeta = document.querySelector("meta[name='theme-color']");
    if (themeMeta) {
      themeMeta.setAttribute("content", resolvedTheme === "light" ? "#f4f0e7" : "#090c0e");
    }

    try {
      localStorage.setItem(themeStorageKey, resolvedTheme);
    } catch {
      // storage is optional and should never break the portfolio
    }

    const isLight = resolvedTheme === "light";
    toggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    toggle.setAttribute("aria-pressed", String(isLight));
    value.textContent = isLight ? "Light" : "Dark";
  };

  const savedTheme = (() => {
    try {
      return localStorage.getItem(themeStorageKey);
    } catch {
      return null;
    }
  })();

  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  applyTheme(savedTheme || preferredTheme);

  toggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(currentTheme === "light" ? "dark" : "light");
  });
}

function setupCustomCursor() {
  if (!motionAllowed || !finePointer) return;
  const cursor = createElement("div", "cursor-system");
  cursor.setAttribute("aria-hidden", "true");
  cursor.append(createElement("span", "cursor-dot"), createElement("span", "cursor-ring"), createElement("span", "cursor-label", ""));
  document.body.append(cursor);
  document.body.classList.add("has-custom-cursor");
  const dot = cursor.querySelector(".cursor-dot");
  const ring = cursor.querySelector(".cursor-ring");
  const label = cursor.querySelector(".cursor-label");
  const position = { x: window.innerWidth / 2, y: window.innerHeight / 2, ringX: window.innerWidth / 2, ringY: window.innerHeight / 2 };
  let cursorFrame;
  const render = () => {
    position.ringX += (position.x - position.ringX) * .18;
    position.ringY += (position.y - position.ringY) * .18;
    dot.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
    ring.style.transform = `translate3d(${position.ringX}px, ${position.ringY}px, 0)`;
    label.style.transform = `translate3d(${position.ringX}px, ${position.ringY + 18}px, 0)`;
    cursorFrame = requestAnimationFrame(render);
  };
  window.addEventListener("pointermove", (event) => {
    position.x = event.clientX;
    position.y = event.clientY;
  }, { passive: true });
  document.querySelectorAll("a, button, summary, input, .project-record").forEach((element) => {
    element.addEventListener("pointerenter", () => {
      const state = element.dataset.cursor || (element.target === "_blank" ? "EXTERNAL" : "LINK");
      cursor.dataset.state = state.toLowerCase();
      label.textContent = state;
    });
    element.addEventListener("pointerleave", () => {
      cursor.dataset.state = "";
      label.textContent = "";
    });
  });
  render();
  window.addEventListener("pagehide", () => cancelAnimationFrame(cursorFrame), { once: true });
}

function getRepositoryCategory(repository) {
  const name = repository.name.toLowerCase();
  if (repositoryCategories[name]) return repositoryCategories[name];
  const language = (repository.language || "").toLowerCase();
  if (["html", "css", "javascript", "typescript"].some((token) => language.includes(token))) return "web";
  if (["jupyter notebook", "python", "sql", "r", "pandas", "numpy"].some((token) => language.includes(token))) return "data";
  return "experiment";
}

function isCuratedRepository(repository) {
  return featuredRepositories.has((repository.name || "").toLowerCase());
}

function isRecentRepository(repository) {
  if (!repository.updated_at) return false;
  const updatedAt = new Date(repository.updated_at).getTime();
  if (Number.isNaN(updatedAt)) return false;
  return Date.now() - updatedAt < recentRepoWindow;
}

function formatRelativeTimestamp(dateValue) {
  const value = new Date(dateValue).getTime();
  if (Number.isNaN(value)) return "Updated recently";
  const delta = Date.now() - value;
  const minutes = Math.max(1, Math.round(delta / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.round(days / 30);
  return `${months}mo ago`;
}

function buildRepositoryOverview(repository) {
  const rawName = repository.name || "Repository";
  const homepage = typeof repository.homepage === "string" && repository.homepage.trim() ? repository.homepage.trim() : "";
  return {
    name: rawName,
    description: repository.description || "A public repository in Udit Deval’s working index.",
    language: repository.language || "Mixed",
    html_url: repository.html_url || `https://github.com/${githubUser}`,
    homepage,
    stars: repository.stargazers_count || 0,
    forks: repository.forks_count || 0,
    updated_at: repository.updated_at || new Date().toISOString(),
    created_at: repository.created_at || new Date().toISOString(),
    archived: Boolean(repository.archived),
    fork: Boolean(repository.fork)
  };
}

function createRepositoryCard(repository, index = 0) {
  const category = getRepositoryCategory(repository);
  const card = createElement("article", "repo-card");
  card.style.animationDelay = `${Math.min(index * 65, 260)}ms`;
  card.dataset.cursor = "EXTERNAL";

  const top = createElement("div", "repo-card-top");
  const label = createElement("span", "", category.toUpperCase());
  const language = createElement("span", "", repository.language || "MIXED");
  top.append(label, language);

  const badge = createElement("span", "repo-badge", isRecentRepository(repository) ? "NEW" : "RECENT");
  const title = createElement("h3", "", repository.name);
  const description = createElement("p", "", repository.description || "A public repository in Udit Deval’s working index.");

  const meta = createElement("div", "repo-card-meta");
  meta.append(createElement("span", "", `Updated ${formatRelativeTimestamp(repository.updated_at)}`));
  meta.append(createElement("span", "", `${repository.stargazers_count || 0} stars`));

  const footer = createElement("div", "repo-card-footer");
  const source = document.createElement("a");
  source.href = repository.html_url;
  source.target = "_blank";
  source.rel = "noreferrer";
  source.dataset.cursor = "EXTERNAL";
  source.textContent = "View repository ↗";
  footer.append(source);

  if (repository.homepage && /^https?:\/\//i.test(repository.homepage)) {
    const live = document.createElement("a");
    live.href = repository.homepage;
    live.target = "_blank";
    live.rel = "noreferrer";
    live.dataset.cursor = "EXTERNAL";
    live.textContent = "Live ↗";
    footer.append(live);
  }

  card.append(top, badge, title, description, meta, footer);
  return card;
}

function setupRepositoryExplorer() {
  const grid = document.querySelector("[data-repo-grid]");
  const count = document.querySelector("[data-repo-count]");
  const status = document.querySelector("[data-repo-status]");
  const search = document.querySelector("[data-repo-search]");
  const filters = [...document.querySelectorAll("[data-repo-filter]")];
  if (!grid || !count || !status || !search) return;

  let repositories = [];
  let activeFilter = "all";
  let lastSynchronized = null;

  const setStatus = (message) => {
    if (!status) return;
    status.textContent = message;
  };

  const render = () => {
    const query = search.value.trim().toLowerCase();
    const visible = repositories.filter((repository) => {
      const category = getRepositoryCategory(repository);
      const searchable = `${repository.name} ${repository.description || ""} ${repository.language || ""}`.toLowerCase();
      return (activeFilter === "all" || category === activeFilter) && searchable.includes(query);
    });

    grid.replaceChildren();
    if (!visible.length) {
      const empty = createElement("p", "repo-empty", "No matching public repositories in the current index.");
      grid.append(empty);
      return;
    }

    visible.forEach((repository, index) => grid.append(createRepositoryCard(repository, index)));
  };

  const useRepositories = (response, state) => {
    const allPublic = Array.isArray(response)
      ? response
          .map((repository) => buildRepositoryOverview(repository))
          .filter((repository) => !repository.fork && !repository.archived && repository.name && repository.name !== "uditdeval")
          .filter((repository) => !isCuratedRepository(repository))
      : [];

    repositories = [...allPublic].sort((left, right) => {
      const leftTime = new Date(left.updated_at).getTime();
      const rightTime = new Date(right.updated_at).getTime();
      return rightTime - leftTime;
    });

    lastSynchronized = Date.now();
    count.textContent = String(repositories.length);
    setStatus(state || "Synchronized with GitHub’s public API.");
    render();
  };

  const readCache = () => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(repoCacheKey) || "null");
      if (!cached || !Array.isArray(cached.repositories)) return null;
      const isFresh = Date.now() - cached.timestamp < repoCacheLifetime;
      return isFresh ? cached.repositories : null;
    } catch {
      return null;
    }
  };

  const persistCache = (repositoriesData) => {
    try {
      sessionStorage.setItem(repoCacheKey, JSON.stringify({ timestamp: Date.now(), repositories: repositoriesData }));
    } catch {
      // cache is optional and should never break the portfolio
    }
  };

  const showFallback = (message = "Graceful fallback active.") => {
    grid.replaceChildren();
    const empty = createElement("p", "repo-empty");
    empty.append(document.createTextNode("Live repository data is unavailable right now. "));
    const link = document.createElement("a");
    link.href = `https://github.com/${githubUser}`;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = "Explore the GitHub profile ↗";
    empty.append(link);
    grid.append(empty);
    setStatus(message);
  };

  const fetchAllRepositories = async () => {
    const all = [];
    let page = 1;
    const perPage = 100;

    while (page <= 10) {
      const response = await fetch(`https://api.github.com/users/${githubUser}/repos?per_page=${perPage}&page=${page}&sort=updated&direction=desc`, {
        headers: { Accept: "application/vnd.github+json" }
      });

      if (response.status === 403 || response.status === 429) {
        throw new Error("GitHub rate limit or access restriction");
      }
      if (!response.ok) {
        throw new Error(`GitHub request failed with status ${response.status}`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("Unexpected GitHub response payload");
      }
      if (!data.length) break;

      all.push(...data);
      if (data.length < perPage) break;
      page += 1;
    }

    return all;
  };

  const loadFreshRepositories = async () => {
    try {
      const fresh = await fetchAllRepositories();
      if (!fresh.length) {
        showFallback("GitHub is responding without public repositories.");
        return;
      }
      persistCache(fresh);
      useRepositories(fresh, "Updated from GitHub’s public API.");
    } catch {
      const cached = readCache();
      if (cached) {
        useRepositories(cached, "Cached repository snapshot active.");
        return;
      }
      showFallback("Graceful fallback active.");
    }
  };

  const initialise = () => {
    const cached = readCache();
    if (cached) {
      useRepositories(cached, "Recent public snapshot.");
      return;
    }
    loadFreshRepositories();
  };

  filters.forEach((button) => button.addEventListener("click", () => {
    activeFilter = button.dataset.repoFilter;
    filters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    render();
  }));

  search.addEventListener("input", render);
  initialise();
}

enhanceNavigation();
setupThemeToggle();
setupSectionVisuals();
setupSystemMap();
enhanceHero();
decorateProjects();
addVisualDetails();
setupRevealsAndTimeline();
setupCommandMenu();
setupResumeLink();
setupMagneticButtons();
setupCustomCursor();
setupRepositoryExplorer();
document.querySelector("[data-year]").textContent = new Date().getFullYear();
document.body.dataset.sectionTheme = "distributed";
requestAnimationFrame(() => document.body.classList.add("is-ready"));
