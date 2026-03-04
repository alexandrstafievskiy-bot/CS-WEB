/**
 * Advanced Background System with Cursor Tracking
 * Synchronized cursor glow and line highlighting
 * Real-time cursor position detection
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

class AdvancedBackgroundSystem {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.material = null;
        
        // Cursor tracking
        this.cursorX = 0;
        this.cursorY = 0;
        this.targetCursorX = 0;
        this.targetCursorY = 0;
        this.cursorGlowIntensity = 0;
        
        // Scroll tracking
        this.scrollY = 0;
        this.normalizedScroll = 0;
        
        // Animation state
        this.time = 0;
        this.isInitialized = false;
        
        // Color settings
        this.accentColor = new THREE.Vector3(1.0, 0.3, 0.1); // Red-orange
        this.lineColor = new THREE.Vector3(1.0, 0.2, 0.0);  // Deep red
        
        this.init();
    }
    
    init() {
        const canvas = document.getElementById('bg');
        if (!canvas) {
            console.error('Canvas element not found');
            return;
        }
        
        // Scene setup
        this.scene = new THREE.Scene();
        this.camera = new THREE.OrthographicCamera(
            window.innerWidth / -2,
            window.innerWidth / 2,
            window.innerHeight / 2,
            window.innerHeight / -2,
            0.1,
            1000
        );
        
        this.renderer = new THREE.WebGLRenderer({ 
            canvas, 
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setClearColor(0x000000, 1);
        
        // Create advanced shader material
        this.createMaterial();
        
        // Create fullscreen quad
        const geometry = new THREE.PlaneGeometry(
            window.innerWidth,
            window.innerHeight
        );
        const mesh = new THREE.Mesh(geometry, this.material);
        this.scene.add(mesh);
        
        // Event listeners
        this.setupEventListeners();
        
        // Animation loop
        this.animate();
        
        this.isInitialized = true;
        console.log('🎨 Advanced Background System initialized');
    }
    
    createMaterial() {
        const vertexShader = `
            varying vec2 vUv;
            
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `;
        
        const fragmentShader = `
            precision highp float;
            
            varying vec2 vUv;
            
            uniform float uTime;
            uniform vec2 uCursor;
            uniform vec2 uPrevCursor;
            uniform float uScroll;
            uniform float uCursorIntensity;
            uniform vec3 uAccentColor;
            uniform vec3 uLineColor;
            
            // Noise function
            float noise(vec2 p) {
                return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
            }
            
            // Improved noise
            float smoothNoise(vec2 p) {
                vec2 i = floor(p);
                vec2 f = fract(p);
                f = f * f * (3.0 - 2.0 * f);
                
                float n00 = noise(i);
                float n10 = noise(i + vec2(1.0, 0.0));
                float n01 = noise(i + vec2(0.0, 1.0));
                float n11 = noise(i + vec2(1.0, 1.0));
                
                float nx0 = mix(n00, n10, f.x);
                float nx1 = mix(n01, n11, f.x);
                return mix(nx0, nx1, f.y);
            }
            
            // Curved line pattern
            float curvedLine(vec2 p, float phase) {
                float y = sin(p.x * 0.01 + phase) * 50.0 + cos(p.x * 0.005) * 30.0;
                return abs(p.y - y);
            }
            
            // Line distance
            float lineDistance(vec2 p) {
                float minDist = 10000.0;
                
                // Multiple curved lines
                for(int i = 0; i < 8; i++) {
                    float phase = float(i) * 0.5 + uTime * 0.3;
                    float dist = curvedLine(p, phase);
                    minDist = min(minDist, dist);
                }
                
                return minDist;
            }
            
            // Cursor glow
            float cursorGlow(vec2 p) {
                float dist = distance(p, uCursor);
                float glow = exp(-dist * dist / (200.0 + uCursorIntensity * 100.0));
                
                // Trail effect from previous position
                float trailDist = distance(p, uPrevCursor);
                float trail = exp(-trailDist * trailDist / 400.0) * 0.5;
                
                return glow + trail;
            }
            
            // Line highlighting (cursor influences nearby lines)
            float lineHighlight(vec2 p) {
                float lineDist = lineDistance(p);
                float cursorDist = distance(p, uCursor);
                
                // Lines near cursor are brighter
                float highlight = exp(-cursorDist / 500.0);
                
                return highlight * max(0.0, 1.0 - lineDist / 10.0);
            }
            
            void main() {
                vec2 uv = vUv;
                vec2 p = uv * vec2(${window.innerWidth.toFixed(1)}, ${window.innerHeight.toFixed(1)});
                
                // Background gradient
                vec3 bg = mix(
                    vec3(0.01),
                    vec3(0.02),
                    uv.y
                );
                
                // Base line pattern
                float lineDist = lineDistance(p);
                vec3 lineColor = uLineColor * (1.0 - smoothstep(0.0, 3.0, lineDist));
                lineColor += vec3(0.8, 0.1, 0.0) * exp(-lineDist / 5.0) * 0.3;
                
                // Cursor glow effect
                float glow = cursorGlow(p);
                vec3 glowColor = glow * uAccentColor;
                
                // Line highlighting by cursor
                float highlight = lineHighlight(p);
                lineColor += highlight * uAccentColor * 2.0;
                
                // Noise texture overlay
                float n = smoothNoise(p * 0.001 + uTime * 0.01);
                vec3 noise = vec3(n) * 0.05;
                
                // Scroll effect
                float scrollWave = sin(p.y * 0.005 - uScroll * 0.1) * 0.5;
                lineColor += scrollWave * uAccentColor * 0.3;
                
                // Combine all elements
                vec3 finalColor = bg + lineColor + glowColor + noise;
                
                // Subtle vignette
                float vignette = 1.0 - length(uv - 0.5) * 1.2;
                vignette = max(0.0, vignette);
                finalColor *= mix(0.7, 1.0, vignette);
                
                gl_FragColor = vec4(finalColor, 1.0);
            }
        `;
        
        this.material = new THREE.ShaderMaterial({
            vertexShader,
            fragmentShader,
            uniforms: {
                uTime: { value: 0 },
                uCursor: { value: new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2) },
                uPrevCursor: { value: new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2) },
                uScroll: { value: 0 },
                uCursorIntensity: { value: 0 },
                uAccentColor: { value: this.accentColor },
                uLineColor: { value: this.lineColor }
            },
            transparent: false
        });
    }
    
    setupEventListeners() {
        // Cursor tracking
        document.addEventListener('mousemove', (e) => {
            // Store previous position
            const prevX = this.targetCursorX;
            const prevY = this.targetCursorY;
            
            // Update target position
            this.targetCursorX = e.clientX;
            this.targetCursorY = e.clientY;
            
            // Update shader previous cursor for trail
            this.material.uniforms.uPrevCursor.value.set(prevX, prevY);
            
            // Increase glow on movement
            this.cursorGlowIntensity = 1.0;
        });
        
        // Scroll tracking
        window.addEventListener('scroll', () => {
            this.scrollY = window.scrollY;
            this.normalizedScroll = window.scrollY / window.innerHeight;
            this.material.uniforms.uScroll.value = this.normalizedScroll;
        }, { passive: true });
        
        // Window resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Touch support
        document.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            this.targetCursorX = touch.clientX;
            this.targetCursorY = touch.clientY;
            this.cursorGlowIntensity = 0.8;
        }, { passive: true });
    }
    
    animate = () => {
        requestAnimationFrame(this.animate);
        
        this.time += 0.016; // ~60fps
        
        // Smooth cursor interpolation (0.1 = smooth following)
        this.cursorX += (this.targetCursorX - this.cursorX) * 0.1;
        this.cursorY += (this.targetCursorY - this.cursorY) * 0.1;
        
        // Fade glow intensity
        this.cursorGlowIntensity = Math.max(0, this.cursorGlowIntensity - 0.02);
        
        // Update shader uniforms
        this.material.uniforms.uTime.value = this.time;
        this.material.uniforms.uCursor.value.set(this.cursorX, window.innerHeight - this.cursorY);
        this.material.uniforms.uCursorIntensity.value = this.cursorGlowIntensity;
        
        // Render
        this.renderer.render(this.scene, this.camera);
    };
    
    onWindowResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        this.camera.left = width / -2;
        this.camera.right = width / 2;
        this.camera.top = height / 2;
        this.camera.bottom = height / -2;
        this.camera.updateProjectionMatrix();
        
        this.renderer.setSize(width, height);
    }
    
    // Public methods for customization
    setAccentColor(r, g, b) {
        this.accentColor.set(r, g, b);
        this.material.uniforms.uAccentColor.value = this.accentColor;
    }
    
    setLineColor(r, g, b) {
        this.lineColor.set(r, g, b);
        this.material.uniforms.uLineColor.value = this.lineColor;
    }
    
    getPosition() {
        return { x: this.cursorX, y: this.cursorY };
    }
    
    getScrollNormalized() {
        return this.normalizedScroll;
    }
}

// Initialize when DOM is ready
let backgroundSystem = null;

document.addEventListener('DOMContentLoaded', () => {
    backgroundSystem = new AdvancedBackgroundSystem();
    window.backgroundSystem = backgroundSystem; // Expose for debugging
});
