// Kolam Art Generator - Cleaned implementation

class KolamGenerator {
  constructor() {
    this.canvas = document.getElementById('kolamCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.isDrawing = false;
    this.showGrid = true;
    this.gridSize = 20;
    this.strokeWidth = 3;
    this.currentColor = '#ffffff';
    this.symmetry = 8;
    this.history = [];
    this.points = [];
    
    // Interactive art properties
    this.animationFrame = null;
    this.time = 0;
    this.isInteractive = true;
    this.particles = [];
    this.mousePos = { x: 300, y: 300 };
    this.autoPatterns = [];

    this.init();
  }

  init() {
    this.setupCanvas();
    this.bindEvents();
    this.startInteractiveArt();
    console.log('KolamGenerator initialized with interactive art', { gridSize: this.gridSize, symmetry: this.symmetry });
  }

  setupCanvas() {
    this.canvas.width = 600;
    this.canvas.height = 600;
    this.centerX = this.canvas.width / 2;
    this.centerY = this.canvas.height / 2;

    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
  }

  drawBackground() {
    this.ctx.save();

    const gradient = this.ctx.createRadialGradient(
      this.centerX,
      this.centerY,
      0,
      this.centerX,
      this.centerY,
      350
    );
    // darker / black background
    gradient.addColorStop(0, '#0b0b0b');
    gradient.addColorStop(0.5, '#000000');
    gradient.addColorStop(1, '#000000');

    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // subtle light specks to add depth on a dark background
    for (let i = 0; i < 140; i++) {
      const x = Math.random() * this.canvas.width;
      const y = Math.random() * this.canvas.height;
      const size = Math.random() * 1.1;
      const opacity = Math.random() * 0.04;

      this.ctx.fillStyle = `rgba(255,255,255,${opacity})`;
      this.ctx.beginPath();
      this.ctx.arc(x, y, size, 0, Math.PI * 2);
      this.ctx.fill();
    }

    this.ctx.restore();
  }

  drawDots() {
    if (!this.showGrid) return;

    this.ctx.save();

    const dotSpacing = this.gridSize * 2;
    const dotRadius = 4;

    for (let x = dotSpacing; x < this.canvas.width; x += dotSpacing) {
      for (let y = dotSpacing; y < this.canvas.height; y += dotSpacing) {
        // white dot with a subtle glow to stand out on black
        this.ctx.fillStyle = '#FFFFFF';
        this.ctx.shadowColor = 'rgba(255,255,255,0.18)';
        this.ctx.shadowBlur = 6;
        this.ctx.shadowOffsetX = 0;
        this.ctx.shadowOffsetY = 0;

        this.ctx.beginPath();
        this.ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
        this.ctx.fill();

        // inner bright core
        this.ctx.shadowBlur = 0;
        this.ctx.fillStyle = 'rgba(255,255,255,0.95)';
        this.ctx.beginPath();
        this.ctx.arc(x, y, dotRadius * 0.45, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }

    this.ctx.restore();
  }

  bindEvents() {
    // Mouse tracking for interactive effects
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mousePos.x = ((e.clientX - rect.left) / rect.width) * this.canvas.width;
      this.mousePos.y = ((e.clientY - rect.top) / rect.height) * this.canvas.height;
      
      if (!this.isDrawing) {
        this.addParticle(this.mousePos.x, this.mousePos.y);
      }
    });

    // Mouse events for drawing
    this.canvas.addEventListener('mousedown', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * this.canvas.width;
      const y = ((e.clientY - rect.top) / rect.height) * this.canvas.height;
      this.startDrawing({ offsetX: x, offsetY: y });
    });

    this.canvas.addEventListener('mouseup', this.stopDrawing.bind(this));
    this.canvas.addEventListener('mouseleave', this.stopDrawing.bind(this));

    // Touch events
    this.canvas.addEventListener('touchstart', this.handleTouch.bind(this), { passive: false });
    this.canvas.addEventListener('touchmove', this.handleTouch.bind(this), { passive: false });
    this.canvas.addEventListener('touchend', this.stopDrawing.bind(this));

    // Controls
    const showGridEl = document.getElementById('showGrid');
    const gridSizeEl = document.getElementById('gridSize');
    const strokeWidthEl = document.getElementById('strokeWidth');
    const colorPickerEl = document.getElementById('colorPicker');
    const symmetryEl = document.getElementById('symmetry');

    if (showGridEl) showGridEl.addEventListener('change', (e) => {
      this.showGrid = e.target.checked;
    });

    if (gridSizeEl) gridSizeEl.addEventListener('input', (e) => {
      this.gridSize = parseInt(e.target.value, 10) || 20;
    });

    if (strokeWidthEl) strokeWidthEl.addEventListener('input', (e) => {
      this.strokeWidth = parseInt(e.target.value, 10) || 3;
    });

    if (colorPickerEl) colorPickerEl.addEventListener('change', (e) => {
      this.currentColor = e.target.value;
    });

    if (symmetryEl) symmetryEl.addEventListener('change', (e) => {
      this.symmetry = parseInt(e.target.value, 10) || 1;
    });

    const clearBtn = document.getElementById('clearCanvas');
    const undoBtn = document.getElementById('undoLast');
    const downloadBtn = document.getElementById('downloadImage');

    if (clearBtn) clearBtn.addEventListener('click', () => this.clearCanvas());
    if (undoBtn) undoBtn.addEventListener('click', () => this.undo());
    if (downloadBtn) downloadBtn.addEventListener('click', () => this.downloadImage());

    const lotusBtn = document.getElementById('lotusPattern');
    const spiralBtn = document.getElementById('spiralPattern');
    const rangoliBtn = document.getElementById('rangoliPattern');
    const mandalaBtn = document.getElementById('mandalaPattern');

    if (lotusBtn) lotusBtn.addEventListener('click', () => this.drawLotusPattern());
    if (spiralBtn) spiralBtn.addEventListener('click', () => this.drawSpiralPattern());
    if (rangoliBtn) rangoliBtn.addEventListener('click', () => this.drawRangoliPattern());
    if (mandalaBtn) mandalaBtn.addEventListener('click', () => this.drawMandalaPattern());

    const autoBtn = document.getElementById('autoKolam');
    if (autoBtn) {
      autoBtn.addEventListener('click', () => this.generateKolam());
      console.log('Auto Kolam button bound');
    } else {
      console.warn('Auto Kolam button not found during bindEvents');
    }
  }

  // Interactive Art System
  startInteractiveArt() {
    this.generateInitialPattern();
    this.animate();
  }

  generateInitialPattern() {
    // Create beautiful initial Kolam pattern
    this.autoPatterns = [];
    const patterns = [
      { type: 'spiral', phase: 0, radius: 80, speed: 0.02 },
      { type: 'petal', phase: Math.PI/3, radius: 120, speed: 0.015 },
      { type: 'wave', phase: Math.PI/2, radius: 160, speed: 0.01 }
    ];
    this.autoPatterns = patterns;
  }

  animate() {
    this.time += 0.016; // ~60fps
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.drawBackground();
    this.drawDots();
    
    // Draw animated patterns
    this.drawAnimatedPatterns();
    
    // Draw interactive particles
    this.updateAndDrawParticles();
    
    // Draw user-drawn history
    this.drawUserHistory();
    
    this.animationFrame = requestAnimationFrame(() => this.animate());
  }

  drawAnimatedPatterns() {
    this.autoPatterns.forEach(pattern => {
      const points = this.generatePatternPoints(pattern);
      if (points.length > 1) {
        this.drawSmoothCurve(points, this.getPatternColor(pattern), 2);
      }
    });
  }

  generatePatternPoints(pattern) {
    const points = [];
    const centerX = this.centerX;
    const centerY = this.centerY;
    const time = this.time * pattern.speed;
    
    switch (pattern.type) {
      case 'spiral':
        for (let t = 0; t < Math.PI * 4; t += 0.1) {
          const r = pattern.radius * (0.3 + 0.7 * t / (Math.PI * 4));
          const wobble = Math.sin(t * 3 + time) * 15;
          points.push({
            x: centerX + (r + wobble) * Math.cos(t + time),
            y: centerY + (r + wobble) * Math.sin(t + time)
          });
        }
        break;
        
      case 'petal':
        const petals = 8;
        for (let p = 0; p < petals; p++) {
          const baseAngle = (p / petals) * Math.PI * 2;
          for (let t = 0; t <= 1; t += 0.05) {
            const angle = baseAngle + Math.sin(t * Math.PI + time) * 0.3;
            const r = pattern.radius * (0.3 + 0.7 * Math.sin(t * Math.PI));
            const pulse = 1 + Math.sin(time * 2) * 0.1;
            points.push({
              x: centerX + r * pulse * Math.cos(angle),
              y: centerY + r * pulse * Math.sin(angle)
            });
          }
        }
        break;
        
      case 'wave':
        for (let t = 0; t <= Math.PI * 2; t += 0.05) {
          const waves = 6;
          const r = pattern.radius + Math.sin(t * waves + time * 2) * 30;
          const breathing = 1 + Math.sin(time) * 0.15;
          points.push({
            x: centerX + r * breathing * Math.cos(t),
            y: centerY + r * breathing * Math.sin(t)
          });
        }
        break;
    }
    
    return points;
  }

  getPatternColor(pattern) {
    const hue = (this.time * 20 + pattern.phase * 60) % 360;
    const alpha = 0.6 + Math.sin(this.time * 2) * 0.2;
    return `hsla(${hue}, 70%, 75%, ${alpha})`;
  }

  addParticle(x, y) {
    if (this.particles.length < 50) {
      this.particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        life: 1.0,
        decay: 0.02 + Math.random() * 0.02,
        size: 2 + Math.random() * 3
      });
    }
  }

  updateAndDrawParticles() {
    this.particles = this.particles.filter(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      p.vx *= 0.98;
      p.vy *= 0.98;
      
      if (p.life > 0) {
        this.ctx.save();
        this.ctx.globalAlpha = p.life;
        this.ctx.fillStyle = '#ffffff';
        this.ctx.shadowColor = '#ffffff';
        this.ctx.shadowBlur = 10;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
        return true;
      }
      return false;
    });
  }

  drawUserHistory() {
    this.history.forEach((path) => {
      if (path.snapped) {
        this.drawLines(path.points, path.color, path.width);
        if (path.symmetry > 1) {
          for (let i = 1; i < path.symmetry; i++) {
            const angle = (2 * Math.PI * i) / path.symmetry;
            const rotatedPoints = path.points.map((p) => this.rotatePoint(p, angle));
            this.drawLines(rotatedPoints, path.color, path.width);
          }
        }
      } else {
        this.drawSmoothCurve(path.points, path.color, path.width);
        if (path.symmetry > 1) {
          for (let i = 1; i < path.symmetry; i++) {
            const angle = (2 * Math.PI * i) / path.symmetry;
            const rotatedPoints = path.points.map((p) => this.rotatePoint(p, angle));
            this.drawSmoothCurve(rotatedPoints, path.color, path.width);
          }
        }
      }
    });
  }

  handleTouch(e) {
    e.preventDefault();
    const t = e.touches && e.touches[0];
    if (!t) return;

    const rect = this.canvas.getBoundingClientRect();
    const x = ((t.clientX - rect.left) / rect.width) * this.canvas.width;
    const y = ((t.clientY - rect.top) / rect.height) * this.canvas.height;

    if (e.type === 'touchstart') this.startDrawing({ offsetX: x, offsetY: y });
    else if (e.type === 'touchmove') this.draw({ offsetX: x, offsetY: y });
  }

  startDrawing(e) {
    this.isDrawing = true;
    this.points = [];
    let pt = { x: e.offsetX, y: e.offsetY };

    // If grid is enabled, snap to the nearest grid dot
    if (this.showGrid) pt = this.getSnappedPoint(pt.x, pt.y);

    this.points.push(pt);
  }

  draw(e) {
    if (!this.isDrawing) return;

    let pt = { x: e.offsetX, y: e.offsetY };
    if (this.showGrid) pt = this.getSnappedPoint(pt.x, pt.y);

    // Avoid pushing duplicate consecutive points
    const last = this.points[this.points.length - 1];
    if (!last || last.x !== pt.x || last.y !== pt.y) {
      this.points.push(pt);
    }

    // Draw immediately during interaction
    if (this.points.length > 1) {
      this.ctx.save();
      if (this.showGrid) {
        this.drawLines(this.points, this.currentColor, this.strokeWidth);
        if (this.symmetry > 1) {
          for (let i = 1; i < this.symmetry; i++) {
            const angle = (2 * Math.PI * i) / this.symmetry;
            const rotatedPoints = this.points.map((p) => this.rotatePoint(p, angle));
            this.drawLines(rotatedPoints, this.currentColor, this.strokeWidth);
          }
        }
      } else {
        this.drawSmoothCurve(this.points, this.currentColor, this.strokeWidth);
        if (this.symmetry > 1) {
          for (let i = 1; i < this.symmetry; i++) {
            const angle = (2 * Math.PI * i) / this.symmetry;
            const rotatedPoints = this.points.map((p) => this.rotatePoint(p, angle));
            this.drawSmoothCurve(rotatedPoints, this.currentColor, this.strokeWidth);
          }
        }
      }
      this.ctx.restore();
    }
  }

  stopDrawing() {
    if (!this.isDrawing) return;
    this.isDrawing = false;

    if (this.points.length > 1) {
      this.history.push({ points: [...this.points], color: this.currentColor, width: this.strokeWidth, symmetry: this.symmetry, snapped: !!this.showGrid });
    }

    this.points = [];
  }

  // Draw straight lines between a list of points (used for grid-snapped traces)
  drawLines(points, color, width) {
    if (!points || points.length < 2) return;

    this.ctx.save();

    if ((color || '').toLowerCase() === '#ffffff') {
      this.ctx.shadowColor = 'rgba(255,255,255,0.65)';
      this.ctx.shadowBlur = 8;
    } else {
      this.ctx.shadowColor = 'rgba(0,0,0,0.25)';
      this.ctx.shadowBlur = 2;
    }

    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = width;
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';

    this.ctx.beginPath();
    this.ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      this.ctx.lineTo(points[i].x, points[i].y);
    }
    this.ctx.stroke();

    this.ctx.restore();
  }

  // Snap a coordinate to the nearest grid dot based on current gridSize
  getSnappedPoint(x, y) {
    const dotSpacing = this.gridSize * 2;
    const min = dotSpacing;
    const maxX = this.canvas.width - dotSpacing;
    const maxY = this.canvas.height - dotSpacing;

    const ix = Math.round((x - min) / dotSpacing);
    const iy = Math.round((y - min) / dotSpacing);

    const sx = Math.min(Math.max(min + ix * dotSpacing, min), maxX);
    const sy = Math.min(Math.max(min + iy * dotSpacing, min), maxY);

    return { x: sx, y: sy };
  }

  redraw() {
    // This method is now replaced by the animation loop
    // Static redraw for non-animated elements only
  }

  clearCanvas() {
    this.history = [];
    this.points = [];
    this.particles = [];
  }

  undo() {
    if (this.history.length > 0) {
      this.history.pop();
      this.redraw();
    }
  }

  downloadImage() {
    const temp = document.createElement('canvas');
    temp.width = this.canvas.width;
    temp.height = this.canvas.height;
    const tctx = temp.getContext('2d');
    tctx.drawImage(this.canvas, 0, 0);
    const link = document.createElement('a');
    link.download = 'kolam-pattern.png';
    link.href = temp.toDataURL();
    link.click();
  }

  drawLotusPattern() {
    this.clearCanvas();
    const petals = 8;
    const radius = 100;
    for (let i = 0; i < petals; i++) {
      const angle = (2 * Math.PI * i) / petals;
      const points = [];
      for (let t = 0; t <= 1; t += 0.05) {
        const petalAngle = angle + Math.PI * 0.25 * Math.sin(t * Math.PI);
        const r = radius * (0.3 + 0.7 * Math.sin(t * Math.PI));
        points.push({ x: this.centerX + r * Math.cos(petalAngle), y: this.centerY + r * Math.sin(petalAngle) });
      }
      this.history.push({ points, color: this.currentColor, width: this.strokeWidth, symmetry: 1 });
    }
    this.redraw();
  }

  drawSpiralPattern() {
    this.clearCanvas();
    const points = [];
    const rotations = 3;
    const maxRadius = 180;
    for (let t = 0; t <= 1; t += 0.01) {
      const angle = t * rotations * 2 * Math.PI;
      const radius = t * maxRadius;
      points.push({ x: this.centerX + radius * Math.cos(angle), y: this.centerY + radius * Math.sin(angle) });
    }
    this.history.push({ points, color: this.currentColor, width: this.strokeWidth, symmetry: 1 });
    this.redraw();
  }

  drawRangoliPattern() {
    this.clearCanvas();
    for (let ring = 0; ring < 3; ring++) {
      const radius = 60 + ring * 50;
      const points = [];
      const waves = 6 + ring * 2;
      for (let t = 0; t <= 1; t += 0.01) {
        const angle = t * 2 * Math.PI;
        const waveRadius = radius + 20 * Math.sin(angle * waves);
        points.push({ x: this.centerX + waveRadius * Math.cos(angle), y: this.centerY + waveRadius * Math.sin(angle) });
      }
      this.history.push({ points, color: this.currentColor, width: this.strokeWidth, symmetry: 1 });
    }
    this.redraw();
  }

  drawMandalaPattern() {
    this.clearCanvas();
    const layers = 4;
    for (let layer = 0; layer < layers; layer++) {
      const radius = 40 + layer * 40;
      const segments = 6 + layer * 2;
      for (let i = 0; i < segments; i++) {
        const angle1 = (2 * Math.PI * i) / segments;
        const angle2 = (2 * Math.PI * (i + 1)) / segments;
        const points = [];
        for (let t = 0; t <= 1; t += 0.05) {
          const angle = angle1 + (angle2 - angle1) * t;
          const bulge = Math.sin(t * Math.PI) * radius * 0.3;
          const r = radius + bulge;
          points.push({ x: this.centerX + r * Math.cos(angle), y: this.centerY + r * Math.sin(angle) });
        }
        this.history.push({ points, color: this.currentColor, width: this.strokeWidth, symmetry: 1 });
      }
    }
    this.redraw();
  }

  // Generate beautiful curved Kolam patterns
  generateKolam() {
    console.log('generateKolam invoked', { gridSize: this.gridSize, symmetry: this.symmetry });
    this.clearCanvas();

    const dotSpacing = this.gridSize * 2;
    const patterns = [
      () => this.generatePetalPattern(),
      () => this.generateWavePattern(),
      () => this.generateConcentricLoops(),
      () => this.generateInterlacedPattern()
    ];

    // Generate 2-3 different pattern types
    const numPatterns = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < numPatterns; i++) {
      const pattern = patterns[Math.floor(Math.random() * patterns.length)];
      pattern();
    }

    console.log('generateKolam finished, history length =', this.history.length);
    this.redraw();
  }

  // Generate flowing petal-like curves around dots
  generatePetalPattern() {
    const dotSpacing = this.gridSize * 2;
    const petalCount = 6 + Math.floor(Math.random() * 6);
    
    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2;
      const radius = dotSpacing * (2 + Math.random() * 2);
      const points = [];
      
      // Create smooth petal shape with bezier-like curves
      for (let t = 0; t <= 1; t += 0.02) {
        const petalAngle = angle + Math.sin(t * Math.PI) * 0.8;
        const r = radius * (0.3 + 0.7 * Math.sin(t * Math.PI));
        const wobble = Math.sin(t * Math.PI * 4) * dotSpacing * 0.15;
        
        points.push({
          x: this.centerX + (r + wobble) * Math.cos(petalAngle),
          y: this.centerY + (r + wobble) * Math.sin(petalAngle)
        });
      }
      
      this.history.push({ 
        points, 
        color: this.currentColor, 
        width: this.strokeWidth + 1, 
        symmetry: 1, 
        snapped: false 
      });
    }
  }

  // Generate wave patterns that flow between dots
  generateWavePattern() {
    const dotSpacing = this.gridSize * 2;
    const rings = 2 + Math.floor(Math.random() * 3);
    
    for (let ring = 0; ring < rings; ring++) {
      const baseRadius = dotSpacing * (ring + 1.5);
      const waves = 8 + ring * 4;
      const points = [];
      
      for (let t = 0; t <= Math.PI * 2; t += 0.03) {
        const waveAmplitude = dotSpacing * (0.3 + Math.sin(t * 2) * 0.2);
        const r = baseRadius + Math.sin(t * waves) * waveAmplitude;
        
        points.push({
          x: this.centerX + r * Math.cos(t),
          y: this.centerY + r * Math.sin(t)
        });
      }
      
      this.history.push({ 
        points, 
        color: this.currentColor, 
        width: this.strokeWidth, 
        symmetry: 1, 
        snapped: false 
      });
    }
  }

  // Generate concentric loops with organic variation
  generateConcentricLoops() {
    const dotSpacing = this.gridSize * 2;
    const loops = 3 + Math.floor(Math.random() * 2);
    
    for (let loop = 0; loop < loops; loop++) {
      const baseRadius = dotSpacing * (loop + 0.8);
      const points = [];
      const variation = Math.random() * 0.4 + 0.1;
      
      for (let t = 0; t <= Math.PI * 2; t += 0.025) {
        const noise = Math.sin(t * 7) * Math.cos(t * 11) * variation;
        const r = baseRadius + dotSpacing * noise;
        
        points.push({
          x: this.centerX + r * Math.cos(t),
          y: this.centerY + r * Math.sin(t)
        });
      }
      
      this.history.push({ 
        points, 
        color: this.currentColor, 
        width: this.strokeWidth, 
        symmetry: 1, 
        snapped: false 
      });
    }
  }

  // Generate interlaced figure-8 and loop patterns
  generateInterlacedPattern() {
    const dotSpacing = this.gridSize * 2;
    const segments = 4 + Math.floor(Math.random() * 4);
    
    for (let seg = 0; seg < segments; seg++) {
      const angle = (seg / segments) * Math.PI * 2;
      const points = [];
      const radius = dotSpacing * (1.5 + Math.random());
      
      // Create figure-8 or loop patterns
      for (let t = 0; t <= Math.PI * 2; t += 0.04) {
        const x1 = Math.cos(t) * radius;
        const y1 = Math.sin(t * 2) * radius * 0.6;
        
        // Rotate and position
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        
        points.push({
          x: this.centerX + (x1 * cos - y1 * sin),
          y: this.centerY + (x1 * sin + y1 * cos)
        });
      }
      
      this.history.push({ 
        points, 
        color: this.currentColor, 
        width: this.strokeWidth, 
        symmetry: 1, 
        snapped: false 
      });
    }
  }

  // Snap to the nearest cell center (midpoint between four neighbouring dots)
  getSnappedCellCenter(x, y) {
    const dotSpacing = this.gridSize * 2;
    const half = dotSpacing / 2;

    const ix = Math.round((x - half) / dotSpacing);
    const iy = Math.round((y - half) / dotSpacing);

    const sx = half + ix * dotSpacing;
    const sy = half + iy * dotSpacing;

    const min = half;
    const maxX = this.canvas.width - half;
    const maxY = this.canvas.height - half;

    return {
      x: Math.min(Math.max(sx, min), maxX),
      y: Math.min(Math.max(sy, min), maxY)
    };
  }
}

// Initialize when DOM is ready (robust: handle already-loaded documents)
function initKolam() {
  try {
    window.kolamGenerator = new KolamGenerator();
    console.log('KolamGenerator created successfully');
    
    // Force immediate pattern generation
    setTimeout(() => {
      if (window.kolamGenerator) {
        window.kolamGenerator.generateKolam();
        console.log('Auto-generated initial Kolam pattern');
      }
    }, 100);
    
  } catch (err) {
    console.error('Failed to initialize KolamGenerator', err);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initKolam);
} else {
  initKolam();
}
