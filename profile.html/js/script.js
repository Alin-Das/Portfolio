document.addEventListener("DOMContentLoaded", () => {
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
    typeRole();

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

