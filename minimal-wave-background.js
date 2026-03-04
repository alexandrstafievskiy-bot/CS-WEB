/**
 * MINIMAL WAVE BACKGROUND
 * Только голубая волна - минималистичный и элегантный
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

class MinimalWaveBackground {
    constructor() {
        this.canvas = document.getElementById('bg');
        if (!this.canvas) return;
        
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.waveField = null;
        this.waveField2 = null;
        
        // Mouse tracking
        this.mouse = { x: 0, y: 0 };
        this.targetMouse = { x: 0, y: 0 };
        
        // Time
        this.time = 0;
        
        // Performance
        this.pixelRatio = Math.min(window.devicePixelRatio, 2);
        
        this.init();
    }
    
    init() {
        this.setupScene();
        this.createWaveField();
        this.addEventListeners();
        this.animate();
    }
    
    setupScene() {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0x0a0e27, 25, 70);
        
        // Camera - на весь экран
        this.camera = new THREE.PerspectiveCamera(
            70,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );
        this.camera.position.set(0, 8, 20);
        this.camera.lookAt(0, -2, 0);
        
        // Renderer - полный экран
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(this.pixelRatio);
        
        // Фиксируем canvas на весь экран
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100vw';
        this.canvas.style.height = '100vh';
        this.canvas.style.zIndex = '0';
        this.canvas.style.pointerEvents = 'none';
    }
    
    createWaveField() {
        const size = 60;
        const segments = 100;
        const geometry = new THREE.PlaneGeometry(size, size, segments, segments);
        
        // Store original positions
        const positions = geometry.attributes.position.array;
        const originalPositions = new Float32Array(positions.length);
        for (let i = 0; i < positions.length; i++) {
            originalPositions[i] = positions[i];
        }
        geometry.userData.originalPositions = originalPositions;
        
        // Material - более детализированный голубой
        const material = new THREE.MeshBasicMaterial({
            color: 0x00d4ff,
            wireframe: true,
            transparent: true,
            opacity: 0.35,
            side: THREE.DoubleSide
        });
        
        this.waveField = new THREE.Mesh(geometry, material);
        this.waveField.rotation.x = -Math.PI / 2.3;
        this.waveField.position.y = -8;
        
        this.scene.add(this.waveField);
        
        // Добавляем второй слой волн для детализации
        const geometry2 = new THREE.PlaneGeometry(size * 1.2, size * 1.2, segments, segments);
        const originalPositions2 = new Float32Array(geometry2.attributes.position.array.length);
        for (let i = 0; i < geometry2.attributes.position.array.length; i++) {
            originalPositions2[i] = geometry2.attributes.position.array[i];
        }
        geometry2.userData.originalPositions = originalPositions2;
        
        const material2 = new THREE.MeshBasicMaterial({
            color: 0x0088cc,
            wireframe: true,
            transparent: true,
            opacity: 0.15,
            side: THREE.DoubleSide
        });
        
        this.waveField2 = new THREE.Mesh(geometry2, material2);
        this.waveField2.rotation.x = -Math.PI / 2.3;
        this.waveField2.position.y = -9;
        
        this.scene.add(this.waveField2);
    }
    
    addEventListeners() {
        window.addEventListener('mousemove', (e) => {
            this.targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });
        
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
        
        // Smooth scroll handling
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
                this.camera.position.y = 5 + scrollPercent * 3;
            }, 10);
        });
    }
    
    animate = () => {
        requestAnimationFrame(this.animate);
        
        this.time += 0.01;
        
        // Smooth mouse follow with stronger influence
        this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
        this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;
        
        // Animate Wave Field 1 - реагирует на мышь
        if (this.waveField) {
            const positions = this.waveField.geometry.attributes.position.array;
            const originalPositions = this.waveField.geometry.userData.originalPositions;
            
            for (let i = 0; i < positions.length; i += 3) {
                const x = originalPositions[i];
                const y = originalPositions[i + 1];
                
                // Расстояние до курсора
                const dx = x - this.mouse.x * 15;
                const dy = y - this.mouse.y * 15;
                const distanceToMouse = Math.sqrt(dx * dx + dy * dy);
                
                // Центральная волна
                const distance = Math.sqrt(x * x + y * y);
                const wave = Math.sin(distance * 0.3 - this.time * 2.5) * 1.8;
                
                // Вторичные волны
                const wave2 = Math.sin(x * 0.25 + this.time * 1.2) * Math.cos(y * 0.25 - this.time * 0.8) * 0.6;
                
                // Влияние мыши - создает "холм" под курсором
                const mouseInfluence = Math.max(0, (10 - distanceToMouse) / 10) * 3;
                
                positions[i + 2] = originalPositions[i + 2] + wave + wave2 + mouseInfluence;
            }
            
            this.waveField.geometry.attributes.position.needsUpdate = true;
        }
        
        // Animate Wave Field 2 - второй слой с другой скоростью
        if (this.waveField2) {
            const positions = this.waveField2.geometry.attributes.position.array;
            const originalPositions = this.waveField2.geometry.userData.originalPositions;
            
            for (let i = 0; i < positions.length; i += 3) {
                const x = originalPositions[i];
                const y = originalPositions[i + 1];
                
                const distance = Math.sqrt(x * x + y * y);
                const wave = Math.cos(distance * 0.2 - this.time * 1.8) * 1.2;
                const wave2 = Math.cos(x * 0.15 - this.time * 0.9) * Math.sin(y * 0.15 + this.time * 0.6) * 0.4;
                
                positions[i + 2] = originalPositions[i + 2] + wave + wave2;
            }
            
            this.waveField2.geometry.attributes.position.needsUpdate = true;
        }
        
        // Camera movement - следует за мышью
        this.camera.position.x = this.mouse.x * 3;
        this.camera.position.y = 8 + this.mouse.y * 2;
        this.camera.lookAt(0, -2, 0);
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new MinimalWaveBackground();
    });
} else {
    new MinimalWaveBackground();
}

export default MinimalWaveBackground;
