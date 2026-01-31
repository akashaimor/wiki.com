document.addEventListener('DOMContentLoaded', () => {
    
    const splash = document.getElementById('splash-screen');
    const container = document.querySelector('.container');
    const searchInput = document.getElementById('wiki-search');
    const cards = document.querySelectorAll('.stagger');

    // 1. Splash Screen Sequence
    // We wait 2200ms (2.2 seconds) to let the loading bar finish
    setTimeout(() => {
        // Fade out splash
        splash.classList.add('hide-splash');
        
        // Show main content
        container.classList.add('show-content');

        // Focus search bar automatically
        setTimeout(() => {
            searchInput.focus();
        }, 500);

        // 2. Trigger Staggered Animations for Cards
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.animation = `fadeInUp 0.6s ease forwards`;
            }, index * 150 + 800); // 150ms delay between each card
        });

    }, 2200);

    // 3. Dynamic Placeholder Text (Typing Effect simulation)
    const placeholders = [
        "Search for 'Artificial Intelligence'...",
        "Search for 'The Roman Empire'...",
        "Search for 'Quantum Mechanics'...",
        "Search for 'Vincent van Gogh'..."
    ];
    let pIndex = 0;
    
    setInterval(() => {
        pIndex = (pIndex + 1) % placeholders.length;
        searchInput.setAttribute('placeholder', placeholders[pIndex]);
    }, 4000);
});