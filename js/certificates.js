/* =========================================================
   CERTIFICATES
   Ali Zain Portfolio
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       CERTIFICATE DATA
    ===================================================== */

    const certificates = {
        "introduction-ai":
            "assets/images/certificates/coursera/introduction-to-ai.png",

        "productivity-ai-tools":
            "assets/images/certificates/coursera/maximize-productivity-with-ai-tools.png",

        "art-of-prompting":
            "assets/images/certificates/coursera/discover-the-art-of-prompting.png",

        "ai-social-impact":
            "assets/images/certificates/adbi/ai-for-social-impact.png",

        "cybersecurity-fundamentals":
            "assets/images/certificates/adbi/cybersecurity.png",

        "coursera-teaching-learning":
            "assets/documents/courses/coursera-foundations-teaching-learning.png"
    };


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const filterButtons =
        document.querySelectorAll(".certificate-filter");

    const certificateCards =
        document.querySelectorAll(".certificate-card");

    const viewButtons =
        document.querySelectorAll(".certificate-view-button");

    const modal =
        document.getElementById("certificate-modal");

    const modalImage =
        document.getElementById("certificate-modal-image");

    const modalClose =
        document.getElementById("certificate-modal-close");

    const modalBackdrop =
        document.querySelector("[data-close-certificate]");


    /* =====================================================
       FILTER CERTIFICATES
    ===================================================== */

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const selectedFilter =
                button.dataset.filter;

            /* Remove active state */
            filterButtons.forEach((item) => {
                item.classList.remove("active");
            });

            /* Add active state */
            button.classList.add("active");


            /* Filter cards */
            certificateCards.forEach((card) => {

                const category =
                    card.dataset.category;

                if (
                    selectedFilter === "all" ||
                    category === selectedFilter ||
                    category === "other"
                ) {

                    card.style.display = "";

                    requestAnimationFrame(() => {
                        card.classList.remove(
                            "certificate-hidden"
                        );
                    });

                } else {

                    card.classList.add(
                        "certificate-hidden"
                    );

                    setTimeout(() => {

                        if (
                            card.classList.contains(
                                "certificate-hidden"
                            )
                        ) {
                            card.style.display = "none";
                        }

                    }, 250);
                }

            });

        });

    });


    /* =====================================================
       OPEN CERTIFICATE MODAL
    ===================================================== */

    function openCertificate(certificateId) {

        if (!modal || !modalImage) {
            return;
        }

        const imagePath =
            certificates[certificateId];

        if (!imagePath) {

            console.warn(
                `Certificate not found: ${certificateId}`
            );

            return;
        }


        modalImage.src = imagePath;

        modalImage.alt =
            "Certificate preview";


        modal.classList.add("open");

        modal.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.classList.add(
            "certificate-modal-open"
        );


        /* Prevent background scrolling */
        document.body.style.overflow =
            "hidden";


        /* Refresh Lucide icons if available */
        if (
            typeof lucide !== "undefined" &&
            typeof lucide.createIcons === "function"
        ) {
            lucide.createIcons();
        }

    }


    /* =====================================================
       CLOSE CERTIFICATE MODAL
    ===================================================== */

    function closeCertificate() {

        if (!modal) {
            return;
        }

        modal.classList.remove("open");

        modal.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.classList.remove(
            "certificate-modal-open"
        );


        document.body.style.overflow = "";


        if (modalImage) {
            modalImage.src = "";
        }

    }


    /* =====================================================
       VIEW BUTTONS
    ===================================================== */

    viewButtons.forEach((button) => {

        button.addEventListener("click", (event) => {

            event.preventDefault();

            const certificateId =
                button.dataset.certificate;

            openCertificate(
                certificateId
            );

        });

    });


    /* =====================================================
       CLOSE BUTTON
    ===================================================== */

    if (modalClose) {

        modalClose.addEventListener(
            "click",
            closeCertificate
        );

    }


    /* =====================================================
       BACKDROP CLOSE
    ===================================================== */

    if (modalBackdrop) {

        modalBackdrop.addEventListener(
            "click",
            closeCertificate
        );

    }


    /* =====================================================
       ESC KEY CLOSE
    ===================================================== */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                modal &&
                modal.classList.contains("open")
            ) {

                closeCertificate();

            }

        }
    );


    /* =====================================================
       IMAGE ERROR HANDLING
    ===================================================== */

    if (modalImage) {

        modalImage.addEventListener(
            "error",
            () => {

                console.error(
                    "Unable to load certificate image:",
                    modalImage.src
                );

                modalImage.alt =
                    "Certificate image unavailable";

            }
        );

    }


    /* =====================================================
       INITIALIZE LUCIDE ICONS
    ===================================================== */

    if (
        typeof lucide !== "undefined" &&
        typeof lucide.createIcons === "function"
    ) {

        lucide.createIcons();

    }

});