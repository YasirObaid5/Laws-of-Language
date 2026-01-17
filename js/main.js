/* =====================================================
   LINGUISTIC LAWS - Main JavaScript
   Interactivity and animations
   ===================================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // =====================================================
    // NAVIGATION
    // =====================================================
    const nav = document.querySelector('.main-nav');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    // Scroll effect for navigation
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add shadow on scroll
        if (currentScroll > 50) {
            nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            nav.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile navigation toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('nav-open');
            navToggle.classList.toggle('nav-toggle-active');
        });
    }
    
    // =====================================================
    // SMOOTH SCROLLING
    // =====================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // =====================================================
    // INTERSECTION OBSERVER - Reveal animations
    // =====================================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Staggered children animation
                const children = entry.target.querySelectorAll('.stagger-item');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('revealed');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observe sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('reveal-section');
        observer.observe(section);
    });
    
    // Observe law cards
    document.querySelectorAll('.law-card').forEach(card => {
        card.classList.add('reveal-card');
        observer.observe(card);
    });
    
    // Observe theory cards
    document.querySelectorAll('.theory-card').forEach(card => {
        card.classList.add('reveal-card');
        observer.observe(card);
    });
    
    // =====================================================
    // FORMULA HIGHLIGHTING
    // =====================================================
    document.querySelectorAll('.formula-main').forEach(formula => {
        formula.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        formula.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // =====================================================
    // STATS COUNTER ANIMATION
    // =====================================================
    const stats = document.querySelectorAll('.stat-number');
    
    const animateStats = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const text = stat.textContent;
                
                // Extract number and prefix/suffix
                const match = text.match(/([+]?)(\d+)([+]?)/);
                if (match) {
                    const prefix = match[1] || '';
                    const target = parseInt(match[2]);
                    const suffix = match[3] || '';
                    
                    let current = 0;
                    const duration = 2000;
                    const step = target / (duration / 16);
                    
                    const counter = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(counter);
                        }
                        stat.textContent = prefix + Math.floor(current) + suffix;
                    }, 16);
                }
            }
        });
    };
    
    const statsObserver = new IntersectionObserver(animateStats, {
        threshold: 0.5
    });
    
    stats.forEach(stat => statsObserver.observe(stat));
    
    // =====================================================
    // ACTIVE SECTION HIGHLIGHTING
    // =====================================================
    const sections = document.querySelectorAll('section[id]');
    
    const highlightNav = () => {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };
    
    window.addEventListener('scroll', highlightNav);
    
    // =====================================================
    // KEYBOARD NAVIGATION
    // =====================================================
    document.addEventListener('keydown', (e) => {
        // Press 'A' to go to Arabic page
        if (e.key === 'a' && e.altKey) {
            window.location.href = 'arabic.html';
        }
        // Press 'E' to go to English page
        if (e.key === 'e' && e.altKey) {
            window.location.href = 'index.html';
        }
    });
    
    // =====================================================
    // COPY FORMULA TO CLIPBOARD
    // =====================================================
    document.querySelectorAll('.formula-display').forEach(formula => {
        formula.style.cursor = 'pointer';
        formula.title = 'Click to copy formula';
        
        formula.addEventListener('click', function() {
            const text = this.querySelector('.formula-main').textContent;
            
            navigator.clipboard.writeText(text).then(() => {
                // Show feedback
                const original = this.style.background;
                this.style.background = 'rgba(201, 162, 39, 0.2)';
                
                setTimeout(() => {
                    this.style.background = original;
                }, 300);
            });
        });
    });
    
    // =====================================================
    // LAZY LOADING IMAGES
    // =====================================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // =====================================================
    // PRINT STYLES HELPER
    // =====================================================
    window.addEventListener('beforeprint', () => {
        document.body.classList.add('printing');
    });
    
    window.addEventListener('afterprint', () => {
        document.body.classList.remove('printing');
    });
    
    // =====================================================
    // CONSOLE EASTER EGG
    // =====================================================
    console.log('%c🔤 Linguistic Laws', 'font-size: 24px; font-weight: bold; color: #1a365d;');
    console.log('%cQuantitative Patterns in Natural Language', 'font-size: 14px; color: #c9a227;');
    console.log('%c\nf(r) ≈ C · r^−α', 'font-family: monospace; font-size: 16px; color: #2c5282;');
    console.log('\nPart of الموسوعة الاحصائية لقواعد اللغة العربية');
    
});

// =====================================================
// CSS FOR REVEAL ANIMATIONS (injected)
// =====================================================
const style = document.createElement('style');
style.textContent = `
    .reveal-section {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .reveal-section.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    .reveal-card {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .reveal-card.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    .stagger-item {
        opacity: 0;
        transform: translateY(10px);
        transition: opacity 0.4s ease, transform 0.4s ease;
    }
    
    .stagger-item.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    .nav-links a.active::after {
        width: 100%;
    }
    
    @media (max-width: 768px) {
        .nav-open {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(250, 248, 245, 0.98);
            padding: 1rem;
            border-bottom: 1px solid var(--color-border);
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        
        .nav-toggle-active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .nav-toggle-active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle-active span:nth-child(3) {
            transform: rotate(-45deg) translate(5px, -5px);
        }
    }
    
    @media print {
        .main-nav,
        .hero-formula,
        .hero-calligraphy,
        .arabic-cta,
        .english-cta {
            display: none !important;
        }
        
        .hero {
            min-height: auto;
            padding: 2rem 0;
        }
        
        .section {
            page-break-inside: avoid;
        }
        
        .law-card {
            page-break-inside: avoid;
            box-shadow: none;
            border: 1px solid #ccc;
        }
    }
`;
document.head.appendChild(style);
