document.addEventListener('DOMContentLoaded', function () {
    const panContainer = document.getElementById('pan-container');
    const chartContent = document.getElementById('chart-content');

    const cardFinanceiro = document.getElementById('card-financeiro');
    const cardOperacao = document.getElementById('card-operacao');
    const cardComercial = document.getElementById('card-comercial');
    const cardOperacoesCore = document.getElementById('card-operacoes-core');

    const verticalCards = [
        document.getElementById('card-op-logistica'),
        document.getElementById('card-op-servicos'),
        document.getElementById('card-op-alimentacao'),
        document.getElementById('card-op-engenharia'),
        document.getElementById('card-op-ambiente')
    ].filter(Boolean);

    const btnExpandAll = document.getElementById('btn-expand-all');
    const btnCollapseAll = document.getElementById('btn-collapse-all');
    const btnZoomIn = document.getElementById('btn-zoom-in');
    const btnZoomOut = document.getElementById('btn-zoom-out');
    const btnZoomReset = document.getElementById('btn-zoom-reset');
    const btnCenterView = document.getElementById('btn-center-view');
    const btnThemeToggle = document.getElementById('btn-theme-toggle');
    const themeToggleLabel = document.getElementById('theme-toggle-label');
    const btnPrint = document.getElementById('btn-print');

    const searchInput = document.getElementById('org-search-input');
    const searchCountBadge = document.getElementById('search-count-badge');
    const btnSearchClear = document.getElementById('btn-search-clear');
    const filterButtons = document.querySelectorAll('.btn-filter');

    const detailDrawer = document.getElementById('detail-drawer');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const btnDrawerClose = document.getElementById('btn-drawer-close');
    const drawerPillarBadge = document.getElementById('drawer-pillar-badge');
    const drawerCode = document.getElementById('drawer-code');
    const drawerTitle = document.getElementById('drawer-title');
    const drawerSubtitle = document.getElementById('drawer-subtitle');
    const drawerManager = document.getElementById('drawer-manager');
    const drawerHeadcount = document.getElementById('drawer-headcount');
    const drawerResponsibilities = document.getElementById('drawer-responsibilities');
    const drawerKpis = document.getElementById('drawer-kpis');
    const drawerSystems = document.getElementById('drawer-systems');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let currentScale = 1;
    let panX = 0;
    let panY = 0;
    let isPanning = false;
    let startPanX = 0;
    let startPanY = 0;
    let pointerMoved = false;

    const activeTimelines = new Map();

    // Injeta elementos DOM reais para os barramentos horizontais e descidas verticais das colunas
    // (substituindo ::before e ::after estáticos para que o GSAP possa desenhá-los no tempo exato!)
    function injectAnimatableColumnConnectors() {
        document.querySelectorAll('.child-col').forEach(col => {
            if (!col.querySelector(':scope > .col-top-bar')) {
                const bar = document.createElement('div');
                bar.className = 'col-top-bar line-3d-h';
                bar.setAttribute('aria-hidden', 'true');
                col.prepend(bar);
            }
            if (!col.querySelector(':scope > .col-top-drop')) {
                const drop = document.createElement('div');
                drop.className = 'col-top-drop line-3d-v';
                drop.setAttribute('aria-hidden', 'true');
                col.prepend(drop);
            }
        });

        document.querySelectorAll('.log-bottom-row').forEach(row => {
            if (!row.querySelector(':scope > .log-row-bar')) {
                const bar = document.createElement('div');
                bar.className = 'log-row-bar line-3d-h';
                bar.setAttribute('aria-hidden', 'true');
                row.prepend(bar);
            }
            if (!row.querySelector(':scope > .log-row-stem')) {
                const stem = document.createElement('div');
                stem.className = 'log-row-stem line-3d-v';
                stem.setAttribute('aria-hidden', 'true');
                row.prepend(stem);
            }
        });

        document.querySelectorAll('.log-leaf').forEach(leaf => {
            if (!leaf.querySelector(':scope > .log-leaf-drop')) {
                const drop = document.createElement('div');
                drop.className = 'log-leaf-drop line-3d-v';
                drop.setAttribute('aria-hidden', 'true');
                leaf.prepend(drop);
            }
        });
    }

    injectAnimatableColumnConnectors();

    function renderTransform() {
        chartContent.style.transformOrigin = 'top left';
        chartContent.style.transform = `translate3d(${Math.round(panX)}px, ${Math.round(panY)}px, 0) scale(${currentScale})`;
    }

    // Atualiza apenas a altura do container sem mover a câmera (panX/panY) nem alterar o zoom do usuário
    function updateContainerBounds() {
        const naturalH = Math.max(chartContent.scrollHeight || 0, chartContent.offsetHeight || 0, 900);
        const scaledH = naturalH * currentScale;
        panContainer.style.width = '100%';
        panContainer.style.height = `${Math.max(window.innerHeight, Math.ceil(scaledH + Math.max(0, panY) + 140))}px`;
    }

    function applyScaleAndLayout(scale, resetPan = false) {
        const clamped = Math.min(Math.max(scale, 0.14), 1.35);
        currentScale = clamped;

        const naturalW = Math.max(chartContent.scrollWidth || 0, chartContent.offsetWidth || 0, 2160);
        const viewportW = document.documentElement.clientWidth || window.innerWidth;
        const scaledW = naturalW * currentScale;

        if (resetPan) {
            panX = Math.max(0, Math.floor((viewportW - scaledW) / 2));
            panY = 0;
        }

        renderTransform();
        updateContainerBounds();

        if (btnZoomReset) {
            btnZoomReset.textContent = `${Math.round(currentScale * 100)}%`;
        }
    }

    // Centraliza e enquadra na tela (acionado apenas no load, resize ou botão "Centralizar")
    function centerAndFitToScreen() {
        updateAllBorders();
        const viewportW = document.documentElement.clientWidth || window.innerWidth;
        const naturalW = Math.max(chartContent.scrollWidth || 0, chartContent.offsetWidth || 0, 2160);
        const availableW = Math.max(160, viewportW - 24);
        const fitScale = Math.min(1, availableW / naturalW);
        applyScaleAndLayout(fitScale, true);
    }

    function syncCardAria(card, isOpen) {
        if (!card) return;
        card.classList.toggle('expanded', isOpen);
        card.setAttribute('aria-expanded', String(isOpen));
    }

    function isContainerOpen(containerId) {
        const el = document.getElementById(containerId);
        return Boolean(el && !el.classList.contains('collapsed'));
    }

    // Anima estritamente de cima para baixo dentro de uma lista vertical de elementos (Card -> Conector -> Card -> Conector)
    function scheduleVerticalChain(tl, elements, startTime) {
        let t = startTime;
        elements.forEach(el => {
            if (el.classList.contains('connector-vertical')) {
                tl.to(el, { scaleY: 1, duration: 0.14, ease: 'none', clearProps: 'scaleY' }, t);
                t += 0.13; // A linha termina de descer ANTES do próximo card nascer
            } else if (el.classList.contains('child-anim-card')) {
                tl.to(el, {
                    autoAlpha: 1,
                    y: 0,
                    rotationX: 0,
                    scale: 1,
                    duration: 0.28,
                    ease: 'back.out(1.4)',
                    clearProps: 'rotationX,scale,transformPerspective'
                }, t);
                t += 0.14; // O card nasce e só então solta a linha abaixo dele
            }
        });
        return t;
    }

    // Anima a sub-árvore complexa de Logística respeitando a ordem: Tronco -> Braço -> Card -> Barra -> Folhas
    function scheduleLogTree(tl, logTreeEl, startTime) {
        let t = startTime;
        const stem = logTreeEl.querySelector('.log-stem');
        const b1 = logTreeEl.querySelector('.log-branch.b1');
        const b2 = logTreeEl.querySelector('.log-branch.b2');
        const bottomRow = logTreeEl.querySelector('.log-bottom-row');

        if (stem) {
            tl.to(stem, { scaleY: 1, duration: 0.26, ease: 'none', clearProps: 'scaleY' }, t);
        }

        if (b1) {
            const conn1 = b1.querySelector('.log-conn');
            const card1 = b1.querySelector('.child-anim-card');
            if (conn1) tl.to(conn1, { scaleX: 1, duration: 0.14, ease: 'none', clearProps: 'scaleX' }, t + 0.06);
            if (card1) {
                tl.to(card1, {
                    autoAlpha: 1, y: 0, rotationX: 0, scale: 1, duration: 0.28,
                    ease: 'back.out(1.4)', clearProps: 'rotationX,scale,transformPerspective'
                }, t + 0.18);
            }
        }

        if (b2) {
            const conn2 = b2.querySelector('.log-conn');
            const card2 = b2.querySelector('.child-anim-card');
            if (conn2) tl.to(conn2, { scaleX: 1, duration: 0.14, ease: 'none', clearProps: 'scaleX' }, t + 0.14);
            if (card2) {
                tl.to(card2, {
                    autoAlpha: 1, y: 0, rotationX: 0, scale: 1, duration: 0.28,
                    ease: 'back.out(1.4)', clearProps: 'rotationX,scale,transformPerspective'
                }, t + 0.26);
            }
        }

        t += 0.28;

        if (bottomRow) {
            const rowStem = bottomRow.querySelector(':scope > .log-row-stem');
            const rowBar = bottomRow.querySelector(':scope > .log-row-bar');
            const leaves = Array.from(bottomRow.querySelectorAll(':scope > .log-leaf'));

            if (rowStem) {
                tl.to(rowStem, { scaleY: 1, duration: 0.12, ease: 'none', clearProps: 'scaleY' }, t);
                t += 0.11;
            }
            if (rowBar) {
                tl.to(rowBar, { scaleX: 1, duration: 0.16, ease: 'none', clearProps: 'scaleX' }, t);
                t += 0.12;
            }

            const centerLeaf = Math.floor(leaves.length / 2);
            leaves.forEach((leaf, leafIdx) => {
                const dist = Math.abs(leafIdx - centerLeaf);
                let leafTime = t + (dist * 0.08);
                const leafDrop = leaf.querySelector(':scope > .log-leaf-drop');
                if (leafDrop) {
                    tl.to(leafDrop, { scaleY: 1, duration: 0.12, ease: 'none', clearProps: 'scaleY' }, leafTime);
                    leafTime += 0.11;
                }
                scheduleVerticalChain(tl, Array.from(leaf.children), leafTime);
            });
        }
    }

    // Coreografia 3D Estrita Linha -> Card (NUNCA centraliza/reseta o pan do usuário e NUNCA desenha linhas antes do card pai existir)
    function animateBranch(containerId, isOpening) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (activeTimelines.has(containerId)) {
            activeTimelines.get(containerId).kill();
            activeTimelines.delete(containerId);
        }

        const allLinesV = Array.from(container.querySelectorAll('.anim-line-v, .connector-vertical, .col-top-drop, .log-row-stem, .log-leaf-drop'))
            .filter(el => el.closest('.collapsed') === null);
        const allLinesH = Array.from(container.querySelectorAll('.anim-line-h, .col-top-bar, .log-row-bar'))
            .filter(el => el.closest('.collapsed') === null);
        const allCards = Array.from(container.querySelectorAll('.child-anim-card'))
            .filter(el => el.closest('.collapsed') === null);

        if (prefersReducedMotion.matches || typeof gsap === 'undefined') {
            if (isOpening) {
                container.classList.remove('collapsed');
                allCards.forEach(c => {
                    c.style.opacity = '1';
                    c.style.visibility = 'visible';
                    c.style.transform = 'none';
                });
                updateAllBorders();
                updateContainerBounds();
            } else {
                container.classList.add('collapsed');
                updateContainerBounds();
            }
            return;
        }

        try {
            const tl = gsap.timeline({
                onComplete: () => {
                    activeTimelines.delete(containerId);
                    updateAllBorders();
                    updateContainerBounds();
                }
            });
            activeTimelines.set(containerId, tl);

            if (isOpening) {
                container.classList.remove('collapsed');
                updateAllBorders();
                updateContainerBounds();

                // Recalcula elementos visíveis agora que o próprio container perdeu a classe .collapsed
                // (elementos dentro de sub-árvores filhas que continuam .collapsed NÃO são tocados!)
                const visibleLinesV = Array.from(container.querySelectorAll('.anim-line-v, .connector-vertical, .col-top-drop, .log-row-stem, .log-leaf-drop'))
                    .filter(el => el.closest('.collapsed') === null);
                const visibleLinesH = Array.from(container.querySelectorAll('.anim-line-h, .col-top-bar, .log-row-bar'))
                    .filter(el => el.closest('.collapsed') === null);
                const visibleCards = Array.from(container.querySelectorAll('.child-anim-card'))
                    .filter(el => el.closest('.collapsed') === null);

                if (visibleLinesV.length > 0) gsap.set(visibleLinesV, { scaleY: 0 });
                if (visibleLinesH.length > 0) gsap.set(visibleLinesH, { scaleX: 0 });
                if (visibleCards.length > 0) {
                    gsap.set(visibleCards, {
                        autoAlpha: 0,
                        y: -20,
                        rotationX: -35,
                        scale: 0.92,
                        transformPerspective: 800
                    });
                }

                // CASO A: Uma das 5 sub-árvores verticais individuais (Logística, Serviços, Alimentação, Engenharia, Meio Ambiente)
                if (container.classList.contains('vertical-subtree')) {
                    const logTree = container.querySelector(':scope > .log-tree');
                    if (logTree) {
                        scheduleLogTree(tl, logTree, 0);
                    } else {
                        scheduleVerticalChain(tl, Array.from(container.children), 0);
                    }
                    return;
                }

                // CASO B: Sub-árvore do Núcleo Operações (#operacoes-core-tree)
                if (containerId === 'operacoes-core-tree') {
                    const stemFinal = container.querySelector('.op-stem-final');
                    let t = 0;
                    if (stemFinal) {
                        tl.to(stemFinal, { scaleY: 1, duration: 0.22, ease: 'none', clearProps: 'scaleY' }, t);
                        t += 0.21;
                    }
                    scheduleColumnsWave(tl, container.querySelector('#op-row'), t);
                    return;
                }

                // CASO C: Diretoria Financeira (#financeiro-tree)
                if (containerId === 'financeiro-tree') {
                    const stem = container.querySelector('.fin-vertical-line');
                    const arm = container.querySelector('.suporte-arm');
                    const cardSuporte = container.querySelector('#card-suporte');
                    let t = 0;

                    if (stem) {
                        tl.to(stem, { scaleY: 1, duration: 0.26, ease: 'none', clearProps: 'scaleY' }, t);
                    }
                    if (arm) {
                        tl.to(arm, { scaleX: 1, duration: 0.16, ease: 'none', clearProps: 'scaleX' }, t + 0.12);
                    }
                    if (cardSuporte) {
                        tl.to(cardSuporte, {
                            autoAlpha: 1, y: 0, rotationX: 0, scale: 1, duration: 0.28,
                            ease: 'back.out(1.4)', clearProps: 'rotationX,scale,transformPerspective'
                        }, t + 0.25);
                    }
                    t += 0.26;
                    scheduleColumnsWave(tl, container.querySelector('#fin-row'), t);
                    return;
                }

                // CASO D: Diretoria Comercial (#comercial-tree)
                if (containerId === 'comercial-tree') {
                    const stem1 = container.querySelector('.com-stem-1');
                    const topCard = container.querySelector('.com-structure > .child-anim-card');
                    const stem2 = container.querySelector('.com-stem-2-line');
                    const armJur = container.querySelector('.com-juridico-arm');
                    const cardJur = container.querySelector('.com-juridico-wrapper .child-anim-card');
                    let t = 0;

                    if (stem1) {
                        tl.to(stem1, { scaleY: 1, duration: 0.16, ease: 'none', clearProps: 'scaleY' }, t);
                        t += 0.15;
                    }
                    if (topCard) {
                        tl.to(topCard, {
                            autoAlpha: 1, y: 0, rotationX: 0, scale: 1, duration: 0.28,
                            ease: 'back.out(1.4)', clearProps: 'rotationX,scale,transformPerspective'
                        }, t);
                        t += 0.18;
                    }
                    if (stem2) {
                        tl.to(stem2, { scaleY: 1, duration: 0.24, ease: 'none', clearProps: 'scaleY' }, t);
                    }
                    if (armJur) {
                        tl.to(armJur, { scaleX: 1, duration: 0.15, ease: 'none', clearProps: 'scaleX' }, t + 0.11);
                    }
                    if (cardJur) {
                        tl.to(cardJur, {
                            autoAlpha: 1, y: 0, rotationX: 0, scale: 1, duration: 0.28,
                            ease: 'back.out(1.4)', clearProps: 'rotationX,scale,transformPerspective'
                        }, t + 0.24);
                    }
                    t += 0.24;
                    scheduleColumnsWave(tl, container.querySelector('#com-row'), t);
                    return;
                }

                // CASO E: Diretoria de Operação (#operacao-tree) — Cronologia Estrita Nível por Nível!
                if (containerId === 'operacao-tree') {
                    const stemMain = container.querySelector('.op-stem-main');
                    const ticArm = container.querySelector('.op-tic-wrapper .connector-h');
                    const ticCard = container.querySelector('.op-tic-wrapper .child-anim-card');
                    const gestaoArm = container.querySelector('.op-gestao-wrapper .connector-h');
                    const gestaoCard = container.querySelector('.op-gestao-wrapper .child-anim-card');
                    const stemMid = container.querySelector('.op-stem-mid');
                    const regArm = container.querySelector('.op-regulatorio-container .connector-h');
                    const regCard = container.querySelector('.op-regulatorio-container .child-anim-card');
                    const stemBottom = container.querySelector('.op-stem-bottom-segment');
                    const coreCard = container.querySelector('#card-operacoes-core');
                    const coreSubtree = container.querySelector('#operacoes-core-tree');
                    const stemFinal = container.querySelector('.op-stem-final');

                    let t = 0;

                    // 1. Desce 1º segmento até TIC e Gestão Operacional
                    if (stemMain) {
                        tl.to(stemMain, { scaleY: 1, duration: 0.18, ease: 'none', clearProps: 'scaleY' }, t);
                        t += 0.17;
                    }
                    // 2. Estica braços de TIC e Gestão Operacional
                    if (ticArm) tl.to(ticArm, { scaleX: 1, duration: 0.15, ease: 'none', clearProps: 'scaleX' }, t);
                    if (gestaoArm) tl.to(gestaoArm, { scaleX: 1, duration: 0.15, ease: 'none', clearProps: 'scaleX' }, t);
                    t += 0.14;
                    // 3. Nascem os cards TIC e Gestão Operacional
                    if (ticCard) {
                        tl.to(ticCard, {
                            autoAlpha: 1, y: 0, rotationX: 0, scale: 1, duration: 0.28,
                            ease: 'back.out(1.4)', clearProps: 'rotationX,scale,transformPerspective'
                        }, t);
                    }
                    if (gestaoCard) {
                        tl.to(gestaoCard, {
                            autoAlpha: 1, y: 0, rotationX: 0, scale: 1, duration: 0.28,
                            ease: 'back.out(1.4)', clearProps: 'rotationX,scale,transformPerspective'
                        }, t + 0.05);
                    }
                    t += 0.16;

                    // 4. Desce 2º segmento até Regulatório
                    if (stemMid) {
                        tl.to(stemMid, { scaleY: 1, duration: 0.18, ease: 'none', clearProps: 'scaleY' }, t);
                        t += 0.17;
                    }
                    // 5. Estica braço de Regulatório e nasce card Regulatório
                    if (regArm) {
                        tl.to(regArm, { scaleX: 1, duration: 0.15, ease: 'none', clearProps: 'scaleX' }, t);
                        t += 0.14;
                    }
                    if (regCard) {
                        tl.to(regCard, {
                            autoAlpha: 1, y: 0, rotationX: 0, scale: 1, duration: 0.28,
                            ease: 'back.out(1.4)', clearProps: 'rotationX,scale,transformPerspective'
                        }, t);
                    }
                    t += 0.16;

                    // 6. Desce 3º segmento até o Núcleo Roxo "Operações"
                    if (stemBottom) {
                        tl.to(stemBottom, { scaleY: 1, duration: 0.22, ease: 'none', clearProps: 'scaleY' }, t);
                        t += 0.21;
                    }
                    // 7. Nasce o card Roxo "Operações" ANTES da linha abaixo dele existir!
                    if (coreCard) {
                        tl.to(coreCard, {
                            autoAlpha: 1, y: 0, rotationX: 0, scale: 1, duration: 0.3,
                            ease: 'back.out(1.5)', clearProps: 'rotationX,scale,transformPerspective'
                        }, t);
                        t += 0.22;
                    }

                    // 8. Se o núcleo Operações estiver expandido, desce a linha final e ramifica as 5 verticais
                    if (coreSubtree && !coreSubtree.classList.contains('collapsed')) {
                        if (stemFinal) {
                            tl.to(stemFinal, { scaleY: 1, duration: 0.2, ease: 'none', clearProps: 'scaleY' }, t);
                            t += 0.19;
                        }
                        scheduleColumnsWave(tl, container.querySelector('#op-row'), t);
                    }
                    return;
                }
            } else {
                if (allCards.length > 0) {
                    tl.to(allCards, { autoAlpha: 0, y: -14, scale: 0.95, duration: 0.18, ease: 'power2.in', stagger: { amount: 0.1, from: 'edges' } });
                }
                if (allLinesV.length > 0) tl.to(allLinesV, { scaleY: 0, duration: 0.14, ease: 'power2.in' }, '-=0.12');
                if (allLinesH.length > 0) tl.to(allLinesH, { scaleX: 0, duration: 0.14, ease: 'power2.in' }, '-=0.12');
                tl.add(() => {
                    container.classList.add('collapsed');
                    updateContainerBounds();
                });
            }
        } catch (error) {
            console.error('Erro na animação GSAP:', error);
            container.classList.toggle('collapsed', !isOpening);
            updateContainerBounds();
        }
    }

    // Agenda a abertura em onda (do centro para as pontas) das colunas de uma linha:
    // Barra Horizontal Superior -> Descida Vertical -> Card de Topo da Coluna -> (Conector -> Card -> Conector -> Card)
    function scheduleColumnsWave(tl, rowEl, startTime) {
        if (!rowEl) return;
        const cols = Array.from(rowEl.querySelectorAll(':scope > .child-col'));
        if (cols.length === 0) return;

        const centerIdx = Math.floor(cols.length / 2);

        cols.forEach((col, colIdx) => {
            const distFromCenter = Math.abs(colIdx - centerIdx);
            let colTime = startTime + (distFromCenter * 0.09);

            const topBar = col.querySelector(':scope > .col-top-bar');
            const topDrop = col.querySelector(':scope > .col-top-drop');

            // 1. Barra horizontal se estende a partir do centro
            if (topBar) {
                tl.to(topBar, { scaleX: 1, duration: 0.14, ease: 'none', clearProps: 'scaleX' }, colTime);
                colTime += 0.1;
            }
            // 2. Tubo vertical desce até o card do topo da coluna
            if (topDrop) {
                tl.to(topDrop, { scaleY: 1, duration: 0.12, ease: 'none', clearProps: 'scaleY' }, colTime);
                colTime += 0.11;
            }

            // 3. Percorre os filhos da coluna em ordem estrita de cima para baixo
            Array.from(col.children).forEach(child => {
                if (child.classList.contains('col-top-bar') || child.classList.contains('col-top-drop')) {
                    return;
                }
                if (child.classList.contains('child-anim-card')) {
                    tl.to(child, {
                        autoAlpha: 1,
                        y: 0,
                        rotationX: 0,
                        scale: 1,
                        duration: 0.28,
                        ease: 'back.out(1.4)',
                        clearProps: 'rotationX,scale,transformPerspective'
                    }, colTime);
                    colTime += 0.16; // Aguarda o card nascer antes de descer a linha para o filho abaixo
                } else if (child.classList.contains('connector-vertical')) {
                    tl.to(child, { scaleY: 1, duration: 0.13, ease: 'none', clearProps: 'scaleY' }, colTime);
                    colTime += 0.12;
                } else if (child.classList.contains('vertical-subtree') && !child.classList.contains('collapsed')) {
                    const logTree = child.querySelector(':scope > .log-tree');
                    if (logTree) {
                        scheduleLogTree(tl, logTree, colTime);
                    } else {
                        colTime = scheduleVerticalChain(tl, Array.from(child.children), colTime);
                    }
                }
            });
        });
    }

    function setCardTargetState(card, shouldOpen) {
        if (!card) return;
        const targetId = card.dataset.target || card.getAttribute('aria-controls');
        if (!targetId) return;

        // Quando recolhe um card pai (ex: "Operação" ou "Operações"), reseta silenciosamente os sub-ramos internos
        // para que, da próxima vez que o usuário abrir, a abertura seja passo a passo (nível por nível)!
        if (!shouldOpen) {
            const targetContainer = document.getElementById(targetId);
            if (targetContainer) {
                targetContainer.querySelectorAll('.card.clickable.expanded').forEach(nestedCard => {
                    syncCardAria(nestedCard, false);
                    const nestedTargetId = nestedCard.dataset.target || nestedCard.getAttribute('aria-controls');
                    if (nestedTargetId) {
                        if (activeTimelines.has(nestedTargetId)) {
                            activeTimelines.get(nestedTargetId).kill();
                            activeTimelines.delete(nestedTargetId);
                        }
                        const nestedEl = document.getElementById(nestedTargetId);
                        if (nestedEl) nestedEl.classList.add('collapsed');
                    }
                });
            }
        }

        const currentlyOpen = isContainerOpen(targetId);
        if (currentlyOpen !== shouldOpen) {
            syncCardAria(card, shouldOpen);
            animateBranch(targetId, shouldOpen);
        } else {
            syncCardAria(card, shouldOpen);
        }
    }

    function toggleCardTarget(card) {
        if (!card) return;
        const targetId = card.dataset.target || card.getAttribute('aria-controls');
        if (!targetId) return;
        const nextState = !isContainerOpen(targetId);
        setCardTargetState(card, nextState);
    }

    function updateAllBorders() {
        const cards = document.querySelectorAll('.card, .card-small');
        cards.forEach(updateCardBorder);
    }

    function updateCardBorder(card) {
        if (card.offsetWidth === 0) return;
        const width = card.classList.contains('card-small') ? 200 : 260;
        const height = card.offsetHeight || 62;
        const svg = card.querySelector('svg');
        if (!svg) return;

        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        const bgRect = svg.querySelector('.border-bg');
        const fgRect = svg.querySelector('.border-fg');

        if (bgRect) {
            bgRect.setAttribute('width', width);
            bgRect.setAttribute('height', height);
        }
        if (fgRect) {
            fgRect.setAttribute('width', width);
            fgRect.setAttribute('height', height);
            const perimeter = 2 * (width + height - 8);
            const cLength = height + 30;
            const gapLength = perimeter - cLength;
            fgRect.style.strokeDasharray = `0 ${gapLength} ${cLength} 0`;
            fgRect.style.strokeDashoffset = 0;
        }
    }

    // --- 1. DRAWER EXECUTIVO DE DETALHES (Alimentado por js/data.js) ---
    function resolvePillarForCard(card) {
        if (card.dataset.pillar) return card.dataset.pillar;
        const treeGroup = card.closest('[data-pillar]');
        if (treeGroup) return treeGroup.dataset.pillar;
        return 'operacao';
    }

    function openDetailDrawer(card) {
        if (!detailDrawer || !card) return;
        const titleEl = card.querySelector('.card-title, h2, h3');
        const subtitleEl = card.querySelector('.card-subtitle, p');
        const title = titleEl ? titleEl.textContent.trim() : 'Unidade Organizacional';
        const subtitle = subtitleEl ? subtitleEl.textContent.trim() : 'Área Operacional';

        const metaRoot = window.ORG_METADATA || { defaultsByPillar: {}, nodes: {} };
        const pillarKey = resolvePillarForCard(card);
        const pillarDefaults = metaRoot.defaultsByPillar[pillarKey] || {
            pillarLabel: 'Governança Corporativa',
            manager: 'Gestão Setorial',
            role: subtitle,
            headcount: 'Equipe dedicada',
            systems: ['TOTVS Protheus ERP', 'BI Corporativo'],
            kpis: ['Cumprimento de SLA', 'Conformidade SGI'],
            responsibilities: ['Execução e controle dos processos operacionais da área.']
        };
        const nodeData = metaRoot.nodes[title] || {};

        document.querySelectorAll('.card.is-selected-card').forEach(c => c.classList.remove('is-selected-card'));
        card.classList.add('is-selected-card');

        drawerPillarBadge.textContent = pillarDefaults.pillarLabel;
        drawerCode.textContent = nodeData.code || `${pillarKey.slice(0, 3).toUpperCase()}-UN`;
        drawerTitle.textContent = title;
        drawerSubtitle.textContent = nodeData.role || subtitle || pillarDefaults.role;
        drawerManager.textContent = nodeData.manager || pillarDefaults.manager;
        drawerHeadcount.textContent = nodeData.headcount || pillarDefaults.headcount;

        const responsibilities = nodeData.responsibilities || [
            `Gestão direta das rotinas de ${title} (${subtitle}).`,
            ...pillarDefaults.responsibilities.slice(0, 2)
        ];
        drawerResponsibilities.replaceChildren();
        responsibilities.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            drawerResponsibilities.appendChild(li);
        });

        const kpis = nodeData.kpis || pillarDefaults.kpis;
        drawerKpis.replaceChildren();
        kpis.forEach(kpi => {
            const span = document.createElement('span');
            span.className = 'drawer-tag';
            span.textContent = kpi;
            drawerKpis.appendChild(span);
        });

        const systems = nodeData.systems || pillarDefaults.systems;
        drawerSystems.replaceChildren();
        systems.forEach(sys => {
            const span = document.createElement('span');
            span.className = 'drawer-tag';
            span.textContent = sys;
            drawerSystems.appendChild(span);
        });

        detailDrawer.classList.remove('is-hidden');
        detailDrawer.setAttribute('aria-hidden', 'false');
        drawerBackdrop.classList.remove('is-hidden');
    }

    function closeDetailDrawer() {
        if (!detailDrawer) return;
        detailDrawer.classList.add('is-hidden');
        detailDrawer.setAttribute('aria-hidden', 'true');
        drawerBackdrop.classList.add('is-hidden');
        document.querySelectorAll('.card.is-selected-card').forEach(c => c.classList.remove('is-selected-card'));
    }

    if (btnDrawerClose) btnDrawerClose.addEventListener('click', closeDetailDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDetailDrawer);

    document.querySelectorAll('.card').forEach(card => {
        if (card.classList.contains('clickable')) {
            card.addEventListener('click', function (event) {
                if (pointerMoved) return;
                event.stopPropagation();
                toggleCardTarget(card);
            });
            card.addEventListener('keydown', function (event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    event.stopPropagation();
                    toggleCardTarget(card);
                }
            });
        } else {
            card.setAttribute('tabindex', '0');
            card.addEventListener('click', function (event) {
                if (pointerMoved) return;
                event.stopPropagation();
                openDetailDrawer(card);
            });
            card.addEventListener('keydown', function (event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    event.stopPropagation();
                    openDetailDrawer(card);
                }
            });
        }
    });

    // --- 2. BUSCA INSTANTÂNEA (SPOTLIGHT) & AUTO-EXPANSÃO MULTINÍVEL ---
    function normalizeText(str) {
        return String(str || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
    }

    function runSearch(rawQuery) {
        const query = normalizeText(rawQuery);
        const allCards = Array.from(document.querySelectorAll('.card'));

        if (!query) {
            allCards.forEach(c => {
                c.classList.remove('is-search-match', 'is-search-dimmed');
            });
            if (searchCountBadge) searchCountBadge.classList.add('is-hidden');
            if (btnSearchClear) btnSearchClear.classList.add('is-hidden');
            return;
        }

        if (btnSearchClear) btnSearchClear.classList.remove('is-hidden');

        let matchCount = 0;

        allCards.forEach(card => {
            const text = normalizeText(card.textContent);
            const isMatch = text.includes(query);
            card.classList.toggle('is-search-match', isMatch);
            card.classList.toggle('is-search-dimmed', !isMatch);

            if (isMatch) {
                matchCount++;
                if (card.closest('#financeiro-tree')) setCardTargetState(cardFinanceiro, true);
                if (card.closest('#operacao-tree')) setCardTargetState(cardOperacao, true);
                if (card.closest('#operacoes-core-tree')) setCardTargetState(cardOperacoesCore, true);
                if (card.closest('#comercial-tree')) setCardTargetState(cardComercial, true);

                verticalCards.forEach(vCard => {
                    const targetId = vCard.dataset.target;
                    if (targetId && card.closest(`#${targetId}`)) {
                        setCardTargetState(vCard, true);
                    }
                });
            }
        });

        if (searchCountBadge) {
            searchCountBadge.textContent = `${matchCount}`;
            searchCountBadge.classList.remove('is-hidden');
        }
    }

    if (searchInput) {
        searchInput.addEventListener('input', e => runSearch(e.target.value));
    }

    if (btnSearchClear) {
        btnSearchClear.addEventListener('click', () => {
            if (searchInput) {
                searchInput.value = '';
                runSearch('');
                searchInput.focus();
            }
        });
    }

    document.addEventListener('keydown', function (event) {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            if (searchInput) searchInput.focus();
        } else if (event.key === 'Escape') {
            if (detailDrawer && !detailDrawer.classList.contains('is-hidden')) {
                closeDetailDrawer();
            } else if (searchInput && searchInput.value) {
                searchInput.value = '';
                runSearch('');
            }
        }
    });

    // --- 3. FILTROS RÁPIDOS DE PILAR ---
    function expandAllOperationSubtrees() {
        setCardTargetState(cardOperacoesCore, true);
        verticalCards.forEach(vCard => setCardTargetState(vCard, true));
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach(b => {
                const active = b === btn;
                b.classList.toggle('is-active', active);
                b.setAttribute('aria-pressed', String(active));
            });

            if (filter === 'all') {
                setCardTargetState(cardFinanceiro, true);
                setCardTargetState(cardOperacao, true);
                expandAllOperationSubtrees();
                setCardTargetState(cardComercial, true);
            } else if (filter === 'fin') {
                setCardTargetState(cardFinanceiro, true);
                setCardTargetState(cardOperacao, false);
                setCardTargetState(cardComercial, false);
            } else if (filter === 'op') {
                setCardTargetState(cardFinanceiro, false);
                setCardTargetState(cardOperacao, true);
                setCardTargetState(cardComercial, false);
            } else if (filter === 'com') {
                setCardTargetState(cardFinanceiro, false);
                setCardTargetState(cardOperacao, false);
                setCardTargetState(cardComercial, true);
            }
        });
    });

    // --- 4. CANVAS PAN & DRAG (Arrastar com Mouse + Ctrl+Wheel Zoom) ---
    panContainer.addEventListener('mousedown', function (event) {
        if (event.button !== 0) return;
        if (event.target.closest('.top-toolbar, .detail-drawer')) return;
        isPanning = true;
        pointerMoved = false;
        startPanX = event.clientX - panX;
        startPanY = event.clientY - panY;
        panContainer.classList.add('is-panning');
    });

    window.addEventListener('mousemove', function (event) {
        if (!isPanning) return;
        const dx = event.clientX - startPanX - panX;
        const dy = event.clientY - startPanY - panY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
            pointerMoved = true;
        }
        panX = event.clientX - startPanX;
        panY = event.clientY - startPanY;
        renderTransform();
    });

    window.addEventListener('mouseup', function () {
        if (!isPanning) return;
        isPanning = false;
        panContainer.classList.remove('is-panning');
        setTimeout(() => { pointerMoved = false; }, 30);
    });

    panContainer.addEventListener('wheel', function (event) {
        if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            const delta = event.deltaY < 0 ? 0.08 : -0.08;
            applyScaleAndLayout(currentScale + delta, false);
        }
    }, { passive: false });

    // --- 5. DARK MODE EXECUTIVO ---
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (themeToggleLabel) {
            themeToggleLabel.textContent = theme === 'dark' ? 'Modo Claro' : 'Modo Escuro';
        }
        try {
            localStorage.setItem('org-theme', theme);
        } catch {
            // Ignora restrições de storage
        }
    }

    if (btnThemeToggle) {
        btnThemeToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') || 'light';
            setTheme(current === 'dark' ? 'light' : 'dark');
        });
    }

    try {
        const savedTheme = localStorage.getItem('org-theme');
        if (savedTheme === 'dark' || savedTheme === 'light') {
            setTheme(savedTheme);
        }
    } catch {
        // Default light
    }

    // --- 6. EXPORTAÇÃO / IMPRESSÃO PDF ---
    if (btnPrint) {
        btnPrint.addEventListener('click', () => {
            window.print();
        });
    }

    // --- CONTROLES DE EXPANSÃO, ZOOM E CENTRALIZAÇÃO ---
    if (btnExpandAll) {
        btnExpandAll.addEventListener('click', () => {
            setCardTargetState(cardFinanceiro, true);
            setCardTargetState(cardOperacao, true);
            expandAllOperationSubtrees();
            setCardTargetState(cardComercial, true);
        });
    }

    if (btnCollapseAll) {
        btnCollapseAll.addEventListener('click', () => {
            setCardTargetState(cardFinanceiro, false);
            setCardTargetState(cardOperacao, false);
            setCardTargetState(cardComercial, false);
        });
    }

    if (btnZoomIn) {
        btnZoomIn.addEventListener('click', () => applyScaleAndLayout(currentScale + 0.1, false));
    }

    if (btnZoomOut) {
        btnZoomOut.addEventListener('click', () => applyScaleAndLayout(currentScale - 0.1, false));
    }

    if (btnZoomReset) {
        btnZoomReset.addEventListener('click', () => {
            const viewportW = document.documentElement.clientWidth || window.innerWidth;
            const naturalW = Math.max(chartContent.scrollWidth || 0, chartContent.offsetWidth || 0, 2160);
            const fitScale = Math.min(1, Math.max(160, viewportW - 24) / naturalW);
            applyScaleAndLayout(fitScale, false);
        });
    }

    if (btnCenterView) {
        btnCenterView.addEventListener('click', centerAndFitToScreen);
    }

    // Centraliza apenas na carga inicial e ao redimensionar a janela
    centerAndFitToScreen();
    window.addEventListener('load', centerAndFitToScreen);
    window.addEventListener('resize', centerAndFitToScreen);
});
