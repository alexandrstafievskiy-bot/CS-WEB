/**
 * Atmospheric Background System
 * Visualizes player performance as a living intelligent system
 * Flowing particles, volumetric fog, neural lines, and subtle waves
 * Reacts to cursor movement and scroll speed with calm, breathable motion
 */

class AtmosphericBackground {
    constructor() {
        this.canvas = document.getElementById('webgl-background');
        if (!this.canvas) {
            // Create canvas if it doesn't exist
            this.canvas = document.createElement('canvas');
            this.canvas.id = 'atmo-canvas';
            this.canvas.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 0;';
            document.body.insertBefore(this.canvas, document.body.firstChild);
        }

        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;

        // Performance and color settings
        this.accentColor = '#00d4ff';
        this.accentGlow = 'rgba(0, 212, 255, 0.3)';
        this.backgroundColor = '#000000';
        this.fogColor = 'rgba(18, 18, 18, 0.4)';

        // System state
        this.particles = [];
        this.waves = [];
        this.neuralLines = [];
        this.time = 0;
        this.scrollVelocity = 0;
        this.mouseX = this.width / 2;
        this.mouseY = this.height / 2;
        this.lastScrollY = 0;
        this.scrollThreshold = 5;

        // Initialize particle system
        this.initializeParticles();
        this.initializeWaves();

        // Event listeners
        this.setupEventListeners();

        // Start animation loop
        this.animate();
    }

    initializeParticles() {
        const particleCount = 25;
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                life: 0.5 + Math.random() * 0.5,
                maxLife: 0.5 + Math.random() * 0.5,
                radius: 1 + Math.random() * 3,
                pulsePhase: Math.random() * Math.PI * 2,
                attraction: 0,
            });
        }
    }

    initializeWaves() {
        const waveCount = 3;
        for (let i = 0; i < waveCount; i++) {
            this.waves.push({
                amplitude: 20 + Math.random() * 30,
                frequency: 0.002 + Math.random() * 0.001,
                phase: i * Math.PI / 1.5,
                speed: (Math.random() - 0.5) * 0.0003,
                opacity: 0.15 + Math.random() * 0.1,
                width: 50 + Math.random() * 100,
            });
        }
    }

    setupEventListeners() {
        window.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        window.addEventListener('scroll', (e) => {
            const currentScrollY = window.scrollY;
            this.scrollVelocity = Math.abs(currentScrollY - this.lastScrollY);
            this.lastScrollY = currentScrollY;
        });

        window.addEventListener('resize', () => {
            this.width = this.canvas.width = window.innerWidth;
            this.height = this.canvas.height = window.innerHeight;
        });
    }

    /**
     * Update particle physics with organic neural network behavior
     */
    updateParticles() {
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];

            // Organic drift motion (slow breathing)
            const driftX = Math.sin(this.time * 0.0003 + p.pulsePhase) * 0.2;
            const driftY = Math.cos(this.time * 0.0004 + p.pulsePhase) * 0.2;

            // Apply velocity
            p.x += (p.vx + driftX) * 0.5;
            p.y += (p.vy + driftY) * 0.5;

            // Cursor attraction (subtle, within 150px)
            const dx = this.mouseX - p.x;
            const dy = this.mouseY - p.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const attractionRadius = 150;

            if (distance < attractionRadius) {
                const force = (1 - distance / attractionRadius) * 0.15;
                p.vx += (dx / distance) * force;
                p.vy += (dy / distance) * force;
                p.attraction = Math.max(p.attraction, force * 0.5);
            }

            // Damping (sluggish organic motion)
            p.vx *= 0.95;
            p.vy *= 0.95;
            p.attraction *= 0.9;

            // Wrap around edges
            if (p.x < -50) p.x = this.width + 50;
            if (p.x > this.width + 50) p.x = -50;
            if (p.y < -50) p.y = this.height + 50;
            if (p.y > this.height + 50) p.y = -50;

            // Pulse animation (breathing life)
            p.pulsePhase += 0.01;
        }
    }

    /**
     * Update wave system modulated by scroll velocity
     */
    updateWaves() {
        for (let i = 0; i < this.waves.length; i++) {
            const w = this.waves[i];
            w.phase += w.speed + this.scrollVelocity * 0.00005;
        }
    }

    /**
     * Generate neural lines connecting nearby particles
     */
    generateNeuralLines() {
        const lines = [];
        const connectionDistance = 200;
        const maxConnections = 3;

        for (let i = 0; i < this.particles.length; i++) {
            let connections = 0;
            for (let j = i + 1; j < this.particles.length; j++) {
                if (connections >= maxConnections) break;

                const dx = this.particles[j].x - this.particles[i].x;
                const dy = this.particles[j].y - this.particles[i].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    lines.push({
                        x1: this.particles[i].x,
                        y1: this.particles[i].y,
                        x2: this.particles[j].x,
                        y2: this.particles[j].y,
                        distance: distance,
                        maxDistance: connectionDistance,
                    });
                    connections++;
                }
            }
        }

        return lines;
    }

    /**
     * Render volumetric fog layers
     */
    renderFog() {
        // Multi-layer fog for depth effect
        for (let layer = 0; layer < 3; layer++) {
            const layerOpacity = 0.08 + layer * 0.05;
            this.ctx.fillStyle = `rgba(18, 18, 18, ${layerOpacity})`;
            this.ctx.fillRect(0, 0, this.width, this.height);

            // Subtle gradient fog layers
            const gradient = this.ctx.createRadialGradient(
                this.mouseX,
                this.mouseY,
                this.width * 0.2,
                this.mouseX,
                this.mouseY,
                this.width * 0.8
            );
            gradient.addColorStop(0, `rgba(0, 212, 255, ${0.02 + layer * 0.01})`);
            gradient.addColorStop(1, `rgba(18, 18, 18, 0)`);

            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }
    }

    /**
     * Render subtle wave patterns
     */
    renderWaves() {
        this.ctx.strokeStyle = this.accentGlow;
        this.ctx.lineWidth = 1.5;

        for (let wave of this.waves) {
            this.ctx.beginPath();
            const scrollModulation = 1 + this.scrollVelocity * 0.005;

            for (let x = 0; x < this.width; x += 10) {
                const waveY =
                    this.height * 0.5 +
                    Math.sin(x * wave.frequency + wave.phase) * wave.amplitude * scrollModulation;

                if (x === 0) {
                    this.ctx.moveTo(x, waveY);
                } else {
                    this.ctx.lineTo(x, waveY);
                }
            }

            this.ctx.globalAlpha = wave.opacity * (0.3 + this.scrollVelocity * 0.003);
            this.ctx.stroke();
            this.ctx.globalAlpha = 1;
        }
    }

    /**
     * Render neural lines connecting particles
     */
    renderNeuralLines(lines) {
        this.ctx.strokeStyle = this.accentGlow;
        this.ctx.lineWidth = 0.8;

        for (let line of lines) {
            const opacity = 1 - line.distance / line.maxDistance;
            this.ctx.globalAlpha = opacity * 0.4;

            // Bezier curve for organic feel
            const cpx = (line.x1 + line.x2) / 2;
            const cpy = (line.y1 + line.y2) / 2;

            this.ctx.beginPath();
            this.ctx.moveTo(line.x1, line.y1);
            this.ctx.quadraticCurveTo(cpx, cpy, line.x2, line.y2);
            this.ctx.stroke();
        }

        this.ctx.globalAlpha = 1;
    }

    /**
     * Render particles with organic glow
     */
    renderParticles() {
        for (let p of this.particles) {
            // Pulse radius based on phase
            const pulseAmount = Math.sin(p.pulsePhase) * 0.3 + 1;
            const radius = p.radius * pulseAmount;

            // Glow effect (outer halo)
            const gradient = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 2.5);
            gradient.addColorStop(0, `rgba(0, 212, 255, ${0.4 + p.attraction})`);
            gradient.addColorStop(0.5, `rgba(0, 212, 255, ${0.15 + p.attraction * 0.5})`);
            gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');

            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(p.x - radius * 2.5, p.y - radius * 2.5, radius * 5, radius * 5);

            // Particle core
            this.ctx.fillStyle = this.accentColor;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, radius * 0.6, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }

    /**
     * Main animation loop
     */
    animate = () => {
        // Clear canvas with background
        this.ctx.fillStyle = this.backgroundColor;
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Film grain texture overlay
        this.drawFilmGrain();

        // Render atmospheric layers
        this.renderFog();
        this.renderWaves();

        // Update and render particles
        this.updateParticles();
        const neuralLines = this.generateNeuralLines();
        this.renderNeuralLines(neuralLines);
        this.renderParticles();

        // Update waves
        this.updateWaves();

        // Decay scroll velocity
        this.scrollVelocity *= 0.95;

        // Update time
        this.time++;

        requestAnimationFrame(this.animate);
    };

    /**
     * Add subtle film grain texture for cinematic feel
     */
    drawFilmGrain() {
        const imageData = this.ctx.getImageData(0, 0, this.width, this.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
            const grain = (Math.random() - 0.5) * 15;
            data[i] += grain;
            data[i + 1] += grain;
            data[i + 2] += grain;
            data[i + 3] *= 0.99; // Slight transparency modulation
        }

        this.ctx.putImageData(imageData, 0, 0);
    }
}

// Initialize atmospheric background on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Disable old WebGL background if it exists
    const oldCanvas = document.getElementById('webgl-background');
    if (oldCanvas && oldCanvas.style.display !== 'none') {
        oldCanvas.style.opacity = '0';
        setTimeout(() => (oldCanvas.style.display = 'none'), 300);
    }

    // Initialize new atmospheric system
    new AtmosphericBackground();

    console.log('ATMOSPHERIC BACKGROUND INITIALIZED - Player Performance Living System Active');
});
