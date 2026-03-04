// Config.js - Конфигурация сайта

const CONFIG = {
    // FACEIT API
    faceit: {
        apiKey: 'YOUR_FACEIT_API_KEY_HERE',
        game: 'csgo',
        autoUpdateInterval: 300000, // 5 минут в миллисекундах
    },

    // Информация о команде
    team: {
        name: 'CS:TEAM',
        logo: '', // URL логотипа команды
        description: 'Аналитика нового поколения',
        discord: 'https://discord.gg/your-invite', // Ссылка на Discord
    },

    // Игроки команды
    players: {
        '-Exttrem': {
            nickname: '-Exttrem',
            role: 'Снайпер',
            faceitNickname: '-Exttrem', // Никнейм на FACEIT (может отличаться)
        },
        'Anyaminet': {
            nickname: 'Anyaminet',
            role: 'Штурмовик',
            faceitNickname: 'Anyaminet',
        },
        'fisting021': {
            nickname: 'fisting021',
            role: 'Поддержка',
            faceitNickname: 'fisting021',
        },
        'tttttaras': {
            nickname: 'tttttaras',
            role: 'Капитан',
            faceitNickname: 'tttttaras',
        },
    },

    // Настройки частиц
    particles: {
        count: 100,
        mouseRadius: 150,
        connectionDistance: 120,
        speed: 0.5,
    },

    // Цветовая схема
    colors: {
        primary: '#ff0000',
        secondary: '#ffffff',
        background: '#000000',
        accent: '#ff3333',
    },

    // Анимации
    animations: {
        counterDuration: 2000,
        scrollThreshold: 0.1,
        parallaxStrength: 0.5,
    },

    // Контакты и соцсети
    social: {
        discord: 'https://discord.gg/your-invite',
        steam: '',
        youtube: '',
        twitch: '',
        twitter: '',
    },

    // Метаданные
    meta: {
        title: 'CS:GO Team Stats | Ultra Futuristic',
        description: 'Футуристичная платформа статистики CS:GO команды с FACEIT интеграцией',
        keywords: 'csgo, статистика, faceit, команда, киберспорт',
    }
};

// Экспорт конфигурации
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
