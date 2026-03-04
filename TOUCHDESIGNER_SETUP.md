# 🎨 TouchDesigner → Веб интеграция

## Установка и настройка (шаг за шагом)

### 1️⃣ НАСТРОЙКА TouchDesigner

#### A. Создание WebSocket сервера

1. **Откройте TouchDesigner**
2. **Создайте новый проект**
3. **Добавьте WebSocket DAT:**
   - Нажмите `Tab` → напишите `webSocketDAT`
   - Назовите его `webSocket1`

4. **Настройки webSocketDAT:**
   ```
   Network Address: localhost
   Port: 9980
   Protocol: ws://
   Mode: Server
   Auto Reconnect: ON
   ```

5. **Callbacks:** В параметрах webSocketDAT:
   - `onReceiveText` → `op('script1').module.OnWebSocketReceive(data)`

#### B. Установка Python скрипта

1. **Создайте Text DAT:**
   - `Tab` → `textDAT`
   - Назовите `script1`

2. **Скопируйте содержимое `touchdesigner-bridge.py`** в этот textDAT

3. **Настройте Python Extension:**
   - Правая кнопка на textDAT → `Promote to Extension`
   - ИЛИ добавьте в `Local/extensions`

#### C. Создание CHOP каналов

Создайте **Constant CHOP** для входящих данных:

```
Название: stats_chop
Каналы:
- kd (K/D Ratio)
- hs (Headshot %)
- adr (Average Damage per Round)

Название: mouse_chop
Каналы:
- x (Mouse X position 0-1)
- y (Mouse Y position 0-1)

Название: scroll_chop
Каналы:
- value (Scroll position 0-1)
```

#### D. Создание визуализации

**Пример 1: Particle System (реагирует на статистику)**

```
1. Particle SOP
   - Birth Rate: op('stats_chop')['kd'] * 100
   - Life Span: 2 seconds
   
2. Add SOP (цвет)
   - Color: op('stats_chop')['hs'] / 100
   
3. Geometry COMP
   - Render для вывода
```

**Пример 2: Audio Reactive Sphere**

```
1. Sphere SOP
   - Radius: op('stats_chop')['adr'] / 50
   
2. Noise SOP
   - Amplitude: op('mouse_chop')['x'] * 2
   - Period: op('scroll_chop')['value'] + 1
   
3. Point SOP (цвет)
   - Color R: op('stats_chop')['kd']
   - Color G: op('stats_chop')['hs'] / 100
   - Color B: 0.8
```

**Пример 3: Text/Logo Visualization**

```
1. Text TOP
   - Text: "CS:TEAM"
   - Font: JetBrains Mono
   
2. Displace TOP
   - Displacement: op('mouse_chop')['x'] * 0.5
   
3. Feedback TOP (trail effect)
   - Target: Feedback Amount 0.9
   
4. Comp TOP (смешивание)
```

---

### 2️⃣ НАСТРОЙКА ВЕБ-САЙТА

#### A. Файлы уже добавлены:

✅ `td-integration.js` - WebSocket клиент  
✅ `td-styles.css` - Стили для индикаторов  
✅ `touchdesigner-bridge.py` - Python скрипт для TD  
✅ HTML обновлен с интеграцией

#### B. Запуск системы:

1. **Запустите TouchDesigner проект**
2. **Убедитесь, что WebSocket сервер активен** (должна быть зеленая точка в webSocketDAT)
3. **Откройте сайт:** `http://localhost:3000`
4. **Проверьте статус:** В правом нижнем углу должен появиться индикатор "TouchDesigner" с синей точкой

---

### 3️⃣ СТРУКТУРА ПРОЕКТА TOUCHDESIGNER

```
CS_TEAM_PROJECT/
│
├── /project1 (Root)
│   │
│   ├── webSocket1 [webSocketDAT] ← WebSocket сервер (port 9980)
│   │
│   ├── script1 [textDAT] ← Python bridge скрипт
│   │
│   ├── /data_processing
│   │   ├── stats_chop [constantCHOP] ← Статистика игроков
│   │   ├── mouse_chop [constantCHOP] ← Позиция мыши
│   │   ├── scroll_chop [constantCHOP] ← Скролл
│   │   └── triggers/ ← Pulse триггеры
│   │       ├── hero_trigger [triggerCHOP]
│   │       ├── players_trigger [triggerCHOP]
│   │       └── stats_trigger [triggerCHOP]
│   │
│   ├── /visualization
│   │   ├── particles_geo [geometryCOMP]
│   │   │   ├── particle [particleSOP]
│   │   │   ├── add_color [addSOP]
│   │   │   └── render [geometryCOMP]
│   │   │
│   │   ├── sphere_geo [geometryCOMP]
│   │   │   ├── sphere [sphereSOP]
│   │   │   ├── noise [noiseSOP]
│   │   │   └── point [pointSOP]
│   │   │
│   │   └── text_visual [containerCOMP]
│   │       ├── text [textTOP]
│   │       ├── displace [displaceTOP]
│   │       └── feedback [feedbackTOP]
│   │
│   ├── /output
│   │   ├── render_top [renderTOP] ← Финальный вывод
│   │   ├── syphon_out [syphonoutTOP] ← Для macOS
│   │   └── ndi_out [ndioutTOP] ← Для стриминга
│   │
│   └── /performance
│       ├── performance [performanceCHOP]
│       └── fps_monitor [infoCHOP]
```

---

### 4️⃣ ЭКСПОРТ ВИЗУАЛИЗАЦИИ

#### Вариант A: WebRTC Stream (рекомендуется)

```python
# В TouchDesigner добавьте Web RTC DAT
webrtc = op('webrtc1')
webrtc.par.enable = True
webrtc.par.port = 8889

# На веб-сайте добавьте:
<video id="td-stream" autoplay></video>
<script>
const video = document.getElementById('td-stream');
const pc = new RTCPeerConnection();
// ... WebRTC connection code
</script>
```

#### Вариант B: NDI Stream (для локальной сети)

```
1. В TD: Add "NDI Out TOP"
   - Source Name: "CS_TEAM_Visual"
   
2. На компьютере с браузером:
   - Установите NDI Tools
   - Используйте NDI Webcam Input
   
3. В браузере:
   navigator.mediaDevices.getUserMedia({
       video: { deviceId: 'NDI_INPUT' }
   });
```

#### Вариант C: Syphon (только macOS)

```
1. В TD: Add "Syphon Out TOP"
2. В браузере используйте Syphon to Browser bridge
```

#### Вариант D: Export as Video Loop

```
1. Movie File Out TOP
   - Codec: H.264
   - Quality: High
   
2. Используйте <video> тег на сайте
```

---

### 5️⃣ ТЕСТИРОВАНИЕ

#### A. Проверка WebSocket соединения:

```javascript
// Откройте консоль браузера (F12)
console.log(tdIntegration.isConnected); // должно быть true
```

#### B. Отправка тестового сообщения:

```javascript
// В консоли браузера:
tdIntegration.send({
    type: 'test',
    message: 'Hello TouchDesigner!'
});

// В TD должно появиться в textport
```

#### C. Проверка данных:

```python
# В TouchDesigner textport:
print(op('stats_chop')['kd'])  # выведет значение K/D
print(op('mouse_chop')['x'])   # выведет позицию мыши
```

---

### 6️⃣ ПРИМЕРЫ ЭФФЕКТОВ

#### 🎯 Эффект 1: Cursor Trail

**TouchDesigner:**
```
1. Circle TOP (размер 50x50)
2. Transform TOP
   - Translate X: op('mouse_chop')['x'] * 1920
   - Translate Y: op('mouse_chop')['y'] * 1080
3. Feedback TOP
   - Feedback Amount: 0.95
4. Bloom TOP (свечение)
```

#### 🎯 Эффект 2: Stats Bars

**TouchDesigner:**
```
1. Rectangle TOP (для каждой статистики)
   - Width: op('stats_chop')['kd'] * 100
2. Comp TOP (сложить все бары)
3. Ramp TOP (градиент цвета)
```

#### 🎯 Эффект 3: Particle Burst

**TouchDesigner:**
```
1. Particle SOP
   - Birth Rate: op('hero_trigger')['value'] * 1000
   - Life Span: 1.5
2. Force SOP (взрыв)
   - Type: Radial
3. Point SOP (цвет по скорости)
```

---

### 7️⃣ КОМАНДЫ ОТЛАДКИ

#### В TouchDesigner:

```python
# Textport команды:
print(op('webSocket1').numClients)  # количество подключений
print(op('stats_chop').cook())      # обновить CHOP
monitors()                          # показать FPS и производительность
```

#### В браузере:

```javascript
// Console команды:
tdIntegration.send({ type: 'ping' });
tdIntegration.sendPlayerStats();
tdIntegration.showConnectionStatus(true);
```

---

### 8️⃣ ПРОИЗВОДИТЕЛЬНОСТЬ

**Оптимальные настройки:**

- WebSocket Update Rate: 30 fps (достаточно)
- TD Project FPS: 60 (для плавности)
- Particle Count: < 10000 (для стабильности)
- Texture Resolution: 1920x1080 (Full HD)

**Мониторинг:**
```python
# В TD добавьте Performance Monitor
perf = op('performance1')
fps = perf['fps']
cook_time = perf['cookTime']
```

---

### 9️⃣ TROUBLESHOOTING

#### ❌ "TouchDesigner disconnected"

**Решение:**
1. Проверьте, что TD запущен
2. Проверьте порт 9980 (webSocketDAT)
3. Проверьте firewall

#### ❌ "No data received"

**Решение:**
1. Убедитесь, что stats_chop создан
2. Проверьте callback функции
3. Проверьте Python Extension

#### ❌ "Low FPS in browser"

**Решение:**
1. Уменьшите Particle Count
2. Используйте GPU rendering
3. Включите Hardware Acceleration в браузере

---

### 🎓 РЕСУРСЫ

**TouchDesigner Tutorial:**
- [Derivative.ca Tutorials](https://derivative.ca/tutorials)
- [Matthew Ragan YouTube](https://www.youtube.com/matthewritch)

**WebSocket Docs:**
- [TD WebSocket DAT](https://docs.derivative.ca/WebSocket_DAT)

**Python in TD:**
- [Python in TouchDesigner](https://docs.derivative.ca/Introduction_to_Python_Tutorial)

---

## 🚀 БЫСТРЫЙ СТАРТ (5 минут)

1. **Откройте TouchDesigner**
2. **Создайте webSocketDAT** (port 9980)
3. **Добавьте textDAT** с `touchdesigner-bridge.py`
4. **Создайте stats_chop** (3 канала: kd, hs, adr)
5. **Запустите веб-сайт:** `http://localhost:3000`
6. **Проверьте синюю точку** в правом нижнем углу ✅

---

## 💡 ИДЕИ ВИЗУАЛИЗАЦИИ

- **Headshot Heatmap** - тепловая карта точности
- **K/D Evolution Graph** - график роста навыков
- **Team Synergy Network** - связи между игроками
- **Training Progress Ring** - круговой прогресс
- **Live Match Overlay** - наложение данных на стрим
- **Discord Integration** - визуализация чата
- **Sound Reactive Background** - реакция на музыку

---

**Система готова к использованию!** 🎨✨
