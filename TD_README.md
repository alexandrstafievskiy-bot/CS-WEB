# 🎨 TouchDesigner Интеграция - CS:TEAM

## ✅ Файлы установлены

### Созданные файлы:

1. **touchdesigner-bridge.py** - Python скрипт для TouchDesigner
2. **td-integration.js** - JavaScript WebSocket клиент
3. **td-styles.css** - Стили для индикаторов и эффектов
4. **td-project-setup.py** - Автоматическая настройка TD проекта
5. **td-integration-test.html** - Тестовая страница
6. **TOUCHDESIGNER_SETUP.md** - Полная документация

### Интегрировано в сайт:

✅ `index.html` обновлен с TD интеграцией  
✅ CSS стили подключены  
✅ JavaScript клиент активен  

---

## 🚀 Быстрый старт (3 шага)

### Шаг 1: Настройка TouchDesigner

```python
# В TouchDesigner:
1. Создайте webSocketDAT (имя: webSocket1)
2. Настройте:
   - Port: 9980
   - Protocol: ws://
   - Mode: Server
   - Open: ON

3. Создайте textDAT с содержимым touchdesigner-bridge.py
4. Создайте Constant CHOP с именем stats_chop
   - Каналы: kd, hs, adr
```

### Шаг 2: Запуск системы

```bash
# Веб-сайт уже запущен на:
http://localhost:3000

# Запустите TouchDesigner проект
# Убедитесь, что WebSocket активен (зеленая точка)
```

### Шаг 3: Проверка

1. Откройте `http://localhost:3000`
2. Проверьте **правый нижний угол** - должна быть синяя точка "TouchDesigner"
3. Если точка красная - проверьте TD (порт 9980)

---

## 📊 Что передается между TD и сайтом

### Сайт → TouchDesigner:

- **Позиция мыши** (обновление каждые 50ms)
- **Позиция скролла** (обновление каждые 100ms)
- **Статистика игроков** (K/D, HS%, ADR)
- **Видимость секций** (hero, players, stats)
- **События** (клики, ховеры, анимации)

### TouchDesigner → Сайт:

- **FPS** (производительность TD)
- **Количество частиц**
- **Текущий цвет акцента**
- **Триггеры эффектов**
- **Состояние визуализации**

---

## 🎯 Примеры использования

### 1. Particle System реагирует на K/D

В TouchDesigner:
```python
# Particle SOP
birthrate = op('stats_chop')['kd'] * 100
```

### 2. Sphere меняется от движения мыши

```python
# Noise SOP
amp = op('mouse_chop')['x'] * 2
```

### 3. Текст реагирует на скролл

```python
# Transform TOP
translatey = op('scroll_chop')['value'] * 1000
```

---

## 🐛 Troubleshooting

### ❌ "TouchDesigner disconnected" (красная точка)

**Решение:**
1. Убедитесь, что TouchDesigner запущен
2. Проверьте webSocketDAT (должен быть зеленый)
3. Порт должен быть **9980**
4. Firewall может блокировать - добавьте исключение

### ❌ Нет данных в TD

**Решение:**
1. Проверьте, что `stats_chop` создан
2. Проверьте callbacks в webSocketDAT
3. В TD textport напишите: `print(op('stats_chop')['kd'])`

### ❌ Низкий FPS

**Решение:**
1. Уменьшите количество частиц
2. Уменьшите разрешение TOP операторов
3. Используйте GPU операторы где возможно

---

## 📚 Документация

**Полная инструкция:** [TOUCHDESIGNER_SETUP.md](TOUCHDESIGNER_SETUP.md)

**Содержит:**
- Пошаговая настройка проекта
- Примеры визуализации (10+)
- Экспорт видео/стрим
- Оптимизация производительности
- Продвинутые эффекты

---

## 🧪 Тестирование

### Тестовая страница:

Откройте: `td-integration-test.html`

**Функции:**
- ✅ Проверка WebSocket соединения
- ✅ Отправка тестовых данных
- ✅ Контроль параметров (слайдеры)
- ✅ Триггер эффектов кнопкой
- ✅ Визуальный индикатор статуса

### Консоль браузера:

```javascript
// Проверка подключения
tdIntegration.isConnected  // true/false

// Отправка тестового сообщения
tdIntegration.send({
    type: 'test',
    message: 'Hello TD!'
});

// Обновление статистики вручную
tdIntegration.sendPlayerStats();
```

### TouchDesigner Textport:

```python
# Проверка WebSocket
print(op('webSocket1').numClients)  # должно быть >= 1

# Проверка данных
print(op('stats_chop')['kd'])
print(op('mouse_chop')['x'])
print(op('scroll_chop')['value'])
```

---

## 🎨 Примеры визуализации

### Реализованы в проекте:

1. **Particle System** - частицы реагируют на K/D
2. **Reactive Sphere** - сфера деформируется от мыши
3. **Text Visualization** - текст с trail эффектом
4. **Stat Bars** - 3D бары статистики
5. **Discord Burst** - взрыв частиц при анимации

### Дополнительные идеи:

- **Heatmap** визуализация точности
- **Network Graph** связи между игроками
- **Training Progress Ring** круговой прогресс
- **Live Match Overlay** наложение на стрим
- **Sound Reactive Background** реакция на музыку

---

## 📦 Структура файлов

```
CS Web/
├── touchdesigner-bridge.py      ← Python для TD
├── td-integration.js            ← WebSocket клиент
├── td-styles.css                ← Стили индикаторов
├── td-project-setup.py          ← Авто-настройка TD
├── td-integration-test.html     ← Тестовая страница
├── TOUCHDESIGNER_SETUP.md       ← Полная документация
├── TD_README.md                 ← Этот файл
│
├── index.html                   ← Главная (обновлена)
├── master-experience.js         ← Существующая логика
└── ...остальные файлы сайта
```

---

## 💡 Next Steps

### Базовая интеграция (Готово ✅):
- ✅ WebSocket коммуникация
- ✅ Передача данных в реальном времени
- ✅ Визуальные индикаторы
- ✅ Примеры эффектов

### Продвинутая интеграция (Опционально):
- [ ] WebRTC видео стрим из TD
- [ ] NDI стрим для локальной сети
- [ ] Двусторонний контроль (сайт управляет TD)
- [ ] Синхронизация с Discord ботом
- [ ] Экспорт записей для социальных сетей

### Визуализация (Кастомизация):
- [ ] Создать уникальную визуализацию команды
- [ ] Адаптировать цвета под бренд
- [ ] Добавить логотипы и графику
- [ ] Интеграция с OBS для стриминга
- [ ] Мобильная версия управления

---

## 🎓 Обучение

**Рекомендуемые ресурсы:**

- [TouchDesigner Official Tutorials](https://derivative.ca/tutorials)
- [Matthew Ragan YouTube Channel](https://youtube.com/matthewritch)
- [Elburz YouTube Channel](https://youtube.com/elburz)
- [The Interactive & Immersive HQ](https://interactiveimmersive.io)

**WebSocket в TouchDesigner:**
- [WebSocket DAT Documentation](https://docs.derivative.ca/WebSocket_DAT)
- [Python in TouchDesigner](https://docs.derivative.ca/Introduction_to_Python_Tutorial)

---

## ⚡ Performance Tips

**Для 60 FPS:**
- Particle count < 10,000
- TOP resolution: 1920x1080 max
- Используйте GPU operators
- Enable Perform Mode (Alt+P)

**Для низкой задержки:**
- WebSocket update rate: 30 fps
- Throttle mouse events: 50ms
- Use CHOP filters для сглаживания

---

## 🤝 Support

**Вопросы по интеграции:**
- Проверьте TOUCHDESIGNER_SETUP.md (детальная инструкция)
- Используйте td-integration-test.html для отладки
- Проверьте консоль браузера (F12)
- Проверьте TouchDesigner textport

**Типичные проблемы:**
1. WebSocket не подключается → проверьте порт 9980
2. Нет данных в TD → проверьте callbacks
3. Низкий FPS → уменьшите сложность визуализации

---

**Система готова к работе!** 🎨✨

Запустите TouchDesigner → Откройте сайт → Наслаждайтесь визуализацией
