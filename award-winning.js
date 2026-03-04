// ============================================
// AWARD-WINNING EXPERIMENTAL WEB EXPERIENCE
// "Skill as a Living System" - Interactive Layer
// ============================================

console.log('%c🏆 AWARD-WINNING EXPERIENCE LOADING', 'font-size: 16px; background: linear-gradient(90deg, #00d4ff, #fff); -webkit-background-clip: text; color: transparent; font-weight: bold;');

// ============================================
// CUSTOM CURSOR - Swiss Luxury Instrument
// ============================================
class CustomCursor {
    constructor() {
        this.cursor = document.createElement('div');
        this.cursorDot = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        this.cursorDot.className = 'custom-cursor-dot';
        
        document.body.appendChild(this.cursor);
        document.body.appendChild(this.cursorDot);
        
        this.mouseX = 0;
        this.mouseY = 0;
        this.cursorX = 0;
        this.cursorY = 0;
        this.dotX = 0;
        this.dotY = 0;
        
        this.init();
    }
    
    init() {
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        // Hover states
        document.querySelectorAll('a, button, .magnetic-btn, [data-cursor-hover]').forEach(el => {
            el.addEventListener('mouseenter', () => this.cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => this.cursor.classList.remove('hover'));
        });
        
        // Click state
        document.addEventListener('mousedown', () => this.cursor.classList.add('click'));
        document.addEventListener('mouseup', () => this.cursor.classList.remove('click'));
        
        this.animate();
    }
    
    animate() {
        // Smooth follow with different speeds
        this.cursorX += (this.mouseX - this.cursorX) * 0.15;
        this.cursorY += (this.mouseY - this.cursorY) * 0.15;
        
        this.dotX += (this.mouseX - this.dotX) * 0.25;
        this.dotY += (this.mouseY - this.dotY) * 0.25;
        
        this.cursor.style.transform = `translate(${this.cursorX - 16}px, ${this.cursorY - 16}px)`;
        this.cursorDot.style.transform = `translate(${this.dotX - 2}px, ${this.dotY - 2}px)`;
        
        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// MAGNETIC BUTTONS - Physical Interaction
// ============================================
class MagneticEffect {
    constructor() {
        this.elements = document.querySelectorAll('.magnetic-btn, [data-magnetic]');
        this.init();
    }
    
    init() {
        this.elements.forEach(el => {
            el.addEventListener('mousemove', (e) => this.handleMove(e, el));
            el.addEventListener('mouseleave', () => this.handleLeave(el));
        });
    }
    
    handleMove(e, element) {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        const strength = 0.3; // Subtle magnetic pull
        element.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    }
    
    handleLeave(element) {
        element.style.transform = 'translate(0, 0)';
    }
}

// ============================================
// PROXIMITY HOVER - Cursor Awareness  
// ============================================
class ProximityEffect {
    constructor() {
        this.cards = document.querySelectorAll('.proximity-card, .glass-card, .player-card-v2');
        this.init();
    }
    
    init() {
        this.cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                
                card.style.setProperty('--mouse-x', `${x}%`);
                card.style.setProperty('--mouse-y', `${y}%`);
            });
        });
    }
}

// ============================================
// KINETIC SCROLL - Smooth Momentum
// ============================================
class KineticScroll {
    constructor() {
        this.velocity = 0;
        this.targetScroll = window.scrollY;
        this.currentScroll = window.scrollY;
        this.ease = 0.08;
        
        this.init();
    }
    
    init() {
        window.addEventListener('wheel', (e) => {
            this.targetScroll += e.deltaY;
            this.targetScroll = Math.max(0, Math.min(this.targetScroll, document.body.scrollHeight - window.innerHeight));
        }, { passive: true });
        
        this.animate();
    }
    
    animate() {
        this.currentScroll += (this.targetScroll - this.currentScroll) * this.ease;
        
        if (Math.abs(this.targetScroll - this.currentScroll) > 0.5) {
            // Можно применить custom scroll здесь
        }
        
        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// BLUR REVEAL ANIMATIONS - Cinematic Entrance
// ============================================
class BlurReveal {
    constructor() {
        this.elements = document.querySelectorAll('.blur-reveal, .stat-card, .db-card');
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('active');
                        entry.target.classList.add('blur-reveal');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '-50px'
        });
        
        this.elements.forEach(el => {
            el.classList.add('blur-reveal');
            observer.observe(el);
        });
    }
}

// ============================================
// BREATHING ANIMATIONS - Living System
// ============================================
class BreathingElements {
    constructor() {
        this.init();
    }
    
    init() {
        // Add breathing to ambient elements
        document.querySelectorAll('.hero, .section-title, [data-breathe]').forEach((el, index) => {
            el.style.animationDelay = `${index * 0.5}s`;
        });
    }
}

// ============================================
// PARALLAX SCROLL - Camera Movement
// ============================================
class ParallaxScroll {
    constructor() {
        this.layers = {
            slow: document.querySelectorAll('.parallax-slow, .hero'),
            medium: document.querySelectorAll('.parallax-medium, .stats-section'),
            fast: document.querySelectorAll('.parallax-fast')
        };
        
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', () => this.update(), { passive: true });
    }
    
    update() {
        const scrolled = window.scrollY;
        
        this.layers.slow.forEach(el => {
            el.style.transform = `translate3d(0, ${scrolled * 0.2}px, 0)`;
        });
        
        this.layers.medium.forEach(el => {
            el.style.transform = `translate3d(0, ${scrolled * 0.35}px, 0)`;
        });
        
        this.layers.fast.forEach(el => {
            el.style.transform = `translate3d(0, ${scrolled * 0.5}px, 0)`;
        });
    }
}

// ============================================
// LIVING DATA VISUALIZATION
// ============================================
class LivingData {
    constructor() {
        this.stats = document.querySelectorAll('.stat-number, .stat-display');
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateNumber(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });
        
        this.stats.forEach(stat => observer.observe(stat));
    }
    
    animateNumber(element) {
        const target = parseInt(element.getAttribute('data-target')) || 
                      parseInt(element.textContent) || 0;
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const update = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        };
        
        update();
    }
}

// ============================================
// CLICK RIPPLE EFFECT
// ============================================
class ClickRipple {
    constructor() {
        this.init();
    }
    
    init() {
        document.addEventListener('click', (e) => {
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            ripple.style.left = e.clientX + 'px';
            ripple.style.top = e.clientY + 'px';
            
            document.body.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    }
}

// ============================================
// SCROLL INDICATOR
// ============================================
class ScrollIndicator {
    constructor() {
        this.createIndicator();
    }
    
    createIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'scroll-indicator';
        indicator.innerHTML = `
            <div class="scroll-indicator-line"></div>
            <span class="scroll-indicator-text">Scroll</span>
        `;
        
        document.body.appendChild(indicator);
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                indicator.style.opacity = '0';
            } else {
                indicator.style.opacity = '1';
            }
        });
    }
}

// ============================================
// HOVER LIGHT DIFFUSION
// ============================================
class HoverLight {
    constructor() {
        this.elements = document.querySelectorAll('.hover-light, .glass-card');
        this.init();
    }
    
    init() {
        this.elements.forEach(el => {
            if (!el.classList.contains('hover-light')) {
                el.classList.add('hover-light');
            }
            
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                el.style.setProperty('--mouse-x', `${x}px`);
                el.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }
}

// ============================================
// PERFORMANCE MONITOR (Dev Tool)
// ============================================
class PerformanceMonitor {
    constructor() {
        this.fps = 0;
        this.lastTime = performance.now();
        this.frames = 0;
        
        if (window.location.search.includes('debug')) {
            this.createMonitor();
            this.measure();
        }
    }
    
    createMonitor() {
        const monitor = document.createElement('div');
        monitor.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 20px;
            padding: 12px 20px;
            background: rgba(0, 0, 0, 0.9);
            color: #00d4ff;
            font-family: 'JetBrains Mono', monospace;
            font-size: 12px;
            border-radius: 8px;
            z-index: 10000;
            backdrop-filter: blur(10px);
        `;
        monitor.id = 'fps-monitor';
        document.body.appendChild(monitor);
    }
    
    measure() {
        this.frames++;
        const currentTime = performance.now();
        
        if (currentTime >= this.lastTime + 1000) {
            this.fps = Math.round((this.frames * 1000) / (currentTime - this.lastTime));
            this.frames = 0;
            this.lastTime = currentTime;
            
            const monitor = document.getElementById('fps-monitor');
            if (monitor) {
                monitor.textContent = `FPS: ${this.fps} | Premium Mode`;
            }
        }
        
        requestAnimationFrame(() => this.measure());
    }
}

// ============================================
// INITIALIZATION - Award-Winning Experience
// ============================================
class AwardWinningExperience {
    constructor() {
        this.init();
    }
    
    init() {
        // Wait for DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.start());
        } else {
            this.start();
        }
    }
    
    start() {
        // Custom Cursor
        new CustomCursor();
        
        // Magnetic Interactions
        new MagneticEffect();
        
        // Proximity Effects
        new ProximityEffect();
        
        // Blur Reveal
        new BlurReveal();
        
        // Parallax
        new ParallaxScroll();
        
        // Living Data
        new LivingData();
        
        // Click Ripple
        new ClickRipple();
        
        // Scroll Indicator
        new ScrollIndicator();
        
        // Hover Light
        new HoverLight();
        
        // Breathing
        new BreathingElements();
        
        // Performance Monitor (only with ?debug)
        new PerformanceMonitor();
        
        // Add utility classes
        this.addUtilityClasses();
        
        // Log success
        console.log('%c✨ PREMIUM EXPERIENCE ACTIVE', 'font-size: 14px; color: #00d4ff; font-weight: bold; text-shadow: 0 0 10px rgba(0,212,255,0.5)');
    }
    
    addUtilityClasses() {
        // Add proximity-card to all cards
        document.querySelectorAll('.player-card-v2, .db-card, .stat-card').forEach(card => {
            card.classList.add('proximity-card');
            card.classList.add('glass-card');
        });
        
        // Add parallax classes
        document.querySelector('.hero')?.classList.add('parallax-slow');
        document.querySelector('.stats-section')?.classList.add('parallax-medium');
        
        // Add blur-reveal to sections
        document.querySelectorAll('.section-title').forEach(title => {
            title.classList.add('blur-reveal');
        });
    }
}

// ============================================
// LAUNCH EXPERIENCE
// ============================================
new AwardWinningExperience();
