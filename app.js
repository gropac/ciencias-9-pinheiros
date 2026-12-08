document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const lessonList = document.getElementById('lesson-list');
    const lessonContent = document.getElementById('lesson-content');
    const mainContentArea = document.getElementById('main-content');
    const progressBar = document.getElementById('progress-bar');
    const searchInput = document.getElementById('search-input');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const trimesterBadge = document.getElementById('trimester-badge');
    const sidebarTitle = document.getElementById('sidebar-title');
    const welcomeTitle = document.getElementById('welcome-title');
    const welcomeSubtitle = document.getElementById('welcome-subtitle');
    const headerTriBtns = document.querySelectorAll('.tri-btn');
    const sideTriBtns = document.querySelectorAll('.side-tri-btn');

    // Guarda a função de cleanup do diagrama ativo (cancela animações ao trocar de aula)
    let activeDiagramCleanup = null;

    // --- DARK MODE TOGGLE ---
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.replace('light-mode', 'dark-mode');
        themeToggle.innerHTML = '<span class="icon">☀️</span> Modo Claro';
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.replace('light-mode', 'dark-mode');
            themeToggle.innerHTML = '<span class="icon">☀️</span> Modo Claro';
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.replace('dark-mode', 'light-mode');
            themeToggle.innerHTML = '<span class="icon">🌓</span> Modo Escuro';
            localStorage.setItem('theme', 'light');
        }
    });

    // --- MOBILE MENU TOGGLE ---
    function toggleSidebar() {
        sidebar.classList.toggle('active');
        sidebarOverlay.classList.toggle('active');
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleSidebar);
    }
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', toggleSidebar);
    }

    // --- TRIMESTER MANAGEMENT ---
    let currentTrimester = localStorage.getItem('selectedTrimester') || '3';
    
    // Obter dados do trimestre atual
    function getTrimesterData(triId) {
        if (typeof lessonsByTrimester !== 'undefined' && lessonsByTrimester[triId]) {
            return lessonsByTrimester[triId];
        }
        if (typeof lessonsData !== 'undefined') {
            return lessonsData;
        }
        return [];
    }

    let currentLessons = getTrimesterData(currentTrimester);

    function setTrimester(triId) {
        currentTrimester = triId;
        localStorage.setItem('selectedTrimester', triId);
        currentLessons = getTrimesterData(triId);

        // Atualiza botões no cabeçalho
        headerTriBtns.forEach(btn => {
            const isActive = btn.dataset.tri === triId;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        // Atualiza botões no menu lateral
        sideTriBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tri === triId);
        });

        // Atualiza textos informativos
        if (trimesterBadge) {
            trimesterBadge.textContent = triId === '3' ? '3º Trimestre' : '2º Trimestre';
        }
        if (sidebarTitle) {
            sidebarTitle.textContent = `Aulas - ${triId}º Trimestre`;
        }
        document.title = `Ciências 9º Ano - ${triId}º Trimestre`;

        if (welcomeTitle) {
            welcomeTitle.textContent = triId === '3'
                ? 'Bem-vindo ao conteúdo do 3º Trimestre!'
                : 'Bem-vindo ao conteúdo do 2º Trimestre!';
        }
        if (welcomeSubtitle) {
            welcomeSubtitle.textContent = triId === '3'
                ? 'Selecione uma aula no menu lateral para começar seus estudos sobre Genética, Biologia Celular e Evolução.'
                : 'Selecione uma aula no menu lateral para começar seus estudos sobre Ondas, Luz, Som e Química.';
        }

        // Cancela áudio e animações
        if (activeDiagramCleanup) { activeDiagramCleanup(); activeDiagramCleanup = null; }
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        
        const welcomeScreen = document.querySelector('.welcome-screen');
        if (welcomeScreen) welcomeScreen.style.display = 'block';
        lessonContent.innerHTML = '';
        if (searchInput) searchInput.value = '';

        // Renderiza lista de aulas
        renderSidebar(currentLessons);
        mainContentArea.scrollTop = 0;
        updateProgress();
    }

    // Eventos nos botões do seletor
    headerTriBtns.forEach(btn => {
        btn.addEventListener('click', () => setTrimester(btn.dataset.tri));
    });
    sideTriBtns.forEach(btn => {
        btn.addEventListener('click', () => setTrimester(btn.dataset.tri));
    });

    // --- INIT ---
    setTrimester(currentTrimester);

    // --- RENDER SIDEBAR ---
    function renderSidebar(data) {
        lessonList.innerHTML = '';
        data.forEach((lesson, index) => {
            const li = document.createElement('li');
            li.textContent = lesson.titulo;
            li.dataset.index = index;
            
            if (lesson.bloqueada) {
                li.classList.add('locked');
                li.addEventListener('click', () => showLockedMessage(lesson.titulo, index));
            } else {
                li.addEventListener('click', () => selectLesson(index, data));
            }
            
            lessonList.appendChild(li);
        });
    }

    // --- SHOW LOCKED MESSAGE ---
    function showLockedMessage(titulo, index) {
        if (activeDiagramCleanup) { activeDiagramCleanup(); activeDiagramCleanup = null; }
        if (window.speechSynthesis) window.speechSynthesis.cancel();

        const items = lessonList.querySelectorAll('li');
        items.forEach(item => item.classList.remove('active'));
        if(items[index]) items[index].classList.add('active');

        const welcomeScreen = document.querySelector('.welcome-screen');
        if (welcomeScreen) welcomeScreen.style.display = 'none';

        if (sidebar.classList.contains('active')) {
            toggleSidebar();
        }

        lessonContent.innerHTML = `
            <div class="topic-card" style="text-align: center; margin-top: 2rem;">
                <h2 style="font-size: 3rem; margin-bottom: 1rem;">🔒</h2>
                <h3 style="font-size: 2rem; color: var(--text-color); margin-bottom: 1rem;">Em breve!</h3>
                <p class="content-paragraph" style="color: var(--text-muted);">
                    A aula <strong>${titulo}</strong> ainda não foi liberada pelo professor. <br/>
                    Aguarde as próximas aulas para desbloquear este conteúdo.
                </p>
            </div>
        `;
        mainContentArea.scrollTop = 0; 
        updateProgress();
    }

    // --- SELECT LESSON ---
    function selectLesson(index, data = currentLessons) {
        if (activeDiagramCleanup) { activeDiagramCleanup(); activeDiagramCleanup = null; }
        if (window.speechSynthesis) window.speechSynthesis.cancel();

        const items = lessonList.querySelectorAll('li');
        items.forEach(item => item.classList.remove('active'));
        if(items[index]) items[index].classList.add('active');

        const welcomeScreen = document.querySelector('.welcome-screen');
        if (welcomeScreen) welcomeScreen.style.display = 'none';

        if (sidebar.classList.contains('active')) {
            toggleSidebar();
        }

        const lesson = data[index];
        let html = `<h2 class="lesson-title" style="display:flex; align-items:center; justify-content:space-between;">
                        <span>${lesson.titulo}</span>
                        <button id="tts-play-btn" class="tts-btn" title="Ouvir a aula (1.25x)">🔊</button>
                    </h2>`;
        
        let inTopicCard = false;
        let animationDelay = 0;
        const diagramsToInit = [];

        function applyGlossaryTooltips(text) {
            if (typeof GLOSSARIO === 'undefined') return text;
            let result = text;
            for (const [termo, definicao] of Object.entries(GLOSSARIO)) {
                const regex = new RegExp(`\\b(${termo})\\b(?![^<]*>|[^<>]*<\/span>)`, 'gi');
                result = result.replace(regex, `<span class="glossary-term" title="Glossário">$1<span class="glossary-tooltip-content">${definicao}</span></span>`);
            }
            return result;
        }

        function parseMarkdown(text) {
            if (!text) return '';
            let parsed = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            return applyGlossaryTooltips(parsed);
        }

        if (lesson.conteudo.length > 0 && lesson.conteudo[0].tipo !== 'subtitulo') {
            html += `<div class="topic-card" style="animation-delay: ${animationDelay}s">`;
            inTopicCard = true;
            animationDelay += 0.1;
        }

        lesson.conteudo.forEach((block, i) => {
            if (block.tipo === 'subtitulo') {
                if (inTopicCard) {
                    html += `</div>`;
                }
                html += `<div class="topic-card" style="animation-delay: ${animationDelay}s">
                            <h3 class="topic-title">${parseMarkdown(block.texto)}</h3>`;
                inTopicCard = true;
                animationDelay += 0.1;
            } 
            else if (block.tipo === 'paragrafo') {
                html += `<p class="content-paragraph">${parseMarkdown(block.texto)}</p>`;
            } 
            else if (block.tipo === 'lista') {
                html += `<ul class="content-list">`;
                block.itens.forEach(item => {
                    html += `<li>${parseMarkdown(item)}</li>`;
                });
                html += `</ul>`;
            }
            else if (block.tipo === 'colunas') {
                html += `<div class="content-columns">`;
                block.colunas.forEach(col => {
                    html += `<div class="column-item">
                                <h4>${parseMarkdown(col.titulo)}</h4>
                                <p>${parseMarkdown(col.texto)}</p>
                             </div>`;
                });
                html += `</div>`;
            }
            else if (block.tipo === 'imagem') {
                if (block.src) {
                    const altText = block.alt || 'Ilustração da aula';
                    html += `<img src="${block.src}" alt="${altText}" class="lesson-image" />`;
                    if (block.legenda) {
                        html += `<p class="image-caption">${parseMarkdown(block.legenda)}</p>`;
                    }
                } else {
                    html += `<div class="image-placeholder">${parseMarkdown(block.texto)}</div>`;
                }
            }
            else if (block.tipo === 'diagrama') {
                const comp = block.componente || '';
                if (window.diagramComponents && window.diagramComponents[comp]) {
                    html += window.diagramComponents[comp].render();
                    diagramsToInit.push(comp);
                } else {
                    html += `<div class="image-placeholder">⚙️ Diagrama interativo "${comp}" não disponível.</div>`;
                }
            }
            else if (block.tipo === 'micro_quiz') {
                if (inTopicCard) {
                    html += `</div>`;
                    inTopicCard = false;
                }
                const quizId = 'micro_quiz_' + Math.random().toString(36).substr(2, 9);
                
                let optionsHtml = '';
                block.opcoes.forEach((op, idx) => {
                    optionsHtml += `<button class="micro-quiz-option" data-quiz="${quizId}" data-index="${idx}" data-correct="${block.resposta === idx}">${op}</button>`;
                });

                html += `
                    <div class="micro-quiz-card" id="${quizId}" style="animation-delay: ${animationDelay}s">
                        <div class="micro-quiz-title">✨ Verificação Rápida</div>
                        <div class="micro-quiz-question">${parseMarkdown(block.pergunta)}</div>
                        <div class="micro-quiz-options">
                            ${optionsHtml}
                        </div>
                        <div class="micro-quiz-feedback correct" style="display: none;">${parseMarkdown(block.feedback_correto)}</div>
                        <div class="micro-quiz-feedback incorrect" style="display: none;">${parseMarkdown(block.feedback_incorreto)}</div>
                    </div>
                `;
            }
            else if (block.tipo === 'quiz') {
                const lessonNumber = parseInt(lesson.id);
                if (lessonNumber % 2 !== 0) return;

                if (inTopicCard) {
                    html += `</div>`;
                    inTopicCard = false;
                }
                html += `
                    <div class="quiz-section">
                        <h3>${block.texto}</h3>
                        <p>Acesse o link abaixo para resolver os exercícios e testar seus conhecimentos sobre a matéria.</p>
                        <a href="${block.link}" target="_blank" class="quiz-btn">Fazer Quiz no Wayground</a>
                    </div>
                `;
            }
        });

        if (inTopicCard) {
            html += `</div>`;
        }

        lessonContent.innerHTML = html;

        diagramsToInit.forEach(comp => {
            const el = lessonContent.querySelector(`[data-componente="${comp}"]`);
            if (el && window.diagramComponents[comp]) {
                const cleanup = window.diagramComponents[comp].init(el);
                if (typeof cleanup === 'function') activeDiagramCleanup = cleanup;
            }
        });
        
        // Setup Micro Quiz Handlers
        const quizOptions = lessonContent.querySelectorAll('.micro-quiz-option');
        quizOptions.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const isCorrect = e.target.dataset.correct === 'true';
                const quizContainer = document.getElementById(e.target.dataset.quiz);
                
                quizContainer.querySelectorAll('.micro-quiz-option').forEach(b => {
                    b.disabled = true;
                    b.style.pointerEvents = 'none';
                    if(b.dataset.correct === 'true') {
                        b.classList.add('correct');
                    }
                });

                if(!isCorrect) {
                    e.target.classList.add('incorrect');
                    quizContainer.querySelector('.micro-quiz-feedback.incorrect').style.display = 'block';
                } else {
                    quizContainer.querySelector('.micro-quiz-feedback.correct').style.display = 'block';
                }
            });
        });

        // Setup TTS
        const ttsBtn = document.getElementById('tts-play-btn');

        if(ttsBtn && window.speechSynthesis) {
            ttsBtn.addEventListener('click', () => {
                if(window.speechSynthesis.speaking) {
                    window.speechSynthesis.cancel();
                    ttsBtn.classList.remove('playing');
                    ttsBtn.innerHTML = '🔊';
                    return;
                }
                
                let lessonText = lesson.titulo + ". ";
                lesson.conteudo.forEach(b => {
                    if(b.texto) lessonText += b.texto + ". ";
                    if(b.itens) lessonText += b.itens.join(". ") + ". ";
                    if(b.colunas) b.colunas.forEach(c => lessonText += c.titulo + ". " + c.texto + ". ");
                });
                
                lessonText = lessonText.replace(/\*\*/g, '');

                const utterance = new SpeechSynthesisUtterance(lessonText);
                utterance.lang = 'pt-BR';
                utterance.rate = 1.25;
                
                utterance.onstart = () => {
                    ttsBtn.classList.add('playing');
                    ttsBtn.innerHTML = '⏸️';
                };
                
                utterance.onend = () => {
                    ttsBtn.classList.remove('playing');
                    ttsBtn.innerHTML = '🔊';
                };
                
                utterance.onerror = () => {
                    ttsBtn.classList.remove('playing');
                    ttsBtn.innerHTML = '🔊';
                };

                window.speechSynthesis.speak(utterance);
            });
        }

        mainContentArea.scrollTop = 0; 
        updateProgress(); 
    }

    // --- READING PROGRESS BAR ---
    mainContentArea.addEventListener('scroll', updateProgress);
    
    function updateProgress() {
        const scrollTop = mainContentArea.scrollTop;
        const scrollHeight = mainContentArea.scrollHeight - mainContentArea.clientHeight;
        const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
        progressBar.style.width = `${progress}%`;
    }

    // --- SEARCH FUNCTIONALITY ---
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        
        if (!query) {
            renderSidebar(currentLessons);
            return;
        }

        const filteredData = currentLessons.filter(lesson => {
            const titleMatch = lesson.titulo.toLowerCase().includes(query);
            const contentMatch = lesson.conteudo.some(block => 
                (block.tipo === 'paragrafo' || block.tipo === 'subtitulo') && 
                block.texto && block.texto.toLowerCase().includes(query)
            );
            return titleMatch || contentMatch;
        });

        renderSidebar(filteredData);
    });
});
