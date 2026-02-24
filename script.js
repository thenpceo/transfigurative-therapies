/* ============================================
   TRANSFIGURATIVE THERAPIES
   Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Preloader ----
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 800);
    });
    // Fallback if load already fired
    if (document.readyState === 'complete') {
        setTimeout(() => preloader.classList.add('hidden'), 800);
    }

    // ---- Navigation Scroll ----
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });

    // ---- Mobile Nav Toggle ----
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // ---- Scroll Reveal ----
    const revealElements = document.querySelectorAll(
        '.philosophy-text, .philosophy-visual, .modality-card, .pricing-card, .about-images, .about-text, .contact-inner, .sound-content, .section-header'
    );

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Stagger pricing cards
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.15}s`;
    });

    // ---- Parallax on Mandala ----
    const mandalaWrap = document.querySelector('.mandala-hero-wrap');

    if (mandalaWrap && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;
            const rate = scrollY * 0.15;
            mandalaWrap.style.transform = `translate(-50%, calc(-50% + ${rate}px))`;
        }, { passive: true });
    }

    // ---- Subtle mouse parallax on hero mandala ----
    if (mandalaWrap && window.innerWidth > 1024) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 10;
            const y = (e.clientY / window.innerHeight - 0.5) * 10;
            const scrollY = window.pageYOffset;
            const rate = scrollY * 0.15;
            mandalaWrap.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${rate}px + ${y}px))`;
        });
    }

    // ---- Smooth scroll for anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ---- Form handling ----
    window.handleSubmit = function(e) {
        e.preventDefault();
        const form = e.target;
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;

        btn.textContent = 'Sending...';
        btn.disabled = true;

        // Simulate submission (replace with actual form handler)
        setTimeout(() => {
            btn.textContent = 'Message Sent!';
            btn.style.background = 'rgba(40,100,50,0.6)';
            btn.style.borderColor = 'rgba(40,100,50,0.6)';
            form.reset();

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.style.borderColor = '';
                btn.disabled = false;
            }, 3000);
        }, 1000);
    };

    // ---- Gallery pause on hover ----
    const galleryTrack = document.querySelector('.gallery-track');
    if (galleryTrack) {
        galleryTrack.addEventListener('mouseenter', () => {
            galleryTrack.style.animationPlayState = 'paused';
        });
        galleryTrack.addEventListener('mouseleave', () => {
            galleryTrack.style.animationPlayState = 'running';
        });
    }
});
