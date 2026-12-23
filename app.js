// URL padrão e handler global imediato para evitar ReferenceError no onerror das imagens
        const DEFAULT_POSTER_URL = 'https://www.magnific.com/br/fotos-vetores-gratis/filmagem-icon';
        window.handlePosterError = function(imgEl) {
            if (!imgEl) return;
            if (!imgEl.dataset.triedFallback && imgEl.src !== DEFAULT_POSTER_URL) {
                imgEl.dataset.triedFallback = 'true';
                imgEl.src = DEFAULT_POSTER_URL;
                return;
            }
            imgEl.classList.add('hidden');
            const fallbackDiv = imgEl.nextElementSibling;
            if (fallbackDiv) {
                fallbackDiv.classList.remove('hidden');
                fallbackDiv.classList.add('flex');
            }
        };

tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        serif: ['Playfair Display', 'serif'],
                    },
                    colors: {
                        oscar: {
                            gold: '#D97706',
                            goldLight: '#FEF3C7',
                            goldDark: '#92400E',
                            bg: '#EEF2F7',
                            surface: '#F8FAFC',
                            ink: '#0F172A',
                            muted: '#475569',
                            border: '#CBD5E1',
                            blueDeep: '#1E3A8A',
                            blueSlate: '#334155',
                            pastelBlue: '#DBEAFE',
                            pastelIndigo: '#E0E7FF',
                            pastelMint: '#D1FAE5',
                            pastelPeach: '#FFEDD5',
                            pastelRose: '#FFE4E6',
                            pastelLavender: '#EDE9FE'
                        }
                    }
                }
            }
        }

/**
         * ============================================================================
         * 1. VARIÁVEL DE AMBIENTE / CONFIGURAÇÃO DEBUG E DADOS PADRÃO
         * ============================================================================
         * Padrão: DEBUG = false. Pode ser sobrescrito via query string (?DEBUG=true)
         * ou variável global window.DEBUG = true.
         */
        const DEBUG = (() => {
            const urlParams = new URLSearchParams(window.location.search);
            const queryDebug = urlParams.get('DEBUG') ?? urlParams.get('debug');
            if (queryDebug !== null) {
                return queryDebug.toLowerCase() !== 'false' && queryDebug !== '0';
            }
            if (typeof window.DEBUG !== 'undefined') {
                return Boolean(window.DEBUG);
            }
            return false;
        })();

        // URL padrão obrigatória caso o filme não possua poster no YAML ou falhe o carregamento (definida no <head>)
        const SAMPLE_YAML_TEXT = `# Arquivo nominees.yaml - Nosso Oscar 2026
# Lista oficial dos 10 filmes selecionados (Janeiro a Dezembro)
edicao: "Nosso Oscar 2026"
categorias:
  - id: "melhor_filme"
    nome: "Melhor Filme"
    descricao: "Ordene os 10 filmes da 10ª posição (Pior Filme) até o 1º lugar (Melhor Filme do Ano)."
    opcoes:
      - id: "return_to_silent_hill"
        titulo: "Return to Silent Hill"
        diretor: "Christophe Gans"
        genre: "Terror • Suspense Psicológico"
        year: 2026
        duration: "105 min"
        country: "França / Sérvia / EUA"
        mes_lancamento: "Janeiro"
        cast: "Jeremy Irvine, Hannah Emily Anderson, Evie Templeton, Robert Strange"
        synopsis: "Ao receber uma misteriosa carta de seu grande amor perdido, James Sunderland retorna à sombria cidade de Silent Hill e enfrenta horrores psicológicos e criaturas perturbadoras."
        poster: "https://i.ebayimg.com/images/g/w54AAeSwyOJpgNEa/s-l1200.jpg"

      - id: "o_agente_secreto"
        titulo: "O Agente Secreto"
        diretor: "Kleber Mendonça Filho"
        genre: "Drama • Suspense Político"
        year: 2026
        duration: "161 min"
        country: "Brasil / França / Alemanha"
        mes_lancamento: "Fevereiro"
        cast: "Wagner Moura, Maria Fernanda Cândido, Gabriel Leone, Alice Carvalho, Udo Kier"
        synopsis: "No Recife de 1977, durante a ditadura militar brasileira, o professor Marcelo assume uma nova identidade para escapar de perseguições políticas enquanto tenta reencontrar seu filho."
        poster: "https://web-booking.lighthousegroup.ie/CDN/Image/Entity/FilmPosterGraphic/HO00002971"

      - id: "project_hail_mary"
        titulo: "Project Hail Mary"
        diretor: "Phil Lord, Christopher Miller"
        genre: "Ficção Científica • Aventura Espacial"
        year: 2026
        duration: "168 min"
        country: "EUA / Reino Unido"
        mes_lancamento: "Março"
        cast: "Ryan Gosling, Sandra Hüller, James Ortiz, Lionel Boyce, Ken Leung"
        synopsis: "O professor de ciências Ryland Grace desperta sem memória em uma nave interestelar a anos-luz da Terra e precisa usar seu conhecimento científico e uma aliança inesperada para salvar o Sol da extinção."
        poster: "./assets/project-hail-mary.jpg"

      - id: "the_super_mario_galaxy_movie"
        titulo: "The Super Mario Galaxy Movie"
        diretor: "Aaron Horvath, Michael Jelenic, Pierre Leduc"
        genre: "Animação • Aventura • Comédia"
        year: 2026
        duration: "102 min"
        country: "EUA / Japão"
        mes_lancamento: "Abril"
        cast: "Chris Pratt, Anya Taylor-Joy, Charlie Day, Jack Black, Benny Safdie, Keegan-Michael Key"
        synopsis: "Com Bowser sob custódia no Reino dos Cogumelos, Mario, Luigi e Peach partem em uma jornada cósmica pelo espaço ao lado de Rosalina para deter os planos intergalácticos de Bowser Jr."
        poster: "./assets/super-mario-galaxy.jpg"

      - id: "mortal_kombat_ii"
        titulo: "Mortal Kombat II"
        diretor: "Simon McQuoid"
        genre: "Ação • Fantasia • Artes Marciais"
        year: 2026
        duration: "118 min"
        country: "EUA / Austrália"
        mes_lancamento: "Maio"
        cast: "Karl Urban, Adeline Rudolph, Lewis Tan, Jessica McNamee, Hiroyuki Sanada, Joe Taslim, Martyn Ford"
        synopsis: "Os campeões do Plano Terreno, agora reforçados pelo astro de ação Johnny Cage, entram no torneio mortal definitivo para impedir que o tirano Shao Kahn conquiste a Terra."
        poster: "https://images.fandango.com/ImageRenderer/820/0/redesign/static/img/default_poster.png/0/images/masterrepository/fandango/241451/mortalkombat2-2.jpg"

      - id: "the_odyssey"
        titulo: "The Odyssey"
        diretor: "Christopher Nolan"
        genre: "Épico • Aventura • Mitologia"
        year: 2026
        duration: "175 min"
        country: "EUA / Reino Unido"
        mes_lancamento: "Agosto"
        cast: "Matt Damon, Tom Holland, Anne Hathaway, Robert Pattinson, Zendaya, Charlize Theron, Lupita Nyong'o"
        synopsis: "Após a Guerra de Troia, Odisseu, rei de Ítaca, enfrenta monstros mitológicos, deuses e tempestades em uma perigosa travessia de dez anos para voltar para sua esposa Penélope e seu filho Telêmaco."
        poster: "https://i.ebayimg.com/images/g/1isAAeSwcuNqJc-k/s-l1200.png"

      - id: "spider_man_brand_new_day"
        titulo: "Spider-Man: Brand New Day"
        diretor: "Destin Daniel Cretton"
        genre: "Ação • Aventura • Super-Herói"
        year: 2026
        duration: "145 min"
        country: "EUA"
        mes_lancamento: "Setembro"
        cast: "Tom Holland, Zendaya, Sadie Sink, Jacob Batalon, Jon Bernthal, Mark Ruffalo"
        synopsis: "Esquecido pelo mundo inteiro após o feitiço do Doutor Estranho, Peter Parker dedica-se integralmente a proteger Nova York enquanto seus poderes evoluem diante de uma nova ameaça telepática."
        poster: "https://i.ebayimg.com/images/g/xQoAAeSwD7RpwhEC/s-l1200.png"

      - id: "resident_evil"
        titulo: "Resident Evil"
        diretor: "Zach Cregger"
        genre: "Terror • Ação • Sobrevivência"
        year: 2026
        duration: "114 min"
        country: "EUA / Alemanha"
        mes_lancamento: "Setembro / Outubro"
        cast: "Austin Abrams, Zach Cherry, Kali Reis, Paul Walter Hauser"
        synopsis: "Durante uma entrega noturna para o Hospital Geral de Raccoon City, um mensageiro médico fica preso em meio a um surto biológico devastador e precisa lutar para sobreviver às criaturas mutantes."
        poster: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Resident_Evil_2026_Poster_Film.webp?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"

      - id: "street_fighter"
        titulo: "Street Fighter"
        diretor: "Kitao Sakurai"
        genre: "Ação • Artes Marciais • Aventura"
        year: 2026
        duration: "119 min"
        country: "EUA / Japão"
        mes_lancamento: "Outubro / Novembro"
        cast: "Andrew Koji, Noah Centineo, Callina Liang, David Dastmalchian, Jason Momoa, Cody Rhodes, Roman Reigns"
        synopsis: "Recrutados por Chun-Li para um torneio mundial de artes marciais, os rivais e irmãos de treino Ryu e Ken precisam superar suas diferenças para deter os planos sombrios do ditador M. Bison."
        poster: "./assets/street-fighter.jpg"

      - id: "jumanji_open_world"
        titulo: "Jumanji: Open World"
        diretor: "Jake Kasdan"
        genre: "Aventura • Comédia • Fantasia • Ação"
        year: 2026
        duration: "121 min"
        country: "EUA"
        mes_lancamento: "Dezembro"
        cast: "Dwayne Johnson, Jack Black, Kevin Hart, Karen Gillan, Alex Wolff, Morgan Turner, Ser'Darius Blain, Madison Iseman, Nick Jonas, Danny DeVito"
        synopsis: "Nossos heróis já escaparam das selvas mutáveis de Jumanji, mas desta vez o jogo sai do console e traz o caos para o mundo real."
        poster: "./assets/jumanji-open-world.jpg"
`;

        // Estado da aplicação
        let ballotData = {
            edicao: "Nosso Oscar 2026",
            categorias: []
        };

        // Mapa de rankings: { [categoryId]: [movieObjOrNull, movieObjOrNull, ...] }
        let rankings = {};

        // Controle do item atualmente sendo arrastado
        let draggedState = null;

        // Estado do modal de detalhes aberto atualmente
        let activeModalMovie = null;

        // Chave de armazenamento no navegador para os hashes recebidos
        const STORAGE_HASHES_KEY = 'nosso_oscar_2026_hashes_v1';

        // Estado da apuração e revelação gradual
        let currentPage = 'voting';
        let computedResultsByCategory = {}; // { [catId]: Array<StandingItem> }
        let revealProgressByCategory = {};  // { [catId]: { revealedFromBottomCount: number, podiumStep: 0|1|2 } }
        let pendingTiebreakerContext = null;

        /**
         * ============================================================================
         * 2. INICIALIZAÇÃO E CARREGAMENTO DO YAML
         * ============================================================================
         */
        window.addEventListener('DOMContentLoaded', async () => {
            applyDebugVisibility();
            setupGlobalKeyboardShortcuts();
            await loadNomineesYaml();
            renderStoredHashesList();
        });

        function setupGlobalKeyboardShortcuts() {
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    closeMovieDetailsModal();
                    toggleDecoderModal(false);
                    closeTiebreakerModal();
                    return;
                }

                // Aciona a próxima revelação ao pressionar Enter na página de resultados
                if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
                    const activeTag = document.activeElement?.tagName?.toLowerCase();
                    const isTyping = activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select' || document.activeElement?.isContentEditable;
                    const anyModalOpen = !document.getElementById('movie-details-modal')?.classList.contains('hidden')
                        || !document.getElementById('decoder-modal')?.classList.contains('hidden')
                        || !document.getElementById('tiebreaker-modal')?.classList.contains('hidden');

                    if (!isTyping && !anyModalOpen && currentPage === 'results') {
                        const wrapper = document.getElementById('results-reveal-wrapper');
                        if (wrapper && !wrapper.classList.contains('hidden')) {
                            const targetCat = ballotData.categorias.find(cat => {
                                const state = revealProgressByCategory[cat.id];
                                return state && state.podiumStep < 2;
                            });
                            if (targetCat) {
                                e.preventDefault();
                                advanceCategoryReveal(targetCat.id, true);
                            }
                        }
                    }
                }
            });
        }

        function applyDebugVisibility() {
            const debugToolbar = document.getElementById('debug-toolbar');
            if (!debugToolbar) return;

            if (DEBUG) {
                debugToolbar.classList.remove('hidden');
            } else {
                debugToolbar.classList.add('hidden');
                const corsNotice = document.getElementById('cors-notice');
                if (corsNotice) corsNotice.classList.add('hidden');
            }
        }

        async function loadNomineesYaml() {
            const statusBadge = document.getElementById('yaml-status-badge');
            try {
                const response = await fetch('./nominees.yaml', { cache: 'no-store' });
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                const yamlText = await response.text();
                parseAndInitializeYaml(yamlText, 'nominees.yaml');

                if (statusBadge) {
                    statusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span> nominees.yaml carregado`;
                }
            } catch (err) {
                parseAndInitializeYaml(SAMPLE_YAML_TEXT, 'dados padrão (2026)');
                if (statusBadge) {
                    statusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-400"></span> Modo Padrão (10 filmes)`;
                }
                if (DEBUG) {
                    const corsNotice = document.getElementById('cors-notice');
                    if (corsNotice) corsNotice.classList.remove('hidden');
                }
            }
        }

        function handleYamlFileUpload(event) {
            const file = event.target.files?.[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    parseAndInitializeYaml(String(e.target.result || ''), file.name);
                    const statusBadge = document.getElementById('yaml-status-badge');
                    if (statusBadge) {
                        statusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span> ${escapeHtml(file.name)}`;
                    }
                    const corsNotice = document.getElementById('cors-notice');
                    if (corsNotice) corsNotice.classList.add('hidden');
                } catch (err) {
                    showValidationBanner(`Erro ao interpretar o arquivo YAML: ${err.message}`);
                }
            };
            reader.readAsText(file);
        }

        function downloadSampleYaml() {
            const blob = new Blob([SAMPLE_YAML_TEXT], { type: 'text/yaml;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'nominees.yaml';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        function normalizeMovieItem(raw, idx) {
            if (typeof raw === 'string') {
                return {
                    id: slugify(raw) || `filme_${idx + 1}`,
                    titulo: raw,
                    diretor: '',
                    poster: DEFAULT_POSTER_URL
                };
            }
            const titulo = raw.titulo || raw.title || raw.nome || raw.name || `Filme #${idx + 1}`;
            return {
                ...raw,
                id: String(raw.id || slugify(titulo) || `filme_${idx + 1}`),
                titulo,
                diretor: raw.diretor || raw.director || '',
                poster: raw.poster || raw.imagem || raw.image || DEFAULT_POSTER_URL
            };
        }

        function slugify(text) {
            return String(text || '')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '_')
                .replace(/^_+|_+$/g, '');
        }

        function parseAndInitializeYaml(yamlText, sourceLabel) {
            const parsed = jsyaml.load(yamlText);
            if (!parsed) {
                throw new Error('YAML vazio ou inválido.');
            }

            let categorias = [];
            if (Array.isArray(parsed)) {
                categorias = [{
                    id: 'melhor_filme',
                    nome: 'Melhor Filme',
                    descricao: 'Ordene os filmes da última posição (Pior Filme) até o 1º lugar (Melhor Filme).',
                    opcoes: parsed.map(normalizeMovieItem)
                }];
            } else if (Array.isArray(parsed.categorias)) {
                categorias = parsed.categorias.map((cat, idx) => ({
                    id: String(cat.id || slugify(cat.nome || cat.name || `cat_${idx + 1}`)),
                    nome: cat.nome || cat.name || `Categoria ${idx + 1}`,
                    descricao: cat.descricao || cat.description || '',
                    opcoes: (cat.opcoes || cat.options || cat.filmes || cat.movies || []).map(normalizeMovieItem)
                }));
            } else if (Array.isArray(parsed.opcoes) || Array.isArray(parsed.filmes)) {
                const rawList = parsed.opcoes || parsed.filmes;
                categorias = [{
                    id: 'melhor_filme',
                    nome: parsed.categoria || 'Melhor Filme',
                    descricao: parsed.descricao || 'Ordene os filmes da última posição (Pior Filme) até o 1º lugar (Melhor Filme).',
                    opcoes: rawList.map(normalizeMovieItem)
                }];
            } else {
                throw new Error('Estrutura YAML não reconhecida. Use "categorias" ou "opcoes".');
            }

            ballotData = {
                edicao: parsed.edicao || 'Nosso Oscar 2026',
                categorias
            };

            rankings = {};
            categorias.forEach(cat => {
                rankings[cat.id] = new Array(cat.opcoes.length).fill(null);
            });

            renderVotingSections();
            updateOverallProgress();
        }

        /**
         * ============================================================================
         * 3. RENDERIZAÇÃO DA CÉDULA DE VOTAÇÃO E DRAG-AND-DROP
         * ============================================================================
         */
        function renderVotingSections() {
            const container = document.getElementById('voting-sections-container');
            if (!container) return;
            container.innerHTML = '';

            ballotData.categorias.forEach(cat => {
                const rankedList = rankings[cat.id] || [];
                const rankedIds = new Set(rankedList.filter(Boolean).map(m => m.id));
                const availableMovies = cat.opcoes.filter(m => !rankedIds.has(m.id));
                const total = cat.opcoes.length;
                const filledCount = rankedList.filter(Boolean).length;

                const section = document.createElement('section');
                section.className = 'bg-slate-50/95 border border-blue-200 rounded-3xl p-6 sm:p-8 shadow-md';

                section.innerHTML = `
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-slate-200">
                        <div>
                            <span class="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-blue-100 text-blue-900 border border-blue-200">
                                Categoria • ${total} Indicados
                            </span>
                            <h2 class="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-2">${escapeHtml(cat.nome)}</h2>
                            ${cat.descricao ? `<p class="text-sm text-slate-600 mt-1">${escapeHtml(cat.descricao)}</p>` : ''}
                        </div>
                        <div class="self-start sm:self-center px-3.5 py-1.5 rounded-full text-xs font-bold ${filledCount === total ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-sky-100 text-blue-900 border border-sky-200'}">
                            ${filledCount} / ${total} ordenados
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <!-- Coluna Esquerda: Indicados Disponíveis -->
                        <div class="lg:col-span-5 space-y-3">
                            <div class="flex items-center justify-between">
                                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-700">
                                    Indicados Disponíveis (${availableMovies.length})
                                </h3>
                                <span class="text-[11px] text-slate-500">Clique no pôster para detalhes</span>
                            </div>

                            <div
                                class="drop-zone min-h-[220px] rounded-2xl border-2 border-dashed border-slate-300 bg-sky-50/60 p-3 space-y-2.5"
                                ondragover="handleDragOver(event)"
                                ondragleave="handleDragLeave(event)"
                                ondrop="handleDropToPool(event, '${cat.id}')"
                            >
                                ${availableMovies.length === 0 ? `
                                    <div class="py-12 text-center text-xs text-emerald-800 font-medium">
                                        ✨ Todos os filmes desta categoria foram posicionados!
                                    </div>
                                ` : availableMovies.map(movie => renderPoolMovieCard(cat.id, movie)).join('')}
                            </div>
                        </div>

                        <!-- Coluna Direita: primeiro o Pior Filme, terminando no Melhor Filme -->
                        <div class="lg:col-span-7 space-y-3">
                            <div class="flex items-center justify-between">
                                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-700">
                                    Seu Ranking (${total}º Pior Filme → 1º Melhor)
                                </h3>
                                <span class="text-[11px] text-slate-500">Arraste ou use + / ↑ ↓</span>
                            </div>

                            <div class="space-y-2.5">
                                ${rankedList.map((movie, slotIdx) => ({ movie, slotIdx })).reverse().map(({ movie, slotIdx }) => renderRankSlot(cat.id, slotIdx, total, movie)).join('')}
                            </div>
                        </div>
                    </div>
                `;

                container.appendChild(section);
            });
        }

        function renderPosterThumbnail(categoryId, movie, sizeClass = 'w-11 h-16') {
            const posterUrl = movie.poster || DEFAULT_POSTER_URL;
            return `
                <button
                    type="button"
                    onclick="openMovieDetailsModal(event, '${categoryId}', '${movie.id}')"
                    title="Ver pôster e detalhes de ${escapeHtml(movie.titulo)}"
                    class="${sizeClass} rounded-xl overflow-hidden bg-slate-200 border border-slate-300 shrink-0 relative group/poster cursor-zoom-in shadow-2xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <img
                        src="${escapeHtml(posterUrl)}"
                        alt="${escapeHtml(movie.titulo)}"
                        onerror="handlePosterError(this)"
                        class="w-full h-full object-cover group-hover/poster:scale-105 transition-transform duration-200"
                    />
                    <div class="hidden w-full h-full items-center justify-center bg-gradient-to-br from-slate-800 to-blue-950 text-sky-200">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                        </svg>
                    </div>
                </button>
            `;
        }

        function renderPoolMovieCard(categoryId, movie) {
            return `
                <div
                    draggable="true"
                    ondragstart="handleDragStart(event, '${categoryId}', '${movie.id}', null)"
                    ondragend="handleDragEnd(event)"
                    class="draggable-card bg-white hover:bg-blue-50/70 border border-slate-300 hover:border-blue-400 rounded-2xl p-3 flex items-center justify-between gap-3 shadow-2xs cursor-grab active:cursor-grabbing"
                >
                    <div class="flex items-center gap-3 min-w-0">
                        ${renderPosterThumbnail(categoryId, movie, 'w-11 h-16')}
                        <div class="min-w-0">
                            <h4 class="font-bold text-sm text-slate-900 truncate">${escapeHtml(movie.titulo)}</h4>
                            ${movie.diretor ? `<p class="text-xs text-slate-600 truncate">${escapeHtml(movie.diretor)}</p>` : ''}
                            ${movie.genre ? `<span class="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 truncate max-w-full">${escapeHtml(movie.genre)}</span>` : ''}
                        </div>
                    </div>

                    <button
                        type="button"
                        onclick="quickAssignNextSlot('${categoryId}', '${movie.id}')"
                        title="Adicionar à próxima vaga, começando pelo pior filme"
                        class="w-8 h-8 rounded-xl bg-blue-100 hover:bg-blue-700 text-blue-900 hover:text-white font-bold text-base flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                        +
                    </button>
                </div>
            `;
        }

        function getRankSlotTheme(slotIdx, totalCount) {
            const rank = slotIdx + 1;
            const isLast = rank === totalCount && totalCount > 1;

            if (rank === 1) {
                return {
                    wrapper: 'border-2 border-amber-400 bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-50/90 shadow-md',
                    badge: 'bg-amber-500 text-white border-amber-600 font-bold',
                    numberBg: 'bg-amber-500 text-white',
                    label: '🏆 1º LUGAR • MELHOR FILME'
                };
            }
            if (rank === 2) {
                return {
                    wrapper: 'border-2 border-sky-300 bg-gradient-to-r from-sky-100/90 via-slate-50 to-blue-50/80 shadow-xs',
                    badge: 'bg-slate-600 text-white border-slate-700 font-semibold',
                    numberBg: 'bg-slate-600 text-white',
                    label: '🥈 2º LUGAR'
                };
            }
            if (rank === 3) {
                return {
                    wrapper: 'border-2 border-orange-300 bg-gradient-to-r from-orange-100/80 via-amber-50/70 to-white shadow-xs',
                    badge: 'bg-amber-800 text-white border-amber-900 font-semibold',
                    numberBg: 'bg-amber-800 text-white',
                    label: '🥉 3º LUGAR'
                };
            }
            if (isLast) {
                return {
                    wrapper: 'border-2 border-rose-300 bg-gradient-to-r from-rose-100/90 via-pink-50/80 to-white shadow-xs',
                    badge: 'bg-rose-600 text-white border-rose-700 font-bold',
                    numberBg: 'bg-rose-600 text-white',
                    label: `🍅 ${rank}º LUGAR • PIOR FILME DO ANO`
                };
            }
            return {
                wrapper: 'border border-slate-300 bg-white/95',
                badge: 'bg-slate-200 text-slate-800 border-slate-300 font-semibold',
                numberBg: 'bg-blue-900 text-white',
                label: `${rank}º Lugar`
            };
        }

        function renderRankSlot(categoryId, slotIdx, totalCount, movie) {
            const theme = getRankSlotTheme(slotIdx, totalCount);

            if (!movie) {
                return `
                    <div
                        class="drop-zone rounded-2xl p-3.5 border-dashed ${theme.wrapper} flex items-center justify-between gap-3 transition-all"
                        ondragover="handleDragOver(event)"
                        ondragleave="handleDragLeave(event)"
                        ondrop="handleDropToSlot(event, '${categoryId}', ${slotIdx})"
                    >
                        <div class="flex items-center gap-3">
                            <span class="w-8 h-8 rounded-xl ${theme.numberBg} font-bold text-xs flex items-center justify-center shrink-0">
                                ${slotIdx + 1}º
                            </span>
                            <div>
                                <span class="inline-block text-[10px] px-2.5 py-0.5 rounded-full border ${theme.badge}">
                                    ${theme.label}
                                </span>
                                <p class="text-xs text-slate-500 mt-1">Arraste um filme para esta posição</p>
                            </div>
                        </div>
                    </div>
                `;
            }

            return `
                <div
                    draggable="true"
                    ondragstart="handleDragStart(event, '${categoryId}', '${movie.id}', ${slotIdx})"
                    ondragend="handleDragEnd(event)"
                    ondragover="handleDragOver(event)"
                    ondragleave="handleDragLeave(event)"
                    ondrop="handleDropToSlot(event, '${categoryId}', ${slotIdx})"
                    class="draggable-card drop-zone rounded-2xl p-3 ${theme.wrapper} flex items-center justify-between gap-3 cursor-grab active:cursor-grabbing"
                >
                    <div class="flex items-center gap-3 min-w-0">
                        <span class="w-8 h-8 rounded-xl ${theme.numberBg} font-bold text-xs flex items-center justify-center shrink-0">
                            ${slotIdx + 1}º
                        </span>

                        ${renderPosterThumbnail(categoryId, movie, 'w-11 h-16')}

                        <div class="min-w-0">
                            <span class="inline-block text-[10px] px-2.5 py-0.5 rounded-full border mb-1 ${theme.badge}">
                                ${theme.label}
                            </span>
                            <h4 class="font-bold text-sm text-slate-900 truncate">${escapeHtml(movie.titulo)}</h4>
                            ${movie.diretor ? `<p class="text-xs text-slate-600 truncate">${escapeHtml(movie.diretor)}</p>` : ''}
                        </div>
                    </div>

                    <div class="flex items-center gap-1 shrink-0">
                        <button
                            type="button"
                            onclick="moveSlotItem('${categoryId}', ${slotIdx}, -1)"
                            ${slotIdx === 0 ? 'disabled' : ''}
                            title="Mover para melhor posição"
                            class="p-1.5 rounded-lg bg-white/90 hover:bg-blue-100 text-slate-700 border border-slate-300 disabled:opacity-30 cursor-pointer"
                        >
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <button
                            type="button"
                            onclick="moveSlotItem('${categoryId}', ${slotIdx}, 1)"
                            ${slotIdx === totalCount - 1 ? 'disabled' : ''}
                            title="Mover para pior posição"
                            class="p-1.5 rounded-lg bg-white/90 hover:bg-blue-100 text-slate-700 border border-slate-300 disabled:opacity-30 cursor-pointer"
                        >
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/></svg>
                        </button>
                        <button
                            type="button"
                            onclick="removeFromSlot('${categoryId}', ${slotIdx})"
                            title="Remover da posição"
                            class="p-1.5 rounded-lg bg-white/90 hover:bg-rose-100 text-rose-700 border border-slate-300 cursor-pointer"
                        >
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                    </div>
                </div>
            `;
        }

        /**
         * ============================================================================
         * 4. HANDLERS DE DRAG AND DROP E MOVIMENTAÇÃO RÁPIDA
         * ============================================================================
         */
        function handleDragStart(event, categoryId, movieId, sourceSlotIndex) {
            draggedState = { categoryId, movieId, sourceSlotIndex };
            event.dataTransfer.effectAllowed = 'move';
            event.dataTransfer.setData('text/plain', JSON.stringify(draggedState));
            event.currentTarget.classList.add('dragging');
        }

        function handleDragEnd(event) {
            event.currentTarget.classList.remove('dragging');
            document.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
        }

        function handleDragOver(event) {
            event.preventDefault();
            event.dataTransfer.dropEffect = 'move';
            event.currentTarget.classList.add('drag-over');
        }

        function handleDragLeave(event) {
            event.currentTarget.classList.remove('drag-over');
        }

        function handleDropToSlot(event, targetCategoryId, targetSlotIndex) {
            event.preventDefault();
            event.currentTarget.classList.remove('drag-over');

            if (!draggedState || draggedState.categoryId !== targetCategoryId) return;

            const cat = ballotData.categorias.find(c => c.id === targetCategoryId);
            if (!cat) return;

            const movie = cat.opcoes.find(m => m.id === draggedState.movieId);
            if (!movie) return;

            const list = rankings[targetCategoryId];
            const existingTargetMovie = list[targetSlotIndex];

            if (draggedState.sourceSlotIndex !== null && draggedState.sourceSlotIndex !== undefined) {
                list[draggedState.sourceSlotIndex] = existingTargetMovie || null;
                list[targetSlotIndex] = movie;
            } else {
                list[targetSlotIndex] = movie;
            }

            draggedState = null;
            hideValidationBanner();
            renderVotingSections();
            updateOverallProgress();
        }

        function handleDropToPool(event, targetCategoryId) {
            event.preventDefault();
            event.currentTarget.classList.remove('drag-over');

            if (!draggedState || draggedState.categoryId !== targetCategoryId) return;
            if (draggedState.sourceSlotIndex !== null && draggedState.sourceSlotIndex !== undefined) {
                rankings[targetCategoryId][draggedState.sourceSlotIndex] = null;
                draggedState = null;
                renderVotingSections();
                updateOverallProgress();
            }
        }

        function quickAssignNextSlot(categoryId, movieId) {
            const cat = ballotData.categorias.find(c => c.id === categoryId);
            if (!cat) return;
            const movie = cat.opcoes.find(m => m.id === movieId);
            if (!movie) return;

            const list = rankings[categoryId];
            let emptyIdx = -1;
            for (let i = list.length - 1; i >= 0; i--) {
                if (list[i] === null) {
                    emptyIdx = i;
                    break;
                }
            }
            if (emptyIdx === -1) return;

            list[emptyIdx] = movie;
            hideValidationBanner();
            renderVotingSections();
            updateOverallProgress();
        }

        function moveSlotItem(categoryId, slotIdx, direction) {
            const list = rankings[categoryId];
            const targetIdx = slotIdx + direction;
            if (!list || targetIdx < 0 || targetIdx >= list.length) return;

            const temp = list[targetIdx];
            list[targetIdx] = list[slotIdx];
            list[slotIdx] = temp;

            renderVotingSections();
            updateOverallProgress();
        }

        function removeFromSlot(categoryId, slotIdx) {
            if (!rankings[categoryId]) return;
            rankings[categoryId][slotIdx] = null;
            renderVotingSections();
            updateOverallProgress();
        }

        function resetAllVotes() {
            ballotData.categorias.forEach(cat => {
                rankings[cat.id] = new Array(cat.opcoes.length).fill(null);
            });
            document.getElementById('hash-result-card').classList.add('hidden');
            hideValidationBanner();
            renderVotingSections();
            updateOverallProgress();
        }

        function updateOverallProgress() {
            let totalSlots = 0;
            let filledSlots = 0;

            ballotData.categorias.forEach(cat => {
                const list = rankings[cat.id] || [];
                totalSlots += list.length;
                filledSlots += list.filter(Boolean).length;
            });

            const pct = totalSlots > 0 ? Math.round((filledSlots / totalSlots) * 100) : 0;
            const progressBar = document.getElementById('progress-bar');
            const progressText = document.getElementById('progress-text');
            const stickyPill = document.getElementById('sticky-progress-pill');

            if (progressBar) progressBar.style.width = `${pct}%`;
            if (progressText) progressText.textContent = `${filledSlots} de ${totalSlots} posicionados`;
            if (stickyPill) stickyPill.textContent = `${filledSlots}/${totalSlots}`;
        }

        function showValidationBanner(message) {
            const banner = document.getElementById('validation-banner');
            if (!banner) return;
            banner.textContent = message;
            banner.classList.remove('hidden');
        }

        function hideValidationBanner() {
            const banner = document.getElementById('validation-banner');
            if (banner) banner.classList.add('hidden');
        }

        /**
         * ============================================================================
         * 5. MODAL DE DETALHES DO FILME (AO CLICAR NO PÔSTER)
         * ============================================================================
         */
        function openMovieDetailsModal(event, categoryId, movieId) {
            if (event) event.stopPropagation();

            const cat = ballotData.categorias.find(c => c.id === categoryId);
            if (!cat) return;
            const movie = cat.opcoes.find(m => m.id === movieId);
            if (!movie) return;

            const isResultsContext = currentPage === 'results';
            const resultEntry = isResultsContext
                ? (computedResultsByCategory[categoryId] || []).find(entry => entry.movie.id === movie.id)
                : null;
            const resultRank = resultEntry
                ? (computedResultsByCategory[categoryId] || []).findIndex(entry => entry.movie.id === movie.id) + 1
                : null;

            activeModalMovie = { categoryId, movie, isResultsContext };

            const rankedList = rankings[categoryId] || [];
            const currentSlotIdx = rankedList.findIndex(m => m && m.id === movie.id);

            document.getElementById('modal-category-badge').textContent = cat.nome;
            document.getElementById('modal-rank-badge').textContent = isResultsContext
                ? (resultRank ? `${resultRank}º Lugar no Resultado` : 'Fora do resultado')
                : (currentSlotIdx >= 0 ? `Posicionado em ${currentSlotIdx + 1}º Lugar` : 'Ainda não posicionado');

            const posterImg = document.getElementById('modal-movie-poster');
            const fallbackDiv = document.getElementById('modal-poster-fallback');
            posterImg.classList.remove('hidden');
            delete posterImg.dataset.triedFallback;
            if (fallbackDiv) {
                fallbackDiv.classList.add('hidden');
                fallbackDiv.classList.remove('flex');
            }
            posterImg.src = movie.poster || DEFAULT_POSTER_URL;
            posterImg.alt = movie.titulo;

            document.getElementById('modal-movie-title').textContent = movie.titulo;
            document.getElementById('modal-movie-director').textContent =
                movie.diretor ? `Direção: ${movie.diretor}` : 'Direção não informada';

            const badgesEl = document.getElementById('modal-movie-badges');
            const badgeFields = [
                movie.year ? `📅 ${movie.year}` : null,
                movie.duration ? `⏱️ ${movie.duration}` : null,
                movie.country ? `🌍 ${movie.country}` : null,
                movie.genre ? `🎬 ${movie.genre}` : null
            ].filter(Boolean);

            badgesEl.innerHTML = badgeFields.map(b => `
                <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-900 border border-indigo-200">
                    ${escapeHtml(b)}
                </span>
            `).join('');

            document.getElementById('modal-movie-synopsis').textContent =
                movie.synopsis || movie.sinopse || 'Sinopse não disponível no arquivo nominees.yaml.';

            const castBox = document.getElementById('modal-movie-cast-box');
            const castText = movie.cast || movie.elenco;
            if (castText) {
                castBox.classList.remove('hidden');
                document.getElementById('modal-movie-cast').textContent = castText;
            } else {
                castBox.classList.add('hidden');
            }

            const extraContainer = document.getElementById('modal-movie-extra');
            const reservedKeys = new Set(['id', 'titulo', 'title', 'nome', 'name', 'diretor', 'director', 'poster', 'imagem', 'image', 'year', 'duration', 'country', 'genre', 'synopsis', 'sinopse', 'cast', 'elenco']);
            const extraEntries = Object.entries(movie).filter(([k, v]) => !reservedKeys.has(k) && v !== null && v !== undefined && v !== '');

            if (isResultsContext && resultEntry) {
                const sortedScores = [...resultEntry.scores].sort((a, b) => b - a);
                extraEntries.unshift(
                    ['posição no resultado', `${resultRank}º lugar`],
                    ['pontuação total', `${resultEntry.totalScore} pts`],
                    ['notas recebidas', `[${sortedScores.join(', ')}]`]
                );
            }

            if (extraEntries.length > 0) {
                extraContainer.classList.remove('hidden');
                extraContainer.innerHTML = extraEntries.map(([k, v]) => `
                    <div class="bg-white/80 border border-slate-200 rounded-xl p-2.5">
                        <span class="block text-[10px] font-bold uppercase tracking-wider text-slate-500">${escapeHtml(k.replace(/_/g, ' '))}</span>
                        <span class="text-slate-800 font-medium">${escapeHtml(String(v))}</span>
                    </div>
                `).join('');
            } else {
                extraContainer.classList.add('hidden');
            }

            const quickBtn = document.getElementById('modal-quick-rank-btn');
            if (isResultsContext) {
                quickBtn.classList.add('hidden');
            } else if (currentSlotIdx >= 0) {
                quickBtn.classList.remove('hidden');
                quickBtn.textContent = `Remover do ${currentSlotIdx + 1}º Lugar`;
                quickBtn.className = 'px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold transition-colors cursor-pointer';
            } else {
                quickBtn.classList.remove('hidden');
                quickBtn.textContent = 'Adicionar à Próxima Posição';
                quickBtn.className = 'px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold transition-colors cursor-pointer';
            }

            document.getElementById('movie-details-modal').classList.remove('hidden');
        }

        function closeMovieDetailsModal() {
            const modal = document.getElementById('movie-details-modal');
            if (modal) modal.classList.add('hidden');
            activeModalMovie = null;
        }

        function handleMovieModalBackdropClick(event) {
            if (event.target.id === 'movie-details-modal') {
                closeMovieDetailsModal();
            }
        }

        function toggleMovieRankFromModal() {
            if (!activeModalMovie) return;
            const { categoryId, movie, isResultsContext } = activeModalMovie;
            if (isResultsContext) return;
            const list = rankings[categoryId] || [];
            const idx = list.findIndex(m => m && m.id === movie.id);

            if (idx >= 0) {
                removeFromSlot(categoryId, idx);
            } else {
                quickAssignNextSlot(categoryId, movie.id);
            }
            closeMovieDetailsModal();
        }

        /**
         * ============================================================================
         * 6. GERAÇÃO E DECODIFICAÇÃO DO CÓDIGO HASH (OS26.<PAYLOAD>.<CHECKSUM>)
         * ============================================================================
         */
        function toBase64Url(str) {
            const bytes = new TextEncoder().encode(str);
            let binary = '';
            for (let i = 0; i < bytes.length; i++) {
                binary += String.fromCharCode(bytes[i]);
            }
            return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        }

        function fromBase64Url(b64url) {
            let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
            while (b64.length % 4) b64 += '=';
            const binary = atob(b64);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) {
                bytes[i] = binary.charCodeAt(i);
            }
            return new TextDecoder().decode(bytes);
        }

        function computeChecksum(str) {
            let h1 = 0x811c9dc5;
            let h2 = 0x01000193;
            for (let i = 0; i < str.length; i++) {
                const ch = str.charCodeAt(i);
                h1 ^= ch;
                h1 = Math.imul(h1, 0x01000193);
                h2 ^= (ch + i);
                h2 = Math.imul(h2, 0x85ebca6b);
            }
            return ((h1 >>> 0).toString(36) + (h2 >>> 0).toString(36)).toUpperCase();
        }

        function generateVoteHash() {
            hideValidationBanner();

            for (const cat of ballotData.categorias) {
                const list = rankings[cat.id] || [];
                const missingCount = list.filter(item => item === null).length;
                if (missingCount > 0) {
                    showValidationBanner(`Faltam ${missingCount} posição(ões) na categoria "${cat.nome}". Preencha todas as posições da ${list.length}ª (Pior) até a 1ª (Melhor) antes de gerar o código hash.`);
                    return;
                }
            }

            const rankingPayload = {};
            ballotData.categorias.forEach(cat => {
                rankingPayload[cat.id] = rankings[cat.id].map(m => m.id);
            });

            const payloadObj = {
                v: 1,
                e: 'OSCAR2026',
                t: Math.floor(Date.now() / 1000),
                n: Math.random().toString(36).substring(2, 7).toUpperCase(),
                r: rankingPayload
            };

            const encoded = toBase64Url(JSON.stringify(payloadObj));
            const signature = computeChecksum(encoded);
            const finalHash = `OS26.${encoded}.${signature}`;

            const outputEl = document.getElementById('hash-output');
            const resultCard = document.getElementById('hash-result-card');
            const timestampEl = document.getElementById('hash-timestamp');

            outputEl.value = finalHash;
            timestampEl.textContent = `Gerado em ${new Date().toLocaleTimeString('pt-BR')}`;
            resultCard.classList.remove('hidden');
            resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        function copyHashToClipboard() {
            const outputEl = document.getElementById('hash-output');
            const labelEl = document.getElementById('copy-btn-label');
            if (!outputEl || !outputEl.value) return;

            outputEl.select();
            outputEl.setSelectionRange(0, 99999);
            try {
                document.execCommand('copy');
                if (labelEl) {
                    labelEl.textContent = 'Copiado!';
                    setTimeout(() => { labelEl.textContent = 'Copiar Código'; }, 2000);
                }
            } catch (err) {
                showValidationBanner('Não foi possível copiar automaticamente. Selecione o texto e pressione Ctrl+C.');
            }
        }

        function toggleDecoderModal(show) {
            const modal = document.getElementById('decoder-modal');
            if (!modal) return;
            if (show) {
                modal.classList.remove('hidden');
            } else {
                modal.classList.add('hidden');
            }
        }

        function fillDecoderWithCurrentHash() {
            const current = document.getElementById('hash-output').value.trim();
            if (current) {
                document.getElementById('decoder-input').value = current;
            }
        }

        function runDecoderPreview() {
            const raw = document.getElementById('decoder-input').value.trim();
            const outContainer = document.getElementById('decoder-output-container');
            const outPre = document.getElementById('decoder-output');

            try {
                const { payload } = validateAndDecodeHash(raw);
                const pointsPreview = {};
                Object.entries(payload.r).forEach(([catId, ids]) => {
                    const total = ids.length;
                    pointsPreview[catId] = ids.map((id, idx) => ({
                        posicao: idx + 1,
                        id,
                        pontos: total - idx
                    }));
                });

                outPre.textContent = JSON.stringify({
                    status: 'VALIDO',
                    payload,
                    pontuacao_calculada: pointsPreview
                }, null, 2);
                outContainer.classList.remove('hidden');
            } catch (err) {
                outPre.textContent = JSON.stringify({
                    status: 'INVALIDO',
                    erro: err.message
                }, null, 2);
                outContainer.classList.remove('hidden');
            }
        }

        /**
         * ============================================================================
         * 7. UTILITÁRIOS GERAIS
         * ============================================================================
         */
        function escapeHtml(str) {
            if (str === null || str === undefined) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function validateAndDecodeHash(rawHash) {
            const trimmed = String(rawHash || '').trim();
            const parts = trimmed.split('.');
            if (parts.length !== 3 || parts[0] !== 'OS26') {
                throw new Error('Formato inválido. O código deve começar com "OS26." e conter 3 partes.');
            }
            const [, encoded, signature] = parts;
            const expectedSig = computeChecksum(encoded);
            if (signature.toUpperCase() !== expectedSig.toUpperCase()) {
                throw new Error('Assinatura inválida: o código hash foi alterado ou está corrompido.');
            }
            let payload;
            try {
                payload = JSON.parse(fromBase64Url(encoded));
            } catch (e) {
                throw new Error('Não foi possível decodificar o conteúdo Base64 do código.');
            }
            if (!payload || typeof payload.r !== 'object' || Array.isArray(payload.r)) {
                throw new Error('Estrutura interna de votos ausente no código.');
            }
            return { raw: trimmed, payload };
        }

        /**
         * ============================================================================
         * 8. NAVEGAÇÃO ENTRE PÁGINAS (VOTAÇÃO E RESULTADOS)
         * ============================================================================
         */
        function switchPage(pageName) {
            currentPage = pageName;
            const votingPage = document.getElementById('page-voting');
            const resultsPage = document.getElementById('page-results');
            const navVotingBtn = document.getElementById('nav-voting-btn');
            const navResultsBtn = document.getElementById('nav-results-btn');
            const votingProgressBox = document.getElementById('voting-progress-box');
            const resultsSummaryBox = document.getElementById('results-summary-box');
            const modeLabel = document.getElementById('header-mode-label');
            const subtitleEl = document.getElementById('header-subtitle');

            if (pageName === 'results') {
                votingPage.classList.add('hidden');
                resultsPage.classList.remove('hidden');

                navResultsBtn.className = 'px-3 py-1 rounded-full font-semibold transition-all cursor-pointer bg-blue-600 text-white shadow-2xs flex items-center gap-1.5';
                navVotingBtn.className = 'px-3 py-1 rounded-full font-semibold transition-all cursor-pointer text-blue-200 hover:text-white';

                votingProgressBox.classList.add('hidden');
                resultsSummaryBox.classList.remove('hidden');
                if (modeLabel) modeLabel.textContent = 'Apuração & Pódio Oficial';
                if (subtitleEl) {
                    subtitleEl.innerHTML = 'A Academia falou! Insira os códigos hash dos votantes, calcule a pontuação oficial e acompanhe a revelação do <strong class="font-semibold text-rose-300">Pior Filme do Ano</strong> até o <strong class="font-semibold text-amber-300">Grande Vencedor</strong>.';
                }
                renderStoredHashesList();
            } else {
                resultsPage.classList.add('hidden');
                votingPage.classList.remove('hidden');

                navVotingBtn.className = 'px-3 py-1 rounded-full font-semibold transition-all cursor-pointer bg-blue-600 text-white shadow-2xs';
                navResultsBtn.className = 'px-3 py-1 rounded-full font-semibold transition-all cursor-pointer text-blue-200 hover:text-white flex items-center gap-1.5';

                resultsSummaryBox.classList.add('hidden');
                votingProgressBox.classList.remove('hidden');
                if (modeLabel) modeLabel.textContent = 'Votação Preferencial';
                if (subtitleEl) {
                    subtitleEl.innerHTML = 'Qual será o melhor filme de 2026? A academia irá decidir! Ordene os indicados de cada categoria da <strong class="font-semibold text-rose-300">última posição (Pior Filme)</strong> até o <strong class="font-semibold text-amber-300">1º lugar (Melhor Filme)</strong>. Arraste os cartões para as posições abaixo e gere seu código hash único ao finalizar.';
                }
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        /**
         * ============================================================================
         * 9. ARMAZENAMENTO DE HASHES
         * ============================================================================
         */
        function getStoredHashes() {
            try {
                const raw = localStorage.getItem(STORAGE_HASHES_KEY);
                const parsed = raw ? JSON.parse(raw) : [];
                return Array.isArray(parsed) ? parsed : [];
            } catch (e) {
                return [];
            }
        }

        function setStoredHashes(list) {
            try {
                localStorage.setItem(STORAGE_HASHES_KEY, JSON.stringify(list));
            } catch (e) {
                showResultsFeedback('Não foi possível salvar os hashes neste navegador.', 'error');
            }
            renderStoredHashesList();
        }

        function saveHashesToStorage(rawCandidates) {
            const existing = getStoredHashes();
            const existingSet = new Set(existing.map(item => item.hash));
            let added = 0;
            let duplicates = 0;
            const invalid = [];

            rawCandidates.forEach(token => {
                const clean = token.trim();
                if (!clean) return;
                try {
                    const { payload } = validateAndDecodeHash(clean);
                    if (existingSet.has(clean)) {
                        duplicates++;
                        return;
                    }
                    existingSet.add(clean);
                    existing.push({
                        hash: clean,
                        nonce: payload.n || '—',
                        timestamp: payload.t || Math.floor(Date.now() / 1000),
                        addedAt: new Date().toISOString()
                    });
                    added++;
                } catch (err) {
                    invalid.push(err.message);
                }
            });

            setStoredHashes(existing);
            return { added, duplicates, invalid };
        }

        function receiveHashesFromInput() {
            const inputEl = document.getElementById('hash-batch-input');
            const rawText = (inputEl?.value || '').trim();
            if (!rawText) {
                showResultsFeedback('Cole pelo menos um código hash antes de clicar em "Receber Hashes".', 'error');
                return;
            }

            const tokens = rawText.split(/[\s,;]+/).filter(Boolean);
            const { added, duplicates, invalid } = saveHashesToStorage(tokens);

            if (added > 0) {
                inputEl.value = '';
            }

            const parts = [];
            if (added > 0) parts.push(`${added} código(s) salvo(s) na urna`);
            if (duplicates > 0) parts.push(`${duplicates} duplicado(s) ignorado(s)`);
            if (invalid.length > 0) parts.push(`${invalid.length} inválido(s): ${invalid[0]}`);

            const tone = invalid.length > 0 && added === 0 ? 'error' : (added > 0 ? 'success' : 'info');
            showResultsFeedback(parts.join(' • '), tone);
        }

        function removeSingleStoredHash(idx) {
            const list = getStoredHashes();
            list.splice(idx, 1);
            setStoredHashes(list);
            showResultsFeedback('Código hash removido da urna.', 'info');
        }

        function clearStoredHashes() {
            setStoredHashes([]);
            const revealWrapper = document.getElementById('results-reveal-wrapper');
            if (revealWrapper) {
                revealWrapper.classList.add('hidden');
                revealWrapper.innerHTML = '';
            }
            showResultsFeedback('Todos os códigos hashes foram removidos da urna.', 'info');
        }

        function renderStoredHashesList() {
            const list = getStoredHashes();
            const countEl = document.getElementById('stored-hashes-count');
            const navBadgeEl = document.getElementById('nav-votes-count-badge');
            const ballotCountEl = document.getElementById('results-ballot-count');
            const container = document.getElementById('stored-hashes-list');

            if (countEl) countEl.textContent = String(list.length);
            if (navBadgeEl) navBadgeEl.textContent = String(list.length);
            if (ballotCountEl) {
                ballotCountEl.textContent = `${list.length} ${list.length === 1 ? 'voto válido' : 'votos válidos'}`;
            }

            if (!container) return;
            if (list.length === 0) {
                container.innerHTML = `
                    <div class="text-xs text-slate-500 py-6 text-center">
                        Nenhum código hash armazenado ainda.
                    </div>
                `;
                return;
            }

            container.innerHTML = list.map((item, idx) => {
                const shortHash = `${item.hash.slice(0, 14)}...${item.hash.slice(-8)}`;
                return `
                    <div class="bg-white border border-sky-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs shadow-2xs">
                        <div class="min-w-0">
                            <span class="font-bold text-blue-950">Voto #${idx + 1}</span>
                            <span class="font-mono text-[11px] text-slate-500 ml-1.5">${escapeHtml(shortHash)}</span>
                        </div>
                        <button
                            type="button"
                            onclick="removeSingleStoredHash(${idx})"
                            title="Remover este hash"
                            class="p-1 rounded-lg text-rose-600 hover:bg-rose-100 cursor-pointer shrink-0"
                        >
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                    </div>
                `;
            }).join('');
        }

        function showResultsFeedback(message, type = 'info') {
            const banner = document.getElementById('results-feedback-banner');
            if (!banner) return;

            const styles = {
                success: 'bg-emerald-100 border-emerald-300 text-emerald-950',
                error: 'bg-rose-100 border-rose-300 text-rose-950',
                info: 'bg-sky-100 border-sky-300 text-blue-950'
            };

            banner.className = `mb-5 p-3.5 rounded-xl text-sm font-medium border ${styles[type] || styles.info}`;
            banner.textContent = message;
            banner.classList.remove('hidden');
        }

        /**
         * ============================================================================
         * 10. CÁLCULO DE SCORE, CRITÉRIOS DE DESEMPATE 1 E 2
         * ============================================================================
         */
        function compareHighScoresDesc(scoresA, scoresB) {
            const sortedA = [...scoresA].sort((a, b) => b - a);
            const sortedB = [...scoresB].sort((a, b) => b - a);
            const len = Math.max(sortedA.length, sortedB.length);
            for (let i = 0; i < len; i++) {
                const valA = sortedA[i] ?? 0;
                const valB = sortedB[i] ?? 0;
                if (valA !== valB) {
                    return valB - valA; // Maior nota individual vence
                }
            }
            return 0; // Empate absoluto mesmo após comparar todas as notas individuais
        }

        function calculateElectionResults() {
            const stored = getStoredHashes();
            if (stored.length === 0) {
                showResultsFeedback('Não há códigos hash salvos na urna para calcular. Adicione pelo menos um voto acima.', 'error');
                return;
            }

            const decodedBallots = [];
            for (const entry of stored) {
                try {
                    const { payload } = validateAndDecodeHash(entry.hash);
                    decodedBallots.push(payload);
                } catch (err) {
                    showResultsFeedback(`Erro ao validar hash armazenado: ${err.message}`, 'error');
                    return;
                }
            }

            const provisionalResults = {};
            const tiebreakerQueue = [];

            ballotData.categorias.forEach(cat => {
                const statsMap = {};
                cat.opcoes.forEach(movie => {
                    statsMap[movie.id] = {
                        movie,
                        totalScore: 0,
                        scores: []
                    };
                });

                decodedBallots.forEach(payload => {
                    const orderedIds = payload.r?.[cat.id];
                    if (!Array.isArray(orderedIds)) return;
                    const count = orderedIds.length;
                    orderedIds.forEach((movieId, idx) => {
                        if (!statsMap[movieId]) return;
                        // 1º lugar recebe N pontos, último lugar recebe 1 ponto
                        const pts = count - idx;
                        statsMap[movieId].totalScore += pts;
                        statsMap[movieId].scores.push(pts);
                    });
                });

                const items = Object.values(statsMap);
                // Ordena por Score Total e, em seguida, pelo Critério de Desempate 1 (maior nota individual)
                items.sort((a, b) => {
                    if (b.totalScore !== a.totalScore) {
                        return b.totalScore - a.totalScore;
                    }
                    return compareHighScoresDesc(a.scores, b.scores);
                });

                provisionalResults[cat.id] = items;

                // Agrupa blocos que continuam empatados após Critério 1 para acionar Critério 2 (Modal)
                const tiedGroups = [];
                let i = 0;
                while (i < items.length) {
                    let j = i + 1;
                    while (
                        j < items.length &&
                        items[j].totalScore === items[i].totalScore &&
                        compareHighScoresDesc(items[i].scores, items[j].scores) === 0
                    ) {
                        j++;
                    }
                    if (j - i > 1) {
                        tiedGroups.push({
                            startIndex: i,
                            items: items.slice(i, j)
                        });
                    }
                    i = j;
                }

                if (tiedGroups.length > 0) {
                    tiebreakerQueue.push({
                        category: cat,
                        tiedGroups
                    });
                }
            });

            computedResultsByCategory = provisionalResults;

            if (tiebreakerQueue.length > 0) {
                openTiebreakerModal(tiebreakerQueue);
            } else {
                finalizeAndStartReveal();
            }
        }

        function openTiebreakerModal(tiebreakerQueue) {
            pendingTiebreakerContext = {
                queue: tiebreakerQueue,
                currentIndex: 0
            };
            renderCurrentTiebreakerStep();
            document.getElementById('tiebreaker-modal').classList.remove('hidden');
        }

        function closeTiebreakerModal() {
            const modal = document.getElementById('tiebreaker-modal');
            if (modal) modal.classList.add('hidden');
            pendingTiebreakerContext = null;
        }

        function renderCurrentTiebreakerStep() {
            if (!pendingTiebreakerContext) return;
            const { queue, currentIndex } = pendingTiebreakerContext;
            const current = queue[currentIndex];
            if (!current) return;

            const container = document.getElementById('tiebreaker-groups-container');
            container.innerHTML = current.tiedGroups.map((group, gIdx) => `
                <div class="bg-white border border-amber-300 rounded-2xl p-4 shadow-xs space-y-2.5">
                    <div class="space-y-2">
                        ${group.items.map((entry, itemIdx) => `
                            <div class="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                                <div class="flex items-center gap-2.5 min-w-0">
                                    <span class="font-bold text-sm text-slate-900 truncate">${escapeHtml(entry.movie.titulo)}</span>
                                </div>
                                <div class="flex items-center gap-1 shrink-0">
                                    <button
                                        type="button"
                                        onclick="moveTiebreakerItem(${gIdx}, ${itemIdx}, -1)"
                                        ${itemIdx === 0 ? 'disabled' : ''}
                                        class="p-1.5 rounded-lg bg-white hover:bg-blue-100 border border-slate-300 text-slate-700 disabled:opacity-30 cursor-pointer"
                                    >
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/></svg>
                                    </button>
                                    <button
                                        type="button"
                                        onclick="moveTiebreakerItem(${gIdx}, ${itemIdx}, 1)"
                                        ${itemIdx === group.items.length - 1 ? 'disabled' : ''}
                                        class="p-1.5 rounded-lg bg-white hover:bg-blue-100 border border-slate-300 text-slate-700 disabled:opacity-30 cursor-pointer"
                                    >
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('');
        }

        function moveTiebreakerItem(groupIdx, itemIdx, direction) {
            if (!pendingTiebreakerContext) return;
            const { queue, currentIndex } = pendingTiebreakerContext;
            const group = queue[currentIndex]?.tiedGroups[groupIdx];
            if (!group) return;

            const targetIdx = itemIdx + direction;
            if (targetIdx < 0 || targetIdx >= group.items.length) return;

            const temp = group.items[targetIdx];
            group.items[targetIdx] = group.items[itemIdx];
            group.items[itemIdx] = temp;

            renderCurrentTiebreakerStep();
        }

        function confirmTiebreakerResolution() {
            if (!pendingTiebreakerContext) return;
            const { queue, currentIndex } = pendingTiebreakerContext;
            const current = queue[currentIndex];

            if (current) {
                const catList = computedResultsByCategory[current.category.id];
                current.tiedGroups.forEach(group => {
                    group.items.forEach((resolvedItem, offset) => {
                        catList[group.startIndex + offset] = resolvedItem;
                    });
                });
            }

            if (currentIndex + 1 < queue.length) {
                pendingTiebreakerContext.currentIndex++;
                renderCurrentTiebreakerStep();
            } else {
                closeTiebreakerModal();
                finalizeAndStartReveal();
            }
        }

        /**
         * ============================================================================
         * 11. REVELAÇÃO DRAMÁTICA DO PIOR AO MELHOR FILME + PÓDIO ESPECIAL COM ANIMAÇÕES
         * ============================================================================
         */
        function finalizeAndStartReveal() {
            // Começa com 0 posições reveladas (incluindo o pior filme) para que a primeira
            // revelação do pior filme seja explícita e animada ao clicar ou apertar Enter.
            revealProgressByCategory = {};
            ballotData.categorias.forEach(cat => {
                const items = computedResultsByCategory[cat.id] || [];
                revealProgressByCategory[cat.id] = {
                    revealedFromBottomCount: 0,
                    podiumStep: 0, // 0: revelando do pior até o 4º | 1: 3º revelado | 2: 2º e 1º revelados juntos
                    lastRevealedKey: ''
                };
            });

            showResultsFeedback('Apuração concluída! Pressione ENTER ou clique nos botões para revelar do Pior Filme ao Melhor Filme.', 'success');
            renderResultsRevealSections();

            const wrapper = document.getElementById('results-reveal-wrapper');
            if (wrapper) {
                wrapper.classList.remove('hidden');
                focusRevealArea(wrapper, null, false);
            }
        }

        function focusRevealArea(wrapper, targetSelector = null, smooth = true) {
            setTimeout(() => {
                let focusEl = null;
                if (targetSelector) {
                    focusEl = wrapper.querySelector(targetSelector);
                }
                if (!focusEl) {
                    focusEl = wrapper.querySelector('[data-reveal-focus-target="true"]') || wrapper;
                }
                if (focusEl && typeof focusEl.scrollIntoView === 'function') {
                    focusEl.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'center' });
                }
            }, 60);
        }

        function advanceCategoryReveal(categoryId, shouldFocusList = true) {
            const items = computedResultsByCategory[categoryId] || [];
            const state = revealProgressByCategory[categoryId];
            if (!state) return;

            const total = items.length;
            const nonPodiumCount = Math.max(0, total - 3);
            let selectorToFocus = `#reveal-list-${categoryId}`;

            if (state.revealedFromBottomCount < nonPodiumCount) {
                state.revealedFromBottomCount++;
                const justRevealedRank = total - state.revealedFromBottomCount + 1;
                state.lastRevealedKey = `rank_${justRevealedRank}`;
                selectorToFocus = `#result-row-${categoryId}-${justRevealedRank}`;
            } else if (state.podiumStep === 0 && total >= 3) {
                state.podiumStep = 1;
                state.lastRevealedKey = 'podium_3';
                selectorToFocus = `#podium-box-${categoryId}`;
            } else if (state.podiumStep === 1) {
                state.podiumStep = 2;
                state.lastRevealedKey = 'podium_top2';
                selectorToFocus = `#podium-box-${categoryId}`;
            } else if (total < 3 && state.podiumStep < 2) {
                state.podiumStep = 2;
                state.lastRevealedKey = 'podium_top2';
                selectorToFocus = `#podium-box-${categoryId}`;
            }

            renderResultsRevealSections();

            if (shouldFocusList) {
                const wrapper = document.getElementById('results-reveal-wrapper');
                if (wrapper) {
                    focusRevealArea(wrapper, selectorToFocus, true);
                }
            }
        }

        function revealAllPositions(categoryId) {
            const items = computedResultsByCategory[categoryId] || [];
            revealProgressByCategory[categoryId] = {
                revealedFromBottomCount: Math.max(0, items.length - 3),
                podiumStep: 2,
                lastRevealedKey: 'all'
            };
            renderResultsRevealSections();
            const wrapper = document.getElementById('results-reveal-wrapper');
            if (wrapper) {
                focusRevealArea(wrapper, `#podium-box-${categoryId}`, true);
            }
        }

        function renderResultsRevealSections() {
            const wrapper = document.getElementById('results-reveal-wrapper');
            if (!wrapper) return;

            wrapper.innerHTML = ballotData.categorias.map(cat => {
                const items = computedResultsByCategory[cat.id] || [];
                const state = revealProgressByCategory[cat.id] || { revealedFromBottomCount: 0, podiumStep: 0, lastRevealedKey: '' };
                const total = items.length;
                const nonPodiumCount = Math.max(0, total - 3);

                const revealedBottomItems = [];
                for (let k = 0; k < state.revealedFromBottomCount; k++) {
                    const idx = total - 1 - k;
                    if (idx >= 3) {
                        revealedBottomItems.push({ rank: idx + 1, entry: items[idx] });
                    }
                }
                revealedBottomItems.sort((a, b) => a.rank - b.rank);

                let nextButtonLabel = 'Revelar Próxima Posição';
                if (state.revealedFromBottomCount < nonPodiumCount) {
                    const nextRank = total - state.revealedFromBottomCount;
                    nextButtonLabel = state.revealedFromBottomCount === 0
                        ? `🍅 Revelar Pior Filme (${nextRank}º Lugar)`
                        : `Revelar ${nextRank}º Lugar`;
                } else if (state.podiumStep === 0 && total >= 3) {
                    nextButtonLabel = '🥉 Revelar 3º Lugar no Pódio';
                } else if (state.podiumStep === 1) {
                    nextButtonLabel = '🏆 Revelar 2º e 1º Lugares Simultaneamente!';
                } else {
                    nextButtonLabel = '✨ Resultado Completo Revelado';
                }

                const isComplete = state.podiumStep === 2;

                return `
                    <section id="reveal-section-${cat.id}" class="bg-slate-50/95 border border-blue-200 rounded-3xl p-6 sm:p-8 shadow-lg space-y-8">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                            <div>
                                <span class="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 border border-indigo-200">
                                    Resultado Oficial • ${getStoredHashes().length} Cédulas
                                </span>
                                <h3 class="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
                                    ${escapeHtml(cat.nome)}
                                </h3>
                                <p class="text-xs text-slate-500 mt-1">
                                    Dica: aperte <kbd class="px-1.5 py-0.5 bg-slate-200 text-slate-800 rounded border border-slate-300 font-mono text-[11px]">Enter</kbd> para revelar o próximo filme na lista.
                                </p>
                            </div>

                            <div class="flex flex-wrap items-center gap-2">
                                ${!isComplete ? `
                                    <button
                                        type="button"
                                        onclick="advanceCategoryReveal('${cat.id}', true)"
                                        class="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-800 to-indigo-900 hover:from-blue-700 hover:to-indigo-800 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                                    >
                                        ${nextButtonLabel}
                                    </button>
                                    <button
                                        type="button"
                                        onclick="revealAllPositions('${cat.id}')"
                                        class="px-3.5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold text-xs transition-colors cursor-pointer"
                                    >
                                        Revelar Tudo
                                    </button>
                                ` : `
                                    <span class="px-4 py-2 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold reveal-item-anim">
                                        🎉 Apuração Finalizada
                                    </span>
                                `}
                            </div>
                        </div>

                        <!-- PÓDIO ESPECIAL (3º lugar revelado primeiro; 2º e 1º revelados juntos) -->
                        <div id="podium-box-${cat.id}">
                            ${renderSpecialPodium(cat.id, items, state.podiumStep, state.lastRevealedKey)}
                        </div>

                        <!-- CLASSIFICAÇÃO GERAL DO 4º AO PIOR FILME DO ANO -->
                        <div id="reveal-list-${cat.id}" data-reveal-focus-target="true" class="space-y-3">
                            <div class="flex items-center justify-between">
                                <h4 class="text-xs font-bold uppercase tracking-wider text-slate-600">
                                    Classificação Geral (Do 4º ao Pior Filme do Ano)
                                </h4>
                                <span class="text-[11px] font-semibold text-blue-800">
                                    ${revealedBottomItems.length} de ${nonPodiumCount} revelados na lista
                                </span>
                            </div>

                            ${revealedBottomItems.length > 0 ? `
                                <div class="space-y-2.5">
                                    ${revealedBottomItems.map(({ rank, entry }) => {
                                        const isNew = state.lastRevealedKey === `rank_${rank}` || state.lastRevealedKey === 'all';
                                        return renderGeneralResultRow(cat.id, rank, total, entry, isNew);
                                    }).join('')}
                                </div>
                            ` : `
                                <div class="rounded-2xl border-2 border-dashed border-blue-200 bg-sky-50/70 p-6 text-center space-y-2">
                                    <p class="text-sm font-semibold text-blue-950">
                                        A lista está oculta aguardando a primeira revelação!
                                    </p>
                                    <p class="text-xs text-slate-600">
                                        Aperte <strong>Enter</strong> ou clique em <strong>"${nextButtonLabel}"</strong> para revelar o pior filme primeiro.
                                    </p>
                                </div>
                            `}
                        </div>
                    </section>
                `;
            }).join('');
        }

        function renderSpecialPodium(categoryId, items, podiumStep, lastRevealedKey) {
            const first = items[0] || null;
            const second = items[1] || null;
            const third = items[2] || null;

            const showThird = podiumStep >= 1 && third;
            const showTopTwo = podiumStep >= 2;

            const animThird = lastRevealedKey === 'podium_3' || lastRevealedKey === 'all';
            const animTopTwo = lastRevealedKey === 'podium_top2' || lastRevealedKey === 'all';

            return `
                <div class="bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-blue-800 shadow-xl overflow-hidden">
                    <div class="text-center mb-6">
                        <span class="inline-block px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-300 text-[11px] font-bold uppercase tracking-widest">
                            Pódio Oficial • Nosso Oscar 2026
                        </span>
                        <h4 class="font-serif text-xl sm:text-2xl font-bold text-white mt-2">
                            Os 3 Melhores Filmes da Academia
                        </h4>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
                        <!-- 2º LUGAR (Esquerda no desktop, revelado junto com o 1º) -->
                        <div class="order-2 md:order-1">
                            ${second ? (showTopTwo ? renderPodiumCard(categoryId, 2, second, animTopTwo) : renderMysteryPodiumCard(2, '🥈 2º Lugar', 'Aguardando revelação final com o 1º lugar')) : ''}
                        </div>

                        <!-- 1º LUGAR (Centro elevado no desktop, revelado junto com o 2º) -->
                        <div class="order-1 md:order-2">
                            ${first ? (showTopTwo ? renderPodiumCard(categoryId, 1, first, animTopTwo) : renderMysteryPodiumCard(1, '🏆 1º Lugar • Melhor Filme', 'Aguardando grande revelação')) : ''}
                        </div>

                        <!-- 3º LUGAR (Direita no desktop, revelado primeiro no pódio) -->
                        <div class="order-3">
                            ${third ? (showThird ? renderPodiumCard(categoryId, 3, third, animThird) : renderMysteryPodiumCard(3, '🥉 3º Lugar', 'Revelado antes do Top 2')) : ''}
                        </div>
                    </div>
                </div>
            `;
        }

        function renderMysteryPodiumCard(place, title, hint) {
            const heights = { 1: 'md:min-h-[300px]', 2: 'md:min-h-[260px]', 3: 'md:min-h-[235px]' };
            return `
                <div class="${heights[place] || ''} rounded-2xl border-2 border-dashed border-blue-400/40 bg-slate-800/60 p-6 flex flex-col items-center justify-center text-center transition-all duration-300">
                    <span class="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-300/30 text-amber-300 font-serif text-xl font-bold flex items-center justify-center mb-3 animate-pulse">
                        ?
                    </span>
                    <span class="text-xs font-bold uppercase tracking-wider text-sky-200">${title}</span>
                    <p class="text-[11px] text-slate-400 mt-1">${hint}</p>
                </div>
            `;
        }

        function renderPodiumCard(categoryId, place, entry, animate = false) {
            const styles = {
                1: {
                    card: 'border-2 border-amber-400 bg-gradient-to-b from-amber-200/25 via-slate-800 to-slate-900 shadow-2xl md:min-h-[320px]',
                    badge: 'bg-amber-400 text-slate-950 font-extrabold',
                    label: '🏆 1º LUGAR • MELHOR FILME',
                    scoreColor: 'text-amber-300',
                    animClass: animate ? 'podium-winner-glow' : ''
                },
                2: {
                    card: 'border-2 border-sky-300 bg-gradient-to-b from-sky-300/20 via-slate-800 to-slate-900 shadow-lg md:min-h-[275px]',
                    badge: 'bg-sky-200 text-slate-950 font-bold',
                    label: '🥈 2º LUGAR',
                    scoreColor: 'text-sky-200',
                    animClass: animate ? 'podium-reveal-anim' : ''
                },
                3: {
                    card: 'border-2 border-orange-300 bg-gradient-to-b from-orange-300/20 via-slate-800 to-slate-900 shadow-md md:min-h-[245px]',
                    badge: 'bg-orange-300 text-slate-950 font-bold',
                    label: '🥉 3º LUGAR',
                    scoreColor: 'text-orange-200',
                    animClass: animate ? 'podium-reveal-anim' : ''
                }
            }[place];

            const sortedScores = [...entry.scores].sort((a, b) => b - a);

            return `
                <div class="${styles.card} ${styles.animClass} rounded-2xl p-5 flex flex-col items-center text-center justify-between transition-all">
                    <span class="px-3 py-1 rounded-full text-[11px] uppercase tracking-wider ${styles.badge}">
                        ${styles.label}
                    </span>

                    <div class="my-4">
                        ${renderPosterThumbnail(categoryId, entry.movie, place === 1 ? 'w-24 h-36 mx-auto' : 'w-20 h-30 mx-auto')}
                    </div>

                    <div class="w-full">
                        <h5 class="font-serif text-lg sm:text-xl font-bold text-white leading-snug">
                            ${escapeHtml(entry.movie.titulo)}
                        </h5>
                        ${entry.movie.diretor ? `<p class="text-xs text-slate-300 mt-0.5">${escapeHtml(entry.movie.diretor)}</p>` : ''}

                        <div class="mt-3 pt-3 border-t border-white/15">
                            <div class="text-2xl font-extrabold ${styles.scoreColor}">
                                ${entry.totalScore} <span class="text-xs font-semibold uppercase">pts</span>
                            </div>
                            <div class="text-[11px] text-slate-300 mt-0.5">
                                Notas: [${sortedScores.join(', ')}]
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        function renderGeneralResultRow(categoryId, rank, totalCount, entry, animate = false) {
            const isWorst = rank === totalCount && totalCount > 3;
            const sortedScores = [...entry.scores].sort((a, b) => b - a);

            const rowStyle = isWorst
                ? 'border-2 border-rose-300 bg-gradient-to-r from-rose-100/95 via-pink-50 to-white shadow-sm'
                : 'border border-slate-300 bg-white';

            const rankBadgeStyle = isWorst
                ? 'bg-rose-600 text-white'
                : 'bg-slate-700 text-white';

            const animClass = animate ? 'carousel-card-anim' : '';

            return `
                <div id="result-row-${categoryId}-${rank}" class="${rowStyle} ${animClass} rounded-2xl p-3.5 flex items-center justify-between gap-4">
                    <div class="flex items-center gap-3.5 min-w-0">
                        <span class="w-9 h-9 rounded-xl ${rankBadgeStyle} font-bold text-xs flex items-center justify-center shrink-0">
                            ${rank}º
                        </span>

                        ${renderPosterThumbnail(categoryId, entry.movie, 'w-11 h-16')}

                        <div class="min-w-0">
                            ${isWorst ? `
                                <span class="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-600 text-white mb-1">
                                    🍅 ${rank}º Lugar • Pior Filme do Ano
                                </span>
                            ` : ''}
                            <h5 class="font-bold text-sm sm:text-base text-slate-900 truncate">
                                ${escapeHtml(entry.movie.titulo)}
                            </h5>
                            <p class="text-xs text-slate-600 truncate">
                                ${entry.movie.diretor ? `${escapeHtml(entry.movie.diretor)} • ` : ''}Notas recebidas: [${sortedScores.join(', ')}]
                            </p>
                        </div>
                    </div>

                    <div class="text-right shrink-0">
                        <span class="inline-block px-3 py-1.5 rounded-xl font-extrabold text-sm ${isWorst ? 'bg-rose-100 text-rose-900 border border-rose-300' : 'bg-blue-100 text-blue-950 border border-blue-200'}">
                            ${entry.totalScore} pts
                        </span>
                    </div>
                </div>
            `;
        }
