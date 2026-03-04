/**
 * MASTER EXPERIENCE ORCHESTRATOR
 * All premium interactions, animations, and features
 * Unified experience logic for award-winning aesthetic
 */

class MasterExperience {
    constructor() {
        this.init();
    }

    init() {
        // this.initializeCursor(); // DISABLED - using default cursor
        this.initializeInteractions();
        this.initializeScroll();
        this.initializeAnimations();
        this.initializeAI3D();
        this.initializeSound();
        this.initializeAI();
        console.log('🎭 MASTER EXPERIENCE ORCHESTRATOR - INITIALIZED');
    }

    /* ============================================
       PREMIUM CURSOR SYSTEM
       ============================================ */

    initializeCursor() {
        const container = document.createElement('div');
        container.className = 'cursor-container';
        container.innerHTML = `
            <div class="cursor-ring"></div>
            <div class="cursor-dot"></div>
        `;
        document.body.appendChild(container);

        const cursor = {
            x: 0,
            y: 0,
            ring: container.querySelector('.cursor-ring'),
            dot: container.querySelector('.cursor-dot'),
            tx: 0,
            ty: 0,
            isActive: false,
        };

        // Hide native cursor
        document.documentElement.style.cursor = 'none';

        document.addEventListener('mousemove', (e) => {
            cursor.x = e.clientX;
            cursor.y = e.clientY;

            // Smooth follow with different speeds
            cursor.tx += (cursor.x - cursor.tx) * 0.15;
            cursor.ty += (cursor.y - cursor.ty) * 0.15;

            container.style.left = cursor.tx + 'px';
            container.style.top = cursor.ty + 'px';

            // Hover detection
            const target = e.target;
            const isInteractive =
                target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.classList.contains('interactive-element') ||
                target.classList.contains('button-magnetic');

            if (isInteractive && !cursor.isActive) {
                cursor.ring.classList.add('active');
                cursor.isActive = true;
            } else if (!isInteractive && cursor.isActive) {
                cursor.ring.classList.remove('active');
                cursor.isActive = false;
            }
        });

        // Click ripple effect
        document.addEventListener('click', (e) => {
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            ripple.style.left = e.clientX + 'px';
            ripple.style.top = e.clientY + 'px';
            document.body.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });

        // Hide cursor on leave
        document.addEventListener('mouseleave', () => {
            container.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            container.style.opacity = '1';
        });
    }

    /* ============================================
       MAGNETIC INTERACTIONS
       ============================================ */

    initializeInteractions() {
        // Magnetic buttons
        const magneticButtons = document.querySelectorAll('.button-magnetic, [data-magnetic]');
        magneticButtons.forEach((btn) => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                const angle = Math.atan2(y, x);
                const distance = Math.sqrt(x * x + y * y);
                const strength = Math.max(0, 1 - distance / 100) * 0.3;

                const moveX = Math.cos(angle) * strength * 15;
                const moveY = Math.sin(angle) * strength * 15;

                btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
                btn.style.setProperty('--attraction-x', (50 + (moveX / (rect.width / 2)) * 50) + '%');
                btn.style.setProperty('--attraction-y', (50 + (moveY / (rect.height / 2)) * 50) + '%');
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });

        // Hover light effect
        const interactiveCards = document.querySelectorAll('.interactive-element, .stat-card, .player-card');
        interactiveCards.forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;

                card.style.setProperty('--mouse-x', x + '%');
                card.style.setProperty('--mouse-y', y + '%');

                // Add hover light class if not present
                if (!card.querySelector('.card-hover-light')) {
                    const light = document.createElement('div');
                    light.className = 'card-hover-light';
                    card.appendChild(light);
                }
            });

            card.addEventListener('mouseleave', () => {
                card.style.setProperty('--mouse-x', '50%');
                card.style.setProperty('--mouse-y', '50%');
            });
        });
    }

    /* ============================================
       SCROLL & PARALLAX SYSTEM
       ============================================ */

    initializeScroll() {
        let scrollVelocity = 0;
        let lastScrollY = 0;
        const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

        // Parallax effect
        const updateParallax = () => {
            const scrollY = Math.min(window.scrollY, maxScroll());
            scrollVelocity = Math.abs(scrollY - lastScrollY);
            lastScrollY = scrollY;

            // Parallax slow
            const slowElements = document.querySelectorAll('.parallax-slow');
            slowElements.forEach((el) => {
                const translateY = Math.min(scrollY * 0.2, 300);
                el.style.transform = `translateY(${translateY}px)`;
            });

            // Parallax medium
            const mediumElements = document.querySelectorAll('.parallax-medium');
            mediumElements.forEach((el) => {
                const translateY = Math.min(scrollY * 0.35, 500);
                el.style.transform = `translateY(${translateY}px)`;
            });

            // Parallax fast
            const fastElements = document.querySelectorAll('.parallax-fast');
            fastElements.forEach((el) => {
                const translateY = Math.min(scrollY * 0.5, 700);
                el.style.transform = `translateY(${translateY}px)`;
            });

            // Hide scroll indicator after scrolling
            const scrollIndicator = document.querySelector('.scroll-indicator');
            if (scrollIndicator) {
                scrollIndicator.style.opacity = scrollY > 300 ? '0' : '1';
            }
        };

        window.addEventListener('scroll', updateParallax, { passive: true });
        updateParallax();
    }

    /* ============================================
       INTERSECTION OBSERVER - Reveal Animations
       ============================================ */

    initializeAnimations() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');

                        // Animate numbers
                        if (entry.target.classList.contains('stat-value')) {
                            this.animateNumber(entry.target);
                        }
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: '-50px',
            }
        );

        document.querySelectorAll('.reveal-item, .stat-value').forEach((el) => {
            observer.observe(el);
        });
    }

    animateNumber(element) {
        const target = parseInt(element.textContent);
        if (!target || element.animated) return;

        element.animated = true;
        let current = 0;
        const duration = 1500;
        const start = Date.now();

        const animate = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            current = Math.floor(target * progress);
            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        animate();
    }

    /* ============================================
       3D CARD INTERACTIONS - Advanced Physics
       ============================================ */

    initializeAI3D() {
        // 3D hover effect for all cards
        const cards = document.querySelectorAll('.stat-card, .player-card, .card, .interactive-element');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Calculate rotation angles based on mouse position
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -10; // Max 10 degrees
                const rotateY = ((x - centerX) / centerX) * 10;  // Max 10 degrees
                
                // Apply CSS variables for smooth rotation
                card.style.setProperty('--rotate-x', `${rotateX}deg`);
                card.style.setProperty('--rotate-y', `${rotateY}deg`);
                
                // Update mouse position for gradient effects
                const percentX = (x / rect.width) * 100;
                const percentY = (y / rect.height) * 100;
                card.style.setProperty('--mouse-x', `${percentX}%`);
                card.style.setProperty('--mouse-y', `${percentY}%`);
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.setProperty('--rotate-x', '0deg');
                card.style.setProperty('--rotate-y', '0deg');
            });
        });

        console.log('🎨 3D CARD INTERACTIONS - INITIALIZED');
    }

    /* ============================================
       SOUND DESIGN - Subtle Audio Feedback
       ============================================ */

    initializeSound() {
        // Optional subtle sound design
        // Initialize web audio context
        // Very low frequency ambient (20-40Hz) - felt not heard
        // UI interaction ticks on hover/click (very quiet)
        // This would use Web Audio API for luxury hardware feel

        // For now, create framework
        this.audioContext = null;

        // Uncomment to enable sound design
        // this.initAudioContext();
    }

    initAudioContext() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();

            // Soft UI tick (very quiet)
            document.addEventListener('click', () => {
                if (!this.audioContext) return;
                const osc = this.audioContext.createOscillator();
                const gain = this.audioContext.createGain();

                osc.connect(gain);
                gain.connect(this.audioContext.destination);

                osc.frequency.value = 400; // Hz
                osc.type = 'sine';

                gain.gain.setValueAtTime(0.001, this.audioContext.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.0001, this.audioContext.currentTime + 0.05);

                osc.start();
                osc.stop(this.audioContext.currentTime + 0.05);
            });
        } catch (e) {
            // Audio context not supported or blocked
        }
    }

    /* ============================================
       AI COACH LAYER - Experimental Features
       ============================================ */

    initializeAI() {
        // AI Coach System
        // Real-time performance analysis
        // Contextual suggestions
        // Adaptive training recommendations

        // For demonstration, create AI feedback system
        this.createAICoach();
    }

    createAICoach() {
        const coachContainer = document.createElement('div');
        coachContainer.id = 'ai-coach';
        coachContainer.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            z-index: 100;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary));
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 0 40px rgba(0, 212, 255, 0.2);
        `;

        const icon = document.createElement('div');
        icon.textContent = '⚡';
        icon.style.fontSize = '24px';
        coachContainer.appendChild(icon);

        coachContainer.addEventListener('mouseenter', () => {
            coachContainer.style.transform = 'scale(1.1)';
            coachContainer.style.boxShadow = '0 0 60px rgba(0, 212, 255, 0.4)';
        });

        coachContainer.addEventListener('mouseleave', () => {
            coachContainer.style.transform = 'scale(1)';
            coachContainer.style.boxShadow = '0 0 40px rgba(0, 212, 255, 0.2)';
        });

        coachContainer.addEventListener('click', () => {
            this.showAICoachPanel();
        });

        document.body.appendChild(coachContainer);
    }

    showAICoachPanel() {
        // Create modal with AI insights
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content" style="
                background: var(--surface-1);
                border: 1px solid var(--surface-border);
                border-radius: 16px;
                padding: 40px;
                max-width: 600px;
                backdrop-filter: var(--glass-blur);
            ">
                <h2 style="
                    font-family: var(--font-headline);
                    font-size: 32px;
                    font-weight: 800;
                    margin-bottom: 20px;
                    color: var(--color-text-primary);
                ">AI Performance Coach</h2>
                <p style="
                    font-family: var(--font-body);
                    color: var(--color-text-secondary);
                    line-height: 1.8;
                    margin-bottom: 30px;
                ">
                    Real-time analysis of your team's performance metrics. 
                    Adaptive training suggestions based on play patterns and competitive history.
                </p>
                <div style="
                    padding: 20px;
                    background: var(--surface-2);
                    border: 1px solid var(--surface-border);
                    border-radius: 8px;
                    margin-bottom: 20px;
                ">
                    <h3 style="
                        color: var(--color-accent-primary);
                        margin-bottom: 10px;
                        font-size: 14px;
                        font-weight: 700;
                    ">CURRENT INSIGHTS</h3>
                    <p style="font-size: 14px; color: var(--color-text-muted);">
                        • Movement efficiency optimized at 87%<br>
                        • Cross-map coordination improved 12% week-over-week<br>
                        • Peak performance window: 18:00-21:00 UTC
                    </p>
                </div>
                <button style="
                    width: 100%;
                    padding: 12px;
                    background: var(--color-accent-primary);
                    color: var(--color-black-deep);
                    border: none;
                    border-radius: 8px;
                    font-weight: 700;
                    cursor: pointer;
                    font-family: var(--font-mono);
                ">View Training Protocol</button>
                <button style="
                    width: 100%;
                    padding: 12px;
                    background: transparent;
                    color: var(--color-text-secondary);
                    border: 1px solid var(--surface-border);
                    border-radius: 8px;
                    font-weight: 700;
                    cursor: pointer;
                    font-family: var(--font-body);
                    margin-top: 10px;
                ">Close</button>
            </div>
        `;

        document.body.appendChild(modal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        modal.querySelector('button:last-child').addEventListener('click', () => {
            modal.remove();
        });
    }

    /* ============================================
       UTILITY: Ease scroll into view
       ============================================ */

    smoothScrollToElement(element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
        });
    }
}

/* ============================================
   GSAP ENHANCED ANIMATIONS
   ============================================ */

function initializeGSAPEnhancements() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.log('⚠️ GSAP not loaded, skipping enhanced animations');
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Enhanced parallax for sections with GSAP smoothness
    gsap.utils.toArray('.parallax-slow, .parallax-medium, .parallax-fast').forEach((elem) => {
        let speed = 0.2;
        if (elem.classList.contains('parallax-medium')) speed = 0.35;
        if (elem.classList.contains('parallax-fast')) speed = 0.5;

        gsap.to(elem, {
            yPercent: speed * -50,
            ease: 'none',
            scrollTrigger: {
                trigger: elem,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });

    // Enhanced section fade-ins
    gsap.utils.toArray('.section').forEach((section) => {
        gsap.fromTo(section, 
            { opacity: 0, y: 60 }, 
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    end: 'top 50%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Enhanced magnetic buttons with GSAP
    document.querySelectorAll('.button-magnetic, .button-primary, .button-secondary').forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(button, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.4,
                ease: 'power2.out'
            });
        });

        button.addEventListener('mouseleave', () => {
            gsap.to(button, { 
                x: 0, 
                y: 0, 
                duration: 0.6, 
                ease: 'elastic.out(1, 0.5)' 
            });
        });
    });

    console.log('✨ GSAP ENHANCED ANIMATIONS - INITIALIZED');
}

/* ============================================
   CHART.JS PERFORMANCE VISUALIZATION
   ============================================ */

function initializePerformanceChart() {
    if (typeof Chart === 'undefined') {
        console.log('⚠️ Chart.js not loaded, skipping chart');
        return;
    }

    const canvas = document.getElementById('skillChart');
    if (!canvas) {
        console.log('⚠️ Chart canvas not found');
        return;
    }

    const ctx = canvas.getContext('2d');
    const accentColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--color-accent-primary').trim();

    const data = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'],
        datasets: [
            {
                label: 'K/D Ratio',
                data: [1.1, 1.4, 1.3, 1.5, 1.7, 1.6, 1.9],
                borderColor: accentColor || '#00d4ff',
                backgroundColor: 'transparent',
                tension: 0.4,
                pointRadius: 4,
                pointHoverRadius: 6,
                borderWidth: 2
            },
            {
                label: 'Headshot %',
                data: [45, 50, 53, 55, 60, 58, 62],
                borderColor: 'rgba(255, 255, 255, 0.4)',
                backgroundColor: 'transparent',
                borderDash: [5, 5],
                tension: 0.4,
                pointRadius: 0,
                borderWidth: 2
            }
        ]
    };

    new Chart(ctx, {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    labels: {
                        color: 'rgba(255, 255, 255, 0.8)',
                        font: {
                            family: 'Inter, sans-serif',
                            size: 12
                        },
                        padding: 15
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    borderColor: accentColor || '#00d4ff',
                    borderWidth: 1,
                    titleColor: '#fff',
                    bodyColor: 'rgba(255, 255, 255, 0.9)',
                    padding: 12,
                    cornerRadius: 8
                }
            },
            scales: {
                y: {
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.6)',
                        font: {
                            family: 'JetBrains Mono, monospace',
                            size: 11
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.08)',
                        drawBorder: false
                    },
                    beginAtZero: true
                },
                x: {
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.6)',
                        font: {
                            family: 'JetBrains Mono, monospace',
                            size: 11
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.08)',
                        drawBorder: false
                    }
                }
            }
        }
    });

    console.log('📊 PERFORMANCE CHART - INITIALIZED');
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    new MasterExperience();
    
    // Initialize enhanced features when libraries are loaded
    setTimeout(() => {
        initializeGSAPEnhancements();
        initializePerformanceChart();
    }, 100);
});

// Global debug mode
if (new URLSearchParams(window.location.search).has('debug')) {
    window.DEBUG_MODE = true;
    console.log('🔍 DEBUG MODE ENABLED');

    // FPS Counter
    let lastTime = performance.now();
    let frames = 0;

    const fpsCounter = document.createElement('div');
    fpsCounter.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: rgba(0, 212, 255, 0.1);
        border: 1px solid var(--color-accent-primary);
        color: var(--color-accent-primary);
        padding: 10px 15px;
        border-radius: 8px;
        font-family: var(--font-mono);
        font-size: 12px;
        z-index: 10000;
    `;

    document.body.appendChild(fpsCounter);

    const updateFPS = () => {
        const currentTime = performance.now();
        if (currentTime >= lastTime + 1000) {
            fpsCounter.textContent = `FPS: ${Math.round(frames)}`;
            frames = 0;
            lastTime = currentTime;
        }
        frames++;
        requestAnimationFrame(updateFPS);
    };

    updateFPS();
}
