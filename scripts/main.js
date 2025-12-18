// ===== MAIN.JS - Core functionality =====

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initHeader();
    initTypingEffect();
    initCounters();
    initScrollAnimations();
    initFAQ();
    initForm();
    initTerminal();
    initBugGame();
    initActivityWidget();
    initRoadmap();
    initTeachers();
    initReviews();
    initCalculator();
    initNewsletter();
    setCurrentYear();
});

// ===== LOADER =====
function initLoader() {
    const loader = document.getElementById('loader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 2000);
    });
}

// ===== HEADER =====
function initHeader() {
    const header = document.getElementById('header');
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect
    let lastScroll = 0;
    const debounce = (fn, delay) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn(...args), delay);
        };
    };
    
    const handleScroll = debounce(() => {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }, 10);
    
    window.addEventListener('scroll', handleScroll);
    
    // Burger menu
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : 'auto';
    });
    
    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
    
    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', debounce(() => {
        const scrollY = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                navLink.classList.add('active');
            }
        });
    }, 50));
}

// ===== TYPING EFFECT =====
function initTypingEffect() {
    const typingElement = document.getElementById('typingText');
    const phrases = [
        'Стань разработчиком за 8 месяцев',
        'Освой программирование с нуля',
        'Получи работу в IT',
        'Измени свою карьеру'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause before deleting
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Pause before typing new phrase
        }
        
        setTimeout(type, typingSpeed);
    }
    
    type();
}

// ===== ANIMATED COUNTERS =====
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.timeline-item, .teacher-card, .benefit-card, .pricing-card, .faq-item'
    );
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    animatedElements.forEach(el => observer.observe(el));
}

// ===== FAQ =====
function initFAQ() {
    const faqData = [
        {
            question: 'Нужен ли опыт программирования для обучения?',
            answer: 'Нет, наши курсы разработаны для начинающих. Мы начинаем с самых основ и постепенно переходим к более сложным темам.'
        },
        {
            question: 'Сколько времени нужно уделять обучению?',
            answer: 'Рекомендуем выделять минимум 15-20 часов в неделю. Чем больше практики, тем быстрее вы достигнете результата.'
        },
        {
            question: 'Есть ли гарантия трудоустройства?',
            answer: 'Да, на тарифе "Премиум" мы гарантируем трудоустройство в течение 3 месяцев после окончания курса или вернем деньги.'
        },
        {
            question: 'Как проходит обучение?',
            answer: 'Обучение проходит онлайн. Вы получаете доступ к видеоурокам, практическим заданиям и личному ментору для консультаций.'
        },
        {
            question: 'Можно ли совмещать с работой?',
            answer: 'Да, большинство наших студентов совмещают обучение с работой. Вы можете заниматься в удобное для вас время.'
        },
        {
            question: 'Какой документ я получу после обучения?',
            answer: 'Вы получите сертификат о прохождении курса, а также портфолио из реальных проектов.'
        },
        {
            question: 'Есть ли рассрочка?',
            answer: 'Да, мы предлагаем беспроцентную рассрочку на 12 месяцев от наших банков-партнеров.'
        },
        {
            question: 'Можно ли вернуть деньги?',
            answer: 'Да, в течение первых 14 дней вы можете вернуть полную стоимость курса, если обучение вам не подойдет.'
        }
    ];
    
    const faqList = document.getElementById('faqList');
    const faqSearch = document.getElementById('faqSearch');
    
    function renderFAQ(data) {
        faqList.innerHTML = data.map((item, index) => `
            <div class="faq-item" data-index="${index}">
                <button class="faq-question">
                    <span>${item.question}</span>
                    <span class="faq-icon">+</span>
                </button>
                <div class="faq-answer">
                    <div class="faq-answer-content">
                        <p>${item.answer}</p>
                        <div class="faq-helpful">
                            <span>Это помогло?</span>
                            <button class="helpful-btn" data-helpful="yes">👍 Да</button>
                            <button class="helpful-btn" data-helpful="no">👎 Нет</button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add click handlers
        document.querySelectorAll('.faq-question').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.closest('.faq-item');
                const wasActive = item.classList.contains('active');
                
                // Close all
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                
                // Toggle current
                if (!wasActive) {
                    item.classList.add('active');
                }
            });
        });
        
        // Helpful buttons
        document.querySelectorAll('.helpful-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const buttons = btn.parentElement.querySelectorAll('.helpful-btn');
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }
    
    renderFAQ(faqData);
    
    // Search
    faqSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = faqData.filter(item => 
            item.question.toLowerCase().includes(query) || 
            item.answer.toLowerCase().includes(query)
        );
        renderFAQ(filtered);
    });
}

// ===== MULTI-STEP FORM =====
function initForm() {
    const form = document.getElementById('applyForm');
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const nextBtns = document.querySelectorAll('.form-next');
    const prevBtns = document.querySelectorAll('.form-prev');
    
    let currentStep = 1;
    
    function showStep(step) {
        steps.forEach(s => s.classList.remove('active'));
        progressSteps.forEach(p => p.classList.remove('active', 'completed'));
        
        document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
        
        progressSteps.forEach((p, index) => {
            if (index + 1 < step) {
                p.classList.add('completed');
            } else if (index + 1 === step) {
                p.classList.add('active');
            }
        });
    }
    
    function validateStep(step) {
        const currentStepEl = document.querySelector(`.form-step[data-step="${step}"]`);
        const inputs = currentStepEl.querySelectorAll('input[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            const errorMsg = input.parentElement.querySelector('.error-message');
            
            if (!input.value.trim()) {
                input.classList.add('error');
                if (errorMsg) errorMsg.textContent = 'Это поле обязательно';
                isValid = false;
            } else if (input.type === 'email' && !isValidEmail(input.value)) {
                input.classList.add('error');
                if (errorMsg) errorMsg.textContent = 'Введите корректный email';
                isValid = false;
            } else {
                input.classList.remove('error');
                if (errorMsg) errorMsg.textContent = '';
            }
        });
        
        return isValid;
    }
    
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    function updateSummary() {
        document.getElementById('summaryName').textContent = document.getElementById('userName').value;
        document.getElementById('summaryEmail').textContent = document.getElementById('userEmail').value;
        document.getElementById('summaryPhone').textContent = document.getElementById('userPhone').value;
        
        const selectedCourse = document.querySelector('input[name="course"]:checked');
        document.getElementById('summaryCourse').textContent = selectedCourse ? 
            selectedCourse.nextElementSibling.textContent : 'Не выбран';
    }
    
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                currentStep++;
                if (currentStep === 3) updateSummary();
                showStep(currentStep);
            }
        });
    });
    
    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentStep--;
            showStep(currentStep);
        });
    });
    
    // Real-time validation
    form.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('error');
            const errorMsg = input.parentElement.querySelector('.error-message');
            if (errorMsg) errorMsg.textContent = '';
        });
    });
    
    // Form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const agreeTerms = document.getElementById('agreeTerms');
        if (!agreeTerms.checked) {
            alert('Пожалуйста, согласитесь с условиями обработки данных');
            return;
        }
        
        // Hide form, show success
        steps.forEach(s => s.classList.remove('active'));
        document.getElementById('formSuccess').classList.add('show');
        
        // Terminal message
        addTerminalMessage('> Новая заявка отправлена!', 'output');
    });
}

// ===== TERMINAL WIDGET =====
function initTerminal() {
    const terminalToggle = document.getElementById('terminalToggle');
    const terminalWidget = document.getElementById('terminalWidget');
    const terminalOutput = document.getElementById('terminalOutput');
    
    terminalToggle.addEventListener('click', () => {
        terminalWidget.classList.toggle('minimized');
        terminalToggle.textContent = terminalWidget.classList.contains('minimized') ? '□' : '_';
    });
    
    // Initial messages
    const messages = [
        { text: '> DevHub Terminal v1.0', type: 'prompt' },
        { text: '> Инициализация...', type: 'command' },
        { text: '> Добро пожаловать в DevHub!', type: 'output' },
        { text: '> Готов к обучению?', type: 'output' }
    ];
    
    let index = 0;
    function showMessage() {
        if (index < messages.length) {
            addTerminalMessage(messages[index].text, messages[index].type);
            index++;
            setTimeout(showMessage, 800);
        }
    }
    
    setTimeout(showMessage, 3000);
}

function addTerminalMessage(text, type = 'output') {
    const terminalOutput = document.getElementById('terminalOutput');
    const line = document.createElement('div');
    line.className = 'terminal-line';
    line.innerHTML = `<span class="${type}">${text}</span>`;
    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

// ===== BUG GAME =====
function initBugGame() {
    const bugScore = document.getElementById('bugScore');
    let score = 0;
    
    function createBug() {
        const bug = document.createElement('div');
        bug.className = 'flying-bug';
        bug.textContent = '🐛';
        bug.style.left = Math.random() * (window.innerWidth - 50) + 'px';
        bug.style.top = Math.random() * (window.innerHeight - 50) + 'px';
        
        bug.addEventListener('click', () => {
            score++;
            bugScore.textContent = score;
            bug.remove();
            addTerminalMessage(`> Баг #${score} пойман!`, 'output');
            
            // Create new bug
            setTimeout(createBug, Math.random() * 5000 + 3000);
        });
        
        document.body.appendChild(bug);
        
        // Move bug randomly
        const moveBug = () => {
            if (document.body.contains(bug)) {
                bug.style.left = Math.random() * (window.innerWidth - 50) + 'px';
                bug.style.top = Math.random() * (window.innerHeight - 50) + 'px';
                setTimeout(moveBug, 2000 + Math.random() * 2000);
            }
        };
        moveBug();
        
        // Remove bug after some time if not clicked
        setTimeout(() => {
            if (document.body.contains(bug)) {
                bug.remove();
                setTimeout(createBug, Math.random() * 5000 + 3000);
            }
        }, 10000);
    }
    
    // Start spawning bugs
    setTimeout(createBug, 5000);
}

// ===== ACTIVITY WIDGET =====
function initActivityWidget() {
    const activityContent = document.getElementById('activityContent');
    
    const activities = [
        { name: 'Алексей', topic: 'React Hooks', avatar: '👨‍💻' },
        { name: 'Мария', topic: 'Python основы', avatar: '👩‍💻' },
        { name: 'Дмитрий', topic: 'Node.js API', avatar: '👨‍💻' },
        { name: 'Анна', topic: 'CSS Grid', avatar: '👩‍💻' },
        { name: 'Сергей', topic: 'TypeScript', avatar: '👨‍💻' },
        { name: 'Елена', topic: 'SQL запросы', avatar: '👩‍💻' },
        { name: 'Иван', topic: 'Docker', avatar: '👨‍💻' },
        { name: 'Ольга', topic: 'Git', avatar: '👩‍💻' }
    ];
    
    function showActivity() {
        const activity = activities[Math.floor(Math.random() * activities.length)];
        
        activityContent.innerHTML = `
            <div class="activity-item">
                <div class="activity-avatar">${activity.avatar}</div>
                <div class="activity-text">
                    <strong>${activity.name}</strong> изучает ${activity.topic}
                </div>
            </div>
        `;
    }
    
    showActivity();
    setInterval(showActivity, 5000);
}

// ===== ROADMAP =====
function initRoadmap() {
    const roadmapItems = document.querySelectorAll('.roadmap-item');
    
    roadmapItems.forEach(item => {
        item.addEventListener('click', () => {
            roadmapItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

// ===== TEACHERS =====
function initTeachers() {
    const teachersData = [
        { name: 'Александр Петров', role: 'Frontend Lead', exp: '10 лет опыта', avatar: '👨‍💻', details: 'Работал в Яндекс, Google. Специализация: React, Vue.js' },
        { name: 'Елена Смирнова', role: 'Backend Developer', exp: '8 лет опыта', avatar: '👩‍💻', details: 'Ex-Тинькофф. Специализация: Node.js, Python, Go' },
        { name: 'Михаил Козлов', role: 'Data Scientist', exp: '7 лет опыта', avatar: '👨‍🔬', details: 'PhD, ex-Сбер AI. Machine Learning, Deep Learning' },
        { name: 'Анна Волкова', role: 'Mobile Developer', exp: '6 лет опыта', avatar: '👩‍💻', details: 'Ex-VK. React Native, Flutter, Swift' },
        { name: 'Дмитрий Новиков', role: 'DevOps Engineer', exp: '9 лет опыта', avatar: '👨‍💻', details: 'Ex-Mail.ru. Kubernetes, Docker, AWS' },
        { name: 'Ольга Федорова', role: 'QA Lead', exp: '7 лет опыта', avatar: '👩‍💻', details: 'Ex-Avito. Автоматизация тестирования, Selenium' },
        { name: 'Сергей Морозов', role: 'Fullstack Developer', exp: '11 лет опыта', avatar: '👨‍💻', details: 'CTO стартапа. MERN stack, PostgreSQL' },
        { name: 'Ирина Павлова', role: 'UI/UX Designer', exp: '8 лет опыта', avatar: '👩‍🎨', details: 'Ex-Ozon. Figma, Adobe XD, дизайн-системы' }
    ];
    
    const teachersGrid = document.getElementById('teachersGrid');
    
    teachersGrid.innerHTML = teachersData.map((teacher, index) => `
        <div class="teacher-card" style="animation-delay: ${index * 0.1}s">
            <div class="teacher-photo">${teacher.avatar}</div>
            <div class="teacher-info">
                <h4 class="teacher-name">${teacher.name}</h4>
                <p class="teacher-role">${teacher.role}</p>
                <p class="teacher-exp">${teacher.exp}</p>
            </div>
            <div class="teacher-details">
                <p>${teacher.details}</p>
            </div>
        </div>
    `).join('');
}

// ===== REVIEWS =====
function initReviews() {
    const reviewsData = [
        { name: 'Андрей К.', course: 'Frontend разработка', text: 'Отличный курс! За 6 месяцев с нуля до работы в IT-компании. Менторы всегда на связи.', avatar: '👨', rating: 5 },
        { name: 'Мария С.', course: 'Data Science', text: 'Структурированная программа, много практики. Сейчас работаю аналитиком данных.', avatar: '👩', rating: 5 },
        { name: 'Дмитрий В.', course: 'Backend разработка', text: 'Курс превзошел ожидания. Реальные проекты в портфолио помогли найти работу.', avatar: '👨', rating: 5 },
        { name: 'Елена П.', course: 'Fullstack разработка', text: 'Интенсивно, но очень эффективно. Рекомендую всем, кто хочет сменить профессию!', avatar: '👩', rating: 4 },
        { name: 'Сергей М.', course: 'Mobile разработка', text: 'Отличная база для старта в мобильной разработке. Уже выпустил свое приложение!', avatar: '👨', rating: 5 }
    ];
    
    const reviewsSlider = document.getElementById('reviewsSlider');
    const reviewPrev = document.getElementById('reviewPrev');
    const reviewNext = document.getElementById('reviewNext');
    
    reviewsSlider.innerHTML = reviewsData.map(review => `
        <div class="review-card">
            <div class="review-header">
                <div class="review-avatar">${review.avatar}</div>
                <div class="review-author">
                    <div class="review-name">${review.name}</div>
                    <div class="review-course">${review.course}</div>
                </div>
                <div class="review-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
            </div>
            <p class="review-text">"${review.text}"</p>
        </div>
    `).join('');
    
    // Scroll controls
    reviewPrev.addEventListener('click', () => {
        reviewsSlider.scrollBy({ left: -370, behavior: 'smooth' });
    });
    
    reviewNext.addEventListener('click', () => {
        reviewsSlider.scrollBy({ left: 370, behavior: 'smooth' });
    });
}

// ===== CALCULATOR =====
function initCalculator() {
    const calcCourse = document.getElementById('calcCourse');
    const calcPlan = document.getElementById('calcPlan');
    const calcDuration = document.getElementById('calcDuration');
    const durationValue = document.getElementById('durationValue');
    const extraMentor = document.getElementById('extraMentor');
    const extraCareer = document.getElementById('extraCareer');
    const calcTotal = document.getElementById('calcTotal');
    
    const prices = {
        basic: 29900,
        pro: 49900,
        premium: 79900
    };
    
    function calculate() {
        const plan = calcPlan.value;
        const duration = parseInt(calcDuration.value);
        let total = prices[plan] * duration;
        
        if (extraMentor.checked) total += 15000;
        if (extraCareer.checked) total += 20000;
        
        // Discount for longer duration
        if (duration >= 6) total *= 0.9;
        if (duration >= 9) total *= 0.95;
        
        calcTotal.textContent = Math.floor(total).toLocaleString() + ' ₽';
    }
    
    calcCourse.addEventListener('change', calculate);
    calcPlan.addEventListener('change', calculate);
    calcDuration.addEventListener('input', () => {
        durationValue.textContent = calcDuration.value;
        calculate();
    });
    extraMentor.addEventListener('change', calculate);
    extraCareer.addEventListener('change', calculate);
    
    calculate();
}

// ===== NEWSLETTER =====
function initNewsletter() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        
        if (email) {
            addTerminalMessage(`> Подписка оформлена: ${email}`, 'output');
            newsletterForm.reset();
            alert('Спасибо за подписку!');
        }
    });
}

// ===== CURRENT YEAR =====
function setCurrentYear() {
    document.getElementById('currentYear').textContent = new Date().getFullYear();
}

// ===== PARALLAX EFFECT =====
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            document.documentElement.style.setProperty('--scroll', window.scrollY);
            ticking = false;
        });
        ticking = true;
    }
});

