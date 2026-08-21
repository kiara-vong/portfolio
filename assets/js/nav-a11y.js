// Keyboard + ARIA support for the mobile nav toggle/close triggers, which
// the vendor script.js bundle (SmoothState/Modernizr/GSAP) only wires up
// for mouse clicks. Kept as a separate file rather than editing the vendor
// bundle directly. Uses delegated listeners on document, matching how the
// vendor script itself binds these handlers, so it keeps working if
// SmoothState swaps page content via AJAX.
(function () {
    'use strict';

    function isActivationKey(e) {
        return e.key === 'Enter' || e.key === ' ';
    }

    function setMenuExpanded(expanded) {
        document.querySelectorAll('.menu-trigger').forEach(function (trigger) {
            trigger.setAttribute('aria-expanded', String(expanded));
        });
    }

    function markInteractive(selector, attrs) {
        document.querySelectorAll(selector).forEach(function (el) {
            el.setAttribute('role', 'button');
            el.setAttribute('tabindex', '0');
            Object.keys(attrs || {}).forEach(function (name) {
                el.setAttribute(name, attrs[name]);
            });
        });
    }

    markInteractive('.menu-trigger', { 'aria-label': 'Open menu', 'aria-expanded': 'false' });
    markInteractive('.close-trigger', { 'aria-label': 'Close menu' });

    document.addEventListener('keydown', function (e) {
        var trigger = e.target.closest && e.target.closest('.menu-trigger, .close-trigger');
        if (trigger && isActivationKey(e)) {
            e.preventDefault();
            trigger.click();
        }
    });

    document.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('.menu-trigger')) setMenuExpanded(true);
        else if (e.target.closest && e.target.closest('.close-trigger')) setMenuExpanded(false);
    });

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || !document.body.classList.contains('is-mobile-menu-open')) return;
        document.body.classList.remove('is-mobile-menu-open');
        setMenuExpanded(false);
        var opener = document.querySelector('.menu-trigger');
        if (opener) opener.focus();
    });
})();
