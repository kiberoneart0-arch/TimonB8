// Ждем, пока весь HTML загрузится
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. ИНТЕРАКТИВНАЯ ОТКРЫТКА ---
    const magicButton = document.getElementById('magicBtn');
    const surpriseBox = document.getElementById('surpriseBox');
    const greetingMessage = document.getElementById('greetingMessage');

    magicButton.addEventListener('click', function() {
        // Показываем скрытое послание
        surpriseBox.classList.remove('hidden');
        
        // Меняем текст приветствия
        greetingMessage.textContent = '💖 Спасибо, что ты у меня есть! 💖';
        
        // Добавляем эффект "встряски" для гифки (если нужно)
        const gif = document.getElementById('celebrateGif');
        gif.style.transform = 'scale(1.05)';
        setTimeout(() => {
            gif.style.transform = 'scale(1)';
        }, 300);
        
        // Можно добавить звуковой эффект? В данном контексте без звука, но идея есть.
        console.log('Волшебство активировано!');
    });

    // --- 2. МИНИ-ИГРА "СОБЕРИ БУКЕТ" ---
    const gameArea = document.getElementById('gameArea');
    const scoreSpan = document.getElementById('score');
    const bouquetMessageDiv = document.getElementById('bouquetMessage');
    const resetButton = document.getElementById('resetGameBtn');

    // Массив с цветами (можно добавить любые символы)
    const flowersArray = ['🌷', '🌹', '🌸', '🌼', '🌻', '🌺', '💐'];
    let totalFlowers = 5; // Количество цветов для сбора
    let collectedCount = 0;
    let currentFlowers = []; // Массив для хранения текущих цветов в игровой зоне

    // Функция для перемешивания массива (чтобы цветы были разные)
    function getRandomFlowers(count) {
        let shuffled = [...flowersArray];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled.slice(0, count);
    }

    // Функция для отрисовки цветов в игровой зоне
    function renderGame() {
        gameArea.innerHTML = ''; // Очищаем зону
        currentFlowers = getRandomFlowers(totalFlowers);
        
        currentFlowers.forEach((flower, index) => {
            const flowerElement = document.createElement('span');
            flowerElement.className = 'flower-item';
            flowerElement.textContent = flower;
            flowerElement.dataset.index = index; // Присваиваем индекс для идентификации
            
            // Обработчик клика на цветок
            flowerElement.addEventListener('click', function(event) {
                if (!flowerElement.classList.contains('picked')) {
                    flowerElement.classList.add('picked'); // Визуально убираем цветок
                    collectedCount++;
                    scoreSpan.textContent = collectedCount;
                    
                    // Проверяем, собран ли весь букет
                    if (collectedCount === totalFlowers) {
                        bouquetMessageDiv.innerHTML = '🎉🎉 БУКЕТ ГОТОВ! С 8 МАРТА, МАМА! 🎉🎉';
                        // Дополнительная анимация - заставляем всё подпрыгнуть
                        document.querySelector('.game-section').style.animation = 'pulse 0.5s 2';
                        setTimeout(() => {
                            document.querySelector('.game-section').style.animation = '';
                        }, 1000);
                    } else {
                        bouquetMessageDiv.innerHTML = '🌸 Ещё цветочек! 🌸';
                    }
                }
            });
            
            gameArea.appendChild(flowerElement);
        });
    }

    // Функция сброса игры
    function resetGame() {
        collectedCount = 0;
        scoreSpan.textContent = collectedCount;
        bouquetMessageDiv.innerHTML = ''; // Очищаем сообщение
        renderGame(); // Пересоздаем цветы
    }

    // Начальная инициализация игры
    resetGame();

    // Обработчик для кнопки "Начать заново"
    resetButton.addEventListener('click', resetGame);

    // --- 3. ДОПОЛНИТЕЛЬНЫЙ ИНТЕРАКТИВ (по желанию) ---
    // Например, при наведении на заголовок меняем его цвет (просто для веселья)
    const mainTitle = document.querySelector('.main-title');
    mainTitle.addEventListener('mouseenter', () => {
        mainTitle.style.color = '#a55c1e';
    });
    mainTitle.addEventListener('mouseleave', () => {
        mainTitle.style.color = '#d44e6c';
    });

    // Анимация для гифки при клике на неё
    const gifImage = document.querySelector('.gif-image');
    gifImage.addEventListener('click', () => {
        gifImage.style.transform = 'rotate(3deg) scale(1.1)';
        setTimeout(() => {
            gifImage.style.transform = 'rotate(0deg) scale(1)';
        }, 200);
    });

});