/**
 * TouchDesigner Integration Client
 * Connects website with TouchDesigner via WebSocket
 */

class TouchDesignerIntegration {
    constructor() {
        this.ws = null;
        this.isConnected = false;
        this.reconnectInterval = 3000;
        this.reconnectTimer = null;
        
        // TouchDesigner WebSocket server address
        this.wsUrl = 'ws://localhost:9980'; // Default TD WebSocket port
        
        this.init();
    }
    
    init() {
        this.connect();
        this.setupEventListeners();
        console.log('🎨 TouchDesigner Integration - INITIALIZING');
    }
    
    connect() {
        try {
            this.ws = new WebSocket(this.wsUrl);
            
            this.ws.onopen = () => {
                this.isConnected = true;
                console.log('✅ TouchDesigner connected');
                this.showConnectionStatus(true);
                
                // Send initial data
                this.sendPlayerStats();
                
                if (this.reconnectTimer) {
                    clearTimeout(this.reconnectTimer);
                    this.reconnectTimer = null;
                }
            };
            
            this.ws.onmessage = (event) => {
                this.handleMessage(event.data);
            };
            
            this.ws.onerror = (error) => {
                console.error('❌ TouchDesigner connection error:', error);
            };
            
            this.ws.onclose = () => {
                this.isConnected = false;
                console.log('⚠️ TouchDesigner disconnected');
                this.showConnectionStatus(false);
                
                // Attempt reconnection
                this.reconnectTimer = setTimeout(() => {
                    console.log('🔄 Attempting to reconnect...');
                    this.connect();
                }, this.reconnectInterval);
            };
            
        } catch (error) {
            console.error('Failed to connect to TouchDesigner:', error);
        }
    }
    
    handleMessage(data) {
        try {
            const message = JSON.parse(data);
            
            switch(message.type) {
                case 'td_state':
                    this.updateVisualizationState(message);
                    break;
                    
                case 'particle_burst':
                    this.triggerParticleBurst(message.position);
                    break;
                    
                case 'color_change':
                    this.updateAccentColor(message.color);
                    break;
                    
                default:
                    console.log('Unknown message type:', message.type);
            }
        } catch (error) {
            console.error('Error handling TD message:', error);
        }
    }
    
    send(data) {
        if (this.isConnected && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(data));
        }
    }
    
    setupEventListeners() {
        // Send mouse position to TouchDesigner
        let mouseThrottle = null;
        document.addEventListener('mousemove', (e) => {
            if (mouseThrottle) clearTimeout(mouseThrottle);
            mouseThrottle = setTimeout(() => {
                this.send({
                    type: 'mouse_position',
                    x: e.clientX / window.innerWidth,
                    y: e.clientY / window.innerHeight
                });
            }, 50); // Throttle to 20fps
        });
        
        // Send scroll position
        let scrollThrottle = null;
        window.addEventListener('scroll', () => {
            if (scrollThrottle) clearTimeout(scrollThrottle);
            scrollThrottle = setTimeout(() => {
                this.send({
                    type: 'scroll_position',
                    scroll: window.scrollY / document.body.scrollHeight
                });
            }, 100);
        }, { passive: true });
        
        // Detect section visibility
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id || entry.target.className.split(' ')[0];
                    this.send({
                        type: 'section_visible',
                        section: sectionId
                    });
                }
            });
        }, { threshold: 0.3 });
        
        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });
        
        // Send player stats when updated
        this.watchStatsChanges();
    }
    
    sendPlayerStats() {
        const stats = this.collectPlayerStats();
        this.send({
            type: 'player_stats',
            stats: stats
        });
    }
    
    collectPlayerStats() {
        const stats = {};
        
        document.querySelectorAll('.stat-value').forEach(el => {
            const label = el.previousElementSibling?.textContent || 'unknown';
            const value = parseFloat(el.textContent) || 0;
            stats[label.toLowerCase()] = value;
        });
        
        return stats;
    }
    
    watchStatsChanges() {
        const statsObserver = new MutationObserver(() => {
            this.sendPlayerStats();
        });
        
        document.querySelectorAll('.stat-value').forEach(el => {
            statsObserver.observe(el, { 
                childList: true, 
                characterData: true, 
                subtree: true 
            });
        });
    }
    
    updateVisualizationState(state) {
        // Update UI with TD state
        const tdIndicator = document.querySelector('.td-indicator');
        if (tdIndicator) {
            tdIndicator.style.setProperty('--td-fps', state.fps);
            tdIndicator.style.setProperty('--td-particles', state.particles);
        }
    }
    
    triggerParticleBurst(position) {
        // Create visual feedback when TD triggers effect
        const burst = document.createElement('div');
        burst.className = 'td-burst';
        burst.style.left = position.x + 'px';
        burst.style.top = position.y + 'px';
        document.body.appendChild(burst);
        
        setTimeout(() => burst.remove(), 1000);
    }
    
    updateAccentColor(color) {
        // Update CSS accent color from TD
        document.documentElement.style.setProperty(
            '--color-accent-primary', 
            `rgb(${color[0]}, ${color[1]}, ${color[2]})`
        );
    }
    
    showConnectionStatus(connected) {
        // Show visual indicator
        let indicator = document.querySelector('.td-status-indicator');
        
        if (!indicator) {
            indicator = document.createElement('div');
            indicator.className = 'td-status-indicator';
            indicator.innerHTML = `
                <div class="td-status-dot"></div>
                <span class="td-status-text">TouchDesigner</span>
            `;
            document.body.appendChild(indicator);
        }
        
        indicator.setAttribute('data-connected', connected);
    }
    
    disconnect() {
        if (this.ws) {
            this.ws.close();
        }
        if (this.reconnectTimer) {
            clearTimeout(this.reconnectTimer);
        }
    }
}

// Initialize when DOM is ready
let tdIntegration = null;

document.addEventListener('DOMContentLoaded', () => {
    tdIntegration = new TouchDesignerIntegration();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (tdIntegration) {
        tdIntegration.disconnect();
    }
});
