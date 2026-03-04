// Эффект пули при скролле - попадание в голову CT
class ScrollBulletEffect {
    constructor() {
        this.container = null;
        this.bullet = null;
        this.ctTarget = null;
        this.bloodParticles = [];
        this.hasHit = false;
        this.scrollThreshold = 300; // Когда эффект активируется
        this.init();
    }

    init() {
        this.createElements();
        this.setupScrollListener();
        this.animate();
    }

    createElements() {
        // Контейнер для всего эффекта
        this.container = document.createElement('div');
        this.container.className = 'scroll-bullet-container';
        document.body.appendChild(this.container);

        // CT голова (target)
        this.ctTarget = document.createElement('div');
        this.ctTarget.className = 'ct-target';
        this.ctTarget.innerHTML = `
            <div class="ct-head">
                <div class="ct-helmet"></div>
                <div class="ct-face"></div>
                <div class="ct-eyes">
                    <div class="eye left"></div>
                    <div class="eye right"></div>
                </div>
            </div>
            <div class="crosshair">
                <div class="crosshair-line h"></div>
                <div class="crosshair-line v"></div>
            </div>
        `;
        this.container.appendChild(this.ctTarget);

        // Пуля
        this.bullet = document.createElement('div');
        this.bullet.className = 'bullet';
        this.bullet.innerHTML = `
            <div class="bullet-body"></div>
            <div class="bullet-trail"></div>
        `;
        this.container.appendChild(this.bullet);

        // Canvas для крови и частиц
        this.bloodCanvas = document.createElement('canvas');
        this.bloodCanvas.className = 'blood-canvas';
        this.bloodCtx = this.bloodCanvas.getContext('2d');
        this.container.appendChild(this.bloodCanvas);
        this.resizeBloodCanvas();

        window.addEventListener('resize', () => this.resizeBloodCanvas());
    }

    resizeBloodCanvas() {
        this.bloodCanvas.width = window.innerWidth;
        this.bloodCanvas.height = window.innerHeight;
    }

    setupScrollListener() {
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            const scrollDiff = currentScroll - lastScroll;

            // Если скроллим вниз и еще не было попадания
            if (scrollDiff > 0 && currentScroll > this.scrollThreshold && !this.hasHit) {
                this.triggerBulletShot();
            }

            lastScroll = currentScroll;
        });
    }

    triggerBulletShot() {
        this.hasHit = true;
        
        // Показываем контейнер
        this.container.classList.add('active');
        
        // Анимация пули
        setTimeout(() => {
            this.bullet.classList.add('fired');
        }, 100);

        // Попадание через 800ms
        setTimeout(() => {
            this.createBloodExplosion();
            this.ctTarget.classList.add('hit');
            this.bullet.classList.add('hit');
            
            // Показываем kill feed
            this.showKillFeed();
            
            // Звук попадания (если есть)
            this.playHitSound();
        }, 800);

        // Исчезновение через 3 секунды
        setTimeout(() => {
            this.container.classList.remove('active');
            this.reset();
        }, 3500);
    }

    createBloodExplosion() {
        // Pantone цвета крови (красивые оттенки)
        const bloodColors = [
            '#C41E3A', // Cardinal Red
            '#9B1B30', // Dark Red
            '#E63946', // Red Salsa
            '#F71735', // Red RYB
            '#A4161A', // Rufous
            '#BA181B', // Engineering Orange
            '#660708', // Blood Red
            '#8B0000', // Dark Red
        ];

        const centerX = window.innerWidth / 2 + 20;
        const centerY = window.innerHeight / 2 - 50;
        const particleCount = 80;

        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
            const velocity = 3 + Math.random() * 8;
            const size = 3 + Math.random() * 8;
            const color = bloodColors[Math.floor(Math.random() * bloodColors.length)];

            this.bloodParticles.push({
                x: centerX,
                y: centerY,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity - 2, // Немного вверх
                size: size,
                life: 1,
                color: color,
                gravity: 0.3 + Math.random() * 0.2
            });
        }

        // Брызги крови (большие капли)
        for (let i = 0; i < 20; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = 5 + Math.random() * 10;
            
            this.bloodParticles.push({
                x: centerX,
                y: centerY,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity - 3,
                size: 8 + Math.random() * 15,
                life: 1,
                color: bloodColors[Math.floor(Math.random() * bloodColors.length)],
                gravity: 0.4,
                splatter: true
            });
        }

        // Красный flash
        this.createRedFlash();
    }

    createRedFlash() {
        const flash = document.createElement('div');
        flash.className = 'red-flash';
        document.body.appendChild(flash);

        setTimeout(() => {
            flash.classList.add('active');
        }, 10);

        setTimeout(() => {
            flash.remove();
        }, 500);
    }

    showKillFeed() {
        const killFeed = document.createElement('div');
        killFeed.className = 'kill-notification';
        killFeed.innerHTML = `
            <span class="killer">🎯 YOU</span>
            <span class="weapon">💀 AWP</span>
            <span class="victim">Counter-Terrorist</span>
            <span class="headshot-icon">🎯</span>
        `;
        document.body.appendChild(killFeed);

        // Показываем
        setTimeout(() => {
            killFeed.classList.add('show');
        }, 100);

        // Скрываем через 3 секунды
        setTimeout(() => {
            killFeed.classList.remove('show');
            setTimeout(() => killFeed.remove(), 500);
        }, 3000);
    }

    animate() {
        // Очищаем canvas
        this.bloodCtx.clearRect(0, 0, this.bloodCanvas.width, this.bloodCanvas.height);

        // Обновляем и рисуем частицы крови
        this.bloodParticles = this.bloodParticles.filter(particle => {
            // Обновляем позицию
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += particle.gravity; // Гравитация
            particle.vx *= 0.99; // Сопротивление воздуха
            particle.life -= 0.015;

            // Рисуем частицу
            if (particle.life > 0) {
                this.bloodCtx.globalAlpha = particle.life;
                this.bloodCtx.fillStyle = particle.color;
                
                if (particle.splatter) {
                    // Большие капли - более сложная форма
                    this.bloodCtx.beginPath();
                    this.bloodCtx.ellipse(
                        particle.x, 
                        particle.y, 
                        particle.size, 
                        particle.size * 1.5, 
                        particle.vy * 0.1, 
                        0, 
                        Math.PI * 2
                    );
                    this.bloodCtx.fill();
                    
                    // След от капли
                    this.bloodCtx.globalAlpha = particle.life * 0.3;
                    this.bloodCtx.fillRect(
                        particle.x - particle.size * 0.3, 
                        particle.y, 
                        particle.size * 0.6, 
                        -Math.abs(particle.vy) * 2
                    );
                } else {
                    // Маленькие частицы
                    this.bloodCtx.beginPath();
                    this.bloodCtx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                    this.bloodCtx.fill();
                }
                
                return true;
            }
            return false;
        });

        this.bloodCtx.globalAlpha = 1;

        requestAnimationFrame(() => this.animate());
    }

    playHitSound() {
        // Можно добавить звук выстрела
        // const audio = new Audio('headshot.mp3');
        // audio.volume = 0.5;
        // audio.play();
    }

    reset() {
        setTimeout(() => {
            this.hasHit = false;
            this.bullet.classList.remove('fired', 'hit');
            this.ctTarget.classList.remove('hit');
            this.bloodParticles = [];
        }, 500);
    }
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    new ScrollBulletEffect();
    console.log('🔫 Scroll Bullet Effect активирован! Скролль вниз для выстрела...');
});
