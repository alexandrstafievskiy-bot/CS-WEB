/**
 * Scanning Glitch Background System
 * Blue scanning effect with glitch lines and noise
 */

class ScanningGlitchBackground {
    constructor() {
        this.canvas = document.getElementById('bg');
        this.ctx = null;
        this.width = 0;
        this.height = 0;
        this.lines = [];
        this.noiseCanvas = null;
        
        this.init();
    }
    
    init() {
        if (!this.canvas) {
            console.error('Canvas element not found');
            return;
        }
        
        this.ctx = this.canvas.getContext('2d');
        this.setupCanvas();
        this.createNoiseTexture();
        this.setupEventListeners();
        this.animate();
        
        console.log('🔵 Scanning Glitch Background initialized');
    }
    
    setupCanvas() {
        this.updateSize();
        window.addEventListener('resize', () => this.updateSize());
    }
    
    updateSize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
    }
    
    createNoiseTexture() {
        this.noiseCanvas = document.createElement('canvas');
        this.noiseCanvas.width = 400;
        this.noiseCanvas.height = 400;
        
        const nctx = this.noiseCanvas.getContext('2d');
        const noiseData = nctx.createImageData(this.noiseCanvas.width, this.noiseCanvas.height);
        
        for (let i = 0; i < noiseData.data.length; i += 4) {
            const shade = Math.floor(Math.random() * 80);
            noiseData.data[i] = shade;
            noiseData.data[i + 1] = shade;
            noiseData.data[i + 2] = shade;
            noiseData.data[i + 3] = 20;
        }
        
        nctx.putImageData(noiseData, 0, 0);
    }
    
    spawnLine() {
        const len = Math.random() * 200 + 100;
        const x = Math.random() * this.width;
        const y = Math.random() * this.height;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1 + 0.5;
        const hue = 200 + Math.random() * 20; // Blue range
        
        this.lines.push({
            x,
            y,
            angle,
            speed,
            length: len,
            life: len,
            hue
        });
    }
    
    drawNoise() {
        const pattern = this.ctx.createPattern(this.noiseCanvas, 'repeat');
        this.ctx.save();
        this.ctx.globalCompositeOperation = 'source-over';
        this.ctx.fillStyle = pattern;
        this.ctx.fillRect(0, 0, this.width, this.height);
        this.ctx.restore();
    }
    
    setupEventListeners() {
        // Optional: add interactivity based on cursor position
        document.addEventListener('mousemove', (e) => {
            // Could trigger additional effects based on mouse position
        });
    }
    
    animate = () => {
        // Fade effect
        this.ctx.fillStyle = 'rgba(0,0,0,0.05)';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Draw noise texture
        this.drawNoise();
        
        // Spawn new lines occasionally
        if (Math.random() < 0.05) {
            this.spawnLine();
        }
        
        // Draw and update lines
        this.ctx.save();
        this.ctx.lineWidth = 1.5;
        this.ctx.lineCap = 'round';
        
        this.lines.forEach((line) => {
            const { x, y, angle, speed, life, length, hue } = line;
            const nextX = x + Math.cos(angle) * speed;
            const nextY = y + Math.sin(angle) * speed;
            
            // Blue color with alpha based on life
            const alpha = Math.min(1, life / length);
            this.ctx.strokeStyle = `hsla(${hue}, 80%, 60%, ${alpha})`;
            
            this.ctx.beginPath();
            this.ctx.moveTo(x, y);
            this.ctx.lineTo(nextX, nextY);
            this.ctx.stroke();
            
            line.x = nextX;
            line.y = nextY;
            line.life -= speed;
        });
        
        this.ctx.restore();
        
        // Remove dead lines
        this.lines = this.lines.filter(l => l.life > 0);
        
        requestAnimationFrame(this.animate);
    };
    
    getLineCount() {
        return this.lines.length;
    }
    
    clearLines() {
        this.lines = [];
    }
}

// Initialize when DOM is ready
let scanGlitchBg = null;

document.addEventListener('DOMContentLoaded', () => {
    scanGlitchBg = new ScanningGlitchBackground();
    window.scanGlitchBg = scanGlitchBg;
});
