let score = 0;
let currentInterval = 0; 

// 1. Создаем список ВСЕХ чисел, где будут скримеры (можешь добавлять сюда любые)
const screamerTargets = [666, 6969, 4238, 9999, 12654, 24553, 17493, 42586, 43000, 57666, 66666, 80000, 91234 ]; 

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 2. Умная функция генерации, которая обходит скримеры
function getNextMemeTarget(min, max) {
    let target;
    // Делаем цикл: генерируем число до тех пор, пока оно совпадает со скримером
    do {
        target = getRandomInt(min, max);
    } while (screamerTargets.includes(target)); 
    return target;
}

// Генерируем самую первую цель с помощью нашей новой умной функции
let nextMemeTarget = getNextMemeTarget(1, 1000);

const memes = [
    'meme1.jpg', 'meme2.jpg', 'meme3.jpg', 
    'meme4.jpg', 'meme5.jpg', 'meme6.jpg', 'meme7.jpg'
];

const scoreDisplay = document.getElementById('score');
const plusBtn = document.getElementById('plus-btn');
const minusBtn = document.getElementById('minus-btn');
const resetBtn = document.getElementById('reset-btn');
const screamerContainer = document.getElementById('screamer-container');
const surpriseImg = document.querySelector('#screamer-container img');

const screamerSound = document.getElementById('screamer-sound');
const memeSound = document.getElementById('meme-sound');

// Функция показа: теперь она принимает КОНКРЕТНЫЙ звук (audioElement) и картинку
function showSurprise(audioElement, imageSrc) {
    surpriseImg.src = imageSrc; 
    screamerContainer.classList.remove('hidden');
    
    // Если звук передан, включаем его
    if (audioElement) {
        audioElement.currentTime = 0; 
        audioElement.play();
    }
    
    setTimeout(() => {
        screamerContainer.classList.add('hidden');
        // Останавливаем именно тот звук, который играл
        if (audioElement) {
            audioElement.pause();
        }
    }, 3000);
}

// Логика нажатия на +1
plusBtn.addEventListener('click', () => {
    score++;
    scoreDisplay.textContent = score;

    // Проверяем: есть ли текущий счет в списке скримеров?
    if (screamerTargets.includes(score)) {
        showSurprise(screamerSound, 'screamer.png');
    }
    // Если это не скример, проверяем, не мем ли это?
    else if (score === nextMemeTarget) {
        const randomMeme = memes[getRandomInt(0, memes.length - 1)];
        showSurprise(memeSound, randomMeme);
        
        // Расчет следующего мема через умную функцию!
        currentInterval++;
        const min = currentInterval * 1000 + 1;
        const max = (currentInterval + 1) * 1000;
        nextMemeTarget = getNextMemeTarget(min, max); // <--- Изменение тут
    }
});

// Логика нажатия на -1
minusBtn.addEventListener('click', () => {
    if (score > 0) {
        score--;
        scoreDisplay.textContent = score;
    }
});

// Логика кнопки Сброс
resetBtn.addEventListener('click', () => {
    const userConfirmed = confirm("Are you sure you want to reset all your progress?");
    if (userConfirmed) {
        score = 0;
        scoreDisplay.textContent = score;
        currentInterval = 0;
        nextMemeTarget = getRandomInt(1, 1000);
    }
});