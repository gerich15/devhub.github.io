// ===== LANGUAGE SWITCHER =====

const translations = {
    ru: {},
    en: {}
};

// Load translations
async function loadTranslations() {
    try {
        const [ruResponse, enResponse] = await Promise.all([
            fetch('translations/ru.json'),
            fetch('translations/en.json')
        ]);
        
        translations.ru = await ruResponse.json();
        translations.en = await enResponse.json();
    } catch (error) {
        console.log('Translations loaded from inline data');
        // Fallback inline translations
        translations.ru = getInlineTranslations('ru');
        translations.en = getInlineTranslations('en');
    }
}

function getInlineTranslations(lang) {
    const data = {
        ru: {
            nav: {
                home: 'Главная',
                courses: 'Курсы',
                teachers: 'Преподаватели',
                reviews: 'Отзывы',
                pricing: 'Цены',
                contact: 'Контакты',
                tryFree: 'Попробовать бесплатно'
            },
            hero: {
                title1: 'DevHub:',
                subtitle: 'Освой востребованную профессию с нуля. 70% практики, менторская поддержка, трудоустройство.',
                chooseCourse: 'Выбрать курс',
                freeLesson: 'Бесплатный урок',
                stats: {
                    students: 'студентов',
                    graduates: 'выпускников',
                    employment: 'трудоустройство'
                }
            },
            codeEditor: {
                title: 'Попробуй код прямо сейчас',
                subtitle: 'Интерактивные примеры на разных языках программирования',
                output: 'Результат',
                run: 'Выполнить',
                placeholder: 'Нажмите "Выполнить" для запуска кода'
            },
            courses: {
                title: 'Наши курсы',
                subtitle: 'Выберите направление и начните путь в IT'
            },
            about: {
                title: 'О школе DevHub',
                text1: 'DevHub — это современная школа программирования, основанная в 2018 году.',
                text2: 'Наша методология основана на практике: 70% времени студенты пишут код.',
                practice: 'Практика',
                theory: 'Теория',
                timeline: 'История развития',
                partners: 'Наши партнеры'
            },
            teachers: {
                title: 'Наши преподаватели',
                subtitle: 'Эксперты с опытом работы в ведущих IT-компаниях'
            },
            benefits: {
                title: 'Почему выбирают DevHub?',
                practice: { title: 'Практический подход', text: '70% времени — работа над реальными проектами' },
                mentors: { title: 'Личный ментор', text: 'Индивидуальная поддержка на протяжении всего курса' },
                job: { title: 'Трудоустройство', text: '94% выпускников находят работу за 3 месяца' },
                access: { title: 'Вечный доступ', text: 'Доступ к материалам курса навсегда' }
            },
            pricing: {
                title: 'Тарифы и цены',
                subtitle: 'Выберите подходящий план обучения',
                popular: 'Популярный',
                perMonth: '/месяц',
                choose: 'Выбрать',
                calculator: 'Калькулятор стоимости',
                total: 'Итого:'
            },
            reviews: {
                title: 'Отзывы студентов',
                based: 'на основе',
                reviewsCount: 'отзывов',
                videoTitle: 'Видео-отзывы'
            },
            apply: {
                title: 'Записаться на курс',
                subtitle: 'Заполните форму и получите бесплатную консультацию',
                step1: 'Данные',
                step2: 'Курс',
                step3: 'Подтверждение',
                name: 'Имя',
                email: 'Email',
                phone: 'Телефон',
                next: 'Далее',
                back: 'Назад',
                submit: 'Отправить заявку',
                successTitle: 'Заявка отправлена!',
                successText: 'Мы свяжемся с вами в течение 24 часов'
            },
            faq: {
                title: 'Часто задаваемые вопросы',
                search: 'Поиск по вопросам...'
            },
            roadmap: {
                title: 'Дорожная карта обучения',
                subtitle: 'Ваш путь от новичка до профессионала'
            },
            footer: {
                desc: 'Школа программирования нового поколения.',
                courses: 'Курсы',
                company: 'Компания',
                contacts: 'Контакты',
                subscribe: 'Подписка на новости',
                rights: 'Все права защищены.'
            },
            activity: {
                title: 'Сейчас изучают'
            }
        },
        en: {
            nav: {
                home: 'Home',
                courses: 'Courses',
                teachers: 'Teachers',
                reviews: 'Reviews',
                pricing: 'Pricing',
                contact: 'Contact',
                tryFree: 'Try for free'
            },
            hero: {
                title1: 'DevHub:',
                subtitle: 'Master an in-demand profession from scratch. 70% practice, mentor support, job placement.',
                chooseCourse: 'Choose course',
                freeLesson: 'Free lesson',
                stats: {
                    students: 'students',
                    graduates: 'graduates',
                    employment: 'employment'
                }
            },
            codeEditor: {
                title: 'Try code right now',
                subtitle: 'Interactive examples in different programming languages',
                output: 'Output',
                run: 'Run',
                placeholder: 'Click "Run" to execute the code'
            },
            courses: {
                title: 'Our courses',
                subtitle: 'Choose a direction and start your IT journey'
            },
            about: {
                title: 'About DevHub',
                text1: 'DevHub is a modern programming school founded in 2018.',
                text2: 'Our methodology is based on practice: 70% of the time students write code.',
                practice: 'Practice',
                theory: 'Theory',
                timeline: 'Development history',
                partners: 'Our partners'
            },
            teachers: {
                title: 'Our teachers',
                subtitle: 'Experts with experience in leading IT companies'
            },
            benefits: {
                title: 'Why choose DevHub?',
                practice: { title: 'Practical approach', text: '70% of time — working on real projects' },
                mentors: { title: 'Personal mentor', text: 'Individual support throughout the course' },
                job: { title: 'Job placement', text: '94% of graduates find jobs within 3 months' },
                access: { title: 'Lifetime access', text: 'Access to course materials forever' }
            },
            pricing: {
                title: 'Plans and pricing',
                subtitle: 'Choose a suitable learning plan',
                popular: 'Popular',
                perMonth: '/month',
                choose: 'Choose',
                calculator: 'Cost calculator',
                total: 'Total:'
            },
            reviews: {
                title: 'Student reviews',
                based: 'based on',
                reviewsCount: 'reviews',
                videoTitle: 'Video reviews'
            },
            apply: {
                title: 'Enroll in a course',
                subtitle: 'Fill out the form and get a free consultation',
                step1: 'Data',
                step2: 'Course',
                step3: 'Confirmation',
                name: 'Name',
                email: 'Email',
                phone: 'Phone',
                next: 'Next',
                back: 'Back',
                submit: 'Submit application',
                successTitle: 'Application sent!',
                successText: 'We will contact you within 24 hours'
            },
            faq: {
                title: 'Frequently asked questions',
                search: 'Search questions...'
            },
            roadmap: {
                title: 'Learning roadmap',
                subtitle: 'Your path from beginner to professional'
            },
            footer: {
                desc: 'Next generation programming school.',
                courses: 'Courses',
                company: 'Company',
                contacts: 'Contacts',
                subscribe: 'Newsletter subscription',
                rights: 'All rights reserved.'
            },
            activity: {
                title: 'Currently studying'
            }
        }
    };
    
    return data[lang];
}

let currentLang = localStorage.getItem('devhub-lang') || 'ru';

function applyTranslations(lang) {
    const t = translations[lang];
    if (!t) return;
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const value = getNestedValue(t, key);
        if (value) {
            el.textContent = value;
        }
    });
    
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const value = getNestedValue(t, key);
        if (value) {
            el.placeholder = value;
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}

function toggleLanguage() {
    currentLang = currentLang === 'ru' ? 'en' : 'ru';
    localStorage.setItem('devhub-lang', currentLang);
    
    applyTranslations(currentLang);
    updateLangButton();
    
    // Update terminal
    if (typeof addTerminalMessage === 'function') {
        addTerminalMessage(`> Language: ${currentLang === 'ru' ? 'Русский' : 'English'}`, 'output');
    }
}

function updateLangButton() {
    const langToggle = document.getElementById('langToggle');
    const langFlag = langToggle.querySelector('.lang-flag');
    const langText = langToggle.querySelector('.lang-text');
    
    langFlag.textContent = currentLang === 'ru' ? '🇷🇺' : '🇬🇧';
    langText.textContent = currentLang.toUpperCase();
}

document.addEventListener('DOMContentLoaded', async () => {
    await loadTranslations();
    applyTranslations(currentLang);
    updateLangButton();
    
    const langToggle = document.getElementById('langToggle');
    langToggle.addEventListener('click', toggleLanguage);
});

