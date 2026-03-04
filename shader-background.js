/**
 * Advanced Shader-Based Background System
 * Three.js GPU-accelerated background with custom fragment shaders
 * Creates swirling patterns, cursor halos, scroll-reactive visuals
 * Supports personalized accent colors via URL parameters
 */

(async function() {
    // Personalization: Accept custom accent colors
    const params = new URLSearchParams(window.location.search);
    const storedAccent = localStorage.getItem('accent');
    let accentColor = params.get('accent') || storedAccent || '#00d4ff';
    
    if(/^#[0-9A-Fa-f]{6}$/.test(accentColor)) {
        document.documentElement.style.setProperty('--color-accent', accentColor);
        localStorage.setItem('accent', accentColor);
    }

    // Import Three.js module dynamically
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');

    // Create renderer and scene
    const canvas = document.getElementById('bg');
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ 
        canvas, 
        antialias: true, 
        alpha: true 
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // Uniforms for shader
    const uniforms = {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(1, 1) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uScroll: { value: 0 },
        uAccent: { value: new THREE.Vector3() }
    };

    // Parse and set accent color uniform
    function updateAccentUniform() {
        const col = getComputedStyle(document.documentElement)
            .getPropertyValue('--color-accent').trim();
        let r = 0, g = 0, b = 0;
        
        if(col.startsWith('#')) {
            const hex = col.substring(1);
            r = parseInt(hex.substr(0, 2), 16) / 255.0;
            g = parseInt(hex.substr(2, 2), 16) / 255.0;
            b = parseInt(hex.substr(4, 2), 16) / 255.0;
        }
        uniforms.uAccent.value.set(r, g, b);
    }
    updateAccentUniform();

    // Custom shader material with swirling patterns
    const material = new THREE.ShaderMaterial({
        uniforms: uniforms,
        vertexShader: `
            void main() {
                gl_Position = vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            precision highp float;
            uniform float uTime;
            uniform vec2 uRes;
            uniform vec2 uMouse;
            uniform float uScroll;
            uniform vec3 uAccent;

            // Noise functions for organic patterns
            float hash(vec2 p) { 
                return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); 
            }
            
            float noise(vec2 p) {
                vec2 i = floor(p), f = fract(p);
                float a = hash(i), 
                      b = hash(i + vec2(1.0, 0.0)), 
                      c = hash(i + vec2(0.0, 1.0)), 
                      d = hash(i + vec2(1.0, 1.0));
                vec2 u = f * f * (3.0 - 2.0 * f);
                return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
            }

            void main() {
                vec2 uv = gl_FragCoord.xy / uRes.xy;
                vec2 p = (gl_FragCoord.xy - 0.5 * uRes.xy) / min(uRes.x, uRes.y);

                // Slow subtle time progression for calm motion
                float t = uTime * 0.08;

                // Multi-octave noise for complexity
                float n = noise(p * 3.5 + vec2(t * 0.6, -t * 0.4));
                n += noise(p * 7.0 + vec2(-t * 0.3, t * 0.5)) * 0.5;
                
                // Polar coordinates for swirling effect
                float radius = length(p);
                float angle = atan(p.y, p.x);
                
                // Swirling ridge pattern reacting to scroll and noise
                float swirl = sin((radius + n * 0.4 + uScroll * 0.5) * 12.0 + 
                                  (angle + n * 0.5) * 6.0);
                float swirlNorm = swirl * 0.5 + 0.5;
                
                // Cursor halo follows mouse with radial falloff
                vec2 mouseP = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);
                float halo = smoothstep(0.7, 0.0, length(p - mouseP));
                
                // Add secondary larger halo for more visible effect
                float halo2 = smoothstep(1.2, 0.0, length(p - mouseP));

                // Base color (deep black)
                vec3 base = vec3(0.02, 0.03, 0.05);
                vec3 color = base;
                
                // Apply accent color to interactive elements with enhanced visibility
                color += uAccent * halo * 0.5;
                color += uAccent * halo2 * 0.2;
                color += uAccent * swirlNorm * 0.15;
                
                // Mouse influence on swirl pattern
                float mouseInfluence = 1.0 - length(p - mouseP) * 0.5;
                mouseInfluence = clamp(mouseInfluence, 0.0, 1.0);
                color += uAccent * mouseInfluence * 0.1;
                
                // Subtle vertical gradient for depth perception
                color += 0.02 * (uv.y - 0.5);
                
                // Film grain for texture
                float grain = (hash(gl_FragCoord.xy + uTime) - 0.5) * 0.025;
                color += grain;

                gl_FragColor = vec4(color, 1.0);
            }
        `,
        depthTest: false,
        depthWrite: false,
        transparent: true
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    // Resize handler
    function onResize() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h);
        uniforms.uRes.value.set(w, h);
    }
    onResize();
    window.addEventListener('resize', onResize);

    // Mouse movement tracking with smooth easing
    let targetMouseX = 0.5;
    let targetMouseY = 0.5;
    let currentMouseX = 0.5;
    let currentMouseY = 0.5;
    
    window.addEventListener('pointermove', e => {
        targetMouseX = e.clientX / window.innerWidth;
        targetMouseY = 1 - e.clientY / window.innerHeight;
    });
    
    // Smooth mouse interpolation
    function updateMouse() {
        currentMouseX += (targetMouseX - currentMouseX) * 0.1;
        currentMouseY += (targetMouseY - currentMouseY) * 0.1;
        uniforms.uMouse.value.set(currentMouseX, currentMouseY);
    }

    // Scroll tracking
    window.addEventListener('scroll', () => {
        uniforms.uScroll.value = window.scrollY / 1500.0;
    }, { passive: true });

    // Animation loop
    let start = performance.now();
    function animate() {
        uniforms.uTime.value = (performance.now() - start) / 1000.0;
        updateMouse(); // Smooth mouse interpolation
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    }
    animate();

    // Watch for accent color changes
    const observer = new MutationObserver(updateAccentUniform);
    observer.observe(document.documentElement, { 
        attributes: true, 
        attributeFilter: ['style'] 
    });

    console.log('🌌 SHADER BACKGROUND - INITIALIZED');
})();
