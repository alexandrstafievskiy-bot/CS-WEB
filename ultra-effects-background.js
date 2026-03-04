/**
 * ULTRA WOW EFFECTS BACKGROUND
 * Безумно крутой фон с DNA Helix + Particle Storm + Wave Field
 * Created: 2026 - Award-Winning Effect System
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

class UltraEffectsBackground {
    constructor() {
        this.canvas = document.getElementById('bg');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        
        // Effect systems
        this.dnaHelix = null;
        this.particleStorm = null;
        this.waveField = null;
        this.energyRings = null;
        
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
        this.createDNAHelix();
        this.createParticleStorm();
        this.createWaveField();
        this.createEnergyRings();
        this.addEventListeners();
        this.animate();
    }
    
    setupScene() {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0x0a0e27, 10, 50);
        
        // Camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );
        this.camera.position.z = 15;
        
        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(this.pixelRatio);
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;
    }
    
    createDNAHelix() {
        const helixGroup = new THREE.Group();
        
        // DNA strands parameters
        const points = 100;
        const radius = 3;
        const height = 20;
        
        // Strand 1
        const strand1Geometry = new THREE.BufferGeometry();
        const strand1Positions = new Float32Array(points * 3);
        
        for (let i = 0; i < points; i++) {
            const t = (i / points) * Math.PI * 4;
            const y = (i / points) * height - height / 2;
            
            strand1Positions[i * 3] = Math.cos(t) * radius;
            strand1Positions[i * 3 + 1] = y;
            strand1Positions[i * 3 + 2] = Math.sin(t) * radius;
        }
        
        strand1Geometry.setAttribute('position', new THREE.BufferAttribute(strand1Positions, 3));
        
        const strand1Material = new THREE.LineBasicMaterial({
            color: 0x00d4ff,
            transparent: true,
            opacity: 0.8,
            linewidth: 2
        });
        
        const strand1 = new THREE.Line(strand1Geometry, strand1Material);
        helixGroup.add(strand1);
        
        // Strand 2 (opposite phase)
        const strand2Geometry = new THREE.BufferGeometry();
        const strand2Positions = new Float32Array(points * 3);
        
        for (let i = 0; i < points; i++) {
            const t = (i / points) * Math.PI * 4 + Math.PI;
            const y = (i / points) * height - height / 2;
            
            strand2Positions[i * 3] = Math.cos(t) * radius;
            strand2Positions[i * 3 + 1] = y;
            strand2Positions[i * 3 + 2] = Math.sin(t) * radius;
        }
        
        strand2Geometry.setAttribute('position', new THREE.BufferAttribute(strand2Positions, 3));
        
        const strand2Material = new THREE.LineBasicMaterial({
            color: 0xff00ff,
            transparent: true,
            opacity: 0.8,
            linewidth: 2
        });
        
        const strand2 = new THREE.Line(strand2Geometry, strand2Material);
        helixGroup.add(strand2);
        
        // Connecting bars
        const barCount = 20;
        for (let i = 0; i < barCount; i++) {
            const t = (i / barCount) * Math.PI * 4;
            const y = (i / barCount) * height - height / 2;
            
            const barGeometry = new THREE.BufferGeometry();
            const barPositions = new Float32Array([
                Math.cos(t) * radius, y, Math.sin(t) * radius,
                Math.cos(t + Math.PI) * radius, y, Math.sin(t + Math.PI) * radius
            ]);
            barGeometry.setAttribute('position', new THREE.BufferAttribute(barPositions, 3));
            
            const barMaterial = new THREE.LineBasicMaterial({
                color: 0xffd700,
                transparent: true,
                opacity: 0.5
            });
            
            const bar = new THREE.Line(barGeometry, barMaterial);
            helixGroup.add(bar);
        }
        
        helixGroup.position.x = -8;
        helixGroup.rotation.x = Math.PI / 6;
        
        this.scene.add(helixGroup);
        this.dnaHelix = helixGroup;
    }
    
    createParticleStorm() {
        const particleCount = 2000;
        const geometry = new THREE.BufferGeometry();
        
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);
        const velocities = new Float32Array(particleCount * 3);
        
        const color1 = new THREE.Color(0x00d4ff); // Cyan
        const color2 = new THREE.Color(0xff00ff); // Magenta
        const color3 = new THREE.Color(0xffd700); // Gold
        
        for (let i = 0; i < particleCount; i++) {
            // Position
            positions[i * 3] = (Math.random() - 0.5) * 50;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
            
            // Color (random between 3 colors)
            const colorChoice = Math.random();
            const selectedColor = colorChoice < 0.33 ? color1 : colorChoice < 0.66 ? color2 : color3;
            colors[i * 3] = selectedColor.r;
            colors[i * 3 + 1] = selectedColor.g;
            colors[i * 3 + 2] = selectedColor.b;
            
            // Size
            sizes[i] = Math.random() * 3 + 1;
            
            // Velocity
            velocities[i * 3] = (Math.random() - 0.5) * 0.02;
            velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
            velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
        
        const material = new THREE.PointsMaterial({
            size: 0.1,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });
        
        this.particleStorm = new THREE.Points(geometry, material);
        this.particleStorm.userData.velocities = velocities;
        this.scene.add(this.particleStorm);
    }
    
    createWaveField() {
        const size = 30;
        const segments = 50;
        const geometry = new THREE.PlaneGeometry(size, size, segments, segments);
        
        // Store original positions for animation
        const positions = geometry.attributes.position.array;
        const originalPositions = new Float32Array(positions.length);
        for (let i = 0; i < positions.length; i++) {
            originalPositions[i] = positions[i];
        }
        geometry.userData.originalPositions = originalPositions;
        
        const material = new THREE.MeshBasicMaterial({
            color: 0x00d4ff,
            wireframe: true,
            transparent: true,
            opacity: 0.3,
            side: THREE.DoubleSide
        });
        
        this.waveField = new THREE.Mesh(geometry, material);
        this.waveField.rotation.x = -Math.PI / 3;
        this.waveField.position.y = -8;
        this.waveField.position.z = -5;
        
        this.scene.add(this.waveField);
    }
    
    createEnergyRings() {
        const ringGroup = new THREE.Group();
        
        for (let i = 0; i < 5; i++) {
            const radius = 5 + i * 2;
            const geometry = new THREE.RingGeometry(radius, radius + 0.1, 64);
            
            const material = new THREE.MeshBasicMaterial({
                color: i % 2 === 0 ? 0xffd700 : 0xff00ff,
                transparent: true,
                opacity: 0.3,
                side: THREE.DoubleSide
            });
            
            const ring = new THREE.Mesh(geometry, material);
            ring.position.x = 8;
            ring.rotation.y = Math.PI / 2;
            
            ringGroup.add(ring);
        }
        
        this.scene.add(ringGroup);
        this.energyRings = ringGroup;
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
    }
    
    animate = () => {
        requestAnimationFrame(this.animate);
        
        this.time += 0.01;
        
        // Smooth mouse follow
        this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
        this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;
        
        // Animate DNA Helix
        if (this.dnaHelix) {
            this.dnaHelix.rotation.y = this.time * 0.3;
            this.dnaHelix.position.y = Math.sin(this.time * 0.5) * 2;
        }
        
        // Animate Particle Storm
        if (this.particleStorm) {
            const positions = this.particleStorm.geometry.attributes.position.array;
            const velocities = this.particleStorm.userData.velocities;
            
            for (let i = 0; i < positions.length; i += 3) {
                positions[i] += velocities[i];
                positions[i + 1] += velocities[i + 1];
                positions[i + 2] += velocities[i + 2];
                
                // Boundary check
                if (Math.abs(positions[i]) > 25) velocities[i] *= -1;
                if (Math.abs(positions[i + 1]) > 25) velocities[i + 1] *= -1;
                if (Math.abs(positions[i + 2]) > 25) velocities[i + 2] *= -1;
                
                // Mouse attraction
                const dx = this.mouse.x * 10 - positions[i];
                const dy = this.mouse.y * 10 - positions[i + 1];
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 5) {
                    positions[i] += dx * 0.001;
                    positions[i + 1] += dy * 0.001;
                }
            }
            
            this.particleStorm.geometry.attributes.position.needsUpdate = true;
            this.particleStorm.rotation.y = this.time * 0.1;
        }
        
        // Animate Wave Field
        if (this.waveField) {
            const positions = this.waveField.geometry.attributes.position.array;
            const originalPositions = this.waveField.geometry.userData.originalPositions;
            
            for (let i = 0; i < positions.length; i += 3) {
                const x = originalPositions[i];
                const y = originalPositions[i + 1];
                
                const distance = Math.sqrt(x * x + y * y);
                const wave = Math.sin(distance * 0.5 - this.time * 2) * 2;
                
                positions[i + 2] = originalPositions[i + 2] + wave;
            }
            
            this.waveField.geometry.attributes.position.needsUpdate = true;
        }
        
        // Animate Energy Rings
        if (this.energyRings) {
            this.energyRings.children.forEach((ring, index) => {
                ring.rotation.y = this.time * (0.2 + index * 0.1);
                ring.material.opacity = 0.3 + Math.sin(this.time + index) * 0.2;
            });
        }
        
        // Camera movement
        this.camera.position.x = this.mouse.x * 2;
        this.camera.position.y = this.mouse.y * 2;
        this.camera.lookAt(this.scene.position);
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new UltraEffectsBackground();
    });
} else {
    new UltraEffectsBackground();
}

export default UltraEffectsBackground;
