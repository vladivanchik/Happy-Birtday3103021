document.addEventListener('DOMContentLoaded', () => {
    const title = document.querySelector('.fade-text');
    const revealItems = document.querySelectorAll('.photo-card, .reveal');
    const fallingLayer = document.getElementById('falling-images');

    const randomBetween = (min, max) => Math.random() * (max - min) + min;

    // Put your three photos in the src folder and replace these paths if needed.
    const imageSources = [
        'src/Michael_Jackson1.jpg',
        'src/Michael_Jackson2.jpg',
        'src/Michael_Jackson3.jpg',
        'src/Michael_Jackson4.jpg',
        'src/Michael_Jackson5.jpg',

    ];

    if (title) {
        setTimeout(() => {
            title.classList.add('visible');
        }, 350);
    }

    if (fallingLayer) {
        const itemCount = 6;

        for (let i = 0; i < itemCount; i += 1) {
            const image = document.createElement('img');
            image.className = 'falling-item';
            image.src = imageSources[i % imageSources.length];
            image.alt = '';
            image.style.left = `${Math.random() * 100}%`;
            image.style.setProperty('--drift', `${randomBetween(-140, 140)}px`);
            image.style.setProperty('--start-rotation', `${randomBetween(-20, 20)}deg`);
            image.style.setProperty('--end-rotation', `${randomBetween(-320, 320)}deg`);
            image.style.setProperty('--start-scale', `${randomBetween(0.8, 1)}`);
            image.style.setProperty('--end-scale', `${randomBetween(0.8, 1)}`);
            image.style.setProperty('--duration', `${randomBetween(12, 18)}s`);
            image.style.setProperty('--delay', `${randomBetween(-2, 3)}s`);
            fallingLayer.appendChild(image);
        }
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    revealItems.forEach((item) => observer.observe(item));

    const revealButton = document.getElementById('reveal-gift');
    const confettiContainer = document.getElementById('confetti-container');

    function playFestiveSound() {
        // Замени этот путь на свой аудиофайл, например 'sounds/celebration.mp3'
        const audio = new Audio('sounds/celebration.mp3');
        audio.play().catch(err => console.log('Не удалось воспроизвести звук:', err));
    }

    function createConfetti() {
        // Используем canvas-confetti для впечатляющего эффекта
        confetti({
            particleCount: 200,
            spread: 70,
            origin: { y: 0.6 }
        });
        
        // Дополнительные волны конфети
        setTimeout(() => {
            confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.6 }
            });
        }, 300);
        
        setTimeout(() => {
            confetti({
                particleCount: 100,
                spread: 60,
                origin: { y: 0.6 }
            });
        }, 600);
    }

    if (revealButton) {
        revealButton.addEventListener('click', () => {
            createConfetti();
            playFestiveSound();
            revealButton.disabled = true;
        });
    }
});
