// FACEIT API Integration
// Для работы с API нужен API ключ от FACEIT: https://developers.faceit.com/

class FaceitAPI {
    constructor() {
        // ВАЖНО: Замените на ваш API ключ от FACEIT
        this.apiKey = 'YOUR_FACEIT_API_KEY_HERE';
        this.baseUrl = 'https://open.faceit.com/data/v4';
        this.game = 'csgo';
        
        // Никнеймы игроков для поиска
        this.players = {
            '-Exttrem': null,
            'Anyaminet': null,
            'fisting021': null,
            'tttttaras': null
        };
        
        this.init();
    }

    async init() {
        if (this.apiKey === 'YOUR_FACEIT_API_KEY_HERE') {
            console.warn('⚠️ FACEIT API Key не установлен. Используем демо-данные.');
            this.loadDemoData();
        } else {
            await this.loadPlayerData();
        }
    }

    // Получение данных игрока по никнейму
    async getPlayerByNickname(nickname) {
        try {
            const response = await fetch(
                `${this.baseUrl}/players?nickname=${encodeURIComponent(nickname)}&game=${this.game}`,
                {
                    headers: {
                        'Authorization': `Bearer ${this.apiKey}`,
                        'Accept': 'application/json'
                    }
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`Ошибка получения данных для ${nickname}:`, error);
            return null;
        }
    }

    // Получение статистики игрока
    async getPlayerStats(playerId) {
        try {
            const response = await fetch(
                `${this.baseUrl}/players/${playerId}/stats/${this.game}`,
                {
                    headers: {
                        'Authorization': `Bearer ${this.apiKey}`,
                        'Accept': 'application/json'
                    }
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`Ошибка получения статистики:`, error);
            return null;
        }
    }

    // Загрузка данных всех игроков
    async loadPlayerData() {
        for (const nickname of Object.keys(this.players)) {
            const playerData = await this.getPlayerByNickname(nickname);
            
            if (playerData) {
                const stats = await this.getPlayerStats(playerData.player_id);
                this.players[nickname] = {
                    info: playerData,
                    stats: stats
                };
                
                this.updatePlayerCard(nickname, playerData, stats);
            }
        }
        
        this.updateGlobalStats();
    }

    // Обновление карточки игрока на странице
    updatePlayerCard(nickname, playerData, stats) {
        const card = document.querySelector(`[data-player="${nickname}"]`);
        if (!card || !stats) return;

        const lifetime = stats.lifetime;
        
        // K/D Ratio
        const kd = lifetime?.['Average K/D Ratio'] || '0.00';
        const kdStat = card.querySelector('.stat-modern-item:nth-child(1) .stat-modern-value');
        if (kdStat) kdStat.textContent = kd;
        
        // Headshot %
        const hs = lifetime?.['Average Headshots %'] || '0';
        const hsStat = card.querySelector('.stat-modern-item:nth-child(2) .stat-modern-value');
        if (hsStat) hsStat.textContent = hs + '%';
        
        // Обновляем прогресс бары
        const kdBar = card.querySelector('.stat-modern-item:nth-child(1) .stat-modern-fill');
        const hsBar = card.querySelector('.stat-modern-item:nth-child(2) .stat-modern-fill');
        if (kdBar) kdBar.style.setProperty('--value', Math.min(parseFloat(kd) * 50, 100) + '%');
        if (hsBar) hsBar.style.setProperty('--value', hs + '%');
        
        // Уровень FACEIT
        const level = playerData.games?.csgo?.skill_level || '-';
        const levelValue = card.querySelector('.level-value');
        if (levelValue) levelValue.textContent = level;
    }

    // Обновление общей статистики
    updateGlobalStats() {
        let totalMatches = 0;
        let totalWins = 0;
        let totalKills = 0;

        Object.values(this.players).forEach(player => {
            if (player && player.stats) {
                const lifetime = player.stats.lifetime;
                totalMatches += parseInt(lifetime?.Matches || 0);
                totalWins += parseInt(lifetime?.Wins || 0);
                totalKills += parseInt(lifetime?.['Total Kills'] || 0);
            }
        });

        const winRate = totalMatches > 0 ? Math.round((totalWins / totalMatches) * 100) : 0;

        // Анимация обновления счетчиков
        this.animateValue('total-matches', 0, totalMatches, 2000);
        this.animateValue('win-rate', 0, winRate, 2000, '%');
        this.animateValue('total-kills', 0, totalKills, 2000);
    }

    // Анимация изменения значения
    animateValue(id, start, end, duration, suffix = '') {
        const element = document.getElementById(id);
        if (!element) return;

        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = Math.round(current) + suffix;
        }, 16);
    }

    // Демо-данные для тестирования без API
    loadDemoData() {
        const demoStats = {
            '-Exttrem': { kd: '1.25', hs: '52', level: 8 },
            'Anyaminet': { kd: '1.18', hs: '48', level: 7 },
            'fisting021': { kd: '1.05', hs: '45', level: 6 },
            'tttttaras': { kd: '1.32', hs: '55', level: 9 }
        };

        Object.entries(demoStats).forEach(([nickname, stats]) => {
            const card = document.querySelector(`[data-player="${nickname}"]`);
            if (card) {
                // Обновляем значения
                const kdStat = card.querySelector('.stat-modern-item:nth-child(1) .stat-modern-value');
                const hsStat = card.querySelector('.stat-modern-item:nth-child(2) .stat-modern-value');
                const levelValue = card.querySelector('.level-value');
                
                if (kdStat) kdStat.textContent = stats.kd;
                if (hsStat) hsStat.textContent = stats.hs + '%';
                if (levelValue) levelValue.textContent = stats.level;
                
                // Обновляем прогресс бары
                const kdBar = card.querySelector('.stat-modern-item:nth-child(1) .stat-modern-fill');
                const hsBar = card.querySelector('.stat-modern-item:nth-child(2) .stat-modern-fill');
                if (kdBar) kdBar.style.setProperty('--value', Math.min(parseFloat(stats.kd) * 50, 100) + '%');
                if (hsBar) hsBar.style.setProperty('--value', stats.hs + '%');
            }
        });

        // Демо общая статистика
        this.animateValue('total-matches', 0, 247, 2000);
        this.animateValue('win-rate', 0, 56, 2000, '%');
        this.animateValue('total-kills', 0, 4892, 2000);
    }

    // Автообновление данных каждые 5 минут
    startAutoUpdate(interval = 300000) {
        setInterval(() => {
            console.log('🔄 Обновление статистики...');
            this.loadPlayerData();
        }, interval);
    }
}

// Инициализация при загрузке страницы
let faceitAPI;

document.addEventListener('DOMContentLoaded', () => {
    faceitAPI = new FaceitAPI();
    
    // Запускаем автообновление (каждые 5 минут)
    // faceitAPI.startAutoUpdate();
});

// Экспорт для использования в других модулях
window.faceitAPI = faceitAPI;
