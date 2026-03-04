// Тест - эффект пули срабатывает автоматически через 2 секунды
// Используйте это для быстрого просмотра эффекта

document.addEventListener('DOMContentLoaded', () => {
    // Автоматический запуск через 2 секунды для демонстрации
    setTimeout(() => {
        console.log('🔫 Автоматический тест эффекта пули...');
        
        // Получаем экземпляр класса
        const container = document.querySelector('.scroll-bullet-container');
        if (container) {
            // Имитируем скролл вниз
            window.scrollTo({ top: 500, behavior: 'smooth' });
        }
    }, 2000);

    // Добавляем кнопку для ручного запуска
    const testButton = document.createElement('button');
    testButton.textContent = '🔫 ВЫСТРЕЛ';
    testButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        z-index: 10002;
        padding: 15px 30px;
        background: #ff0000;
        color: #fff;
        border: 2px solid #fff;
        border-radius: 50px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 10px 30px rgba(255,0,0,0.5);
        transition: all 0.3s;
    `;

    testButton.addEventListener('mouseenter', () => {
        testButton.style.transform = 'scale(1.1)';
        testButton.style.boxShadow = '0 15px 40px rgba(255,0,0,0.7)';
    });

    testButton.addEventListener('mouseleave', () => {
        testButton.style.transform = 'scale(1)';
        testButton.style.boxShadow = '0 10px 30px rgba(255,0,0,0.5)';
    });

    testButton.addEventListener('click', () => {
        // Перезагружаем страницу для нового теста
        location.reload();
    });

    document.body.appendChild(testButton);

    // Инструкции
    console.log('%c🎮 ИНСТРУКЦИЯ:', 'font-size: 16px; font-weight: bold; color: #ff0000;');
    console.log('%c1. Скролль вниз когда появится CT', 'font-size: 14px; color: #fff;');
    console.log('%c2. Пуля автоматически вылетит после прокрутки', 'font-size: 14px; color: #fff;');
    console.log('%c3. Или нажми кнопку "ВЫСТРЕЛ" для перезапуска', 'font-size: 14px; color: #fff;');
});
