// WebGL Effects - Уникальные шейдеры и 3D эффекты
// Жидкий фон с интерактивными волнами

class WebGLFluidBackground {
    constructor(canvas) {
        this.canvas = canvas;
        this.gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        
        if (!this.gl) {
            console.warn('WebGL не поддерживается');
            return;
        }

        this.mouse = { x: 0.5, y: 0.5 };
        this.time = 0;
        this.init();
    }

    init() {
        const gl = this.gl;
        
        // Вершинный шейдер
        const vertexShaderSource = `
            attribute vec2 position;
            void main() {
                gl_Position = vec4(position, 0.0, 1.0);
            }
        `;

        // Фрагментный шейдер с уникальными эффектами
        const fragmentShaderSource = `
            precision highp float;
            uniform vec2 resolution;
            uniform float time;
            uniform vec2 mouse;

            // Noise функция
            vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
            vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
            vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

            float snoise(vec2 v) {
                const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
                vec2 i  = floor(v + dot(v, C.yy));
                vec2 x0 = v - i + dot(i, C.xx);
                vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
                vec4 x12 = x0.xyxy + C.xxzz;
                x12.xy -= i1;
                i = mod289(i);
                vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
                vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
                m = m*m; m = m*m;
                vec3 x = 2.0 * fract(p * C.www) - 1.0;
                vec3 h = abs(x) - 0.5;
                vec3 ox = floor(x + 0.5);
                vec3 a0 = x - ox;
                m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
                vec3 g;
                g.x  = a0.x  * x0.x  + h.x  * x0.y;
                g.yz = a0.yz * x12.xz + h.yz * x12.yw;
                return 130.0 * dot(m, g);
            }

            // Жидкий эффект
            float liquidEffect(vec2 uv, float t) {
                vec2 p = uv * 3.0;
                float noise = snoise(p + t * 0.5);
                noise += snoise(p * 2.0 - t * 0.3) * 0.5;
                noise += snoise(p * 4.0 + t * 0.7) * 0.25;
                return noise;
            }

            // Волны от курсора
            float cursorWave(vec2 uv, vec2 cursor, float t) {
                float dist = distance(uv, cursor);
                float wave = sin(dist * 20.0 - t * 3.0) * exp(-dist * 3.0);
                return wave;
            }

            void main() {
                vec2 uv = gl_FragCoord.xy / resolution;
                vec2 centeredUV = (uv - 0.5) * 2.0;
                centeredUV.x *= resolution.x / resolution.y;

                // Жидкий фон
                float liquid = liquidEffect(uv, time * 0.2);
                
                // Волны от мыши
                float mouseWave = cursorWave(uv, mouse, time * 2.0);
                
                // Радиальный градиент
                float radial = length(centeredUV);
                
                // Комбинируем эффекты
                vec3 color1 = vec3(0.1, 0.0, 0.0); // Темно-красный
                vec3 color2 = vec3(1.0, 0.0, 0.0); // Красный
                vec3 color3 = vec3(0.0, 0.0, 0.0); // Черный
                
                float mix1 = smoothstep(-0.5, 0.5, liquid + mouseWave * 0.5);
                float mix2 = smoothstep(0.3, 1.5, radial);
                
                vec3 finalColor = mix(color3, color1, mix1);
                finalColor = mix(finalColor, color2, mouseWave * 0.3);
                finalColor = mix(finalColor, color3, mix2);
                
                // Добавляем "сканирующие линии" для футуристичности
                float scanline = sin(uv.y * 300.0 + time) * 0.02;
                finalColor += scanline;
                
                // Виньетка
                float vignette = 1.0 - radial * 0.5;
                finalColor *= vignette;

                gl_FragColor = vec4(finalColor, 0.95);
            }
        `;

        // Компилируем шейдеры
        const vertexShader = this.compileShader(gl.VERTEX_SHADER, vertexShaderSource);
        const fragmentShader = this.compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);

        // Создаем программу
        this.program = gl.createProgram();
        gl.attachShader(this.program, vertexShader);
        gl.attachShader(this.program, fragmentShader);
        gl.linkProgram(this.program);

        if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
            console.error('Ошибка линковки программы:', gl.getProgramInfoLog(this.program));
            return;
        }

        // Создаем буфер для полноэкранного квада
        const positions = new Float32Array([
            -1, -1,
             1, -1,
            -1,  1,
             1,  1,
        ]);

        this.positionBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

        // Получаем локации uniform переменных
        this.uniformLocations = {
            resolution: gl.getUniformLocation(this.program, 'resolution'),
            time: gl.getUniformLocation(this.program, 'time'),
            mouse: gl.getUniformLocation(this.program, 'mouse')
        };

        this.positionLocation = gl.getAttribLocation(this.program, 'position');

        // Устанавливаем обработчики событий
        this.setupEventListeners();
        
        // Запускаем рендер
        this.render();
    }

    compileShader(type, source) {
        const gl = this.gl;
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);

        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.error('Ошибка компиляции шейдера:', gl.getShaderInfoLog(shader));
            gl.deleteShader(shader);
            return null;
        }

        return shader;
    }

    setupEventListeners() {
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX / window.innerWidth;
            this.mouse.y = 1.0 - (e.clientY / window.innerHeight);
        });
        this.resize();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }

    render() {
        const gl = this.gl;
        
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.useProgram(this.program);

        // Устанавливаем uniform переменные
        gl.uniform2f(this.uniformLocations.resolution, this.canvas.width, this.canvas.height);
        gl.uniform1f(this.uniformLocations.time, this.time);
        gl.uniform2f(this.uniformLocations.mouse, this.mouse.x, this.mouse.y);

        // Привязываем буфер и рисуем
        gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
        gl.enableVertexAttribArray(this.positionLocation);
        gl.vertexAttribPointer(this.positionLocation, 2, gl.FLOAT, false, 0, 0);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        this.time += 0.016; // ~60fps
        requestAnimationFrame(() => this.render());
    }
}

// Магнитные элементы
class MagneticElements {
    constructor() {
        this.elements = document.querySelectorAll('[data-magnetic]');
        this.strength = 0.3;
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            element.addEventListener('mousemove', (e) => {
                const deltaX = (e.clientX - centerX) * this.strength;
                const deltaY = (e.clientY - centerY) * this.strength;
                
                element.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.05)`;
            });

            element.addEventListener('mouseleave', () => {
                element.style.transform = '';
            });
        });
    }
}

// Морфинг карточек
class MorphingCards {
    constructor() {
        this.cards = document.querySelectorAll('.player-card');
        this.init();
    }

    init() {
        this.cards.forEach((card, index) => {
            card.style.setProperty('--index', index);
            
            card.addEventListener('mouseenter', (e) => {
                this.morphCard(card, e);
            });

            card.addEventListener('mousemove', (e) => {
                this.updateMorph(card, e);
            });

            card.addEventListener('mouseleave', () => {
                this.resetMorph(card);
            });
        });
    }

    morphCard(card, e) {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        card.style.setProperty('--mouse-x', x);
        card.style.setProperty('--mouse-y', y);
    }

    updateMorph(card, e) {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const rotateX = (y - 0.5) * 20;
        const rotateY = (x - 0.5) * -20;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateZ(30px)
            scale3d(1.05, 1.05, 1.05)
        `;
    }

    resetMorph(card) {
        card.style.transform = '';
    }
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    // WebGL фон
    const bgCanvas = document.getElementById('webgl-background');
    if (bgCanvas) {
        new WebGLFluidBackground(bgCanvas);
    }

    // Магнитные элементы
    new MagneticElements();

    // Морфинг карточек
    new MorphingCards();
});
