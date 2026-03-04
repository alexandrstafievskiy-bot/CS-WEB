/**
 * Premium 3D Card System
 * Dynamic rotation based on cursor position
 * Luxury glassmorphism design
 */

class Premium3DCardSystem {
    constructor() {
        this.cards = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.init();
    }
    
    init() {
        // Find all cards
        const cardElements = document.querySelectorAll('[data-3d-card]');
        
        cardElements.forEach((element) => {
            const card = {
                element,
                rect: null,
                centerX: 0,
                centerY: 0,
                rotationX: 0,
                rotationY: 0,
                targetRotationX: 0,
                targetRotationY: 0,
                glowIntensity: 0,
                maxRotation: parseFloat(element.getAttribute('data-rotation') || '15')
            };
            
            this.cards.push(card);
            this.setupCard(card);
        });
        
        // Event listeners
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));
        window.addEventListener('resize', () => this.updateCardPositions());
        
        // Animation loop
        this.animate();
        
        console.log(`🌟 Premium 3D Card System initialized with ${this.cards.length} cards`);
    }
    
    setupCard(card) {
        const element = card.element;
        
        // Ensure perspective parent
        if (!element.style.perspective) {
            element.style.perspective = '1000px';
        }
        
        // Apply luxury styles
        element.style.transformStyle = 'preserve-3d';
        element.style.transition = 'transform 0.15s ease-out, box-shadow 0.15s ease-out';
        
        // Add hover effects
        element.addEventListener('mouseenter', () => {
            card.glowIntensity = 1.0;
        });
        
        element.addEventListener('mouseleave', () => {
            card.glowIntensity = 0;
            card.targetRotationX = 0;
            card.targetRotationY = 0;
        });
        
        this.updateCardPosition(card);
    }
    
    updateCardPosition(card) {
        const rect = card.element.getBoundingClientRect();
        card.rect = rect;
        card.centerX = rect.left + rect.width / 2;
        card.centerY = rect.top + rect.height / 2;
    }
    
    updateCardPositions() {
        this.cards.forEach(card => this.updateCardPosition(card));
    }
    
    onMouseMove(event) {
        this.mouseX = event.clientX;
        this.mouseY = event.clientY;
        
        // Update rotation for each card based on mouse position
        this.cards.forEach((card) => {
            const deltaX = this.mouseX - card.centerX;
            const deltaY = this.mouseY - card.centerY;
            
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            const influence = 1.0 - Math.min(distance / 500, 1.0); // 500px influence radius
            
            if (influence > 0.01) {
                // Calculate rotation angles
                const rotY = (deltaX / card.rect.width) * card.maxRotation * influence;
                const rotX = -(deltaY / card.rect.height) * card.maxRotation * influence;
                
                card.targetRotationX = rotX;
                card.targetRotationY = rotY;
                card.glowIntensity = influence;
            }
        });
    }
    
    animate = () => {
        requestAnimationFrame(this.animate);
        
        this.cards.forEach((card) => {
            // Smooth rotation interpolation
            card.rotationX += (card.targetRotationX - card.rotationX) * 0.15;
            card.rotationY += (card.targetRotationY - card.rotationY) * 0.15;
            
            // Fade out glow intensity
            card.glowIntensity = Math.max(0, card.glowIntensity - 0.02);
            
            // Apply 3D transformation
            const transform = `rotateX(${card.rotationX}deg) rotateY(${card.rotationY}deg)`;
            card.element.style.transform = transform;
            
            // Apply luxury glow effect
            const glowColor = `rgba(255, 215, 0, ${card.glowIntensity * 0.8})`;
            const shadowBlur = 20 + card.glowIntensity * 30;
            const shadow = `0 0 ${shadowBlur}px ${glowColor}, 0 0 ${shadowBlur * 2}px rgba(0, 212, 255, ${card.glowIntensity * 0.4})`;
            
            card.element.style.boxShadow = shadow;
            
            // Update data attribute for CSS hooks
            card.element.style.setProperty('--rotation-x', `${card.rotationX}deg`);
            card.element.style.setProperty('--rotation-y', `${card.rotationY}deg`);
            card.element.style.setProperty('--glow-intensity', card.glowIntensity);
        });
    };
    
    // Public methods
    addCard(element) {
        const card = {
            element,
            rect: null,
            centerX: 0,
            centerY: 0,
            rotationX: 0,
            rotationY: 0,
            targetRotationX: 0,
            targetRotationY: 0,
            glowIntensity: 0,
            maxRotation: parseFloat(element.getAttribute('data-rotation') || '15')
        };
        
        this.cards.push(card);
        this.setupCard(card);
        return card;
    }
    
    removeCard(element) {
        this.cards = this.cards.filter(card => card.element !== element);
    }
    
    setMaxRotation(element, degrees) {
        const card = this.cards.find(c => c.element === element);
        if (card) card.maxRotation = degrees;
    }
}

// Initialize when DOM is ready
let premium3DCards = null;

document.addEventListener('DOMContentLoaded', () => {
    premium3DCards = new Premium3DCardSystem();
    window.premium3DCards = premium3DCards;
});
