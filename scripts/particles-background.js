// ===== GLOBAL INTERACTIVE BACKGROUND =====

document.addEventListener('DOMContentLoaded', () => {
    initGlobalBackground();
    initEnhancedLoader();
});

// ===== GLOBAL BACKGROUND WITH FLOATING ICONS & SHOOTING STARS =====
function initGlobalBackground() {
    // Create fixed background container
    const bgContainer = document.createElement('div');
    bgContainer.id = 'globalBackground';
    bgContainer.innerHTML = `
        <canvas id="starsCanvas"></canvas>
        <div id="floatingIcons"></div>
    `;
    document.body.prepend(bgContainer);
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        #globalBackground {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            overflow: hidden;
            background: var(--bg-primary);
            transition: background 0.3s ease;
        }
        
        #starsCanvas {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }
        
        #floatingIcons {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
        }
        
        .floating-icon {
            position: absolute;
            font-size: 2rem;
            opacity: 0.15;
            animation: floatIcon 20s ease-in-out infinite;
            filter: drop-shadow(0 0 10px var(--accent));
            transition: opacity 0.3s, transform 0.3s;
            pointer-events: auto;
            cursor: default;
        }
        
        .floating-icon:hover {
            opacity: 0.6;
            transform: scale(1.3) !important;
            filter: drop-shadow(0 0 20px var(--accent));
        }
        
        @keyframes floatIcon {
            0%, 100% {
                transform: translateY(0) rotate(0deg);
            }
            25% {
                transform: translateY(-30px) rotate(5deg);
            }
            50% {
                transform: translateY(-15px) rotate(-3deg);
            }
            75% {
                transform: translateY(-40px) rotate(3deg);
            }
        }
        
        .shooting-star {
            position: absolute;
            width: 4px;
            height: 4px;
            background: linear-gradient(90deg, var(--accent), transparent);
            border-radius: 50%;
            animation: shootingStar 1s linear forwards;
            pointer-events: none;
        }
        
        .shooting-star::before {
            content: '';
            position: absolute;
            width: 80px;
            height: 2px;
            background: linear-gradient(90deg, var(--accent), rgba(100, 255, 218, 0.5), transparent);
            transform: translateX(-100%);
            border-radius: 2px;
        }
        
        @keyframes shootingStar {
            0% {
                transform: translate(0, 0) rotate(-45deg);
                opacity: 1;
            }
            100% {
                transform: translate(300px, 300px) rotate(-45deg);
                opacity: 0;
            }
        }
        
        /* Make sections semi-transparent to see background */
        section {
            background: transparent !important;
            position: relative;
        }
        
        section::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: var(--bg-primary);
            opacity: 0.85;
            z-index: -1;
            transition: background 0.3s ease, opacity 0.3s ease;
        }
        
        .hero::before {
            opacity: 0.7;
        }
        
        .interactive-bg-section::before {
            opacity: 0.6;
        }
        
        .about-section::before,
        .pricing-section::before,
        .apply-section::before,
        .roadmap-section::before {
            background: var(--bg-secondary);
        }
        
        /* Enhanced header transparency */
        .header {
            background: rgba(10, 25, 47, 0.7) !important;
            backdrop-filter: blur(15px);
        }
        
        [data-theme="light"] .header {
            background: rgba(248, 250, 252, 0.7) !important;
        }
        
        [data-theme="light"] section::before {
            background: var(--bg-primary);
        }
        
        [data-theme="light"] .about-section::before,
        [data-theme="light"] .pricing-section::before,
        [data-theme="light"] .apply-section::before,
        [data-theme="light"] .roadmap-section::before {
            background: var(--bg-secondary);
        }
    `;
    document.head.appendChild(style);
    
    // Initialize components
    initFloatingIcons();
    initStarsCanvas();
    initShootingStars();
    initParticlesSection();
}

// ===== FLOATING PROGRAMMING ICONS =====
function initFloatingIcons() {
    const container = document.getElementById('floatingIcons');
    
    const icons = [
        { icon: '⚛️', name: 'React' },
        { icon: '🟨', name: 'JavaScript' },
        { icon: '🐍', name: 'Python' },
        { icon: '🟦', name: 'TypeScript' },
        { icon: '🟢', name: 'Node.js' },
        { icon: '🎨', name: 'CSS' },
        { icon: '📄', name: 'HTML' },
        { icon: '🐳', name: 'Docker' },
        { icon: '☕', name: 'Java' },
        { icon: '💎', name: 'Ruby' },
        { icon: '🦀', name: 'Rust' },
        { icon: '🐹', name: 'Go' },
        { icon: '🔷', name: 'C#' },
        { icon: '⚙️', name: 'C++' },
        { icon: '🗃️', name: 'SQL' },
        { icon: '🔥', name: 'Firebase' },
        { icon: '☁️', name: 'AWS' },
        { icon: '🌿', name: 'MongoDB' },
        { icon: '⚡', name: 'Vite' },
        { icon: '📦', name: 'Webpack' }
    ];
    
    icons.forEach((item, index) => {
        const icon = document.createElement('div');
        icon.className = 'floating-icon';
        icon.textContent = item.icon;
        icon.title = item.name;
        
        // Random position
        icon.style.left = Math.random() * 90 + 5 + '%';
        icon.style.top = Math.random() * 90 + 5 + '%';
        
        // Random animation delay and duration
        icon.style.animationDelay = (Math.random() * 10) + 's';
        icon.style.animationDuration = (15 + Math.random() * 15) + 's';
        
        // Random size
        icon.style.fontSize = (1.5 + Math.random() * 1.5) + 'rem';
        
        // Random opacity
        icon.style.opacity = 0.08 + Math.random() * 0.12;
        
        container.appendChild(icon);
    });
    
    // Slowly move icons
    setInterval(() => {
        const allIcons = container.querySelectorAll('.floating-icon');
        allIcons.forEach(icon => {
            const currentLeft = parseFloat(icon.style.left);
            const currentTop = parseFloat(icon.style.top);
            
            const newLeft = Math.max(5, Math.min(95, currentLeft + (Math.random() - 0.5) * 2));
            const newTop = Math.max(5, Math.min(95, currentTop + (Math.random() - 0.5) * 2));
            
            icon.style.left = newLeft + '%';
            icon.style.top = newTop + '%';
        });
    }, 3000);
}

// ===== STARS CANVAS =====
function initStarsCanvas() {
    const canvas = document.getElementById('starsCanvas');
    const ctx = canvas.getContext('2d');
    
    let stars = [];
    let mouse = { x: null, y: null };
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initStars();
    }
    
    function initStars() {
        stars = [];
        const numStars = Math.floor((canvas.width * canvas.height) / 8000);
        
        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5 + 0.5,
                alpha: Math.random() * 0.5 + 0.2,
                alphaChange: (Math.random() - 0.5) * 0.01,
                vx: (Math.random() - 0.5) * 0.2,
                vy: (Math.random() - 0.5) * 0.2
            });
        }
    }
    
    function drawStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Get theme
        const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
        const starColor = isDark ? '100, 255, 218' : '8, 145, 178';
        
        stars.forEach(star => {
            // Update alpha for twinkling
            star.alpha += star.alphaChange;
            if (star.alpha <= 0.1 || star.alpha >= 0.7) {
                star.alphaChange *= -1;
            }
            
            // Move star slightly
            star.x += star.vx;
            star.y += star.vy;
            
            // Wrap around edges
            if (star.x < 0) star.x = canvas.width;
            if (star.x > canvas.width) star.x = 0;
            if (star.y < 0) star.y = canvas.height;
            if (star.y > canvas.height) star.y = 0;
            
            // Mouse interaction
            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - star.x;
                const dy = mouse.y - star.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 100) {
                    const angle = Math.atan2(dy, dx);
                    star.x -= Math.cos(angle) * 0.5;
                    star.y -= Math.sin(angle) * 0.5;
                }
            }
            
            // Draw star
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${starColor}, ${star.alpha})`;
            ctx.fill();
            
            // Draw glow
            const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.radius * 3);
            gradient.addColorStop(0, `rgba(${starColor}, ${star.alpha * 0.5})`);
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius * 3, 0, Math.PI * 2);
            ctx.fill();
        });
        
        // Draw connections between nearby stars
        for (let i = 0; i < stars.length; i++) {
            for (let j = i + 1; j < stars.length; j++) {
                const dx = stars[i].x - stars[j].x;
                const dy = stars[i].y - stars[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 80) {
                    ctx.beginPath();
                    ctx.moveTo(stars[i].x, stars[i].y);
                    ctx.lineTo(stars[j].x, stars[j].y);
                    ctx.strokeStyle = `rgba(${starColor}, ${0.1 * (1 - dist / 80)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(drawStars);
    }
    
    // Mouse tracking
    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    document.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    resize();
    window.addEventListener('resize', resize);
    drawStars();
}

// ===== SHOOTING STARS =====
function initShootingStars() {
    const container = document.getElementById('floatingIcons');
    
    function createShootingStar() {
        const star = document.createElement('div');
        star.className = 'shooting-star';
        
        // Random starting position (top-right area)
        star.style.left = (30 + Math.random() * 60) + '%';
        star.style.top = Math.random() * 40 + '%';
        
        // Random angle
        const angle = -30 - Math.random() * 30;
        star.style.setProperty('--angle', angle + 'deg');
        
        container.appendChild(star);
        
        // Remove after animation
        setTimeout(() => star.remove(), 1000);
    }
    
    // Create shooting stars periodically
    setInterval(() => {
        if (Math.random() > 0.5) {
            createShootingStar();
        }
    }, 2000);
    
    // Initial burst
    setTimeout(() => {
        for (let i = 0; i < 3; i++) {
            setTimeout(createShootingStar, i * 300);
        }
    }, 1000);
}

// ===== PARTICLES FOR INTERACTIVE SECTION =====
function initParticlesSection() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null, radius: 150 };
    
    function resize() {
        const section = canvas.parentElement;
        canvas.width = section.offsetWidth;
        canvas.height = section.offsetHeight;
        initParticles();
    }
    
    function initParticles() {
        particles = [];
        const num = Math.min((canvas.width * canvas.height) / 6000, 200);
        
        for (let i = 0; i < num; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                baseX: 0,
                baseY: 0,
                size: Math.random() * 3 + 1,
                density: Math.random() * 30 + 1,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5
            });
            particles[i].baseX = particles[i].x;
            particles[i].baseY = particles[i].y;
        }
    }
    
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    
    canvas.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
        const color = isDark ? '100, 255, 218' : '8, 145, 178';
        
        particles.forEach(p => {
            // Mouse repulsion
            if (mouse.x !== null) {
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < mouse.radius) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    p.x -= (dx / dist) * force * p.density * 0.5;
                    p.y -= (dy / dist) * force * p.density * 0.5;
                }
            }
            
            // Return to base
            p.x += (p.baseX - p.x) * 0.05;
            p.y += (p.baseY - p.y) * 0.05;
            
            // Drift
            p.baseX += p.vx;
            p.baseY += p.vy;
            
            if (p.baseX < 0 || p.baseX > canvas.width) p.vx *= -1;
            if (p.baseY < 0 || p.baseY > canvas.height) p.vy *= -1;
            
            // Draw
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${color}, 0.8)`;
            ctx.fill();
        });
        
        // Connect nearby particles
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(${color}, ${0.3 * (1 - dist / 100)})`;
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    resize();
    window.addEventListener('resize', resize);
    animate();
}

// ===== ENHANCED LOADER =====
function initEnhancedLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;
    
    // Replace loader content with enhanced version
    loader.innerHTML = `
        <div class="enhanced-loader">
            <div class="loader-code-bg"></div>
            <div class="loader-center">
                <div class="loader-orbit">
                    <div class="orbit-ring ring-1"></div>
                    <div class="orbit-ring ring-2"></div>
                    <div class="orbit-ring ring-3"></div>
                    <div class="orbit-icon icon-1">⚛️</div>
                    <div class="orbit-icon icon-2">🐍</div>
                    <div class="orbit-icon icon-3">🟨</div>
                    <div class="orbit-icon icon-4">🐳</div>
                </div>
                <div class="loader-logo-container">
                    <span class="loader-bracket">&lt;</span>
                    <span class="loader-text">DevHub</span>
                    <span class="loader-bracket">/&gt;</span>
                </div>
                <div class="loader-typing">
                    <span class="typing-text"></span>
                    <span class="typing-cursor">|</span>
                </div>
                <div class="loader-progress-container">
                    <div class="loader-progress-bar">
                        <div class="loader-progress-fill"></div>
                    </div>
                    <div class="loader-percent">0%</div>
                </div>
            </div>
            <div class="loader-particles"></div>
        </div>
    `;
    
    // Add enhanced loader styles
    const style = document.createElement('style');
    style.textContent = `
        .enhanced-loader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: #0a192f;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            overflow: hidden;
        }
        
        .loader-code-bg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: 
                linear-gradient(90deg, transparent 50%, rgba(100, 255, 218, 0.03) 50%),
                linear-gradient(rgba(100, 255, 218, 0.03) 50%, transparent 50%);
            background-size: 50px 50px;
            animation: gridMove 20s linear infinite;
        }
        
        @keyframes gridMove {
            0% { transform: translate(0, 0); }
            100% { transform: translate(50px, 50px); }
        }
        
        .loader-center {
            position: relative;
            text-align: center;
            z-index: 2;
        }
        
        .loader-orbit {
            position: relative;
            width: 200px;
            height: 200px;
            margin: 0 auto 30px;
        }
        
        .orbit-ring {
            position: absolute;
            top: 50%;
            left: 50%;
            border: 1px solid rgba(100, 255, 218, 0.2);
            border-radius: 50%;
            transform: translate(-50%, -50%);
        }
        
        .ring-1 {
            width: 100px;
            height: 100px;
            animation: orbitPulse 2s ease-in-out infinite;
        }
        
        .ring-2 {
            width: 150px;
            height: 150px;
            animation: orbitPulse 2s ease-in-out infinite 0.3s;
        }
        
        .ring-3 {
            width: 200px;
            height: 200px;
            animation: orbitPulse 2s ease-in-out infinite 0.6s;
        }
        
        @keyframes orbitPulse {
            0%, 100% { 
                transform: translate(-50%, -50%) scale(1);
                border-color: rgba(100, 255, 218, 0.2);
            }
            50% { 
                transform: translate(-50%, -50%) scale(1.05);
                border-color: rgba(100, 255, 218, 0.5);
            }
        }
        
        .orbit-icon {
            position: absolute;
            font-size: 1.5rem;
            animation: orbitRotate 4s linear infinite;
        }
        
        .icon-1 {
            top: 0;
            left: 50%;
            transform: translateX(-50%);
            animation-duration: 3s;
        }
        
        .icon-2 {
            top: 50%;
            right: 0;
            transform: translateY(-50%);
            animation-duration: 4s;
            animation-delay: -1s;
        }
        
        .icon-3 {
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            animation-duration: 3.5s;
            animation-delay: -2s;
        }
        
        .icon-4 {
            top: 50%;
            left: 0;
            transform: translateY(-50%);
            animation-duration: 4.5s;
            animation-delay: -0.5s;
        }
        
        @keyframes orbitRotate {
            0% { 
                transform: rotate(0deg) translateX(100px) rotate(0deg);
            }
            100% { 
                transform: rotate(360deg) translateX(100px) rotate(-360deg);
            }
        }
        
        .loader-logo-container {
            font-family: 'Fira Code', monospace;
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 20px;
        }
        
        .loader-bracket {
            color: #64ffda;
            animation: bracketPulse 1s ease-in-out infinite alternate;
        }
        
        .loader-bracket:last-child {
            animation-delay: 0.5s;
        }
        
        @keyframes bracketPulse {
            0% { opacity: 0.5; transform: translateX(0); }
            100% { opacity: 1; transform: translateX(0); }
        }
        
        .loader-text {
            color: #e6f1ff;
            animation: textGlow 2s ease-in-out infinite;
        }
        
        @keyframes textGlow {
            0%, 100% { text-shadow: 0 0 10px rgba(100, 255, 218, 0.3); }
            50% { text-shadow: 0 0 30px rgba(100, 255, 218, 0.8), 0 0 60px rgba(100, 255, 218, 0.4); }
        }
        
        .loader-typing {
            font-family: 'Fira Code', monospace;
            font-size: 1rem;
            color: #8892b0;
            margin-bottom: 30px;
            height: 24px;
        }
        
        .typing-cursor {
            animation: blink 0.8s infinite;
        }
        
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
        
        .loader-progress-container {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 15px;
        }
        
        .loader-progress-bar {
            width: 200px;
            height: 4px;
            background: rgba(100, 255, 218, 0.1);
            border-radius: 2px;
            overflow: hidden;
        }
        
        .loader-progress-fill {
            width: 0%;
            height: 100%;
            background: linear-gradient(90deg, #64ffda, #00b4d8);
            border-radius: 2px;
            transition: width 0.1s ease;
            box-shadow: 0 0 10px rgba(100, 255, 218, 0.5);
        }
        
        .loader-percent {
            font-family: 'Fira Code', monospace;
            font-size: 0.875rem;
            color: #64ffda;
            min-width: 40px;
        }
        
        .loader-particles {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
        }
        
        .loader-particle {
            position: absolute;
            width: 4px;
            height: 4px;
            background: #64ffda;
            border-radius: 50%;
            animation: particleFloat 3s ease-in-out infinite;
        }
        
        @keyframes particleFloat {
            0%, 100% {
                transform: translateY(0) scale(1);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) scale(0.5);
                opacity: 0;
            }
        }
        
        .loader.hidden .enhanced-loader {
            animation: loaderFadeOut 0.8s ease forwards;
        }
        
        @keyframes loaderFadeOut {
            0% {
                opacity: 1;
                transform: scale(1);
            }
            100% {
                opacity: 0;
                transform: scale(1.1);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Create particles
    const particlesContainer = loader.querySelector('.loader-particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'loader-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.bottom = '-10px';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (2 + Math.random() * 2) + 's';
        particlesContainer.appendChild(particle);
    }
    
    // Typing effect
    const typingText = loader.querySelector('.typing-text');
    const messages = [
        'Инициализация модулей...',
        'Загрузка курсов...',
        'Подключение к серверу...',
        'Почти готово...',
        'Добро пожаловать!'
    ];
    
    let msgIndex = 0;
    let charIndex = 0;
    
    function typeMessage() {
        if (msgIndex < messages.length) {
            const currentMsg = messages[msgIndex];
            if (charIndex < currentMsg.length) {
                typingText.textContent += currentMsg[charIndex];
                charIndex++;
                setTimeout(typeMessage, 50);
            } else {
                setTimeout(() => {
                    typingText.textContent = '';
                    charIndex = 0;
                    msgIndex++;
                    if (msgIndex < messages.length) {
                        setTimeout(typeMessage, 200);
                    }
                }, 800);
            }
        }
    }
    
    typeMessage();
    
    // Progress animation
    const progressFill = loader.querySelector('.loader-progress-fill');
    const percentText = loader.querySelector('.loader-percent');
    let progress = 0;
    
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        progressFill.style.width = progress + '%';
        percentText.textContent = Math.floor(progress) + '%';
        
        if (progress >= 100) {
            clearInterval(progressInterval);
        }
    }, 200);
    
    // Hide loader when page is loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            progress = 100;
            progressFill.style.width = '100%';
            percentText.textContent = '100%';
            
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 500);
        }, 2000);
    });
}
