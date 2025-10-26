// =================================================
// 1. Динамикалык эффекттер
// =================================================

// Конфетти генерациясы
function createConfettiPiece() {
    const confettiContainer = document.getElementById('confetti-container');
    if (!confettiContainer) return;

    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');
    
    // Ар кандай стилдерди берүү
    const left = Math.random() * 100;
    const size = Math.random() * 8 + 5; // 5px to 13px
    const delay = Math.random() * 3; // 0s to 3s delay
    const duration = Math.random() * 1.5 + 2.5; // 2.5s to 4s duration

    piece.style.width = `${size}px`;
    piece.style.height = `${size}px`;
    piece.style.left = `${left}%`;
    piece.style.animationDelay = `-${delay}s`; // Терс delay - дароо башталат
    piece.style.animationDuration = `${duration}s`;
    
    // Түстөрдү өзгөртүү
    if (Math.random() < 0.5) {
        piece.style.background = '#f8b500';
        piece.style.borderRadius = '50%';
    } else if (Math.random() < 0.75) {
        piece.style.background = '#c44569';
    } else {
        piece.style.background = '#ff6b9d';
    }

    piece.style.animationName = 'confettiFall';
    
    confettiContainer.appendChild(piece);

    // Анимация бүткөндөн кийин өчүрүү
    piece.addEventListener('animationend', () => {
        piece.remove();
    });
}

// 50 конфетти даанасын бир жолу кошуу жана кайра-кайра кошууну улантуу
for (let i = 0; i < 50; i++) {
    createConfettiPiece();
}
setInterval(createConfettiPiece, 500);


// Жылтырак эффектти кошуу
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.fontSize = '1.5rem';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.zIndex = '999';
    sparkle.style.animation = 'extraSparkle 1.5s ease-out forwards';
    sparkle.style.opacity = '0'; // Башында көрүнбөйт
    
    document.body.appendChild(sparkle);
    
    // Эскертүү: extraSparkle keyframes стили style.css'те берилиши керек.
    // (Мен аны style.css'ке коштум)

    setTimeout(() => {
        sparkle.remove();
    }, 1500); // Анимациянын узактыгына дал келүү
}

// Жылтырактарды мезгил-мезгили менен жаратуу
setInterval(createSparkle, 1000);


// =================================================
// 2. Навигация
// =================================================

// Навигация үчүн жылмакай жылдыруу
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});