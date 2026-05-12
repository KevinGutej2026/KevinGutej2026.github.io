document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.getElementById('cursor');
    const blur = document.getElementById('cursor-blur');
    const starContainer = document.querySelector('.shooting-stars-container');
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    // 1. MENU MOBILE
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Animacja ikony hamburgera
        const bars = document.querySelectorAll('.bar');
        bars[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(5px, 6px)' : '';
        bars[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
        bars[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(5px, -6px)' : '';
    });

    // 2. KURSOR (Tylko desktop)
    const isMobile = window.innerWidth < 768;
    if (!isMobile) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            blur.animate({
                left: e.clientX + 'px',
                top: e.clientY + 'px'
            }, { duration: 600, fill: "forwards" });
        });
    }

    // 3. INTENSYWNY DESZCZ GWIAZD (Z każdej strony)
    function createShootingStar() {
        const star = document.createElement('div');
        star.className = 'shooting-star';
        
        const side = Math.floor(Math.random() * 4);
        let startX, startY, angle;

        const screenW = window.innerWidth;
        const screenH = window.innerHeight;

        switch(side) {
            case 0: startX = Math.random() * screenW; startY = -100; angle = Math.random() * 90 + 45; break;
            case 1: startX = screenW + 100; startY = Math.random() * screenH; angle = Math.random() * 90 + 135; break;
            case 2: startX = Math.random() * screenW; startY = screenH + 100; angle = Math.random() * 90 + 225; break;
            case 3: startX = -100; startY = Math.random() * screenH; angle = Math.random() * 90 - 45; break;
        }

        star.style.width = (Math.random() * 100 + 100) + 'px';
        star.style.left = startX + 'px';
        star.style.top = startY + 'px';
        star.style.transform = `rotate(${angle}deg)`;

        starContainer.appendChild(star);

        const duration = isMobile ? 3000 : 1500;
        const anim = star.animate([
            { transform: `rotate(${angle}deg) translateX(0)`, opacity: 0 },
            { opacity: 1, offset: 0.2 },
            { transform: `rotate(${angle}deg) translateX(${screenW + 500}px)`, opacity: 0 }
        ], { duration: duration, easing: 'ease-in-out' });

        anim.onfinish = () => star.remove();
    }

    // Częstotliwość gwiazd (więcej na desktopie)
    const frequency = isMobile ? 1500 : 500;
    setInterval(createShootingStar, frequency);
});