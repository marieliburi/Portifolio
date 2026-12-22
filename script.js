/* ==========================================================================
   MARIELI BURI — PORTFÓLIO (VANILLA JAVASCRIPT)
   Recursos: Scroll Reveal, Scrollspy, Menu Mobile, Efeito de Digitação,
             Alternância de Tema, Orçamentos (WhatsApp/E-mail), Arquivo e Cópia
   ========================================================================== */

// Configurações de contato para o formulário de orçamento (edite aqui facilmente)
const WHATSAPP_NUMBER = "5514997747527";
const CONTACT_EMAIL = "mariburi2105@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    initThemeToggle();
    initMobileMenu();
    initHeaderScrollState();
    initScrollProgress();
    initScrollSpy();
    initScrollReveal(prefersReducedMotion);
    initTypingEffect(prefersReducedMotion);
    initHeroNetwork(prefersReducedMotion);
    initSolutionsCarousel(prefersReducedMotion);
    initQuoteForm();
    initArchiveToggle();
    initCopyButtons();
    initCurrentYear();
});

/* ==========================================================================
   1. ALTERNÂNCIA DE TEMA (DARK MODE PADRÃO / LIGHT MODE OPCIONAL)
   ========================================================================== */
function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    const root = document.documentElement;
    if (!toggleBtn) return;

    const savedTheme = localStorage.getItem("portfolio-theme");
    const initialTheme = savedTheme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", initialTheme);

    toggleBtn.addEventListener("click", () => {
        const current = root.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("portfolio-theme", next);
    });
}

/* ==========================================================================
   2. MENU MOBILE (HAMBÚRGUER ACESSÍVEL)
   ========================================================================== */
function initMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    if (!menuToggle || !mainNav) return;

    const closeMenu = () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
    };

    const openMenu = () => {
        mainNav.classList.add("is-open");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Fechar menu de navegação");
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.contains("is-open");
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Fecha ao clicar em qualquer link do menu
    mainNav.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Fecha ao pressionar ESC
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
            closeMenu();
            menuToggle.focus();
        }
    });

    // Fecha ao clicar fora da navbar
    document.addEventListener("click", (event) => {
        if (
            mainNav.classList.contains("is-open") &&
            !mainNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });
}

/* ==========================================================================
   3. ESTADO DA NAVBAR AO ROLAR A PÁGINA
   ========================================================================== */
function initHeaderScrollState() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const updateHeader = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 16);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
}

/* ==========================================================================
   3B. BARRA DE PROGRESSO DE LEITURA ("FIO DE DADOS" NO TOPO)
   ========================================================================== */
function initScrollProgress() {
    const bar = document.getElementById("scroll-progress-bar");
    if (!bar) return;

    let ticking = false;

    const updateProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        bar.style.transform = `scaleX(${progress})`;
        ticking = false;
    };

    const requestUpdate = () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateProgress);
        }
    };

    updateProgress();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
}

/* ==========================================================================
   4. SCROLLSPY — DESTAQUE AUTOMÁTICO DA SEÇÃO ATIVA NA NAVEGAÇÃO
   ========================================================================== */
function initScrollSpy() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    if (!sections.length || !navLinks.length) return;

    const setActiveLink = (id) => {
        navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", isMatch);
            if (isMatch) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveLink(entry.target.id);
                }
            });
        },
        {
            rootMargin: "-35% 0px -55% 0px",
            threshold: 0,
        }
    );

    sections.forEach((section) => observer.observe(section));
}

/* ==========================================================================
   5. SCROLL REVEAL (INTERSECTION OBSERVER + STAGGER ESCALONADO)
   ========================================================================== */
function initScrollReveal(prefersReducedMotion) {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        elements.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    // Aplica stagger curto (60ms) entre irmãos nos grupos de cards
    const staggerContainers = document.querySelectorAll(
        ".about-grid, .skills-grid, .timeline, .projects-grid, .models-grid"
    );
    staggerContainers.forEach((container) => {
        const items = container.querySelectorAll(":scope > .reveal");
        items.forEach((item, index) => {
            item.style.setProperty("--reveal-delay", `${index * 60}ms`);
        });
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    target.classList.add("is-visible");
                    observer.unobserve(target);

                    // Zera o delay após a primeira entrada para manter hovers instantâneos
                    window.setTimeout(() => {
                        target.style.setProperty("--reveal-delay", "0ms");
                    }, 450);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px",
        }
    );

    elements.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   6. HERO — EFEITO DE DIGITAÇÃO / ALTERNÂNCIA DE CARGOS
   ========================================================================== */
function initTypingEffect(prefersReducedMotion) {
    const target = document.getElementById("typed-role");
    if (!target) return;

    const roles = [
        "Desenvolvedora de Software | Ciência de Dados & IA",
        "Pesquisadora de Iniciação Científica (PIBICT-CEETEPS)",
        "Visão Computacional, Deep Learning & Dados Geoespaciais",
        "Desenvolvimento Full-Stack Web & Desktop",
    ];

    if (prefersReducedMotion) {
        target.textContent = roles[0];
        return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    target.textContent = "";

    const tick = () => {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            charIndex -= 1;
            target.textContent = currentRole.slice(0, charIndex);
        } else {
            charIndex += 1;
            target.textContent = currentRole.slice(0, charIndex);
        }

        let delay = isDeleting ? 26 : 48;

        if (!isDeleting && charIndex === currentRole.length) {
            delay = 2400;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 340;
        }

        window.setTimeout(tick, delay);
    };

    window.setTimeout(tick, 250);
}

/* ==========================================================================
   6B. CARROSSEL VITRINE "O QUE EU POSSO FAZER" (FADE RÁPIDO · AUTOPLAY 3.5s)
   ========================================================================== */
function initSolutionsCarousel(prefersReducedMotion) {
    const carousel = document.getElementById("solutions-carousel");
    const slides = Array.from(document.querySelectorAll("#carousel-stage .carousel-slide"));
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const dots = Array.from(document.querySelectorAll("#carousel-dots .carousel-dot"));
    const detailsInput = document.getElementById("quote-details");
    const formSection = document.getElementById("form-orcamento");

    if (!carousel || !slides.length || !dots.length) return;

    const AUTOPLAY_DURATION = 3500;
    const totalSlides = slides.length;
    let currentIndex = 0;
    let autoplayTimer = null;

    const stopAutoplay = () => {
        if (autoplayTimer !== null) {
            window.clearInterval(autoplayTimer);
            autoplayTimer = null;
        }
    };

    const startAutoplay = () => {
        stopAutoplay();
        if (document.hidden) return;
        autoplayTimer = window.setInterval(() => {
            goToSlide(currentIndex + 1, false);
        }, AUTOPLAY_DURATION);
    };

    const goToSlide = (nextIndex, resetTimer = true) => {
        const targetIndex = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
        if (targetIndex === currentIndex && !resetTimer) return;

        slides.forEach((slide, i) => {
            const isActive = i === targetIndex;
            slide.classList.toggle("is-active", isActive);
            slide.setAttribute("aria-hidden", String(!isActive));
        });

        currentIndex = targetIndex;

        dots.forEach((dot, i) => {
            const isActive = i === currentIndex;
            dot.classList.toggle("is-active", isActive);
            dot.setAttribute("aria-selected", String(isActive));
        });

        if (resetTimer) {
            startAutoplay();
        }
    };

    if (prevBtn) {
        prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1, true));
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1, true));
    }

    dots.forEach((dot) => {
        dot.addEventListener("click", () => {
            const target = Number(dot.getAttribute("data-slide"));
            if (!Number.isNaN(target)) {
                goToSlide(target, true);
            }
        });
    });

    // Clique no card/legenda rola até o formulário e preenche o tema se vazio
    slides.forEach((slide) => {
        slide.addEventListener("click", (event) => {
            event.preventDefault();
            const theme = slide.getAttribute("data-focus-quote");
            if (detailsInput && theme && !detailsInput.value.trim()) {
                detailsInput.value = `Tenho interesse em: ${theme}. `;
            }
            if (formSection) {
                formSection.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                    block: "start",
                });
            }
            if (detailsInput) {
                window.setTimeout(() => detailsInput.focus({ preventScroll: true }), prefersReducedMotion ? 0 : 400);
            }
        });
    });

    carousel.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            goToSlide(currentIndex - 1, true);
        } else if (event.key === "ArrowRight") {
            goToSlide(currentIndex + 1, true);
        }
    });

    // Suporte a swipe horizontal no mobile
    let touchStartX = 0;
    let touchStartY = 0;

    carousel.addEventListener(
        "touchstart",
        (event) => {
            if (!event.touches.length) return;
            touchStartX = event.touches[0].clientX;
            touchStartY = event.touches[0].clientY;
        },
        { passive: true }
    );

    carousel.addEventListener(
        "touchend",
        (event) => {
            if (event.changedTouches.length) {
                const dx = event.changedTouches[0].clientX - touchStartX;
                const dy = event.changedTouches[0].clientY - touchStartY;

                if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
                    if (dx < 0) {
                        goToSlide(currentIndex + 1, true);
                    } else {
                        goToSlide(currentIndex - 1, true);
                    }
                }
            }
        },
        { passive: true }
    );

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopAutoplay();
        } else {
            startAutoplay();
        }
    });

    startAutoplay();
}

/* ==========================================================================
   7. CONTRATAÇÃO & FORMULÁRIO DE ORÇAMENTO (WHATSAPP + E-MAIL)
   ========================================================================== */
function initQuoteForm() {
    const form = document.getElementById("quote-form");
    const nameInput = document.getElementById("quote-name");
    const deadlineInput = document.getElementById("quote-deadline");
    const detailsInput = document.getElementById("quote-details");
    const feedbackEl = document.getElementById("quote-feedback");
    const whatsappBtn = document.getElementById("btn-quote-whatsapp");
    const emailBtn = document.getElementById("btn-quote-email");
    const formSection = document.getElementById("form-orcamento");

    if (!form || !nameInput || !deadlineInput || !detailsInput) return;

    // Botões dos cards de modelo ("Orçar Projeto" / "Contratar por Hora")
    document.querySelectorAll("[data-select-model]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetModel = btn.getAttribute("data-select-model");
            const radio = form.querySelector(`input[name="quote-model"][value="${targetModel}"]`);
            if (radio) {
                radio.checked = true;
            }
            if (formSection) {
                formSection.scrollIntoView({ behavior: "smooth", block: "start" });
            }
            window.setTimeout(() => nameInput.focus({ preventScroll: true }), 420);
        });
    });

    // Limpa estado de erro ao digitar
    [nameInput, detailsInput].forEach((input) => {
        input.addEventListener("input", () => {
            input.classList.remove("is-invalid");
            if (feedbackEl && feedbackEl.classList.contains("is-error")) {
                feedbackEl.textContent = "";
                feedbackEl.classList.remove("is-error");
            }
        });
    });

    const collectAndValidate = () => {
        const name = nameInput.value.trim();
        const details = detailsInput.value.trim();
        const selectedModel = form.querySelector('input[name="quote-model"]:checked')?.value || "Por Projeto";
        const deadline = deadlineInput.value.trim();

        nameInput.classList.toggle("is-invalid", !name);
        detailsInput.classList.toggle("is-invalid", !details);

        if (!name || !details) {
            if (feedbackEl) {
                feedbackEl.textContent = "Por favor, preencha seu nome/empresa e um breve resumo da demanda.";
                feedbackEl.classList.add("is-error");
            }
            (!name ? nameInput : detailsInput).focus();
            return null;
        }

        if (feedbackEl) {
            feedbackEl.textContent = "";
            feedbackEl.classList.remove("is-error");
        }

        return { name, selectedModel, deadline, details };
    };

    const buildMessage = (data) => {
        const previsao = data.deadline || "A combinar";
        return [
            "Olá Marieli! Gostaria de solicitar um orçamento:",
            `- Nome/Empresa: ${data.name}`,
            `- Modelo: ${data.selectedModel}`,
            `- Previsão: ${previsao}`,
            `- Demanda: ${data.details}`,
        ].join("\n");
    };

    if (whatsappBtn) {
        whatsappBtn.addEventListener("click", () => {
            const data = collectAndValidate();
            if (!data) return;

            const message = buildMessage(data);
            const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            window.open(url, "_blank", "noopener,noreferrer");

            if (feedbackEl) {
                feedbackEl.textContent = "Abrindo WhatsApp com o seu pedido preenchido...";
            }
        });
    }

    if (emailBtn) {
        emailBtn.addEventListener("click", () => {
            const data = collectAndValidate();
            if (!data) return;

            const subject = "Solicitação de Orçamento";
            const body = buildMessage(data);
            const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailtoUrl;

            if (feedbackEl) {
                feedbackEl.textContent = "Abrindo seu aplicativo de e-mail com os dados preenchidos...";
            }
        });
    }
}

/* ==========================================================================
   8. SEÇÃO RETRÁTIL DE PROJETOS ANTERIORES
   ========================================================================== */
function initArchiveToggle() {
    const toggleBtn = document.getElementById("archive-toggle");
    const archiveGrid = document.getElementById("archive-projects");
    if (!toggleBtn || !archiveGrid) return;

    const labelSpan = toggleBtn.querySelector("span");

    toggleBtn.addEventListener("click", () => {
        const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
        const nextExpanded = !isExpanded;

        toggleBtn.setAttribute("aria-expanded", String(nextExpanded));
        archiveGrid.hidden = !nextExpanded;

        if (labelSpan) {
            labelSpan.textContent = nextExpanded
                ? "Ocultar projetos acadêmicos e anteriores"
                : "Ver projetos acadêmicos e anteriores (6)";
        }
    });
}

/* ==========================================================================
   8. CÓPIA RÁPIDA DE E-MAIL PARA A ÁREA DE TRANSFERÊNCIA
   ========================================================================== */
function initCopyButtons() {
    const buttons = document.querySelectorAll("[data-copy]");
    if (!buttons.length) return;

    buttons.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const textToCopy = btn.getAttribute("data-copy");
            if (!textToCopy) return;

            try {
                await navigator.clipboard.writeText(textToCopy);
                const originalText = btn.textContent;
                btn.textContent = "Copiado!";
                btn.classList.add("is-copied");

                window.setTimeout(() => {
                    btn.textContent = originalText;
                    btn.classList.remove("is-copied");
                }, 2000);
            } catch {
                // Fallback discreto caso o navegador bloqueie clipboard em file://
                window.location.href = `mailto:${textToCopy}`;
            }
        });
    });
}

/* ==========================================================================
   9. ANO ATUAL AUTOMÁTICO NO RODAPÉ
   ========================================================================== */
function initCurrentYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}

/* ==========================================================================
   10. GRAFO / REDE DE NÓS INTERATIVA EM CANVAS PURO
   ========================================================================== */
function initHeroNetwork(prefersReducedMotion) {
    const canvas = document.getElementById("hero-network");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const NODE_COUNT = 40;
    const MAX_LINK_DIST = 115;
    const MOUSE_RADIUS = 140;
    const PADDING = 12;
    const MAX_SPEED = 0.42;

    let width = 0;
    let height = 0;
    let nodes = [];
    let isVisible = true;
    let animationId = null;

    const mouse = {
        x: 0,
        y: 0,
        active: false,
    };

    const createNodes = () => {
        nodes = [];
        for (let i = 0; i < NODE_COUNT; i += 1) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 0.14 + Math.random() * 0.22;
            nodes.push({
                x: PADDING + Math.random() * Math.max(1, width - PADDING * 2),
                y: PADDING + Math.random() * Math.max(1, height - PADDING * 2),
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                radius: 1.8 + Math.random() * 1.1,
            });
        }
    };

    const getPalette = () => {
        const isLight = document.documentElement.getAttribute("data-theme") === "light";
        return isLight
            ? { node: "76, 83, 114", link: "76, 83, 114", accent: "91, 70, 232" }
            : { node: "212, 218, 240", link: "180, 186, 211", accent: "124, 108, 246" };
    };

    const resize = () => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const prevWidth = width;
        const prevHeight = height;

        width = rect.width;
        height = rect.height;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (!nodes.length) {
            createNodes();
        } else if (prevWidth && prevHeight) {
            // Reposiciona proporcionalmente ao redimensionar a tela
            const scaleX = width / prevWidth;
            const scaleY = height / prevHeight;
            nodes.forEach((n) => {
                n.x = Math.min(width - PADDING, Math.max(PADDING, n.x * scaleX));
                n.y = Math.min(height - PADDING, Math.max(PADDING, n.y * scaleY));
            });
        }

        if (prefersReducedMotion) {
            drawFrame();
        }
    };

    const updatePhysics = () => {
        for (let i = 0; i < nodes.length; i += 1) {
            const node = nodes[i];

            // Atração sutil quando o cursor se aproxima do nó
            if (mouse.active) {
                const dx = mouse.x - node.x;
                const dy = mouse.y - node.y;
                const dist = Math.hypot(dx, dy);

                if (dist > 18 && dist < MOUSE_RADIUS) {
                    const pull = (1 - dist / MOUSE_RADIUS) * 0.012;
                    node.vx += (dx / dist) * pull;
                    node.vy += (dy / dist) * pull;
                }
            }

            // Limita a velocidade para manter o movimento calmo e orgânico
            const speed = Math.hypot(node.vx, node.vy);
            if (speed > MAX_SPEED) {
                node.vx = (node.vx / speed) * MAX_SPEED;
                node.vy = (node.vy / speed) * MAX_SPEED;
            }

            node.x += node.vx;
            node.y += node.vy;

            // Rebote suave nas bordas do canvas
            if (node.x <= PADDING) {
                node.x = PADDING;
                node.vx = Math.abs(node.vx);
            } else if (node.x >= width - PADDING) {
                node.x = width - PADDING;
                node.vx = -Math.abs(node.vx);
            }

            if (node.y <= PADDING) {
                node.y = PADDING;
                node.vy = Math.abs(node.vy);
            } else if (node.y >= height - PADDING) {
                node.y = height - PADDING;
                node.vy = -Math.abs(node.vy);
            }
        }
    };

    const drawFrame = () => {
        if (!width || !height) return;

        ctx.clearRect(0, 0, width, height);
        const palette = getPalette();

        ctx.lineWidth = 1;

        // Conexões entre nós próximos
        for (let i = 0; i < nodes.length; i += 1) {
            const a = nodes[i];

            for (let j = i + 1; j < nodes.length; j += 1) {
                const b = nodes[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dist = Math.hypot(dx, dy);

                if (dist < MAX_LINK_DIST) {
                    const alpha = (1 - dist / MAX_LINK_DIST) * 0.34;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = `rgba(${palette.link}, ${alpha.toFixed(3)})`;
                    ctx.stroke();
                }
            }
        }

        // Conexões em roxo de destaque com o cursor
        if (mouse.active) {
            for (let i = 0; i < nodes.length; i += 1) {
                const node = nodes[i];
                const dist = Math.hypot(mouse.x - node.x, mouse.y - node.y);

                if (dist < MOUSE_RADIUS) {
                    const alpha = (1 - dist / MOUSE_RADIUS) * 0.72;
                    ctx.beginPath();
                    ctx.moveTo(node.x, node.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(${palette.accent}, ${alpha.toFixed(3)})`;
                    ctx.stroke();
                }
            }
        }

        // Desenho dos nós
        for (let i = 0; i < nodes.length; i += 1) {
            const node = nodes[i];
            const nearMouse = mouse.active && Math.hypot(mouse.x - node.x, mouse.y - node.y) < MOUSE_RADIUS;

            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = nearMouse
                ? `rgba(${palette.accent}, 0.92)`
                : `rgba(${palette.node}, 0.72)`;
            ctx.fill();
        }
    };

    const animate = () => {
        if (!isVisible) {
            animationId = null;
            return;
        }

        updatePhysics();
        drawFrame();
        animationId = window.requestAnimationFrame(animate);
    };

    canvas.addEventListener("mousemove", (event) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;
        mouse.active = true;

        if (prefersReducedMotion) {
            drawFrame();
        }
    });

    canvas.addEventListener("mouseleave", () => {
        mouse.active = false;
        if (prefersReducedMotion) {
            drawFrame();
        }
    });

    // Adapta as cores imediatamente ao alternar Dark/Light mode
    const themeObserver = new MutationObserver(() => {
        if (prefersReducedMotion || !isVisible) {
            drawFrame();
        }
    });
    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
    });

    // Pausa o loop fora da viewport para economizar recursos
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
        const visibilityObserver = new IntersectionObserver(
            (entries) => {
                isVisible = entries[0].isIntersecting;
                if (isVisible && animationId === null) {
                    animate();
                }
            },
            { threshold: 0.05 }
        );
        visibilityObserver.observe(canvas);
    }

    if ("ResizeObserver" in window) {
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
    } else {
        window.addEventListener("resize", resize, { passive: true });
    }

    resize();

    if (prefersReducedMotion) {
        drawFrame();
    } else {
        animate();
    }
}
