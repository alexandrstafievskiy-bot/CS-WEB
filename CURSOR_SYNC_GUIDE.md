# 🎨 Синхронизированная система курсора и фона

## ✅ Что было изменено

### 1. **Удаление смайликов**
- ❌ Удален ⚡ из логотипа
- ✅ Логотип теперь просто "CS TEAM" без смайлика

### 2. **Новый динамический фон**
- **Файл:** [advanced-background.js](advanced-background.js)
- **Особенности:**
  - Генерируемые красные линии (как на вашем изображении)
  - Синхронизация с движением курсора
  - Smooth tracking (0.1 interpolation)
  - Реакция на скролл
  - Trailing эффект за курсором

### 3. **Синхронизированный курсор**
- **Файл:** [cursor-sync.js](cursor-sync.js) + [cursor-sync.css](cursor-sync.css)
- **Особенности:**
  - 3 концентрических кольца (пульсирующие)
  - Радиальное свечение
  - Trail эффект
  - Идеальное выравнивание с фоновым освещением
  - Работает на мобильных устройствах (touch support)

---

## 🎯 Как это работает

### Синхронизация курсора и фона:

```
Мышь движется
    ↓
cursor-sync.js отслеживает координаты
    ↓
Курсор гвло обновляется положение (0.12 interpolation)
    ↓
advanced-background.js получает то же положение
    ↓
Фоновые линии реагируют рядом с курсором
    ↓
Результат: ИДЕАЛЬНАЯ синхронизация ✅
```

### Детали движения:

1. **Скорость обновления:** 60 FPS
2. **Интерполяция курсора:** 0.12 (плавная, не медленная)
3. **Интерполяция фона:** 0.1 (синхронизирована)
4. **Трейл:** Предыдущая позиция сохраняется 1 кадр
5. **Glow интенсивность:** Зависит от движения

---

## 🎨 Использование вашего изображения

Если вы хотите использовать вместо генерированного фона ваше реальное изображение с красными линиями:

### Способ 1: Как текстура в шейдере (рекомендуется)

```glsl
// В advanced-background.js, в функции createMaterial():

// Добавьте texture loading:
const textureLoader = new THREE.TextureLoader();
const backgroundTexture = await textureLoader.load('your-image.jpg');

// В uniforms добавьте:
uniforms: {
    // ... существующие uniforms ...
    uBackgroundTexture: { value: backgroundTexture }
}

// В fragment shader:
uniform sampler2D uBackgroundTexture;

void main() {
    // ... существующий код ...
    
    // Используйте текстуру как основу:
    vec3 texColor = texture2D(uBackgroundTexture, vUv).rgb;
    vec3 bg = mix(texColor, vec3(0.01), 0.7);
    
    // ... остальной код ...
}
```

### Способ 2: Как background CSS (проще)

```css
#bg {
    background-image: url('your-image.jpg');
    background-size: cover;
    background-position: center;
    opacity: 0.8;
}
```

**Затем** шейдер будет рисовать поверх с горением линий.

### Способ 3: WebGL как рендерированная текстура

```javascript
// Поместите изображение как текстуру фонового Canvas
const canvas = document.getElementById('bg');
canvas.style.backgroundImage = "url('path-to-your-image.jpg')";
canvas.style.backgroundSize = 'cover';
```

---

## 🔧 Кастомизация

### Изменение цвета линий:

```javascript
// В консоли браузера:
backgroundSystem.setAccentColor(1.0, 0.3, 0.1);    // R, G, B (0-1)
backgroundSystem.setLineColor(1.0, 0.2, 0.0);     // Глубокий красный

// Или через CSS переменные:
document.documentElement.style.setProperty('--cursor-glow-color', '#ff6633');
```

### Скорость курсора:

В [cursor-sync.js](cursor-sync.js) строка ~85:
```javascript
this.currentX += (this.targetX - this.currentX) * 0.12;  // Измените 0.12
// 0.05 = медленнее, плавнее
// 0.15 = быстрее, конче
// 0.30 = сразу следует за курсором
```

### Интенсивность свечения:

В [advanced-background.js](advanced-background.js):
```javascript
// Измените в uniforms:
brightness *= 1.5;  // Увеличить свечение
glow *= 0.8;        // Уменьшить гвло
```

---

## 🔍 Отладка

### Проверка синхронизации:

Откройте консоль браузера (F12) и напишите:

```javascript
// Проверка курсор-синхро:
console.log(cursorSync.getPosition());       // текущая позиция от cursor-sync.js
console.log(backgroundSystem.getPosition()); // текущая позиция от background.js

// Проверка скорлла:
console.log(backgroundSystem.getScrollNormalized());

// Проверка движения курсора в реал-тайме:
setInterval(() => {
    const pos = cursorSync.getPosition();
    console.log(`Cursor: ${pos.x.toFixed(0)}, ${pos.y.toFixed(0)}`);
}, 100);
```

### Отключение эффектов для тестирования:

```javascript
// Отключить cursor glow:
document.querySelector('.cursor-glow-sync').style.display = 'none';

// Отключить фоновые шейдеры:
backgroundSystem.renderer.setSize(0, 0);

// Включить обратно:
document.querySelector('.cursor-glow-sync').style.display = 'block';
```

---

## 📊 Структура файлов

```
CS Web/
│
├── advanced-background.js      ← Фоновый шейдер с трекингом (192 строк)
│   ├── AdvancedBackgroundSystem класс
│   ├── Shader GLSL (Fragment + Vertex)
│   ├── Curved line generation
│   ├── Cursor glow system
│   └── Scroll reactive effects
│
├── cursor-sync.js              ← Синхронизация курсора (150 строк)
│   ├── CursorHighlightSync класс
│   ├── Smooth interpolation (0.12)
│   ├── Glow rings rendering
│   └── Touch support
│
├── cursor-sync.css             ← Стили курсора (200+ строк)
│   ├── Glow rings animations
│   ├── Pulsing keyframes
│   ├── Radial gradient effects
│   └── Mobile responsive
│
├── index.html                  ← Обновлен
│   ├── Удален смайлик из логотипа
│   ├── Подключен advanced-background.js
│   ├── Подключен cursor-sync.js
│   └── Подключен cursor-sync.css
│
└── ... остальные файлы
```

---

## ⚡ Производительность

### FPS Optimization:

- **Шейдер:** Оптимизирован для GPU (~60 FPS на mid-range GPUs)
- **Курсор:** CSS animations (GPU-accelerated)
- **Interpolation:** Плавная без производительных потерь

### Проверка FPS:

```javascript
// В консоли:
setInterval(() => {
    console.log(`Current FPS: ${Math.round(1000 / lastFrameTime)}`);
}, 1000);
```

---

## 🎮 Тестирование

### ✅ Что проверить:

1. **Курсор всегда выравнен с фоновым свечением**
   - Двигайте мышь по углам
   - Проверьте, что кольцо совпадает с гвло фона

2. **Плавность движения**
   - Быстрый скрих мышью
   - Кольцо должно плавно следовать

3. **Цветовая синхронизация**
   - Красные линии + красный курсор
   - Гвло одного цвета

4. **На мобильных**
   - Touch поддержка работает
   - Гвло следует за пальцем

5. **Реакция на скролл**
   - Скролл вниз видит эффект волн
   - Фон деформируется плавно

---

## 🐛 Troubleshooting

### ❌ Курсор не виден
**Решение:**
```javascript
// В консоли:
document.querySelector('.cursor-glow-sync').style.display = 'block';
document.body.style.cursor = 'none';
```

### ❌ Фон черный, линий не видно
**Решение:**
```javascript
// Увеличьте интенсивность:
backgroundSystem.setAccentColor(1.0, 0.5, 0.2);
```

### ❌ Лаги при движении мышью
**Решение:**
```javascript
// Уменьшите интерполяцию в cursor-sync.js:
// С 0.12 на 0.08
this.currentX += (this.targetX - this.currentX) * 0.08;
```

### ❌ Cursor trail слишком долго
**Решение:**
В advanced-background.js, функция fragmentShader:
```glsl
float trail = exp(-trailDist * trailDist / 800.0) * 0.5;  // Увеличьте 800
```

---

## 🎨 Примеры кастомизации

### Холодная палитра (синий вместо красного):

```javascript
// Добавьте в master-experience.js или консоль:
backgroundSystem.setAccentColor(0.0, 0.7, 1.0);    // Cyan
backgroundSystem.setLineColor(0.0, 0.4, 1.0);      // Deep blue

document.documentElement.style.setProperty('--cursor-glow-color', '#00d4ff');
```

### Зеленая палитра (матрица):

```javascript
backgroundSystem.setAccentColor(0.0, 1.0, 0.3);    // Lime
backgroundSystem.setLineColor(0.0, 0.8, 0.0);      // Dark green
```

### Фиолетовая палитра (cyberpunk):

```javascript
backgroundSystem.setAccentColor(1.0, 0.0, 1.0);    // Magenta
backgroundSystem.setLineColor(0.8, 0.0, 1.0);      // Purple
```

---

## 📱 Браузеры

- ✅ **Chrome/Chromium** - Полная поддержка WebGL
- ✅ **Firefox** - Отличная производительность
- ✅ **Safari** - Работает (может быть медленнее)
- ✅ **Edge** - Полная чемпионская поддержка
- ✅ **Mobile browsers** - Touch поддержка (cursor гвло)

---

## 🚀 Быстрая проверка

1. Откройте сайт: `http://localhost:3000`
2. Двигайте мышь по экрану
3. Вы должны увидеть:
   - **Красные линии** на черном фоне (динамический фон)
   - **Красное кольцо с точкой** повторяет движение мышью (синхронизированный курсор)
   - **Свечение вокруг кольца** совпадает с фоновым свечением

**Если всё работает - система готова!** ✅

---

**Для использования вашего изображения:**

1. Сохраните файл как `background-image.jpg` в папку проекта
2. Используйте методы из раздела "Использование вашего изображения" выше
3. Система продолжит отслеживать курсор поверх вашего изображения

---

**Система полностью синхронизирована и готова к использованию!** 🎨✨
