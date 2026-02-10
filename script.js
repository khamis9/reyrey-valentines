// ========================================
// Get DOM elements
// ========================================
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const popupOverlay = document.getElementById('popupOverlay');
const closePopupBtn = document.getElementById('closePopupBtn');
const soundToggle = document.getElementById('soundToggle');

// ========================================
// Audio element for ambient background sound
// Using a free public domain dark ambient track
// ========================================
const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
audio.loop = true;
audio.volume = 0.3;
let soundEnabled = false;

// Sound toggle functionality
soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
        audio.play();
        soundToggle.textContent = '🔊 Sound On';
        soundToggle.style.background = 'rgba(128, 0, 128, 0.5)';
    } else {
        audio.pause();
        soundToggle.textContent = '🔇 Sound Off';
        soundToggle.style.background = 'rgba(128, 0, 128, 0.3)';
    }
});

// ========================================
// Function to create falling petals/hearts
// ========================================
function createFallingPetals() {
    const petalCount = 30;
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Random horizontal position
        petal.style.left = Math.random() * 100 + 'vw';
        
        // Random animation delay for staggered effect
        petal.style.animationDelay = Math.random() * 2 + 's';
        
        // Random animation duration for variety
        petal.style.animationDuration = (3 + Math.random() * 3) + 's';
        
        // Random size variation
        const size = 10 + Math.random() * 10;
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';
        
        document.body.appendChild(petal);
        
        // Remove petal after animation completes
        setTimeout(() => {
            petal.remove();
        }, 6000);
    }
}

// ========================================
// YES Button - Show popup & trigger animations
// ========================================
yesBtn.addEventListener('click', () => {
    // Create falling petals
    createFallingPetals();
    
    // Show popup overlay
    popupOverlay.style.display = 'flex';
    
    // Optional: Play a celebratory sound effect
    // (You can add another audio element here if desired)
});

// ========================================
// NO Button - Hover effect to show sad text
// ========================================
noBtn.addEventListener('mouseenter', () => {
    noBtn.textContent = 'Then the night devours me alone...';
    noBtn.style.fontSize = '1.3rem';
});

noBtn.addEventListener('mouseleave', () => {
    noBtn.textContent = 'No';
    noBtn.style.fontSize = '1.6rem';
});

// Optional: Make "No" button do something dramatic when clicked
noBtn.addEventListener('click', () => {
    alert('💔 The shadows grow colder without you... Are you certain?');
});

// ========================================
// Close popup button
// ========================================
closePopupBtn.addEventListener('click', () => {
    popupOverlay.style.display = 'none';
});

// Close popup when clicking outside the content
popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) {
        popupOverlay.style.display = 'none';
    }
});
