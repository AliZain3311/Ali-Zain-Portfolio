/* =====================================================
   ALI ZAIN PORTFOLIO
   MAIN JAVASCRIPT
===================================================== */

document.addEventListener(
    'DOMContentLoaded',
    () => {


        /* =================================================
           LUCIDE ICONS
        ================================================== */

        if (
            typeof lucide !== 'undefined'
        ) {

            lucide.createIcons();

        }



        /* =================================================
           HEADER SCROLL
        ================================================== */

        const header =
            document.getElementById(
                'site-header'
            );


        const updateHeader =
            () => {

                if (!header) return;


                if (
                    window.scrollY > 30
                ) {

                    header.classList.add(
                        'scrolled'
                    );

                } else {

                    header.classList.remove(
                        'scrolled'
                    );

                }

            };


        window.addEventListener(
            'scroll',
            updateHeader,
            {
                passive: true
            }
        );


        updateHeader();



        /* =================================================
           MOBILE MENU
        ================================================== */

        const mobileButton =
            document.getElementById(
                'mobile-menu-button'
            );


        const mobileNav =
            document.getElementById(
                'mobile-nav'
            );


        if (
            mobileButton &&
            mobileNav
        ) {


            const closeMobileMenu =
                () => {

                    mobileNav.classList.remove(
                        'open'
                    );


                    mobileButton.setAttribute(
                        'aria-expanded',
                        'false'
                    );


                    mobileNav.setAttribute(
                        'aria-hidden',
                        'true'
                    );

                };



            mobileButton.addEventListener(
                'click',
                () => {

                    const isOpen =
                        mobileNav.classList.toggle(
                            'open'
                        );


                    mobileButton.setAttribute(
                        'aria-expanded',
                        String(isOpen)
                    );


                    mobileNav.setAttribute(
                        'aria-hidden',
                        String(!isOpen)
                    );

                }
            );



            mobileNav
                .querySelectorAll(
                    '.mobile-nav-link'
                )
                .forEach(
                    link => {

                        link.addEventListener(
                            'click',
                            closeMobileMenu
                        );

                    }
                );



            /*
             * Close menu when clicking outside
             */

            document.addEventListener(
                'click',
                event => {

                    if (
                        !mobileNav.classList.contains(
                            'open'
                        )
                    ) {

                        return;

                    }


                    if (
                        !mobileNav.contains(
                            event.target
                        ) &&
                        !mobileButton.contains(
                            event.target
                        )
                    ) {

                        closeMobileMenu();

                    }

                }
            );



            /*
             * Close mobile menu when
             * returning to desktop width
             */

            window.addEventListener(
                'resize',
                () => {

                    if (
                        window.innerWidth > 900
                    ) {

                        closeMobileMenu();

                    }

                }
            );

        }



        /* =================================================
           CERTIFICATE FILTER
        ================================================== */

        const filters =
            document.querySelectorAll(
                '.certificate-filter'
            );


        const certificates =
            document.querySelectorAll(
                '.certificate-card'
            );


        filters.forEach(
            filter => {

                filter.addEventListener(
                    'click',
                    () => {


                        /*
                         * Remove active state
                         * from all filters
                         */

                        filters.forEach(
                            item => {

                                item.classList.remove(
                                    'active'
                                );

                            }
                        );


                        /*
                         * Activate selected filter
                         */

                        filter.classList.add(
                            'active'
                        );


                        const selected =
                            filter.dataset.filter;


                        /*
                         * Show / hide certificates
                         */

                        certificates.forEach(
                            card => {

                                const category =
                                    card.dataset.category;


                                if (
                                    selected === 'all' ||
                                    category === selected
                                ) {

                                    card.style.display =
                                        '';

                                } else {

                                    card.style.display =
                                        'none';

                                }

                            }
                        );

                    }
                );

            }
        );



        /* =================================================
           CERTIFICATE MODAL
        ================================================== */

        const modal =
            document.getElementById(
                'certificate-modal'
            );


        const modalImage =
            document.getElementById(
                'certificate-modal-image'
            );


        const modalClose =
            document.getElementById(
                'certificate-modal-close'
            );


        const viewButtons =
            document.querySelectorAll(
                '.certificate-view-button'
            );



        /*
         * Close certificate modal
         */

        const closeCertificate =
            () => {

                if (!modal) return;


                modal.classList.remove(
                    'open'
                );


                modal.setAttribute(
                    'aria-hidden',
                    'true'
                );


                if (modalImage) {

                    modalImage.src = '';

                    modalImage.alt = '';

                }


                document.body.style.overflow =
                    '';

            };



        /*
         * Open certificate modal
         */

        viewButtons.forEach(
            button => {

                button.addEventListener(
                    'click',
                    () => {


                        const card =
                            button.closest(
                                '.certificate-card'
                            );


                        if (!card) return;



                        const image =
                            card.querySelector(
                                '.certificate-preview img'
                            );


                        if (
                            !image ||
                            !image.getAttribute(
                                'src'
                            )
                        ) {

                            return;

                        }



                        if (
                            modalImage
                        ) {

                            modalImage.src =
                                image.src;


                            modalImage.alt =
                                image.alt ||
                                'Certificate preview';

                        }



                        if (
                            modal
                        ) {

                            modal.classList.add(
                                'open'
                            );


                            modal.setAttribute(
                                'aria-hidden',
                                'false'
                            );

                        }


                        document.body.style.overflow =
                            'hidden';

                    }
                );

            }
        );



        /*
         * Close button
         */

        if (
            modalClose
        ) {

            modalClose.addEventListener(
                'click',
                closeCertificate
            );

        }



        /*
         * Close modal using
         * data-close-certificate
         */

        document
            .querySelectorAll(
                '[data-close-certificate]'
            )
            .forEach(
                element => {

                    element.addEventListener(
                        'click',
                        closeCertificate
                    );

                }
            );



        /*
         * Close modal with Escape
         */

        document.addEventListener(
            'keydown',
            event => {

                if (
                    event.key === 'Escape'
                ) {

                    closeCertificate();

                }

            }
        );



        /* =================================================
           ACTIVE NAVIGATION
        ================================================== */

        const sections =
            document.querySelectorAll(
                'section[id]'
            );


        const navLinks =
            document.querySelectorAll(
                '.nav-link'
            );


        const updateActiveNav =
            () => {


                let currentSection =
                    'home';



                sections.forEach(
                    section => {


                        const sectionTop =
                            section.offsetTop - 160;



                        if (
                            window.scrollY >=
                            sectionTop
                        ) {

                            currentSection =
                                section.id;

                        }

                    }
                );



                navLinks.forEach(
                    link => {


                        link.classList.remove(
                            'active'
                        );



                        if (
                            link.getAttribute(
                                'href'
                            ) ===
                            `#${currentSection}`
                        ) {

                            link.classList.add(
                                'active'
                            );

                        }

                    }
                );

            };



        window.addEventListener(
            'scroll',
            updateActiveNav,
            {
                passive: true
            }
        );


        updateActiveNav();



        /* =================================================
           SMOOTH ANCHOR SCROLL
        ================================================== */

        document
            .querySelectorAll(
                'a[href^="#"]'
            )
            .forEach(
                anchor => {

                    anchor.addEventListener(
                        'click',
                        event => {


                            const targetId =
                                anchor.getAttribute(
                                    'href'
                                );



                            if (
                                !targetId ||
                                targetId === '#'
                            ) {

                                return;

                            }



                            const target =
                                document.querySelector(
                                    targetId
                                );



                            if (!target) {

                                return;

                            }



                            event.preventDefault();



                            target.scrollIntoView({
                                behavior:
                                    'smooth',

                                block:
                                    'start'
                            });

                        }
                    );

                }
            );



        /* =================================================
           SCROLL REVEAL
        ================================================== */

        const revealElements =
            document.querySelectorAll(
                '.reveal, .reveal-left, .reveal-right'
            );



        if (
            revealElements.length > 0
        ) {


            /*
             * Modern browsers
             */

            if (
                'IntersectionObserver'
                in window
            ) {


                const revealObserver =
                    new IntersectionObserver(
                        (
                            entries,
                            observer
                        ) => {


                            entries.forEach(
                                entry => {


                                    if (
                                        entry.isIntersecting
                                    ) {


                                        entry.target.classList.add(
                                            'visible'
                                        );



                                        /*
                                         * Stop observing after
                                         * animation has started.
                                         */

                                        observer.unobserve(
                                            entry.target
                                        );

                                    }

                                }
                            );

                        },
                        {
                            threshold:
                                0.12,

                            rootMargin:
                                '0px 0px -40px 0px'
                        }
                    );



                revealElements.forEach(
                    element => {

                        revealObserver.observe(
                            element
                        );

                    }
                );


            } else {


                /*
                 * Fallback for old browsers
                 */

                revealElements.forEach(
                    element => {

                        element.classList.add(
                            'visible'
                        );

                    }
                );

            }

        }



        /* =================================================
           COPY EMAIL
        ================================================== */

        const copyEmailButton =
            document.getElementById(
                'copy-email-button'
            );


        const copyEmailMessage =
            document.getElementById(
                'copy-email-message'
            );



        if (
            copyEmailButton &&
            copyEmailMessage
        ) {


            copyEmailButton.addEventListener(
                'click',
                async () => {


                    const email =
                        copyEmailButton.dataset.email;



                    /*
                     * Prevent copying placeholder
                     */

                    if (
                        !email ||
                        email.includes(
                            'YOUR_EMAIL'
                        )
                    ) {

                        return;

                    }



                    try {


                        await navigator.clipboard.writeText(
                            email
                        );



                        copyEmailMessage.classList.add(
                            'show'
                        );



                        setTimeout(
                            () => {

                                copyEmailMessage.classList.remove(
                                    'show'
                                );

                            },
                            2200
                        );


                    } catch (
                        error
                    ) {


                        console.error(
                            'Unable to copy email:',
                            error
                        );

                    }

                }
            );

        }



        /* =================================================
           CURRENT YEAR
        ================================================== */

        const currentYear =
            document.getElementById(
                'current-year'
            );


        if (
            currentYear
        ) {

            currentYear.textContent =
                new Date().getFullYear();

        }



        /* =================================================
           EXTERNAL LINKS SECURITY
        ================================================== */

        document
            .querySelectorAll(
                'a[target="_blank"]'
            )
            .forEach(
                link => {

                    link.setAttribute(
                        'rel',
                        'noopener noreferrer'
                    );

                }
            );

    }
);


/* =====================================================
   PAGE LOADER — SAFE VERSION
===================================================== */

(() => {
    const hideLoader = () => {
        const loader = document.getElementById('page-loader');

        if (!loader) return;

        loader.classList.add('loaded');
        loader.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('loading');
    };

    // Hide quickly after DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(hideLoader, 250);
        }, { once: true });
    } else {
        setTimeout(hideLoader, 250);
    }

    // Safety fallback — loader can NEVER stay stuck
    setTimeout(hideLoader, 1500);
})();