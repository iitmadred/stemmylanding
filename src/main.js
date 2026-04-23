document.addEventListener('DOMContentLoaded', () => {
    initPageReady();
    initThemeToggle();
    initScrollReveal();
    initNavbar();
    initSmoothScroll();
    initMobileMenu();
    initCountUp();
    initImmersionReveal();
});

function initPageReady() {
    document.body.classList.add('page-ready');
}

function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const savedTheme = localStorage.getItem('stemmy-theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    toggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('stemmy-theme', next);
    });
}

function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.18,
        rootMargin: '0px 0px -40px 0px',
    });

    items.forEach((item) => observer.observe(item));
}

function initNavbar() {
    const nav = document.getElementById('nav');
    if (!nav) return;

    const syncState = () => {
        nav.classList.toggle('scrolled', window.scrollY > 12);
    };

    syncState();
    window.addEventListener('scroll', syncState, { passive: true });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (event) => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            event.preventDefault();
            const navHeight = document.getElementById('nav')?.offsetHeight || 0;
            const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 24;

            window.scrollTo({
                top,
                behavior: 'smooth',
            });
        });
    });
}

function initMobileMenu() {
    const button = document.getElementById('nav-menu-btn');
    const links = document.querySelector('.nav-links');
    const overlay = document.getElementById('mobile-overlay');
    if (!button || !links || !overlay) return;

    const closeMenu = () => {
        links.classList.remove('open');
        overlay.classList.remove('active');
        button.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
    };

    const openMenu = () => {
        links.classList.add('open');
        overlay.classList.add('active');
        button.classList.add('active');
        button.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
    };

    button.addEventListener('click', () => {
        if (links.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay.addEventListener('click', closeMenu);
    links.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 860) {
            closeMenu();
        }
    });
}

function initCountUp() {
    const numbers = document.querySelectorAll('.hero-stat-number');
    if (!numbers.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const element = entry.target;
            const raw = element.dataset.value || element.textContent.trim();
            const match = raw.match(/^([\d.]+)(.*)$/);
            if (!match) {
                observer.unobserve(element);
                return;
            }

            const target = Number.parseFloat(match[1]);
            const suffix = match[2] || '';
            animateValue(element, target, suffix);
            observer.unobserve(element);
        });
    }, { threshold: 0.45 });

    numbers.forEach((number) => observer.observe(number));
}

function animateValue(element, target, suffix) {
    const duration = 1200;
    const start = performance.now();
    const isFloat = !Number.isInteger(target);

    const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;

        if (isFloat) {
            element.textContent = `${current.toFixed(1)}${suffix}`;
        } else {
            element.textContent = `${Math.round(current)}${suffix}`;
        }

        if (progress < 1) {
            requestAnimationFrame(tick);
        }
    };

    requestAnimationFrame(tick);
}

function initImmersionReveal() {
    const demo = document.querySelector('.immersion-demo');
    const words = document.querySelectorAll('.immersion-word');
    if (!demo || !words.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            words.forEach((word, index) => {
                window.setTimeout(() => {
                    word.classList.add('revealed');
                }, index * 140);
            });

            observer.unobserve(entry.target);
        });
    }, { threshold: 0.4 });

    observer.observe(demo);
}
