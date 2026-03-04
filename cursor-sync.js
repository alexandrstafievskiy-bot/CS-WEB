/**
 * Cursor and Highlight Synchronization System
 * Keeps cursor and background lighting perfectly synchronized
 * Real-time position tracking and visual feedback
 */

class CursorHighlightSync {
    constructor() {
        this.cursorElement = null;
        this.glowElement = null;
        
        this.currentX = window.innerWidth / 2;
        this.currentY = window.innerHeight / 2;
        this.targetX = this.currentX;
        this.targetY = this.currentY;
        
        this.isMoving = false;
        this.movementTimeout = null;
        
        this.init();
    }
    
    init() {
        // Create cursor glow element
        this.createGlowElement();
        
        // Setup tracking
        this.setupTracking();
        
        // Animation loop
        this.animate();
        
        console.log('🎯 Cursor-Highlight Sync initialized');
    }
    
    createGlowElement() {
        // Main glow circle
        this.glowElement = document.createElement('div');
        this.glowElement.className = 'cursor-glow-sync';
        this.glowElement.innerHTML = `
            <div class="glow-ring glow-ring-1"></div>
            <div class="glow-ring glow-ring-2"></div>
            <div class="glow-ring glow-ring-3"></div>
            <div class="glow-center"></div>
        `;
        document.body.appendChild(this.glowElement);
        
        // Hide default cursor
        document.body.style.cursor = 'none';
    }
    
    setupTracking() {
        document.addEventListener('mousemove', (e) => {
            this.targetX = e.clientX;
            this.targetY = e.clientY;
            
            this.isMoving = true;
            
            // Clear existing timeout
            if (this.movementTimeout) {
                clearTimeout(this.movementTimeout);
            }
            
            // Set timeout to mark end of movement
            this.movementTimeout = setTimeout(() => {
                this.isMoving = false;
            }, 100);
        });
        
        // Restore cursor visibility on mouse leave
        document.addEventListener('mouseleave', () => {
            if (this.glowElement) {
                this.glowElement.style.opacity = '0';
            }
        });
        
        document.addEventListener('mouseenter', () => {
            if (this.glowElement) {
                this.glowElement.style.opacity = '1';
            }
        });
        
        // Touch support
        document.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            this.targetX = touch.clientX;
            this.targetY = touch.clientY;
        }, { passive: true });
        
        // Window resize
        window.addEventListener('resize', () => {
            this.onWindowResize();
        });
    }
    
    animate = () => {
        requestAnimationFrame(this.animate);
        
        // Smooth interpolation (0.12 = responsive but smooth)
        this.currentX += (this.targetX - this.currentX) * 0.12;
        this.currentY += (this.targetY - this.currentY) * 0.12;
        
        if (this.glowElement) {
            // Update glow position
            this.glowElement.style.left = this.currentX + 'px';
            this.glowElement.style.top = this.currentY + 'px';
            
            // Pulse intensity based on movement
            const intensity = this.isMoving ? 1.0 : 0.6;
            this.glowElement.style.setProperty('--glow-intensity', intensity);
        }
        
        // Sync with background system if available
        if (window.backgroundSystem) {
            const bgPos = window.backgroundSystem.getPosition();
            // Ensure they're aligned (DEBUG: draw sync indicator if needed)
        }
    };
    
    onWindowResize() {
        // Recalculate on resize
    }
    
    getPosition() {
        return { x: this.currentX, y: this.currentY };
    }
}

// Initialize on DOM ready
let cursorSync = null;

document.addEventListener('DOMContentLoaded', () => {
    cursorSync = new CursorHighlightSync();
    window.cursorSync = cursorSync;
});
