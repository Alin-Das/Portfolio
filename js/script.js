document.addEventListener("DOMContentLoaded", () => {
    // 0. Cyberpunk Boot Loader Sequence
    const cyberLoader = document.getElementById("cyber-loader");
    const barFill = document.getElementById("cyber-bar-fill");
    const percentEl = document.getElementById("cyber-percent");
    const statusEl = document.getElementById("cyber-status");
    const badgeTextEl = document.getElementById("cyber-badge-text");
    const terminalEl = document.getElementById("cyber-terminal");
    const hexEl = document.getElementById("cyber-hex");
    const skipBtn = document.getElementById("cyber-skip-btn");

    // 1. Dynamic Footer Year
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Typing Role Animation
    const typedEl = document.getElementById("typed-role");
    const roles = [
        "Frontend Developer",
        "UI/UX Designer",
        "Full-Stack CSE Student"
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingStarted = false;

    function typeRole() {
        if (!typedEl) return;
        const currentRole = roles[roleIdx];

        if (isDeleting) {
            charIdx--;
            typedEl.textContent = currentRole.substring(0, charIdx);
        } else {
            charIdx++;
            typedEl.textContent = currentRole.substring(0, charIdx);
        }

        let delay = isDeleting ? 50 : 90;

        if (!isDeleting && charIdx === currentRole.length) {
            delay = 1600;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            delay = 350;
        }

        setTimeout(typeRole, delay);
    }

    function startTypingRole() {
        if (typingStarted) return;
        typingStarted = true;
        if (typedEl) typedEl.textContent = "";
        typeRole();
    }

    if (cyberLoader) {
        const bootSteps = [
            { threshold: 6, cmd: "BOOTING KERNEL // UI_ENGINE_v4.2", tag: "[OK]", status: "MOUNTING CORE..." },
            { threshold: 32, cmd: "LOADING STACK // REACT + NEXT.JS", tag: "[OK]", status: "COMPILING MODULES..." },
            { threshold: 62, cmd: "SYNCING DESIGN // FIGMA_MATRIX", tag: "[OK]", status: "CALIBRATING SHADERS..." },
            { threshold: 88, cmd: "VERIFYING IDENTITY // ALIN_DAS", tag: "[READY]", status: "ACCESS GRANTED" }
        ];
        let renderedSteps = 0;
        let loaderClosed = false;
        let rafId = null;

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const bootDuration = prefersReducedMotion ? 550 : 2150;
        const startTime = performance.now();

        const appendBootLine = (cmd, tag) => {
            if (!terminalEl) return;
            const line = document.createElement("div");
            line.className = "cyber-terminal-line";

            const left = document.createElement("span");
            const prompt = document.createElement("span");
            prompt.className = "prompt";
            prompt.textContent = ">";
            left.appendChild(prompt);
            left.appendChild(document.createTextNode(cmd));

            const right = document.createElement("span");
            right.className = "ok";
            right.textContent = tag;

            line.appendChild(left);
            line.appendChild(right);
            terminalEl.appendChild(line);
        };

        const openShutters = (immediate = false) => {
            if (loaderClosed) return;
            loaderClosed = true;
            if (rafId) cancelAnimationFrame(rafId);

            if (barFill) barFill.style.width = "100%";
            if (percentEl) percentEl.textContent = "100%";
            if (statusEl) statusEl.textContent = "SYSTEM ONLINE // WELCOME";
            if (badgeTextEl) badgeTextEl.textContent = "LINK ESTABLISHED";
            cyberLoader.classList.add("is-complete");

            const launchDelay = immediate || prefersReducedMotion ? 40 : 240;

            setTimeout(() => {
                document.body.classList.remove("is-loading");
                cyberLoader.classList.add("is-opening");
                startTypingRole();

                setTimeout(() => {
                    cyberLoader.classList.add("is-hidden");
                    cyberLoader.setAttribute("aria-hidden", "true");
                }, 800);
            }, launchDelay);
        };

        const updateBoot = (now) => {
            if (loaderClosed) return;
            const elapsed = now - startTime;
            const raw = Math.min(elapsed / bootDuration, 1);
            // Cyberpunk stepped surge curve
            const eased = raw < 1
                ? Math.min(99, Math.floor((1 - Math.pow(1 - raw, 2.4)) * 100))
                : 100;

            if (barFill) barFill.style.width = `${eased}%`;
            if (percentEl) percentEl.textContent = `${String(eased).padStart(2, "0")}%`;

            if (hexEl && !prefersReducedMotion) {
                const randHex = Math.floor(0x100000 + Math.random() * 0xEFFFFF)
                    .toString(16)
                    .toUpperCase();
                hexEl.textContent = `MEM // 0x${randHex}`;
            }

            while (renderedSteps < bootSteps.length && eased >= bootSteps[renderedSteps].threshold) {
                const step = bootSteps[renderedSteps];
                appendBootLine(step.cmd, step.tag);
                if (statusEl) statusEl.textContent = step.status;
                renderedSteps++;
            }

            if (raw < 1) {
                rafId = requestAnimationFrame(updateBoot);
            } else {
                openShutters(false);
            }
        };

        if (typedEl) typedEl.textContent = "";
        rafId = requestAnimationFrame(updateBoot);

        if (skipBtn) {
            skipBtn.addEventListener("click", () => openShutters(true));
        }

        document.addEventListener("keydown", (e) => {
            if (!loaderClosed && e.key === "Escape") {
                openShutters(true);
            }
        });

        // Hard failsafe so the page is never blocked
        setTimeout(() => openShutters(true), 4000);
    } else {
        document.body.classList.remove("is-loading");
        startTypingRole();
    }

    // 3. Mobile Navigation Toggle
    const menuIcon = document.getElementById("menu-icon");
    const navLinks = document.getElementById("nav-links");

    if (menuIcon && navLinks) {
        const toggleMenu = () => {
            navLinks.classList.toggle("open");
            menuIcon.classList.toggle("bx-x");
        };

        menuIcon.addEventListener("click", toggleMenu);
        menuIcon.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleMenu();
            }
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuIcon.classList.remove("bx-x");
            });
        });
    }

    // 4. Navbar Scroll Shadow & Active Section Spy
    const navbar = document.getElementById("navbar");
    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-links li");

    function handleScroll() {
        const scrollY = window.scrollY;

        if (navbar) {
            navbar.classList.toggle("scrolled", scrollY > 40);
        }

        sections.forEach((sec) => {
            const top = sec.offsetTop - 140;
            const height = sec.offsetHeight;
            const id = sec.getAttribute("id");

            if (scrollY >= top && scrollY < top + height) {
                navItems.forEach((li) => {
                    li.classList.remove("active");
                    const link = li.querySelector(`a[href="#${id}"]`);
                    if (link) li.classList.add("active");
                });
            }
        });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // 5. Project Filter Tabs
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");
            projectCards.forEach((card) => {
                const cat = card.getAttribute("data-category");
                const show = filter === "all" || cat === filter;
                card.classList.toggle("hidden", !show);
            });
        });
    });

    // 6. Contact Form (Mailto Launch + Feedback)
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("sender-name").value.trim();
            const email = document.getElementById("sender-email").value.trim();
            const subject = document.getElementById("sender-subject").value.trim();
            const message = document.getElementById("sender-message").value.trim();

            if (!name || !email || !subject || !message) return;

            const body = `From: ${name} (${email})\n\n${message}`;
            const mailtoUrl = `mailto:dasalin32@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            window.location.href = mailtoUrl;

            if (formStatus) {
                formStatus.textContent = "Opening your email client to send the message...";
            }
            contactForm.reset();
        });
    }

    // 7. Printable CV Modal
    const cvModal = document.getElementById("cv-modal");
    const openCvBtn = document.getElementById("open-cv-btn");
    const closeCvBtn = document.getElementById("close-cv-btn");
    const printCvBtn = document.getElementById("print-cv-btn");

    const openModal = () => {
        if (!cvModal) return;
        cvModal.classList.add("open");
        cvModal.setAttribute("aria-hidden", "false");
    };

    const closeModal = () => {
        if (!cvModal) return;
        cvModal.classList.remove("open");
        cvModal.setAttribute("aria-hidden", "true");
    };

    if (openCvBtn) openCvBtn.addEventListener("click", openModal);
    if (closeCvBtn) closeCvBtn.addEventListener("click", closeModal);
    if (printCvBtn) printCvBtn.addEventListener("click", () => window.print());

    if (cvModal) {
        cvModal.addEventListener("click", (e) => {
            if (e.target === cvModal) closeModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && cvModal && cvModal.classList.contains("open")) {
            closeModal();
        }
    });
});

