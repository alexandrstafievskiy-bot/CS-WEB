/**
 * DISCORD ANIMATION CONTROLLER
 * Smooth text transformation: "Join the Network" → "DISCORD" → Icon
 */

class DiscordRevealAnimation {
    constructor() {
        this.container = document.querySelector('.discord-animation-container');
        this.textElement = document.querySelector('.discord-transform-text');
        this.iconWrapper = document.querySelector('.discord-icon-wrapper');
        
        if (!this.container || !this.textElement) {
            console.log('⚠️ Discord animation elements not found');
            return;
        }
        
        this.targetText = 'DISCORD';
        this.hasAnimated = false;
        
        this.init();
    }
    
    init() {
        // Trigger animation when section comes into view
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.hasAnimated) {
                        this.hasAnimated = true;
                        setTimeout(() => this.startAnimation(), 500);
                    }
                });
            },
            {
                threshold: 0.4,
                rootMargin: '0px'
            }
        );
        
        observer.observe(this.container);
        
        console.log('✨ DISCORD REVEAL ANIMATION - INITIALIZED');
    }
    
    async startAnimation() {
        // Step 1: Wait a moment with original text visible
        await this.delay(600);
        
        // Step 2: Split words apart smoothly
        this.container.classList.add('animate-split');
        await this.delay(1000);
        
        // Step 3: Fade out completely
        this.textElement.style.opacity = '0';
        await this.delay(300);
        
        // Step 4: Clear and prepare for DISCORD
        this.textElement.innerHTML = '';
        this.textElement.style.opacity = '1';
        this.container.classList.remove('animate-split');
        
        // Step 5: Reveal "DISCORD" letter by letter
        await this.delay(200);
        await this.revealLetterByLetter();
        
        // Step 6: Show Discord icon with delay
        await this.delay(600);
        this.showDiscordIcon();
    }
    
    async revealLetterByLetter() {
        this.textElement.style.color = 'var(--color-accent-primary)';
        this.textElement.style.textAlign = 'center';
        
        for (let i = 0; i < this.targetText.length; i++) {
            const letter = document.createElement('span');
            letter.className = 'letter';
            letter.textContent = this.targetText[i];
            this.textElement.appendChild(letter);
            
            // Small delay between each letter for sequential reveal
            await this.delay(80);
        }
        
        // Wait for all letter animations to complete
        await this.delay(800);
    }
    
    showDiscordIcon() {
        this.container.classList.add('show-icon');
        
        // Add interactive particles on hover
        const discordLink = document.querySelector('.discord-link');
        if (discordLink) {
            discordLink.addEventListener('mouseenter', () => {
                this.createParticles(discordLink);
            });
        }
    }
    
    createParticles(element) {
        const rect = element.getBoundingClientRect();
        const particleCount = 12;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: rgba(88, 101, 242, 0.8);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
            `;
            
            document.body.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / particleCount;
            const distance = 60 + Math.random() * 40;
            
            const targetX = rect.left + rect.width / 2 + Math.cos(angle) * distance;
            const targetY = rect.top + rect.height / 2 + Math.sin(angle) * distance;
            
            particle.animate([
                {
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                {
                    transform: `translate(${targetX - (rect.left + rect.width / 2)}px, ${targetY - (rect.top + rect.height / 2)}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: 800,
                easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
            }).onfinish = () => particle.remove();
        }
    }
    
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new DiscordRevealAnimation();
});

