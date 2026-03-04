/**
 * Premium Advanced Background System
 * Award-winning design with luxury aesthetic
 * Real-time cursor tracking and 3D effects
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

class PremiumAdvancedBackground {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.material = null;
        
        // Cursor tracking
        this.cursorX = 0;
        this.cursorY = 0;
        this.targetCursorX = 0.5;
        this.targetCursorY = 0.5;
        
        // Scroll tracking
        this.scrollY = 0;
        this.normalizedScroll = 0;
        
        // Animation state
        this.time = 0;
        this.isInitialized = false;
        
        // Luxury colors - gold/cyan/purple palette
        this.accentColor = new THREE.Vector3(1.0, 0.84, 0.0); // Gold
        this.accentColorSecondary = new THREE.Vector3(0.0, 0.8, 1.0); // Cyan
        this.accentColorTertiary = new THREE.Vector3(1.0, 0.0, 0.8); // Magenta
        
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
            -1,
            1,
            1,
            -1,
            0.1,
            1000
        );
        
        this.renderer = new THREE.WebGLRenderer({ 
            canvas, 
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance'
        });
        
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x0a0e27, 1); // Deep space color
        
        // Create premium shader material
        this.createMaterial();
        
        // Create fullscreen quad
        const geometry = new THREE.PlaneGeometry(2, 2);
        const mesh = new THREE.Mesh(geometry, this.material);
        this.scene.add(mesh);
        
        // Event listeners
        this.setupEventListeners();
        
        // Animation loop
        this.animate();
        
        this.isInitialized = true;
        console.log('🌟 Premium Advanced Background initialized');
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
            uniform float uScroll;
            uniform vec3 uAccentColor;
            uniform vec3 uAccentColorSecondary;
            uniform vec3 uAccentColorTertiary;
            
            // Advanced noise function
            float noise(vec2 p) {
                return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
            }
            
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
            
            // Luxury flowing patterns
            float flowingPattern(vec2 p, float phase) {
                float pattern = sin(p.x * 2.0 + phase) * cos(p.y * 1.5 + phase * 0.7);
                pattern += sin(p.y * 3.0 - phase * 0.5) * cos(p.x * 2.5 + phase);
                return pattern * 0.5 + 0.5;
            }
            
            // Luxury glow with distance field
            float luxuryGlow(vec2 p, vec2 center, float radius) {
                float dist = distance(p, center);
                return exp(-dist * dist / (radius * radius * 2.0));
            }
            
            // Multi-layer color mixing
            vec3 luxuryColorMix(float pattern) {
                vec3 col = mix(uAccentColor, uAccentColorSecondary, sin(pattern * 3.14) * 0.5 + 0.5);
                col = mix(col, uAccentColorTertiary, cos(pattern * 2.0) * 0.5 + 0.5);
                return col;
            }
            
            void main() {
                vec2 uv = vUv;
                
                // Luxury background base
                vec3 bg = mix(
                    vec3(0.05, 0.08, 0.15),
                    vec3(0.02, 0.03, 0.08),
                    uv.y
                );
                
                // Create flowing patterns
                float pattern = flowingPattern(uv * 5.0 + uTime * 0.3, uTime);
                
                // Cursor influence - luxury glow
                float cursorGlow = luxuryGlow(uv, uCursor, 0.3);
                vec3 glowColor = uAccentColor * cursorGlow * 1.5;
                
                // Secondary glow (larger radius)
                float cursorGlowLarge = luxuryGlow(uv, uCursor, 0.6);
                vec3 glowColorLarge = uAccentColorSecondary * cursorGlowLarge * 0.5;
                
                // Scroll influence
                float scrollWave = sin(uv.y * 10.0 - uScroll * 5.0 + uTime * 0.5) * 0.5 + 0.5;
                vec3 scrollColor = uAccentColorTertiary * scrollWave * 0.3;
                
                // Advanced noise layer
                float noiseVal = smoothNoise(uv * 10.0 + uTime * 0.05);
                noiseVal *= smoothNoise(uv * 50.0 - uTime * 0.1);
                
                // Color mixing based on pattern
                vec3 patternColor = luxuryColorMix(pattern) * pattern * 0.4;
                
                // Combine layers with luxury aesthetic
                vec3 finalColor = bg;
                finalColor += patternColor;
                finalColor += glowColor;
                finalColor += glowColorLarge;
                finalColor += scrollColor;
                finalColor += vec3(noiseVal) * 0.1;
                
                // Vignette for luxury feel
                vec2 vignetteUv = (uv - 0.5) * 2.0;
                float vignette = 1.0 - length(vignetteUv) * 0.8;
                vignette = smoothstep(0.0, 1.0, vignette);
                
                finalColor *= mix(0.6, 1.0, vignette);
                
                // Subtle glow bloom effect
                finalColor += smoothNoise(uv * 100.0) * 0.02;
                
                gl_FragColor = vec4(finalColor, 1.0);
            }
        `;
        
        this.material = new THREE.ShaderMaterial({
            vertexShader,
            fragmentShader,
            uniforms: {
                uTime: { value: 0 },
                uCursor: { value: new THREE.Vector2(0.5, 0.5) },
                uScroll: { value: 0 },
                uAccentColor: { value: this.accentColor },
                uAccentColorSecondary: { value: this.accentColorSecondary },
                uAccentColorTertiary: { value: this.accentColorTertiary }
            },
            transparent: false
        });
    }
    
    setupEventListeners() {
        document.addEventListener('mousemove', (e) => {
            this.targetCursorX = e.clientX / window.innerWidth;
            this.targetCursorY = 1.0 - (e.clientY / window.innerHeight);
        });
        
        window.addEventListener('scroll', () => {
            this.scrollY = window.scrollY;
            this.normalizedScroll = window.scrollY / document.body.scrollHeight;
            this.material.uniforms.uScroll.value = this.normalizedScroll;
        }, { passive: true });
        
        window.addEventListener('resize', () => this.onWindowResize());
        
        document.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            this.targetCursorX = touch.clientX / window.innerWidth;
            this.targetCursorY = 1.0 - (touch.clientY / window.innerHeight);
        }, { passive: true });
    }
    
    animate = () => {
        requestAnimationFrame(this.animate);
        
        this.time += 0.016;
        
        // Smooth cursor interpolation
        this.cursorX += (this.targetCursorX - this.cursorX) * 0.08;
        this.cursorY += (this.targetCursorY - this.cursorY) * 0.08;
        
        // Update shader uniforms
        this.material.uniforms.uTime.value = this.time;
        this.material.uniforms.uCursor.value.set(this.cursorX, this.cursorY);
        
        // Render
        this.renderer.render(this.scene, this.camera);
    };
    
    onWindowResize() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    setColors(accent, secondary, tertiary) {
        this.accentColor.copy(accent);
        this.accentColorSecondary.copy(secondary);
        this.accentColorTertiary.copy(tertiary);
        this.material.uniforms.uAccentColor.value = accent;
        this.material.uniforms.uAccentColorSecondary.value = secondary;
        this.material.uniforms.uAccentColorTertiary.value = tertiary;
    }
}

// Initialize when DOM is ready
let premiumBg = null;

document.addEventListener('DOMContentLoaded', () => {
    premiumBg = new PremiumAdvancedBackground();
    window.premiumBg = premiumBg;
});
