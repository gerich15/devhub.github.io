// ===== CODE EDITOR =====

const codeExamples = {
    javascript: {
        filename: 'script.js',
        code: `// Фильтрация и трансформация данных
const students = [
    { name: "Анна", score: 85 },
    { name: "Иван", score: 92 },
    { name: "Мария", score: 78 },
    { name: "Петр", score: 88 }
];

// Отфильтруем студентов с баллом выше 80
const highAchievers = students
    .filter(student => student.score > 80)
    .map(student => student.name);

console.log("Отличники:", highAchievers);
console.log("Всего:", highAchievers.length);`
    },
    python: {
        filename: 'main.py',
        code: `# Анализ данных о курсах DevHub
courses = {
    "Python": 120,
    "JavaScript": 95,
    "Data Science": 150,
    "React": 80
}

# Найдем самый длительный курс
max_course = max(courses, key=courses.get)
total_hours = sum(courses.values())

print(f"Самый длительный курс: {max_course}")
print(f"Длительность: {courses[max_course]} часов")
print(f"Всего часов обучения: {total_hours}")`
    },
    css: {
        filename: 'styles.css',
        code: `.course-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
    padding: 20px;
}

.course-card {
    background: linear-gradient(135deg, #0a192f, #112240);
    border-radius: 16px;
    padding: 24px;
    transition: transform 0.3s ease;
}

.course-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(100, 255, 218, 0.2);
}`
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const codeTabs = document.querySelectorAll('.code-tab');
    const codeInput = document.getElementById('codeInput');
    const codeHighlight = document.getElementById('codeHighlight');
    const lineNumbers = document.getElementById('lineNumbers');
    const editorFilename = document.getElementById('editorFilename');
    const runCode = document.getElementById('runCode');
    const codeOutput = document.getElementById('codeOutput');
    
    let currentLang = 'javascript';
    
    // Initialize
    loadCode('javascript');
    
    // Tab switching
    codeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const lang = tab.dataset.lang;
            
            codeTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            currentLang = lang;
            loadCode(lang);
        });
    });
    
    function loadCode(lang) {
        const example = codeExamples[lang];
        codeInput.value = example.code;
        editorFilename.textContent = example.filename;
        updateHighlight();
        updateLineNumbers();
        codeOutput.innerHTML = '<div class="output-placeholder">Нажмите "Выполнить" для запуска кода</div>';
    }
    
    // Sync input with highlight
    codeInput.addEventListener('input', () => {
        updateHighlight();
        updateLineNumbers();
    });
    
    codeInput.addEventListener('scroll', () => {
        codeHighlight.scrollTop = codeInput.scrollTop;
        codeHighlight.scrollLeft = codeInput.scrollLeft;
    });
    
    // Handle tab key
    codeInput.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = codeInput.selectionStart;
            const end = codeInput.selectionEnd;
            codeInput.value = codeInput.value.substring(0, start) + '    ' + codeInput.value.substring(end);
            codeInput.selectionStart = codeInput.selectionEnd = start + 4;
            updateHighlight();
        }
    });
    
    function updateHighlight() {
        const code = codeInput.value;
        let highlighted = escapeHtml(code);
        
        if (currentLang === 'javascript') {
            highlighted = highlightJS(highlighted);
        } else if (currentLang === 'python') {
            highlighted = highlightPython(highlighted);
        } else if (currentLang === 'css') {
            highlighted = highlightCSS(highlighted);
        }
        
        codeHighlight.innerHTML = highlighted;
    }
    
    function updateLineNumbers() {
        const lines = codeInput.value.split('\n').length;
        lineNumbers.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('<br>');
    }
    
    function escapeHtml(text) {
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }
    
    function highlightJS(code) {
        // Keywords
        code = code.replace(/\b(const|let|var|function|return|if|else|for|while|class|import|export|from|async|await|new|this|true|false|null|undefined)\b/g, '<span class="keyword">$1</span>');
        // Strings
        code = code.replace(/(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g, '<span class="string">$&</span>');
        // Numbers
        code = code.replace(/\b(\d+)\b/g, '<span class="number">$1</span>');
        // Comments
        code = code.replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>');
        // Functions
        code = code.replace(/\b([a-zA-Z_]\w*)\s*\(/g, '<span class="function">$1</span>(');
        // Properties
        code = code.replace(/\.([a-zA-Z_]\w*)/g, '.<span class="property">$1</span>');
        // Operators
        code = code.replace(/(\=\&gt;|===|!==|==|!=|\+|\-|\*|\/|%)/g, '<span class="operator">$1</span>');
        
        return code;
    }
    
    function highlightPython(code) {
        // Keywords
        code = code.replace(/\b(def|class|return|if|elif|else|for|while|import|from|as|in|is|not|and|or|True|False|None|print|lambda|with|try|except|finally|raise)\b/g, '<span class="keyword">$1</span>');
        // Strings
        code = code.replace(/(["'`])(?:(?!\1)[^\\]|\\.)*?\1/g, '<span class="string">$&</span>');
        // f-strings
        code = code.replace(/f(["'])/g, '<span class="keyword">f</span>$1');
        // Numbers
        code = code.replace(/\b(\d+)\b/g, '<span class="number">$1</span>');
        // Comments
        code = code.replace(/(#.*$)/gm, '<span class="comment">$1</span>');
        // Functions
        code = code.replace(/\b([a-zA-Z_]\w*)\s*\(/g, '<span class="function">$1</span>(');
        
        return code;
    }
    
    function highlightCSS(code) {
        // Properties
        code = code.replace(/([a-z-]+)\s*:/g, '<span class="property">$1</span>:');
        // Values with units
        code = code.replace(/:\s*([^;{]+)/g, ': <span class="string">$1</span>');
        // Selectors
        code = code.replace(/([.#]?[a-zA-Z_-][\w-]*)\s*\{/g, '<span class="function">$1</span> {');
        // Numbers
        code = code.replace(/\b(\d+)(px|rem|em|%|deg|s|ms)?\b/g, '<span class="number">$1$2</span>');
        // Comments
        code = code.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="comment">$1</span>');
        
        return code;
    }
    
    // Run code
    runCode.addEventListener('click', () => {
        const code = codeInput.value;
        
        if (currentLang === 'javascript') {
            executeJS(code);
        } else if (currentLang === 'python') {
            executePython(code);
        } else if (currentLang === 'css') {
            executeCSS(code);
        }
    });
    
    function executeJS(code) {
        let output = '';
        const originalLog = console.log;
        
        console.log = (...args) => {
            output += args.map(arg => {
                if (typeof arg === 'object') {
                    return JSON.stringify(arg, null, 2);
                }
                return String(arg);
            }).join(' ') + '\n';
        };
        
        try {
            eval(code);
            codeOutput.innerHTML = `<div class="output-result"><pre>${escapeHtml(output || 'Код выполнен успешно!')}</pre></div>`;
        } catch (error) {
            codeOutput.innerHTML = `<div class="output-error">Ошибка: ${escapeHtml(error.message)}</div>`;
        }
        
        console.log = originalLog;
    }
    
    function executePython(code) {
        // Simulate Python execution
        let output = '';
        
        // Simple print simulation
        const printRegex = /print\s*\(\s*f?["'](.+?)["']\s*\)/g;
        let match;
        
        while ((match = printRegex.exec(code)) !== null) {
            let text = match[1];
            // Handle f-string variables
            text = text.replace(/\{([^}]+)\}/g, (_, varName) => {
                // Try to find variable value in code
                const varMatch = code.match(new RegExp(`${varName.split('[')[0]}\\s*=\\s*(.+)`));
                if (varMatch) {
                    try {
                        // Simple evaluation for demo
                        if (varName.includes('[')) {
                            return '[value]';
                        }
                        return eval(varMatch[1].split('#')[0].trim()) || varName;
                    } catch {
                        return varName;
                    }
                }
                return varName;
            });
            output += text + '\n';
        }
        
        if (!output) {
            // Simulate output based on code content
            if (code.includes('max_course')) {
                output = 'Самый длительный курс: Data Science\nДлительность: 150 часов\nВсего часов обучения: 445';
            } else {
                output = 'Код выполнен успешно!';
            }
        }
        
        codeOutput.innerHTML = `<div class="output-result"><pre>${escapeHtml(output)}</pre></div>`;
    }
    
    function executeCSS(code) {
        // Show CSS preview
        const previewHTML = `
            <div class="css-preview">
                <style>${code}</style>
                <div class="course-grid">
                    <div class="course-card">
                        <h3>Frontend</h3>
                        <p>React, Vue, Angular</p>
                    </div>
                    <div class="course-card">
                        <h3>Backend</h3>
                        <p>Node.js, Python, Go</p>
                    </div>
                    <div class="course-card">
                        <h3>Data Science</h3>
                        <p>ML, AI, Analytics</p>
                    </div>
                </div>
            </div>
        `;
        
        codeOutput.innerHTML = `
            <div class="output-result">
                <p style="margin-bottom: 10px; color: var(--accent);">CSS применен к превью:</p>
                ${previewHTML}
            </div>
        `;
    }
});

