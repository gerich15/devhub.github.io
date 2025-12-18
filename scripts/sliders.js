// ===== SLIDERS =====

document.addEventListener('DOMContentLoaded', () => {
    initCoursesSlider();
});

function initCoursesSlider() {
    const coursesData = [
        {
            icon: '⚛️',
            title: 'Frontend разработка',
            duration: '6 месяцев',
            level: 'С нуля',
            description: 'HTML, CSS, JavaScript, React. Создавайте современные веб-интерфейсы.'
        },
        {
            icon: '🔧',
            title: 'Backend разработка',
            duration: '8 месяцев',
            level: 'С нуля',
            description: 'Node.js, Python, базы данных. Разрабатывайте серверную логику.'
        },
        {
            icon: '📊',
            title: 'Data Science',
            duration: '10 месяцев',
            level: 'Базовый',
            description: 'Python, ML, анализ данных. Работайте с большими данными.'
        },
        {
            icon: '📱',
            title: 'Mobile разработка',
            duration: '7 месяцев',
            level: 'С нуля',
            description: 'React Native, Flutter. Создавайте мобильные приложения.'
        },
        {
            icon: '🚀',
            title: 'DevOps',
            duration: '6 месяцев',
            level: 'Средний',
            description: 'Docker, Kubernetes, CI/CD. Автоматизируйте процессы.'
        },
        {
            icon: '🔍',
            title: 'QA Engineer',
            duration: '5 месяцев',
            level: 'С нуля',
            description: 'Ручное и автоматизированное тестирование. Гарантируйте качество.'
        }
    ];
    
    const track = document.getElementById('coursesTrack');
    const dotsContainer = document.getElementById('sliderDots');
    const prevBtn = document.getElementById('coursesPrev');
    const nextBtn = document.getElementById('coursesNext');
    
    let currentIndex = 0;
    let cardsPerView = getCardsPerView();
    let autoplayInterval;
    let isPaused = false;
    
    // Render courses
    track.innerHTML = coursesData.map((course, index) => `
        <div class="course-card" data-index="${index}">
            <div class="course-icon">${course.icon}</div>
            <h3 class="course-title">${course.title}</h3>
            <div class="course-meta">
                <span class="course-duration">⏱️ ${course.duration}</span>
                <span class="course-level">📈 ${course.level}</span>
            </div>
            <p class="course-description">${course.description}</p>
            <button class="btn btn-outline course-btn">Подробнее</button>
        </div>
    `).join('');
    
    // Render dots
    const totalSlides = Math.ceil(coursesData.length / cardsPerView);
    dotsContainer.innerHTML = Array.from({ length: totalSlides }, (_, i) => 
        `<div class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>`
    ).join('');
    
    function getCardsPerView() {
        if (window.innerWidth < 768) return 1;
        if (window.innerWidth < 1024) return 2;
        return 3;
    }
    
    function updateSlider() {
        const cardWidth = track.querySelector('.course-card').offsetWidth;
        const gap = 32; // var(--spacing-lg)
        const offset = currentIndex * (cardWidth + gap);
        track.style.transform = `translateX(-${offset}px)`;
        
        // Update dots
        document.querySelectorAll('.slider-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === Math.floor(currentIndex / cardsPerView));
        });
    }
    
    function nextSlide() {
        const maxIndex = coursesData.length - cardsPerView;
        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
        updateSlider();
    }
    
    function prevSlide() {
        const maxIndex = coursesData.length - cardsPerView;
        currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
        updateSlider();
    }
    
    function goToSlide(index) {
        currentIndex = index * cardsPerView;
        updateSlider();
    }
    
    function startAutoplay() {
        autoplayInterval = setInterval(() => {
            if (!isPaused) {
                nextSlide();
            }
        }, 5000);
    }
    
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
    
    // Event listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoplay();
        startAutoplay();
    });
    
    prevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoplay();
        startAutoplay();
    });
    
    dotsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('slider-dot')) {
            goToSlide(parseInt(e.target.dataset.index));
            stopAutoplay();
            startAutoplay();
        }
    });
    
    // Pause on hover
    track.addEventListener('mouseenter', () => {
        isPaused = true;
    });
    
    track.addEventListener('mouseleave', () => {
        isPaused = false;
    });
    
    // Touch support
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        isPaused = true;
    }, { passive: true });
    
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        isPaused = false;
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
    
    // Resize handler
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const newCardsPerView = getCardsPerView();
            if (newCardsPerView !== cardsPerView) {
                cardsPerView = newCardsPerView;
                currentIndex = 0;
                
                // Re-render dots
                const totalSlides = Math.ceil(coursesData.length / cardsPerView);
                dotsContainer.innerHTML = Array.from({ length: totalSlides }, (_, i) => 
                    `<div class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>`
                ).join('');
                
                updateSlider();
            }
        }, 250);
    });
    
    // Start autoplay
    startAutoplay();
    
    // Course card click handler
    track.addEventListener('click', (e) => {
        const card = e.target.closest('.course-card');
        if (card && e.target.classList.contains('course-btn')) {
            const courseName = card.querySelector('.course-title').textContent;
            
            // Scroll to apply section
            document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
            
            // Pre-select course in form (if radio exists)
            const courseMap = {
                'Frontend разработка': 'frontend',
                'Backend разработка': 'backend',
                'Data Science': 'datascience',
                'Fullstack разработка': 'fullstack'
            };
            
            const courseValue = courseMap[courseName];
            if (courseValue) {
                const radio = document.querySelector(`input[name="course"][value="${courseValue}"]`);
                if (radio) radio.checked = true;
            }
            
            // Terminal message
            if (typeof addTerminalMessage === 'function') {
                addTerminalMessage(`> Выбран курс: ${courseName}`, 'output');
            }
        }
    });
}

