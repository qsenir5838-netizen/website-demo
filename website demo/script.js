/* =============================================
   AURELIUS — Landing Page Interactions
   ============================================= */

(function () {
    'use strict';

    /* -----------------------------------------
       DOM References
       ----------------------------------------- */
    const nav = document.getElementById('nav');
    const hamburger = document.getElementById('nav-hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.nav__mobile-link');
    const newsletterForm = document.getElementById('newsletter-form');


    /* -----------------------------------------
       1. Scroll-triggered Fade-in Animations
          Uses Intersection Observer for perf
       ----------------------------------------- */
    function initScrollAnimations() {
        const targets = document.querySelectorAll('.fade-in');

        if (!targets.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        targets.forEach((el) => observer.observe(el));
    }


    /* -----------------------------------------
       2. Navigation — background on scroll
       ----------------------------------------- */
    function initNavScroll() {
        if (!nav) return;

        let ticking = false;

        function onScroll() {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    if (window.scrollY > 60) {
                        nav.classList.add('nav--scrolled');
                    } else {
                        nav.classList.remove('nav--scrolled');
                    }
                    ticking = false;
                });
                ticking = true;
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll(); // run once on load
    }


    /* -----------------------------------------
       3. Mobile Hamburger Menu
       ----------------------------------------- */
    function initHamburger() {
        if (!hamburger || !mobileMenu) return;

        hamburger.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('is-open');
            hamburger.classList.toggle('is-active', isOpen);
            hamburger.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // Close menu on link click
        mobileLinks.forEach((link) => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('is-open');
                hamburger.classList.remove('is-active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }


    /* -----------------------------------------
       4. Smooth Scroll for anchor links
       ----------------------------------------- */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (!target) return;

                e.preventDefault();

                const navHeight = nav ? nav.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth',
                });
            });
        });
    }


    /* -----------------------------------------
       5. Collection Card Hover Parallax
          Subtle tilt effect on mouse move
       ----------------------------------------- */
    function initCardTilt() {
        const cards = document.querySelectorAll('.collection__card');

        cards.forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -3;
                const rotateY = ((x - centerX) / centerX) * 3;

                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }


    /* -----------------------------------------
       6. Newsletter Form Feedback
       ----------------------------------------- */
    function initNewsletter() {
        if (!newsletterForm) return;

        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const input = newsletterForm.querySelector('.newsletter__input');
            const button = newsletterForm.querySelector('.newsletter__button');

            if (!input || !input.value) return;

            // Simulate submission
            button.textContent = '送信中...';
            button.disabled = true;

            setTimeout(() => {
                button.textContent = '登録完了 ✓';
                input.value = '';
                input.placeholder = 'ご登録ありがとうございます';

                setTimeout(() => {
                    button.textContent = 'Subscribe';
                    button.disabled = false;
                    input.placeholder = 'Your email address';
                }, 3000);
            }, 1000);
        });
    }


    /* -----------------------------------------
       7. Scroll Progress Indicator
          Thin gold line at the very top of the page
       ----------------------------------------- */
    function initScrollProgress() {
        const indicator = document.createElement('div');
        indicator.className = 'scroll-progress';
        document.body.prepend(indicator);

        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
                    const progress = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
                    indicator.style.width = progress + '%';
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }


    /* -----------------------------------------
       Initialize everything on DOM ready
       ----------------------------------------- */
    function init() {
        initScrollAnimations();
        initNavScroll();
        initHamburger();
        initSmoothScroll();
        initCardTilt();
        initNewsletter();
        initScrollProgress();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
