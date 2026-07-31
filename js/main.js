document.addEventListener('DOMContentLoaded', () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isArabic = document.documentElement.lang === 'ar';
    const nav = document.querySelector('.main-nav');
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');

    const updateNav = () => nav?.classList.toggle('is-scrolled', scrollY > 24);
    updateNav();
    addEventListener('scroll', updateNav, { passive: true });

    toggle?.addEventListener('click', () => {
        const open = links.classList.toggle('nav-open');
        toggle.classList.toggle('nav-toggle-active', open);
        toggle.setAttribute('aria-expanded', String(open));
    });

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', event => {
            const target = document.querySelector(link.hash);
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
            links?.classList.remove('nav-open');
            toggle?.classList.remove('nav-toggle-active');
            toggle?.setAttribute('aria-expanded', 'false');
        });
    });

    const revealItems = document.querySelectorAll('.section, .law-card, .theory-card, .research-card');
    revealItems.forEach(item => item.classList.add(item.classList.contains('section') ? 'reveal-section' : 'reveal-card'));

    if (reducedMotion || !('IntersectionObserver' in window)) {
        revealItems.forEach(item => item.classList.add('revealed'));
    } else {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            });
        }, { threshold: 0.08 });
        revealItems.forEach(item => revealObserver.observe(item));
    }

    const streams = isArabic
        ? ['اللغة · التكرار · الرتبة · المعنى · البنية · السياق ·', 'الجذر · المفردة · النص · الاحتمال · النمط ·', 'قانون زيبف · قانون هيبس · الاقتصاد اللغوي ·']
        : ['LANGUAGE · FREQUENCY · RANK · MEANING · STRUCTURE · CONTEXT ·', 'TOKEN · TYPE · CORPUS · PROBABILITY · PATTERN · SIGNAL ·', 'ZIPF · HEAPS · MENZERATH · BREVITY · CHANGE ·'];

    const heroBackground = document.querySelector('.hero-bg');
    streams.forEach((words, row) => {
        const stream = document.createElement('div');
        stream.className = 'corpus-stream';
        stream.textContent = `${words} ${words} ${words}`;
        stream.style.setProperty('--stream-row', row);
        stream.style.setProperty('--stream-duration', `${28 + row * 7}s`);
        heroBackground?.append(stream);
    });

    document.querySelectorAll('.formula-main').forEach(formula => {
        formula.tabIndex = 0;
        formula.setAttribute('role', 'button');
        formula.setAttribute('aria-label', isArabic ? 'نسخ المعادلة' : 'Copy formula');
        const copy = async () => {
            try {
                await navigator.clipboard.writeText(formula.textContent.trim());
                formula.classList.add('copied');
                setTimeout(() => formula.classList.remove('copied'), 1200);
            } catch (_) {
                /* Clipboard access can be unavailable on non-secure local hosts. */
            }
        };
        formula.addEventListener('click', copy);
        formula.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                copy();
            }
        });
    });

    document.addEventListener('keydown', event => {
        if (!event.altKey) return;
        if (event.key.toLowerCase() === 'a' && !isArabic) location.href = 'arabic.html';
        if (event.key.toLowerCase() === 'e' && isArabic) location.href = 'index.html';
    });
});
