// Креативная орбитальная навигация
class OrbitalNavigation {
    constructor() {
        this.nav = document.querySelector('.orbital-nav');
        this.items = [];
        this.radius = 120;
        this.centerX = 0;
        this.centerY = 0;
        this.hoveredIndex = -1;
        this.init();
    }

    init() {
        this.createOrbitalNav();
        this.animate();
        this.setupInteraction();
    }

    createOrbitalNav() {
        const navItems = [
            { icon: '📊', label: 'Stats', href: '#stats' },
            { icon: '👥', label: 'Team', href: '#players' },
            { icon: '💬', label: 'Discord', href: '#discord' },
            { icon: '📚', label: 'База', href: '#database' }
        ];

        const container = document.createElement('div');
        container.className = 'orbital-container';
        container.innerHTML = '<div class="orbital-center">CS</div>';

        navItems.forEach((item, index) => {
            const angle = (index / navItems.length) * Math.PI * 2 - Math.PI / 2;
            const orbitItem = document.createElement('a');
            orbitItem.className = 'orbital-item';
            orbitItem.href = item.href;
            orbitItem.setAttribute('data-index', index);
            orbitItem.innerHTML = `
                <span class="orbital-icon">${item.icon}</span>
                <span class="orbital-label">${item.label}</span>
            `;
            orbitItem.style.setProperty('--angle', angle);
            this.items.push({ element: orbitItem, angle, baseAngle: angle });
            container.appendChild(orbitItem);
        });

        if (this.nav) {
            this.nav.appendChild(container);
        }
    }

    animate() {
        const time = Date.now() * 0.0003;
        
        this.items.forEach((item, index) => {
            let angle = item.baseAngle + time;
            
            if (this.hoveredIndex !== -1) {
                const diff = index - this.hoveredIndex;
                angle += Math.sin(diff * 0.5) * 0.3;
            }

            const x = Math.cos(angle) * this.radius;
            const y = Math.sin(angle) * this.radius;
            
            item.element.style.transform = `translate(${x}px, ${y}px) scale(${this.hoveredIndex === index ? 1.3 : 1})`;
        });

        requestAnimationFrame(() => this.animate());
    }

    setupInteraction() {
        this.items.forEach((item, index) => {
            item.element.addEventListener('mouseenter', () => {
                this.hoveredIndex = index;
            });
            
            item.element.addEventListener('mouseleave', () => {
                this.hoveredIndex = -1;
            });

            item.element.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(item.element.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }
}

// Асимметричная сетка с интересными переходами
class AsymmetricGrid {
    constructor() {
        this.init();
    }

    init() {
        const playerCards = document.querySelectorAll('.player-card');
        
        // Создаем асимметричное расположение
        const positions = [
            { top: '0%', left: '5%', width: '40%', rotate: -2 },
            { top: '10%', right: '5%', width: '45%', rotate: 3 },
            { top: '60%', left: '10%', width: '35%', rotate: 1 },
            { top: '70%', right: '15%', width: '40%', rotate: -3 }
        ];

        playerCards.forEach((card, index) => {
            if (positions[index]) {
                Object.assign(card.style, {
                    position: 'absolute',
                    ...this.convertPosition(positions[index])
                });
                card.setAttribute('data-rotate', positions[index].rotate);
            }
        });
    }

    convertPosition(pos) {
        const style = {};
        if (pos.top) style.top = pos.top;
        if (pos.left) style.left = pos.left;
        if (pos.right) style.right = pos.right;
        if (pos.width) style.width = pos.width;
        return style;
    }
}

// Текст с эффектом разлома/глитча (продвинутый)
class TextFragmentation {
    constructor(element) {
        this.element = element;
        this.originalText = element.textContent;
        this.fragments = [];
        this.init();
    }

    init() {
        this.element.innerHTML = '';
        
        this.originalText.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char;
            span.className = 'text-fragment';
            span.style.setProperty('--index', index);
            this.element.appendChild(span);
            this.fragments.push(span);
        });

        this.animate();
    }

    animate() {
        this.element.addEventListener('mouseenter', () => {
            this.fragments.forEach((fragment, index) => {
                const delay = index * 20;
                const offset = (Math.random() - 0.5) * 20;
                
                setTimeout(() => {
                    fragment.style.transform = `translateY(${offset}px) rotate(${Math.random() * 10 - 5}deg)`;
                }, delay);

                setTimeout(() => {
                    fragment.style.transform = '';
                }, delay + 300);
            });
        });
    }
}

// Particle burst эффект при клике
class ParticleBurst {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'burst-canvas';
        this.canvas.style.cssText = 'position:fixed;top:0;left:0;pointer-events:none;z-index:9999;';
        document.body.appendChild(this.canvas);
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.resize();
        
        window.addEventListener('resize', () => this.resize());
        document.addEventListener('click', (e) => this.createBurst(e.clientX, e.clientY));
        
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createBurst(x, y) {
        const particleCount = 30;
        const colors = ['#ff0000', '#ffffff', '#ff3333'];
        
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = 2 + Math.random() * 3;
            
            this.particles.push({
                x, y,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                life: 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: 2 + Math.random() * 3
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // гравитация
            p.life -= 0.02;
            
            if (p.life > 0) {
                this.ctx.globalAlpha = p.life;
                this.ctx.fillStyle = p.color;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fill();
                return true;
            }
            return false;
        });
        
        this.ctx.globalAlpha = 1;
        requestAnimationFrame(() => this.animate());
    }
}

// Liquid cursor trail (жидкий след курсора)
class LiquidCursor {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'liquid-cursor';
        this.canvas.style.cssText = 'position:fixed;top:0;left:0;pointer-events:none;z-index:9998;';
        document.body.appendChild(this.canvas);
        
        this.ctx = this.canvas.getContext('2d');
        this.points = [];
        this.maxPoints = 20;
        this.mouse = { x: 0, y: 0 };
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
            this.addPoint(e.clientX, e.clientY);
        });
        
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    addPoint(x, y) {
        this.points.push({ x, y, life: 1 });
        if (this.points.length > this.maxPoints) {
            this.points.shift();
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        if (this.points.length > 1) {
            this.ctx.strokeStyle = '#ff0000';
            this.ctx.lineWidth = 2;
            this.ctx.lineCap = 'round';
            this.ctx.lineJoin = 'round';

            for (let i = 0; i < this.points.length - 1; i++) {
                const p1 = this.points[i];
                const p2 = this.points[i + 1];
                const life = i / this.points.length;
                
                this.ctx.globalAlpha = life * 0.5;
                this.ctx.beginPath();
                this.ctx.moveTo(p1.x, p1.y);
                this.ctx.lineTo(p2.x, p2.y);
                this.ctx.stroke();
                
                // Рисуем светящиеся точки
                this.ctx.fillStyle = '#ff0000';
                this.ctx.globalAlpha = life;
                this.ctx.beginPath();
                this.ctx.arc(p1.x, p1.y, 3 * life, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }
        
        this.ctx.globalAlpha = 1;
        requestAnimationFrame(() => this.animate());
    }
}

// Holographic text effect
class HolographicText {
    constructor(selector) {
        this.elements = document.querySelectorAll(selector);
        this.init();
    }

    init() {
        this.elements.forEach(el => {
            const text = el.textContent;
            el.innerHTML = '';
            
            const layers = ['holo-layer-1', 'holo-layer-2', 'holo-layer-3'];
            layers.forEach(layer => {
                const span = document.createElement('span');
                span.className = layer;
                span.textContent = text;
                el.appendChild(span);
            });

            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                
                el.style.setProperty('--holo-x', x);
                el.style.setProperty('--holo-y', y);
            });
        });
    }
}

// Инициализация всех креативных эффектов
document.addEventListener('DOMContentLoaded', () => {
    // Орбитальная навигация
    new OrbitalNavigation();
    
    // Particle burst - ОТКЛЮЧЕН для более чистого дизайна
    // new ParticleBurst();
    
    // Жидкий след курсора - ОТКЛЮЧЕН для более чистого дизайна
    // new LiquidCursor();
    
    // Фрагментация текста - ОТКЛЮЧЕНА для более чистого дизайна
    // const heroTitle = document.querySelector('.glitch');
    // if (heroTitle) {
    //     new TextFragmentation(heroTitle);
    // }
    
    // Голографический текст
    new HolographicText('.section-title');
    
    console.log('%c🎨 ELEGANT WEB DESIGN LOADED', 'font-size: 18px; background: linear-gradient(90deg, #ff0000, #ffffff); -webkit-background-clip: text; color: transparent; font-weight: bold;');
});
