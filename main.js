// Main.js - Основная логика и анимации

document.addEventListener('DOMContentLoaded', () => {
    initAnimations();
    initSmoothScroll();
    initCounterAnimations();
    initCardAnimations();
});

// Анимация появления элементов при скролле
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Наблюдаем за элементами
    const elements = document.querySelectorAll('.player-card, .db-card, .stat-card');
    elements.forEach(el => observer.observe(el));
}

// Плавный скролл по якорям
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Анимация счетчиков
function initCounterAnimations() {
    const counters = [
        { id: 'total-matches', target: 0, suffix: '' },
        { id: 'win-rate', target: 0, suffix: '%' },
        { id: 'total-kills', target: 0, suffix: '' }
    ];

    const animateCounter = (element, target, suffix, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);
        
        const updateCounter = () => {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + suffix;
            }
        };
        
        updateCounter();
    };

    // Запускаем анимацию при загрузке
    setTimeout(() => {
        counters.forEach(counter => {
            const element = document.getElementById(counter.id);
            if (element) {
                animateCounter(element, counter.target, counter.suffix);
            }
        });
    }, 500);
}

// Анимация карточек при наведении
function initCardAnimations() {
    const cards = document.querySelectorAll('.player-card, .db-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            // Эффект наклона 3D
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `
                translateY(-15px) 
                scale(1.02) 
                perspective(1000px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg)
            `;
        });
    });
}

// Параллакс эффект для hero секции
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 800);
    }
});

// Эффект печатающегося текста для заголовка
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Добавляем эффект курсора (trail effect)
const cursorTrail = [];
const trailLength = 20;

document.addEventListener('mousemove', (e) => {
    cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
    
    if (cursorTrail.length > trailLength) {
        cursorTrail.shift();
    }
    
    // Можно добавить визуализацию trail, если нужно
});

// Обновление активной ссылки навигации при скролле
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Пасхалка: Konami Code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiSequence.length - 1, konamiCode.length - konamiSequence.length);
    
    if (konamiCode.join('').includes(konamiSequence.join(''))) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 2s infinite';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}

// Добавляем звуковые эффекты при клике (опционально)
function playClickSound() {
    // Можно добавить звук позже
    // const audio = new Audio('click.mp3');
    // audio.play();
}

// Экспорт функций для использования в других модулях
window.appUtils = {
    animateCounter: initCounterAnimations,
    typeWriter: typeWriter
};

console.log('%c🎮 CS:TEAM Statistics Platform', 'font-size: 20px; color: #ff0000; font-weight: bold;');
console.log('%c⚡ Ultra Futuristic Design Active', 'font-size: 14px; color: #ffffff;');
