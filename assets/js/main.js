/**
 * D Pongkor & Partners - Main JavaScript
 *
 * @package D_Pongkor_Partners
 * @since 1.0.0
 */

(function($) {
    'use strict';

    // DOM Ready
    $(document).ready(function() {
        initHeaderScroll();
        initMobileMenu();
        initSmoothScroll();
        initScrollAnimations();
        initCounterAnimation();
        document.body.classList.add('dark-mode');
    });

    /**
     * Header Scroll Effect
     */
    
    // ...existing code...
    function initHeaderScroll() {
        var header = document.getElementById('site-header');
        
        /**
         * D Pongkor & Partners - Main JavaScript
         *
         * @package D_Pongkor_Partners
         * @since 1.0.0
         */

        (function($) {
            'use strict';

            // DOM Ready
            $(document).ready(function() {
                initHeaderScroll();
                initMobileMenu();
                initSmoothScroll();
                initScrollAnimations();
                initCounterAnimation();
            });

            /**
             * Header Scroll Effect
             */
            function initHeaderScroll() {
                var header = document.getElementById('site-header');
        
                if (!header) return;
        
                window.addEventListener('scroll', function() {
                    if (window.pageYOffset > 50) {
                        header.classList.add('scrolled');
                    } else {
                        header.classList.remove('scrolled');
                    }
                }, { passive: true });
            }

            /**
             * Mobile Menu Toggle
             */
            function initMobileMenu() {
                var toggle = document.getElementById('mobile-menu-toggle');
                var nav = document.getElementById('main-nav');
                var overlay = document.getElementById('mobile-menu-overlay');
        
                if (!toggle || !nav) return;
        
                toggle.addEventListener('click', function() {
                    this.classList.toggle('active');
                    nav.classList.toggle('active');
                    document.body.classList.toggle('menu-open');
            
                    if (overlay) {
                        overlay.classList.toggle('active');
                    }
                });
        
                if (overlay) {
                    overlay.addEventListener('click', function() {
                        toggle.classList.remove('active');
                        nav.classList.remove('active');
                
                if (targetId === '#') return;
                
                var targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    var headerOffset = 80;
                    var elementPosition = targetElement.getBoundingClientRect().top;
                    var offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * Scroll Animations (Intersection Observer)
     */
    function initScrollAnimations() {
        var revealElements = document.querySelectorAll('.reveal, .reveal-children > *, .reveal-children');
        if (!revealElements.length) return;
        var observerOptions = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry, index) {
                if (entry.isIntersecting) {
                    // Add staggered delay for grid children
                    var delay = 0;
                    if (entry.target.parentElement && entry.target.parentElement.classList.contains('reveal-children')) {
                        // Calculate index within parent
                        var siblings = Array.from(entry.target.parentElement.children);
                        var elementIndex = siblings.indexOf(entry.target);
                        delay = elementIndex * 100;
                    }
                    if (delay > 0) {
                        setTimeout(function() {
                            entry.target.classList.add('active');
                            entry.target.classList.add('reveal-active');
                        }, delay);
                    } else {
                        entry.target.classList.add('active');
                        entry.target.classList.add('reveal-active');
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        revealElements.forEach(function(el) {
            observer.observe(el);
        });
    }

    /**
     * Counter Animation
     */
    function initCounterAnimation() {
        var counters = document.querySelectorAll('.counter');
        
        if (!counters.length) return;
        
        var observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };
        
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var counter = entry.target;
                    var target = parseInt(counter.getAttribute('data-target'));
                    var suffix = counter.getAttribute('data-suffix') || '';
                    var duration = 2000;
                    var steps = 60;
                    var increment = target / steps;
                    var current = 0;
                    
                    var timer = setInterval(function() {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target + suffix;
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current) + suffix;
                        }
                    }, duration / steps);
                    
                    observer.unobserve(counter);
                }
            });
        }, observerOptions);
        
        counters.forEach(function(counter) {
            observer.observe(counter);
        });
    }

})(jQuery);
