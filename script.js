/* ============================================================
   ROTTI_DEV // Subtle interactions
   - Scroll reveal (IntersectionObserver)
   - Mouse-follow spotlight on project cards
   - Respects prefers-reduced-motion
   ============================================================ */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Scroll Reveal ---------- */
    const revealElements = document.querySelectorAll('.reveal');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        // Fallback: show everything immediately
        revealElements.forEach((el) => el.classList.add('is-visible'));
    } else {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        revealElements.forEach((el) => observer.observe(el));
    }

    /* ---------- Mouse-follow spotlight on project cards ---------- */
    if (!prefersReducedMotion) {
        document.querySelectorAll('.project-card').forEach((card) => {
            card.addEventListener('pointermove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                card.style.setProperty('--my', `${e.clientY - rect.top}px`);
            });

            card.addEventListener('pointerleave', () => {
                card.style.removeProperty('--mx');
                card.style.removeProperty('--my');
            });
        });
    }

    /* ---------- Language Toggle (DE / EN) ---------- */
    const translations = {
        de: {
            status: 'SYSTEM ONLINE',
            datacoreDesc: 'Tauche ein in das Darknet. Baue mächtige Daten-Kerne, überwinde feindliche Firewalls und automatisiere dein illegales Hacker-Imperium im klassischen Cyberpunk-Stil.',
            contextflowDesc: 'Automatisiere dein Smartphone mit Routinen für Ort, WLAN, Bluetooth & Wecker.',
            preRegister: '> PRE-REGISTER NOW',
            privacy: '🛡️ Datenschutz',
            faq: '❓ FAQ',
            playStore: '> GOOGLE PLAY STORE',
            globalDocs: '// Globale Dokumente',
            impressum: 'Entwickler Impressum',
            contact: 'Kontakt & Support',
            footerRights: '© 2026 Rotti Dev // Alle Rechte vorbehalten.',
            footerSub: 'Verschlüsselte Verbindung hergestellt.'
        },
        en: {
            status: 'SYSTEM ONLINE',
            datacoreDesc: 'Dive into the darknet. Build powerful data cores, breach hostile firewalls and automate your illegal hacker empire in classic cyberpunk style.',
            contextflowDesc: 'Automate your smartphone with routines for location, Wi-Fi, Bluetooth & alarms.',
            preRegister: '> PRE-REGISTER NOW',
            privacy: '🛡️ Privacy Policy',
            faq: '❓ FAQ',
            playStore: '> GOOGLE PLAY STORE',
            globalDocs: '// Global Documents',
            impressum: 'Legal Notice (Impressum)',
            contact: 'Contact & Support',
            footerRights: '© 2026 Rotti Dev // All rights reserved.',
            footerSub: 'Encrypted connection established.'
        }
    };

    const langButtons = document.querySelectorAll('.lang-btn');

    function applyLanguage(lang) {
        const dict = translations[lang] || translations.de;

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        document.documentElement.lang = lang;

        langButtons.forEach((btn) => {
            const isActive = btn.dataset.lang === lang;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });

        try {
            localStorage.setItem('rotti-lang', lang);
        } catch (e) {
            /* storage may be unavailable (e.g. file:// restrictions) – ignore */
        }
    }

    langButtons.forEach((btn) => {
        btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    // Restore saved language, default to German
    let savedLang = 'de';
    try {
        const stored = localStorage.getItem('rotti-lang');
        if (stored && translations[stored]) {
            savedLang = stored;
        }
    } catch (e) {
        /* ignore */
    }
    applyLanguage(savedLang);

    /* ---------- Theme Toggle (Dark / Light) ---------- */
    const themeToggle = document.querySelector('.theme-toggle');
    const rootElement = document.documentElement;

    function applyTheme(theme) {
        rootElement.setAttribute('data-theme', theme);
        const isLight = theme === 'light';
        themeToggle.setAttribute('aria-pressed', String(isLight));
        themeToggle.setAttribute(
            'aria-label',
            isLight ? 'Zum Dark-Mode wechseln' : 'Zum Light-Mode wechseln'
        );
        try {
            localStorage.setItem('rotti-theme', theme);
        } catch (e) {
            /* storage may be unavailable (e.g. file:// restrictions) – ignore */
        }
    }

    themeToggle.addEventListener('click', () => {
        const nextTheme = rootElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(nextTheme);
    });

    // Restore saved theme, default to dark
    let savedTheme = 'dark';
    try {
        const storedTheme = localStorage.getItem('rotti-theme');
        if (storedTheme === 'light' || storedTheme === 'dark') {
            savedTheme = storedTheme;
        }
    } catch (e) {
        /* ignore */
    }
    applyTheme(savedTheme);
})();
