// Inicialitzar l'aplicació
window.addEventListener('DOMContentLoaded', () => {
    
    // Tema clar / fosc (segueix el sistema fins que l'usuari el canvia)
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    function isDark() {
        const forced = document.documentElement.getAttribute('data-theme');
        return forced ? forced === 'dark' : prefersDark.matches;
    }
    function updateThemeIcon() {
        document.getElementById('theme-label').textContent = isDark() ? 'Mode clar' : 'Mode fosc';
    }
    themeToggle.addEventListener('click', () => {
        const next = isDark() ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('tema', next); } catch (e) {}
        updateThemeIcon();
    });
    updateThemeIcon();

    // Elements del DOM
    const startScreen = document.getElementById('start-screen');
    const practiceScreen = document.getElementById('practice-screen');
    const examScreen = document.getElementById('exam-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const practiceBtnStart = document.getElementById('practice-btn');
    const examBtnStart = document.getElementById('exam-btn');
    const practiceBackBtn = document.getElementById('practice-back');
    const practiceNextBtn = document.getElementById('practice-next');
    const examPrevBtn = document.getElementById('exam-prev');
    const examNextBtn = document.getElementById('exam-next');
    const restartBtn = document.getElementById('restart-btn');
    
    // Variables per als modes
    let currentMode = null;
    let currentQuestion = null;
    let currentQuestionIndex = 0;
    let examQuestions = [];
    let userAnswers = [];

    // Bloc d'exercicis i etiquetes (tags) seleccionades
    let activeBlock = 'maquines';
    let selectedTags = new Set();
    const topicPages = {
        "transformacions d'energia": 'energia', treball: 'treball',
        'potència': 'potencia', rendiment: 'rendiment', palanca: 'palanca',
        'pla inclinat': 'pla-inclinat', politja: 'politges'
    };

    // Deep links from the theory pages preselect a valid topic; invalid
    // query-string values are ignored.
    const params = new URLSearchParams(window.location.search);
    if (Object.prototype.hasOwnProperty.call(BLOCS, params.get('bloc'))) {
        activeBlock = params.get('bloc');
    }
    const topic = params.get('tema');
    if (BLOCS[activeBlock].temes.includes(topic)) selectedTags.add(topic);

    function modelNote(q) {
        const tags = q.tags;
        if (tags.includes('politja')) return 'Model ideal: corda i politges sense massa ni fregament; els trams sustentadors són verticals i el moviment és uniforme.';
        if (tags.includes('pla inclinat')) return 'Model ideal: pendent constant, sense fregament i força paral·lela al pla, a velocitat constant.';
        if (tags.includes('palanca')) return 'Model ideal: barra rígida, massa negligible, forces perpendiculars i equilibri de moments.';
        return '';
    }
    function renderTheoryLink(container, q) {
        container.replaceChildren();
        const key = BLOCS[activeBlock].temes.find(t => q.tags.includes(t));
        if (!key || !topicPages[key]) return;
        const link = document.createElement('a');
        link.href = 'teoria/' + topicPages[key] + '.html';
        link.textContent = 'Consulta la teoria: ' + key;
        container.appendChild(link);
    }

    function escapeHtml(text) {
        return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    // Etiquetes del bloc: temes (principals) i tipus de càlcul (la resta)
    function getBlockTags(blockKey) {
        const bloc = BLOCS[blockKey];
        const counts = {};
        bloc.preguntes.forEach(q => q.tags.forEach(t => { counts[t] = (counts[t] || 0) + 1; }));
        const temes = bloc.temes.filter(t => counts[t]);
        const tipus = Object.keys(counts).filter(t => !bloc.temes.includes(t)).sort((a, b) => counts[b] - counts[a]);
        return { counts, temes, tipus };
    }

    // Preguntes del bloc que compleixen el filtre d'etiquetes:
    // dins de cada grup (temes / tipus) val qualsevol etiqueta triada; entre grups han de complir-se tots dos.
    function getPool() {
        const bloc = BLOCS[activeBlock];
        const { temes, tipus } = getBlockTags(activeBlock);
        const selTemes = temes.filter(t => selectedTags.has(t));
        const selTipus = tipus.filter(t => selectedTags.has(t));
        return bloc.preguntes.filter(q =>
            (selTemes.length === 0 || q.tags.some(t => selTemes.includes(t))) &&
            (selTipus.length === 0 || q.tags.some(t => selTipus.includes(t)))
        );
    }

    function renderTags(containerId, tags) {
        document.getElementById(containerId).innerHTML =
            tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('');
    }

    function renderBlockSelector() {
        const container = document.getElementById('block-selector');
        container.innerHTML = '';
        Object.keys(BLOCS).forEach(key => {
            const bloc = BLOCS[key];
            const btn = document.createElement('button');
            btn.className = 'block-btn' + (key === activeBlock ? ' active' : '');
            btn.setAttribute('aria-pressed', key === activeBlock ? 'true' : 'false');
            btn.innerHTML = `<span class="block-radio" aria-hidden="true"></span>
                <span class="block-text">
                    <span class="block-name">${bloc.nom}</span>
                    <span class="block-desc">${bloc.descripcio}</span>
                </span>
                <span class="block-count">${bloc.preguntes.length}<small>preguntes</small></span>`;
            btn.addEventListener('click', () => {
                activeBlock = key;
                selectedTags = new Set();
                renderStartOptions();
            });
            container.appendChild(btn);
        });
    }

    function renderTagFilter() {
        const container = document.getElementById('tag-filter');
        const { counts, temes, tipus } = getBlockTags(activeBlock);
        container.innerHTML = '';

        function addGroup(label, list) {
            if (list.length === 0) return;
            const row = document.createElement('div');
            row.className = 'tag-row';
            row.innerHTML = `<span class="tag-group-label">${label}</span>`;
            list.forEach(t => {
                const chip = document.createElement('button');
                chip.className = 'chip' + (selectedTags.has(t) ? ' active' : '');
                chip.textContent = `${t} (${counts[t]})`;
                chip.setAttribute('aria-pressed', String(selectedTags.has(t)));
                chip.addEventListener('click', () => {
                    if (selectedTags.has(t)) selectedTags.delete(t); else selectedTags.add(t);
                    renderStartOptions(false);
                });
                row.appendChild(chip);
            });
            container.appendChild(row);
        }
        addGroup('Tema', temes);
        addGroup('Tipus de càlcul', tipus);
    }

    function updatePoolInfo() {
        const pool = getPool();
        const info = document.getElementById('pool-info');
        info.textContent = selectedTags.size === 0
            ? `Sortiran preguntes de tot el bloc (${pool.length}). Tria etiquetes per centrar-te en un tema.`
            : `${pool.length} preguntes amb les etiquetes triades.`;
        const nExam = Math.min(5, pool.length);
        document.getElementById('exam-desc').textContent = `${nExam} preguntes amb retroacció al final`;
        practiceBtnStart.disabled = pool.length === 0;
        examBtnStart.disabled = pool.length === 0;
    }

    function renderStartOptions(redrawBlocks = true) {
        if (redrawBlocks) renderBlockSelector();
        renderTagFilter();
        updatePoolInfo();
    }

    // Funcions principals
    function showScreen(screen) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }

    function goToStart() {
        showScreen(startScreen);
        currentMode = null;
        currentQuestion = null;
        currentQuestionIndex = 0;
        examQuestions = [];
        userAnswers = [];
    }

    function startPracticeMode() {
        console.log('Iniciant mode pràctica...');
        currentMode = 'practice';
        showScreen(practiceScreen);
        loadNextPracticeQuestion();
    }

    function startExamMode() {
        console.log('Iniciant mode examen...');
        currentMode = 'exam';
        examQuestions = getRandomQuestions(5, getPool());
        userAnswers = new Array(examQuestions.length).fill(null);
        currentQuestionIndex = 0;
        showScreen(examScreen);
        loadExamQuestion();
    }

    function loadNextPracticeQuestion() {
        // Obtenir una pregunta aleatòria
        currentQuestion = getRandomQuestions(1, getPool())[0];
        document.getElementById('practice-model').textContent = modelNote(currentQuestion);
        renderTheoryLink(document.getElementById('practice-theory'), currentQuestion);
        renderTags('practice-tags', currentQuestion.tags);
        
        // Actualitzar la pregunta
        document.getElementById('practice-question').textContent = currentQuestion.question;
        document.getElementById('practice-question').focus();
        
        // Crear les opcions
        const optionsContainer = document.getElementById('practice-options');
        optionsContainer.innerHTML = '';
        
        currentQuestion.options.forEach((option, index) => {
            const optionElement = createOptionElement(option, index, 'practice');
            optionsContainer.appendChild(optionElement);
        });
        
        // Amagar feedback i botó següent
        document.getElementById('practice-feedback').classList.remove('show');
        practiceNextBtn.style.display = 'none';
        
        // Actualitzar barra de progrés
        document.querySelector('#practice-screen .progress-fill').style.width = '0%';
    }

    function loadExamQuestion() {
        const question = examQuestions[currentQuestionIndex];
        
        // Actualitzar número de pregunta
        document.getElementById('exam-question-number').textContent = 
            `Pregunta ${currentQuestionIndex + 1} de ${examQuestions.length}`;
        renderTags('exam-tags', question.tags);
        document.getElementById('exam-model').textContent = modelNote(question);
        
        // Actualitzar pregunta
        document.getElementById('exam-question').textContent = question.question;
        document.getElementById('exam-question').focus();
        
        // Crear opcions
        const optionsContainer = document.getElementById('exam-options');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = createOptionElement(option, index, 'exam');
            
            // Si ja hi ha una resposta guardada, marcar-la
            if (userAnswers[currentQuestionIndex] === index) {
                optionElement.classList.add('selected');
                optionElement.setAttribute('aria-pressed', 'true');
            }
            
            optionsContainer.appendChild(optionElement);
        });
        
        // Actualitzar botons de navegació
        examPrevBtn.style.display = currentQuestionIndex === 0 ? 'none' : 'block';
        examNextBtn.textContent = currentQuestionIndex === examQuestions.length - 1 ? 'Finalitzar' : 'Següent';
        
        // Actualitzar barra de progrés
        const progress = ((currentQuestionIndex + 1) / examQuestions.length) * 100;
        document.getElementById('exam-progress').style.width = `${progress}%`;
    }

    function createOptionElement(text, index, mode) {
        const optionDiv = document.createElement('button');
        optionDiv.type = 'button';
        optionDiv.setAttribute('aria-pressed', 'false');
        optionDiv.className = 'option';
        
        const letter = String.fromCharCode(65 + index); // A, B, C, D
        
        optionDiv.innerHTML = `
            <span class="option-letter">${letter}</span>
            <span class="option-text">${escapeHtml(text)}</span>
        `;
        
        optionDiv.addEventListener('click', () => handleOptionClick(index, mode));
        
        return optionDiv;
    }

    function handleOptionClick(selectedIndex, mode) {
        if (mode === 'practice') {
            handlePracticeAnswer(selectedIndex);
        } else if (mode === 'exam') {
            handleExamAnswer(selectedIndex);
        }
    }

    function handlePracticeAnswer(selectedIndex) {
        const optionsContainer = document.getElementById('practice-options');
        const options = optionsContainer.querySelectorAll('.option');
        
        // Deshabilitar totes les opcions
        options.forEach(opt => { opt.classList.add('disabled'); opt.disabled = true; });
        
        // Marcar la resposta seleccionada
        options[selectedIndex].classList.add('selected');
        options[selectedIndex].setAttribute('aria-pressed', 'true');
        
        // Marcar la resposta correcta
        options[currentQuestion.correct].classList.add('correct');
        
        // Si la resposta és incorrecta, marcar-la
        if (selectedIndex !== currentQuestion.correct) {
            options[selectedIndex].classList.add('incorrect');
        }
        
        // Mostrar feedback
        const feedbackDiv = document.getElementById('practice-feedback');
        const isCorrect = selectedIndex === currentQuestion.correct;
        
        feedbackDiv.className = 'feedback show ' + (isCorrect ? 'correct' : 'incorrect');
        feedbackDiv.innerHTML = `
            <div class="feedback-title">${isCorrect ? 'Correcte' : 'Incorrecte'}</div>
            <div class="feedback-text">${escapeHtml(currentQuestion.explanation)}</div>
        `;
        
        // Mostrar botó següent
        practiceNextBtn.style.display = 'block';
        
        // Actualitzar barra de progrés
        document.querySelector('#practice-screen .progress-fill').style.width = '100%';
    }

    function handleExamAnswer(selectedIndex) {
        const optionsContainer = document.getElementById('exam-options');
        const options = optionsContainer.querySelectorAll('.option');
        
        // Treure la selecció anterior
        options.forEach(opt => { opt.classList.remove('selected'); opt.setAttribute('aria-pressed', 'false'); });
        
        // Marcar la nova selecció
        options[selectedIndex].classList.add('selected');
        options[selectedIndex].setAttribute('aria-pressed', 'true');
        
        // Guardar la resposta
        userAnswers[currentQuestionIndex] = selectedIndex;
    }

    function goToPreviousQuestion() {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            loadExamQuestion();
        }
    }

    function goToNextQuestion() {
        if (currentQuestionIndex < examQuestions.length - 1) {
            currentQuestionIndex++;
            loadExamQuestion();
        } else {
            // Finalitzar l'examen
            showResults();
        }
    }

    function showResults() {
        showScreen(resultsScreen);
        
        // Calcular resultats
        let correctCount = 0;
        examQuestions.forEach((question, index) => {
            if (userAnswers[index] === question.correct) {
                correctCount++;
            }
        });
        
        // Mostrar puntuació
        document.getElementById('score-display').textContent = `${correctCount} / ${examQuestions.length}`;
        
        // Mostrar llista de resultats
        const resultsList = document.getElementById('results-list');
        resultsList.innerHTML = '';
        
        examQuestions.forEach((question, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = userAnswer === question.correct;
            
            const resultItem = document.createElement('div');
            resultItem.className = `result-item ${isCorrect ? 'correct' : 'incorrect'}`;
            
            const userAnswerText = userAnswer !== null 
                ? question.options[userAnswer] 
                : 'No s\'ha respost';
            
            resultItem.innerHTML = `
                <div class="tags">${question.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>
                <div class="result-question">
                    ${index + 1}. ${escapeHtml(question.question)}
                </div>
                <div class="result-answer">
                    <strong>La teva resposta:</strong> ${escapeHtml(userAnswerText)}
                </div>
                ${!isCorrect ? `
                    <div class="result-answer">
                        <strong>Resposta correcta:</strong> ${escapeHtml(question.options[question.correct])}
                    </div>
                ` : ''}
                <div class="result-explanation">
                    ${escapeHtml(question.explanation)}
                </div>
            `;
            
            const linkContainer = document.createElement('p');
            linkContainer.className = 'theory-return';
            renderTheoryLink(linkContainer, question);
            resultItem.appendChild(linkContainer);
            resultsList.appendChild(resultItem);
        });
    }
    
    // Event Listeners - afegir després de definir les funcions
    renderStartOptions();
    practiceBtnStart.addEventListener('click', startPracticeMode);
    examBtnStart.addEventListener('click', startExamMode);
    practiceBackBtn.addEventListener('click', goToStart);
    practiceNextBtn.addEventListener('click', loadNextPracticeQuestion);
    examPrevBtn.addEventListener('click', goToPreviousQuestion);
    examNextBtn.addEventListener('click', goToNextQuestion);
    restartBtn.addEventListener('click', goToStart);
});

