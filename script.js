// Generate ambient stars in the background
function createStars() {
    const starsContainer = document.getElementById('stars');
    const count = 70;
    for (let i = 0; i < count; i++) {
        let star = document.createElement('div');
        star.classList.add('star');
        
        // Random positioning
        let x = Math.floor(Math.random() * window.innerWidth);
        let y = Math.floor(Math.random() * window.innerHeight);
        
        // Random size and duration
        let size = Math.random() * 3 + 1;
        let duration = Math.random() * 3 + 2;
        let delay = Math.random() * 3;
        
        star.style.left = `${x}px`;
        star.style.top = `${y}px`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDuration = `${duration}s`;
        star.style.animationDelay = `${delay}s`;
        
        starsContainer.appendChild(star);
    }
}

// Simple Typewriter effect for the sub-header
function typeWriter(text, i, fnCallback) {
    const el = document.getElementById('typewriter');
    if (i === 0) el.innerHTML = '';
    
    if (i < text.length) {
        el.innerHTML += text.charAt(i);
        setTimeout(function() {
            typeWriter(text, i + 1, fnCallback)
        }, 50);
    } else {
        setTimeout(function() {
            typeWriter(text, 0, fnCallback)
        }, 5000); // Wait 5s before restarting
    }
}

// Handle Login Sync Animation
function initiateSync() {
    const overlay = document.getElementById('statusOverlay');
    const msg = overlay.querySelector('p');
    
    // Show overlay
    overlay.classList.add('active');
    
    // Simulate connection phases
    setTimeout(() => {
        msg.innerText = "AUTHENTICATING BIOMETRICS...";
        msg.style.color = "var(--core-cyan)";
    }, 1500);
    
    setTimeout(() => {
        msg.innerText = "DECRYPTING NEURAL PATHWAYS...";
    }, 3000);
    
    setTimeout(() => {
        msg.innerText = "ACCESS GRANTED. ENTERING THE MATRIX...";
        msg.style.color = "#0f0"; // Matrix green
        msg.style.textShadow = "0 0 15px #0f0";
    }, 4500);
    
    // Hide and clear (simulation end)
    setTimeout(() => {
        overlay.classList.remove('active');
        // Normally this would be a window.location.href redirect
        setTimeout(() => {
            msg.innerText = "ESTABLISHING CONNECTION TO AI CORE...";
            msg.style.color = "";
            msg.style.textShadow = "";
        }, 500);
    }, 6000);
}

// 3D Parallax effect on mouse move
document.addEventListener('mousemove', (e) => {
    const container = document.getElementById('aiContainer');
    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;
    
    container.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

// Initialize
window.onload = () => {
    createStars();
    typeWriter("> Awaiting neural link connection..._", 0);
};
