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
    let selectedLevel = 'tots';
    let practiceDeck = [];
    let hintIndex = 0;
    let requestedCount = 5, examRecorded = false, practiceAnswered = false;
    let reviewQueue = null, reviewTotal = 0, reviewDone = 0, finishConfirmation = false;
    const allQuestions = Object.values(BLOCS).flatMap(b => b.preguntes);
    const validCounts = [5,10,15,20];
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
    if (Object.prototype.hasOwnProperty.call(NIVELLS, params.get('nivell'))) selectedLevel = params.get('nivell');
    if (validCounts.includes(Number(params.get('n')))) requestedCount = Number(params.get('n'));

    function modelNote(q) {
        const tags = q.tags;
        if (tags.includes('politja')) return 'Model ideal: corda i politges sense massa ni fregament; els trams sustentadors són verticals i el moviment és uniforme.';
        if (tags.includes('pla inclinat')) return 'Model ideal: pendent constant, sense fregament i força paral·lela al pla, a velocitat constant.';
        if (tags.includes('palanca')) return 'Model ideal: barra rígida, massa negligible, forces perpendiculars i equilibri de moments.';
        return '';
    }
    function renderTheoryLink(container, q) {
        container.replaceChildren();
        const key = q.tags.find(t => Object.prototype.hasOwnProperty.call(topicPages,t));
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
            (selTipus.length === 0 || q.tags.some(t => selTipus.includes(t))) &&
            (selectedLevel === 'tots' || q.nivell === selectedLevel)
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

    function renderLevelFilter() {
        const container = document.getElementById('level-filter');
        container.innerHTML = '';
        for (const [key,label] of Object.entries({tots:'Tots', ...NIVELLS})) {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'chip' + (key === selectedLevel ? ' active' : '');
            chip.textContent = label;
            chip.setAttribute('aria-pressed', String(key === selectedLevel));
            chip.addEventListener('click', () => { selectedLevel = key; renderLevelFilter(); updatePoolInfo(); });
            container.appendChild(chip);
        }
    }

    function getHints(q) {
        const t = q.tags;
        const conceptual = t.includes('conceptual') || t.includes('grau');
        if (conceptual && t.includes('palanca')) return ["Identifica el suport, la força aplicada i la resistència.", "El grau es defineix per l'element que queda entre els altres dos; pensa què canvia amb cada tipus."];
        if (conceptual && t.includes('politja')) return ["Distingeix si la roda puja amb la càrrega o queda fixa.", "En el model ideal, compta els trams de corda que sostenen el conjunt mòbil."];
        if (conceptual && t.includes('pla inclinat')) return ["Compara l'altura amb la longitud al llarg del pendent.", "Una rampa ideal pot reduir la força a canvi d'un desplaçament més gran; el treball útil es conserva."];
        if (t.includes("transformacions d'energia") && !t.includes('rendiment')) return ["Identifica la forma d'energia inicial.", "Pensa quin canvi produeix el sistema i quina energia es transfereix a l'entorn."];
        if (t.includes('palanca')) return ["Marca els braços des del punt de suport. Si tens kg, converteix massa en pes.", "En equilibri, F · dF = R · dR; AM = R/F = dF/dR. Aïlla la incògnita."];
        if (t.includes('pla inclinat')) return ["Distingeix entre el desnivell vertical i la longitud sobre el pendent.", "Model ideal: F·L = R·h; AM = L/h. Treball útil = R·h."];
        if (t.includes('politja')) return ["Identifica els trams sustentadors, no només el nombre de politges.", "F = R/k; s = k·h, on k és el nombre de trams sustentadors."];
        if (t.includes('rendiment')) return ["Identifica l'energia o potència d'entrada i la útil.", "η = E útil/E entrada · 100 (o potències del mateix període). Aïlla la incògnita."];
        if (t.includes('potència')) return ["Expressa el temps en segons i la potència en watts.", "P = W/t. Si cal, calcula primer el treball mecànic."];
        return ["Identifica la força, el desplaçament i el seu sentit.", "Per a una força constant paral·lela al moviment W = F·d. Si eleves una massa, W útil = m·g·h."];
    }
    function resetHints() {
        hintIndex = 0;
        document.getElementById('practice-hint-list').replaceChildren();
        const button = document.getElementById('practice-hint');
        button.disabled = false;
        button.textContent = 'Mostra una pista';
    }

    function renderCountFilter() {
        const container = document.getElementById('exam-count-filter');
        container.innerHTML = '';
        for (const n of validCounts) {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'chip' + (n===requestedCount?' active':'');
            chip.textContent = String(n);
            chip.setAttribute('aria-pressed',String(n===requestedCount));
            chip.addEventListener('click',()=>{requestedCount=n;renderCountFilter();updatePoolInfo();});
            container.appendChild(chip);
        }
    }

    function updatePoolInfo() {
        const pool = getPool();
        practiceDeck = [];
        const info = document.getElementById('pool-info');
        info.textContent = selectedTags.size === 0 && selectedLevel === 'tots'
            ? `Sortiran preguntes de tot el bloc (${pool.length}). Tria etiquetes per centrar-te en un tema.`
            : `${pool.length} preguntes amb els filtres triats.`;
        const nExam = Math.min(requestedCount, pool.length);
        document.getElementById('exam-size-note').textContent = nExam < requestedCount ? 'Amb aquests filtres hi ha '+nExam+' preguntes disponibles. No se’n repetiran.' : '';
        document.getElementById('exam-desc').textContent = `${nExam} preguntes amb retroacció al final`;
        practiceBtnStart.disabled = pool.length === 0;
        examBtnStart.disabled = pool.length === 0;
    }

    function renderStartOptions(redrawBlocks = true) {
        if (redrawBlocks) renderBlockSelector();
        renderTagFilter();
        renderLevelFilter();
        renderCountFilter();
        updatePoolInfo();
    }

    // Funcions principals
    function showScreen(screen) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }

    function goToStart() {
        reviewQueue = null; reviewDone = 0; reviewTotal = 0;
        document.getElementById('practice-mode-label').textContent = 'Pràctica';
        showScreen(startScreen);
        currentMode = null;
        currentQuestion = null;
        currentQuestionIndex = 0;
        examQuestions = [];
        userAnswers = [];
    }

    function startPracticeMode() {
        console.log('Iniciant mode pràctica...');
        reviewQueue = null;
        currentMode = 'practice';
        showScreen(practiceScreen);
        loadNextPracticeQuestion();
    }

    function startExamMode() {
        console.log('Iniciant mode examen...');
        currentMode = 'exam';
        examQuestions = getRandomQuestions(requestedCount, getPool());
        if(!examQuestions.length)return;
        examRecorded=false;finishConfirmation=false;
        userAnswers = new Array(examQuestions.length).fill(null);
        currentQuestionIndex = 0;
        showScreen(examScreen);
        loadExamQuestion();
    }

    function loadNextPracticeQuestion() {
        // En mode repàs es consumeix una cua finita, sense afegir preguntes.
        if(reviewQueue!==null){
            if(!reviewQueue.length){goToStart();document.getElementById('practice-notice').textContent='Repàs completat. Consulta el quadern per veure els errors pendents.';return;}
            currentQuestion=reviewQueue.shift();
            document.getElementById('practice-mode-label').textContent='Repàs '+(reviewDone+1)+' de '+reviewTotal;
        }else{
        if (!practiceDeck.length) {
            practiceDeck = shuffleArray(getPool());
            if (practiceDeck.length > 1 && practiceDeck[practiceDeck.length-1] === currentQuestion) {
                [practiceDeck[0], practiceDeck[practiceDeck.length-1]] = [practiceDeck[practiceDeck.length-1], practiceDeck[0]];
            }
        }
        currentQuestion = practiceDeck.pop();
        }
        if(!currentQuestion){goToStart();return;}
        practiceAnswered=false;
        resetHints();
        practiceNextBtn.textContent='Següent pregunta';
        document.getElementById('practice-model').textContent = modelNote(currentQuestion);
        renderTheoryLink(document.getElementById('practice-theory'), currentQuestion);
        renderTags('practice-tags', [...currentQuestion.tags, NIVELLS[currentQuestion.nivell]]);
        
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
        finishConfirmation=false;
        document.getElementById('exam-finish-note').textContent='';
        const question = examQuestions[currentQuestionIndex];
        
        // Actualitzar número de pregunta
        document.getElementById('exam-question-number').textContent = 
            `Pregunta ${currentQuestionIndex + 1} de ${examQuestions.length}`;
        renderTags('exam-tags', [...question.tags, NIVELLS[question.nivell]]);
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
        renderExamNavigation();
    }

    function renderExamNavigation(){
        const nav=document.getElementById('exam-question-nav');nav.replaceChildren();
        const answered=userAnswers.filter(a=>a!==null).length;
        document.getElementById('exam-answer-count').textContent=answered+' de '+examQuestions.length+' respostes';
        examQuestions.forEach((q,i)=>{
            const b=document.createElement('button');b.type='button';b.textContent=String(i+1);
            b.className='exam-number'+(userAnswers[i]!==null?' answered':'')+(i===currentQuestionIndex?' current':'');
            b.setAttribute('aria-label','Pregunta '+(i+1)+(userAnswers[i]!==null?', resposta':', pendent'));
            if(i===currentQuestionIndex)b.setAttribute('aria-current','step');
            b.addEventListener('click',()=>{currentQuestionIndex=i;loadExamQuestion();});
            nav.appendChild(b);
        });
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
        if(practiceAnswered)return;practiceAnswered=true;
        const optionsContainer = document.getElementById('practice-options');
        const options = optionsContainer.querySelectorAll('.option');
        document.getElementById('practice-hint').disabled = true;
        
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
        const persisted=PROGRESS.record(PROGRESS.fixed(currentQuestion,selectedIndex,reviewQueue!==null?'review':'practice',hintIndex));
        if(reviewQueue!==null){reviewDone++;if(!reviewQueue.length)practiceNextBtn.textContent='Acaba el repàs';}
        
        feedbackDiv.className = 'feedback show ' + (isCorrect ? 'correct' : 'incorrect');
        feedbackDiv.innerHTML = `
            <div class="feedback-title">${isCorrect ? 'Correcte' : 'Incorrecte'}</div>
            <div class="feedback-text">${escapeHtml(currentQuestion.explanation)}</div>
            <div class="feedback-text">${!isCorrect?"Error afegit al quadern.":hintIndex?"Resolt amb ajuda; prova-ho després sense pistes.":"Encert registrat."} ${!persisted?"El navegador no ha pogut desar-lo permanentment.":""}</div>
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
        finishConfirmation=false;document.getElementById('exam-finish-note').textContent='';
        renderExamNavigation();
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
            // Si queden omissions, confirma explícitament abans de registrar l'autoavaluació.
            const remaining=userAnswers.filter(a=>a===null).length;
            if(remaining&&!finishConfirmation){
                finishConfirmation=true;
                document.getElementById('exam-finish-note').textContent='Queden '+remaining+' preguntes sense resposta. Pots tornar-hi o prémer Finalitzar de nou.';
                return;
            }
            showResults();
        }
    }

    function showResults() {
        if(examRecorded)return;
        examRecorded=true;
        const session=PROGRESS.recordExam(examQuestions,userAnswers,{block:activeBlock,level:selectedLevel,requested:requestedCount,tags:[...selectedTags]});
        showScreen(resultsScreen);
        document.getElementById('exam-result-summary').textContent='Encerts: '+session.correct+' · Errors: '+session.wrong+' · En blanc: '+session.omitted+' · '+Math.round(100*session.correct/session.total)+' % de la puntuació.';
        document.getElementById('exam-result-storage').textContent=PROGRESS.report().persistent?'Resultat desat al dispositiu. Els errors s’han afegit al quadern.':'No s’ha pogut desar el resultat permanentment. Exporta una còpia abans de sortir.';
        const topics=document.getElementById('exam-topic-summary');topics.replaceChildren();
        for(const [key,label] of Object.entries(PROGRESS.TOPICS)){
            const a=session.questions.filter(q=>q.topic===key);if(!a.length)continue;
            const line=document.createElement('p');line.className='activity-meta';line.textContent=label+': '+a.filter(q=>q.outcome==='correct').length+'/'+a.length+' encerts';topics.appendChild(line);
        }
        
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
            resultItem.className = `result-item ${isCorrect ? 'correct' : userAnswer===null?'omitted':'incorrect'}`;
            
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
    document.getElementById('quiz-export').addEventListener('click',()=>PROGRESS.download());
    PROGRESS.bindImport(document.getElementById('quiz-import'),document.getElementById('quiz-import-status'));
    const retry=params.get('error');
    const review=params.get('repas')==='1';
    if(retry||review){
        const errors=PROGRESS.read().errors;
        const pending=review?Object.values(errors).filter(e=>e.kind==='fixed'&&e.pending).map(e=>e.key):[retry];
        reviewQueue=pending.map(id=>allQuestions.find(q=>q.id===id)).filter(Boolean);
        if(reviewQueue.length){reviewTotal=reviewQueue.length;reviewDone=0;currentMode='practice';showScreen(practiceScreen);loadNextPracticeQuestion();}
        else {reviewQueue=null;document.getElementById('practice-notice').textContent='No hi ha preguntes de test disponibles per repassar.';}
    }
    document.getElementById('practice-hint').addEventListener('click', () => {
        if (!currentQuestion || currentMode !== 'practice') return;
        const hints = getHints(currentQuestion);
        if (hintIndex >= hints.length) return;
        const item = document.createElement('li');
        item.textContent = hints[hintIndex++];
        document.getElementById('practice-hint-list').appendChild(item);
        const b = document.getElementById('practice-hint');
        b.disabled = hintIndex === hints.length;
        b.textContent = b.disabled ? 'Has vist totes les pistes' : 'Pista següent';
    });
    practiceBtnStart.addEventListener('click', startPracticeMode);
    examBtnStart.addEventListener('click', startExamMode);
    practiceBackBtn.addEventListener('click', goToStart);
    practiceNextBtn.addEventListener('click', loadNextPracticeQuestion);
    examPrevBtn.addEventListener('click', goToPreviousQuestion);
    examNextBtn.addEventListener('click', goToNextQuestion);
    restartBtn.addEventListener('click', goToStart);
});

