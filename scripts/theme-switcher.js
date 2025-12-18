// ===== THEME SWITCHER =====

(function() {
    // Prevent flash of wrong theme
    const savedTheme = localStorage.getItem('devhub-theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        document.documentElement.setAttribute('data-theme', 'light');
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Remove no-transition class after initial load
    setTimeout(() => {
        document.body.classList.remove('no-transition');
    }, 100);
    
    function setTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('devhub-theme', theme);
        
        // Update terminal
        if (typeof addTerminalMessage === 'function') {
            addTerminalMessage(`> Тема изменена: ${theme === 'dark' ? 'темная' : 'светлая'}`, 'output');
        }
    }
    
    function toggleTheme() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    }
    
    themeToggle.addEventListener('click', toggleTheme);
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('devhub-theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
});

