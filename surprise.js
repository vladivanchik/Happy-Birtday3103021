document.addEventListener('DOMContentLoaded', () => {
    const confettiLayer = document.getElementById('confetti-layer');
    const title = document.getElementById('surprise-title');
    const messageArea = document.getElementById('message-area');
    const messageText = document.getElementById('message-text');
    const card = document.getElementById('surprise-card');

    const launchConfetti = () => {
        confetti({
            particleCount: 220,
            spread: 90,
            origin: { y: 0.1 },
            colors: ['#ff6fa6', '#8f5cff', '#ffd166', '#ff8fab', '#ffffff']
        });

        setTimeout(() => {
            confetti({
                particleCount: 180,
                spread: 120,
                origin: { y: 0.2 },
                colors: ['#ff6fa6', '#8f5cff', '#ffd166', '#ff8fab', '#ffffff']
            });
        }, 350);

        setTimeout(() => {
            confetti({
                particleCount: 140,
                spread: 100,
                origin: { y: 0.3 },
                colors: ['#ff6fa6', '#8f5cff', '#ffd166', '#ff8fab', '#ffffff']
            });
        }, 700);
    };

    const showQuestion = () => {
        if (!messageArea || !messageText || !card) return;

        messageText.classList.remove('is-visible');
        messageText.classList.add('is-changing');

        setTimeout(() => {
            messageArea.innerHTML = `
                <div>
                    <p class="surprise-text is-visible">А теперь — где бы ты хотела провести время со мной? 💫</p>
                    <div class="choice-grid">
                        <button class="choice-btn">В кофейне ☕</button>
                        <button class="choice-btn">В парке 🌿</button>
                        <button class="choice-btn">В кино 🎬</button>
                        <button class="choice-btn">Где угодно, лишь бы рядом 💖</button>
                    </div>
                </div>
            `;
        }, 800);
    };

    if (title) {
        title.style.opacity = '1';
    }

    if (confettiLayer) {
        launchConfetti();
        setInterval(launchConfetti, 2500);
    }

    if (messageText) {
        messageText.classList.add('is-visible');
        setTimeout(showQuestion, 2500);
    }
});
