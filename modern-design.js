// ============================================
// MODERN WEB DESIGN SOLUTIONS - JavaScript
// Профессиональные UX/UI решения 2026
// ============================================

class ModernDesign {
    constructor() {
        this.init();
    }

    init() {
        this.createPageLoader();
        this.createScrollProgress();
        this.createScrollToTop();
        this.initRevealAnimations();
        this.initStaggerAnimations();
        this.initParallax();
        this.initCounterAnimations();
        this.initSectionDividers();
        this.addRevealClasses();
        console.log('%c✨ Modern Design Loaded', 'font-size: 16px; color: #ff0000; font-weight: bold;');
    }

    // Page Loader
    createPageLoader() {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        loader.innerHTML = `
            <div class="loader-logo">CS:TEAM</div>
            <div class="loader-bar">
                <div class="loader-fill"></div>
            </div>
        `;
        document.body.appendChild(loader);

        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('loaded');
                setTimeout(() => loader.remove(), 600);
            }, 800);
        });
    }

    // Scroll Progress Indicator
    createScrollProgress() {
        const progress = document.createElement('div');
        progress.className = 'scroll-progress';
        document.body.appendChild(progress);

        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight);
            progress.style.transform = `scaleX(${scrolled})`;
        });
    }

    // Scroll to Top Button
    createScrollToTop() {
        const btn = document.createElement('div');
        btn.className = 'scroll-to-top';
        document.body.appendChild(btn);

        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Reveal Animations on Scroll
    initRevealAnimations() {
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // Stagger Animations для карточек
    initStaggerAnimations() {
        const staggerContainers = document.querySelectorAll('.players-asymmetric-grid, .stats-grid, .database-grid');
        
        staggerContainers.forEach(container => {
            const items = container.querySelectorAll('.player-card-v2, .stat-card, .db-card');
            
            const staggerObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        items.forEach((item, index) => {
                            item.classList.add('stagger-item');
                            setTimeout(() => {
                                item.classList.add('active');
                            }, index * 100);
                        });
                        staggerObserver.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1
            });

            if (container) {
                staggerObserver.observe(container);
            }
        });
    }

    // Parallax Effect
    initParallax() {
        const parallaxElements = document.querySelectorAll('.hero, .stats-section');
        
        window.addEventListener('scroll', () => {
            parallaxElements.forEach(el => {
                const scrolled = window.scrollY;
                const rate = scrolled * 0.3;
                el.style.transform = `translate3d(0, ${rate}px, 0)`;
            });
        });
    }

    // Counter Animations для статистики
    initCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number');
        
        const countUp = (element, target, duration = 2000) => {
            const start = 0;
            const increment = target / (duration / 16);
            let current = start;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    element.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    element.textContent = target;
                }
            };

            updateCounter();
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target')) || 0;
                    countUp(entry.target, target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    // Section Dividers Animation
    initSectionDividers() {
        const dividers = document.querySelectorAll('.section-divider');
        
        const dividerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    dividerObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        dividers.forEach(divider => dividerObserver.observe(divider));
    }

    // Автоматически добавляем reveal классы к элементам
    addRevealClasses() {
        // Player cards
        document.querySelectorAll('.player-card-v2').forEach((card, index) => {
            card.classList.add('reveal-scale');
        });

        // Section titles
        document.querySelectorAll('.section-title').forEach(title => {
            title.classList.add('reveal');
        });

        // DB cards
        document.querySelectorAll('.db-card').forEach(card => {
            card.classList.add('reveal-scale');
        });

        // Discord section
        const discordSection = document.querySelector('.discord-content');
        if (discordSection) {
            discordSection.classList.add('reveal');
        }
    }
}

// ============================================
// SMOOTH SCROLL для якорей
// ============================================
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ============================================
// MAGNETIC HOVER EFFECT (enhanced)
// ============================================
class MagneticElements {
    constructor() {
        this.magneticElements = document.querySelectorAll('[data-magnetic]');
        this.init();
    }

    init() {
        this.magneticElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                element.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });

            element.addEventListener('mouseleave', () => {
                element.style.transform = 'translate(0, 0)';
            });
        });
    }
}

// ============================================
// TYPING EFFECT для hero заголовка
// ============================================
class TypingEffect {
    constructor(element, texts, typingSpeed = 100, deletingSpeed = 50, pauseTime = 2000) {
        this.element = element;
        this.texts = texts;
        this.typingSpeed = typingSpeed;
        this.deletingSpeed = deletingSpeed;
        this.pauseTime = pauseTime;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        
        if (this.element) {
            this.type();
        }
    }

    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.isDeleting ? this.deletingSpeed : this.typingSpeed;

        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = this.pauseTime;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// ============================================
// CURSOR TRAIL (minimal)
// ============================================
class MinimalCursorTrail {
    constructor() {
        this.cursor = document.createElement('div');
        this.cursor.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: var(--color-primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s;
            mix-blend-mode: difference;
        `;
        document.body.appendChild(this.cursor);

        this.mouseX = 0;
        this.mouseY = 0;
        this.cursorX = 0;
        this.cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            this.cursor.style.opacity = '0.6';
        });

        document.addEventListener('mouseleave', () => {
            this.cursor.style.opacity = '0';
        });

        this.animate();
    }

    animate() {
        this.cursorX += (this.mouseX - this.cursorX) * 0.15;
        this.cursorY += (this.mouseY - this.cursorY) * 0.15;

        this.cursor.style.left = this.cursorX + 'px';
        this.cursor.style.top = this.cursorY + 'px';

        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// ИНИЦИАЛИЗАЦИЯ ВСЕХ ЭФФЕКТОВ
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Основные modern design фичи
    new ModernDesign();
    
    // Smooth scroll
    new SmoothScroll();
    
    // Magnetic elements
    new MagneticElements();
    
    // Minimal cursor trail (опционально)
    // new MinimalCursorTrail();
    
    console.log('%c🎨 Professional Web Design Ready', 'font-size: 14px; color: #00ff00; font-weight: bold;');
});
