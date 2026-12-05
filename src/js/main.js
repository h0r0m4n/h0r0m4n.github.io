// Main application script
// Extracted from inline scripts for cacheability and minification
(function () {
    'use strict';

    // Read configuration from data attributes on <body>
    var body = document.body;
    var passwordHash = body.dataset.pwdHash || '';
    var isWorkPage = body.dataset.pageType === 'work';
    var isBlogPage = body.dataset.pageType === 'blog';
    var isProjectsPage = body.dataset.pageType === 'projects';
    var siteUrl = body.dataset.siteUrl || '';

    // ---- Service Worker Registration ----
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function () {
            navigator.serviceWorker.register('/sw.js').catch(function () {
                // Ignore registration failures (e.g., restricted browser contexts)
            });
        });
    }

    // ---- Password Modal Logic ----
    var featuredWork = 'FeaturedWork';
    var featuredModal = document.getElementById('modal');
    var featuredClose = document.getElementById('modal-close');
    var featuredPassword = document.getElementById('modal-password');
    var featuredEnter = document.getElementById('modal-enter');
    var featuredUrl = '';

    // Close modal
    if (featuredClose) {
        featuredClose.onclick = function() {
            featuredModal.classList.toggle('open');
            featuredPassword.classList.remove('error');
            featuredPassword.value = '';
        };
    }

    // Close modals on esc button (not on work pages where carousel handles Escape)
    if (!isWorkPage) {
        document.addEventListener('keyup', function(event) {
            if (event.key === 'Escape') {
                if (featuredModal) {
                    featuredModal.classList.remove('open');
                    featuredPassword.classList.remove('error');
                    featuredPassword.value = '';
                }
                closeOfflineModal();
            }
        });
    }

    // Check password natively
    function checkPassword(parentLink) {
        if (btoa(featuredPassword.value) === passwordHash) {
            localStorage.setItem(featuredWork, passwordHash);
            location.href = parentLink;
            featuredPassword.classList.remove('error');
            return true;
        } else {
            featuredPassword.classList.add('error');
            featuredPassword.classList.add('error--play');
            setTimeout(function(){
                featuredPassword.classList.remove('error--play');
            }, 500);
        }
    }

    // Static decoupled event listeners
    if (featuredEnter && featuredPassword) {
        featuredEnter.addEventListener('click', function () {
            if (featuredUrl) checkPassword(featuredUrl);
        });

        featuredPassword.addEventListener('keyup', function(event) {
            if (event.key === 'Enter') {
                featuredEnter.click();
            }
        });
    }

    function isOfflineExcludedHref(href) {
        if (!href) return false;
        try {
            var target = new URL(href, window.location.origin);
            if (target.origin !== window.location.origin) return false;
            return (
                target.pathname === '/projects' ||
                target.pathname.startsWith('/projects/') ||
                target.pathname === '/case-studies' ||
                target.pathname.startsWith('/case-studies/')
            );
        } catch (e) {
            return false;
        }
    }

    document.addEventListener('click', function (event) {
        var anchor = event.target.closest('a[href]');
        if (anchor && (!navigator.onLine || body.dataset.offline) && isOfflineExcludedHref(anchor.getAttribute('href'))) {
            event.preventDefault();
            openOfflineModal(anchor);
            return;
        }

        var link = event.target.closest('a[data-protected="true"], .t__card__link');
        // Only for protected links (skip public blog links)
        if (!link || link.dataset.public === 'true') return;

        // Verify properly using Hash matching
        if (localStorage.getItem(featuredWork) !== passwordHash) {
            // Show the <Modal>
            featuredModal.classList.toggle('open');
            featuredPassword.focus();

            // Prevent enter the URL natively
            event.preventDefault();

            // Save the URL dynamically based on current event
            featuredUrl = link.href;
        }
    }, false);

    // Handle URL query flags (`?pwd=...` unlock)
    var urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('pwd') === atob(passwordHash)) {
        localStorage.setItem(featuredWork, passwordHash);
        urlParams.delete('pwd');
        var cleanSearch = urlParams.toString();
        var cleanUrl = window.location.pathname + (cleanSearch ? '?' + cleanSearch : '') + window.location.hash;
        window.history.replaceState('', document.title, cleanUrl);
    }

    // ---- Offline Banner & Modal ----
    var offlineBanner = document.getElementById('offline-banner');
    var offlineBannerText = document.getElementById('offline-banner-text');
    var offlineModal = document.getElementById('offline-modal');
    var offlineModalClose = document.getElementById('offline-modal-close');
    var offlineModalOk = document.getElementById('offline-modal-ok');
    var offlineModalTrigger = null;
    var swOfflineReason = body.dataset.offline || '';

    function openOfflineModal(triggerEl) {
        if (!offlineModal) return;
        offlineModalTrigger = triggerEl || document.activeElement;
        offlineModal.classList.add('open');
        if (offlineModalOk) offlineModalOk.focus();
    }

    function closeOfflineModal() {
        if (!offlineModal || !offlineModal.classList.contains('open')) return;
        offlineModal.classList.remove('open');
        if (offlineModalTrigger && typeof offlineModalTrigger.focus === 'function') {
            offlineModalTrigger.focus();
        }
        offlineModalTrigger = null;
    }

    if (offlineModalClose) {
        offlineModalClose.addEventListener('click', closeOfflineModal);
    }

    if (offlineModalOk) {
        offlineModalOk.addEventListener('click', closeOfflineModal);
    }

    // When SW falls back to Homepage for an unavailable offline route, normalize URL to `/`
    if (swOfflineReason === 'unavailable' && window.location.pathname !== '/') {
        window.history.replaceState('', document.title, '/');
    }

    function updateOfflineBanner(reason) {
        if (!offlineBanner || !offlineBannerText) return;
        if (reason || !navigator.onLine) {
            offlineBannerText.textContent = 'You\u2019re offline \u2014 viewing cached content.';
            offlineBanner.hidden = false;
        } else {
            offlineBanner.hidden = true;
            offlineBannerText.textContent = '';
        }
    }

    if (swOfflineReason === 'unavailable') {
        updateOfflineBanner('cached');
        openOfflineModal();
    } else if (swOfflineReason || !navigator.onLine) {
        updateOfflineBanner('cached');
    }

    window.addEventListener('offline', function () {
        updateOfflineBanner('cached');
    });

    window.addEventListener('online', function () {
        delete body.dataset.offline;
        closeOfflineModal();
        updateOfflineBanner('');
    });

    // STRICT verify: If the local storage value is different redirect to the homepage natively.
    if (isWorkPage) {
        if (localStorage.getItem(featuredWork) !== passwordHash) {
            window.location.replace(window.location.origin + '/');
        }
    }

    // ---- Remove hash from URL ----
    function removeLocationHash(){
        var noHashURL = window.location.href.replace(/#.*$/, '');
        window.history.replaceState('', document.title, noHashURL);
    }
    window.addEventListener('popstate', removeLocationHash);
    window.addEventListener('hashchange', function(event){
        event.preventDefault();
        removeLocationHash();
    });
    window.addEventListener('load', removeLocationHash);

    // ---- Avatar ASCII Animation Speedup ----
    var avatar = document.querySelector('.intro__avatar');
    var asciiSvg = document.querySelector('.intro__avatar__ascii svg');
    if (avatar && asciiSvg && typeof asciiSvg.getAnimations === 'function') {
        var targetRate = 1;
        var currentRate = 1;
        var rateReq = null;
        
        var updateRate = function() {
            currentRate += (targetRate - currentRate) * 0.1;
            var anims = asciiSvg.getAnimations();
            if (anims.length > 0) {
                anims[0].playbackRate = currentRate;
            }
            if (Math.abs(targetRate - currentRate) > 0.01) {
                rateReq = window.requestAnimationFrame(updateRate);
            } else {
                currentRate = targetRate;
                if (anims.length > 0) {
                    anims[0].playbackRate = currentRate;
                }
            }
        };

        avatar.addEventListener('mouseenter', function() {
            targetRate = 48; // 240s / 5s = 48x speed
            if (rateReq) window.cancelAnimationFrame(rateReq);
            updateRate();
        });

        avatar.addEventListener('mouseleave', function() {
            targetRate = 1;
            if (rateReq) window.cancelAnimationFrame(rateReq);
            updateRate();
        });
    }

    // ---- Lightbox configs (Fancybox) ----
    if ((isProjectsPage || isWorkPage || isBlogPage) && typeof Fancybox !== 'undefined') {
        Fancybox.bind('[data-fancybox]', {
            contentClick: false,
            Thumbs: {
                type: 'classic',
            },
            Toolbar: {
                display: {
                    left: [],
                    middle: ['infobar'],
                    right: ['close'],
                }
            }
        });
    }

    // ---- Carousel configs ----
    if ((isWorkPage || isBlogPage) && typeof Carousel !== 'undefined') {
        document.querySelectorAll('.f-carousel').forEach(function(carousel) {
            var options = {
                infinite: false,
                Dots: {
                    minCount: 5
                }
            };
            new Carousel(carousel, options);
        });
    }
})();
