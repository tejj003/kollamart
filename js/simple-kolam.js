// Simple Working Kolam Generator
class SimpleKolamGenerator {
  constructor() {
    this.canvas = document.getElementById('kolamCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.centerX = 300;
    this.centerY = 300;
    
    console.log('SimpleKolamGenerator starting...');
    this.init();
  }
  
  init() {
    this.canvas.width = 600;
    this.canvas.height = 600;
    this.drawBackground();
    this.generateAndDraw();
    console.log('Kolam patterns generated!');
  }
  
  drawBackground() {
    this.ctx.fillStyle = '#000000';
    this.ctx.fillRect(0, 0, 600, 600);
  }
  
  generateAndDraw() {
    // Draw beautiful flower pattern
    this.drawFlowerPattern();
    
    // Draw spiral
    this.drawSpiralPattern();
    
    // Draw concentric circles
    this.drawConcentricPattern();
  }
  
  drawFlowerPattern() {
    this.ctx.strokeStyle = '#ffffff';
    this.ctx.lineWidth = 3;
    this.ctx.shadowColor = '#ffffff';
    this.ctx.shadowBlur = 8;
    
    const petals = 8;
    for (let i = 0; i < petals; i++) {
      const angle = (i / petals) * Math.PI * 2;
      
      this.ctx.beginPath();
      for (let t = 0; t <= 1; t += 0.02) {
        const petalAngle = angle + Math.sin(t * Math.PI) * 0.5;
        const r = 80 * (0.3 + 0.7 * Math.sin(t * Math.PI));
        const x = this.centerX + r * Math.cos(petalAngle);
        const y = this.centerY + r * Math.sin(petalAngle);
        
        if (t === 0) this.ctx.moveTo(x, y);
        else this.ctx.lineTo(x, y);
      }
      this.ctx.stroke();
    }
  }
  
  drawSpiralPattern() {
    this.ctx.strokeStyle = '#ffaa00';
    this.ctx.lineWidth = 2;
    this.ctx.shadowColor = '#ffaa00';
    this.ctx.shadowBlur = 6;
    
    this.ctx.beginPath();
    for (let t = 0; t <= 6 * Math.PI; t += 0.1) {
      const r = t * 8;
      const wave = Math.sin(t * 2) * 10;
      const x = this.centerX + (r + wave) * Math.cos(t);
      const y = this.centerY + (r + wave) * Math.sin(t);
      
      if (t === 0) this.ctx.moveTo(x, y);
      else this.ctx.lineTo(x, y);
    }
    this.ctx.stroke();
  }
  
  drawConcentricPattern() {
    this.ctx.strokeStyle = '#00aaff';
    this.ctx.lineWidth = 2;
    this.ctx.shadowColor = '#00aaff';
    this.ctx.shadowBlur = 6;
    
    for (let ring = 0; ring < 4; ring++) {
      const radius = 40 + ring * 25;
      const waves = 6 + ring * 2;
      
      this.ctx.beginPath();
      for (let t = 0; t <= Math.PI * 2; t += 0.02) {
        const r = radius + 10 * Math.sin(t * waves);
        const x = this.centerX + r * Math.cos(t);
        const y = this.centerY + r * Math.sin(t);
        
        if (t === 0) this.ctx.moveTo(x, y);
        else this.ctx.lineTo(x, y);
      }
      this.ctx.closePath();
      this.ctx.stroke();
    }
  }
}

// Initialize immediately
document.addEventListener('DOMContentLoaded', () => {
  window.simpleKolam = new SimpleKolamGenerator();
});

// Also try immediate initialization if DOM already loaded
if (document.readyState !== 'loading') {
  window.simpleKolam = new SimpleKolamGenerator();
}
