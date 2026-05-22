document.addEventListener("DOMContentLoaded", () => {
  // Initialize the dynamic canvas
  const canvas = document.querySelector("canvas.cinematic-bg");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  // Resize bounds safely
  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Track cursor position for proximity animations
  const mouse = { x: null, y: null, radius: 150 };
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Identify active directory pathway
  const path = window.location.pathname;

  if (path.includes("/website-engineering/")) {
    runWebEngineeringGrid(ctx, () => width, () => height, mouse);
  } else if (path.includes("/advanced-seo/")) {
    runProgrammaticSEONodes(ctx, () => width, () => height, mouse);
  } else if (path.includes("/ai-workflows/")) {
    runAIWorkflowsPathfinders(ctx, () => width, () => height, mouse);
  } else {
    runBrandHubConstellation(ctx, () => width, () => height, mouse);
  }
});

/* ==========================================
   1. BRAND HUB: Dynamic Constellation Loop
   ========================================== */
function runBrandHubConstellation(ctx, getWidth, getHeight, mouse) {
  const particles = [];
  const particleCount = 75;

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * getWidth();
      this.y = Math.random() * getHeight();
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 1.5 + 1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Bounce boundaries
      if (this.x < 0 || this.x > getWidth()) this.vx *= -1;
      if (this.y < 0 || this.y > getHeight()) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(248, 249, 250, 0.4)";
      ctx.fill();
    }
  }

  // Populate particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, getWidth(), getHeight());

    // Connect particles and cursor
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      p1.update();
      p1.draw();

      // Proximity connection to mouse
      if (mouse.x !== null) {
        const dx = p1.x - mouse.x;
        const dy = p1.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius) {
          const alpha = (1 - dist / mouse.radius) * 0.2;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(199, 44, 72, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Proximity connection to other particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.15;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(248, 249, 250, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================
   2. WEB ENGINEERING: Flowing Data Grid
   ========================================== */
function runWebEngineeringGrid(ctx, getWidth, getHeight, mouse) {
  const gridSpacing = 60;
  const pulses = [];
  
  class GridPulse {
    constructor(x, y, dirX, dirY) {
      this.x = x;
      this.y = y;
      this.dirX = dirX;
      this.dirY = dirY;
      this.speed = 2;
      this.life = 100;
    }
    update() {
      this.x += this.dirX * this.speed;
      this.y += this.dirY * this.speed;
      this.life--;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${this.life / 100})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#D4AF37";
      ctx.fill();
      ctx.shadowBlur = 0; // reset
    }
  }

  function animate() {
    ctx.clearRect(0, 0, getWidth(), getHeight());
    
    const w = getWidth();
    const h = getHeight();

    // Draw static clean grid background
    ctx.strokeStyle = "rgba(255, 255, 255, 0.015)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Spawn pulses occasionally at grid intersections
    if (Math.random() < 0.15) {
      const spawnX = Math.floor((Math.random() * w) / gridSpacing) * gridSpacing;
      const spawnY = Math.floor((Math.random() * h) / gridSpacing) * gridSpacing;
      const dir = Math.random() < 0.5;
      const sign = Math.random() < 0.5 ? 1 : -1;
      pulses.push(new GridPulse(spawnX, spawnY, dir ? sign : 0, dir ? 0 : sign));
    }

    // Update and draw pulses
    for (let i = pulses.length - 1; i >= 0; i--) {
      const pulse = pulses[i];
      pulse.update();
      pulse.draw();
      if (pulse.life <= 0 || pulse.x < 0 || pulse.x > w || pulse.y < 0 || pulse.y > h) {
        pulses.splice(i, 1);
      }
    }

    // High-performance hover grid distortion
    if (mouse.x !== null) {
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 80, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(212, 175, 55, 0.02)";
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================
   3. PROGRAMMATIC SEO: Database Crawler Node
   ========================================== */
function runProgrammaticSEONodes(ctx, getWidth, getHeight, mouse) {
  const nodes = [];
  const connectionDistance = 150;

  class SeoNode {
    constructor() {
      this.x = Math.random() * getWidth();
      this.y = Math.random() * getHeight();
      this.radius = Math.random() * 2 + 1;
      this.status = "idle"; // "idle" or "crawled"
      this.crawlTimer = 0;
    }
    update() {
      // Trigger random crawl state
      if (this.status === "idle" && Math.random() < 0.002) {
        this.status = "crawled";
        this.crawlTimer = 60; // 1 second flash
      }

      if (this.status === "crawled") {
        this.crawlTimer--;
        if (this.crawlTimer <= 0) {
          this.status = "idle";
        }
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius + (this.status === "crawled" ? 2 : 0), 0, Math.PI * 2);
      ctx.fillStyle = this.status === "crawled" ? "#D4AF37" : "rgba(166, 172, 175, 0.2)";
      if (this.status === "crawled") {
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#D4AF37";
      }
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  // Populate nodes
  for (let i = 0; i < 60; i++) {
    nodes.push(new SeoNode());
  }

  function animate() {
    ctx.clearRect(0, 0, getWidth(), getHeight());

    for (let i = 0; i < nodes.length; i++) {
      const n1 = nodes[i];
      n1.update();
      n1.draw();

      // Proximity web connections
      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dx = n1.x - n2.x;
        const dy = n1.y - n2.y;
        const dist = Math.hypot(dx, dy);

        if (dist < connectionDistance) {
          // If either is crawling, draw active glowing link
          const isActive = n1.status === "crawled" || n2.status === "crawled";
          const alpha = (1 - dist / connectionDistance) * (isActive ? 0.4 : 0.08);
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = isActive ? `rgba(212, 175, 55, ${alpha})` : `rgba(166, 172, 175, ${alpha})`;
          ctx.lineWidth = isActive ? 1.5 : 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================
   4. AI WORKFLOWS: Neural Pathfinders
   ========================================== */
function runAIWorkflowsPathfinders(ctx, getWidth, getHeight, mouse) {
  const nodes = [];
  const pathfinders = [];
  
  // Set up logical neural nodes
  const setupNodes = () => {
    nodes.length = 0;
    const cols = 6;
    const rows = 4;
    const w = getWidth();
    const h = getHeight();
    
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        nodes.push({
          x: (c + 0.5) * (w / cols) + (Math.random() - 0.5) * 80,
          y: (r + 0.5) * (h / rows) + (Math.random() - 0.5) * 80,
          neighbors: []
        });
      }
    }

    // Connect node pathways
    for (let i = 0; i < nodes.length; i++) {
      const n1 = nodes[i];
      // Connect to nearest 2-3 nodes
      const distances = nodes
        .map((n2, idx) => ({ idx, dist: Math.hypot(n1.x - n2.x, n1.y - n2.y) }))
        .filter(d => d.idx !== i)
        .sort((a, b) => a.dist - b.dist);
      
      for (let k = 0; k < Math.min(3, distances.length); k++) {
        n1.neighbors.push(distances[k].idx);
      }
    }
  };

  setupNodes();
  window.addEventListener("resize", setupNodes);

  class Pathfinder {
    constructor() {
      this.nodeIdx = Math.floor(Math.random() * nodes.length);
      const node = nodes[this.nodeIdx];
      this.x = node.x;
      this.y = node.y;
      this.targetIdx = node.neighbors[Math.floor(Math.random() * node.neighbors.length)];
      this.progress = 0;
      this.speed = Math.random() * 0.01 + 0.005;
    }
    update() {
      this.progress += this.speed;
      const start = nodes[this.nodeIdx];
      const end = nodes[this.targetIdx];
      
      if (!start || !end) {
        this.progress = 1.1; // reset
        return;
      }

      this.x = start.x + (end.x - start.x) * this.progress;
      this.y = start.y + (end.y - start.y) * this.progress;

      if (this.progress >= 1) {
        this.nodeIdx = this.targetIdx;
        const current = nodes[this.nodeIdx];
        if (current && current.neighbors.length > 0) {
          this.targetIdx = current.neighbors[Math.floor(Math.random() * current.neighbors.length)];
        }
        this.progress = 0;
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#E2E4E6";
      ctx.shadowBlur = 8;
      ctx.shadowColor = "#C72C48";
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  // Populate pathfinders
  for (let i = 0; i < 20; i++) {
    pathfinders.push(new Pathfinder());
  }

  function animate() {
    ctx.clearRect(0, 0, getWidth(), getHeight());

    // Draw static clean pipelines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const n1 = nodes[i];
      n1.neighbors.forEach(nIdx => {
        const n2 = nodes[nIdx];
        if (n2) {
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.stroke();
        }
      });
    }

    // Draw static neural junctions
    for (let i = 0; i < nodes.length; i++) {
      ctx.beginPath();
      ctx.arc(nodes[i].x, nodes[i].y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(248, 249, 250, 0.1)";
      ctx.fill();
    }

    // Update and draw pathfinder operations
    pathfinders.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }
  animate();
}

