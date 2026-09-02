/* =========================================================
   ALI ZAIN PORTFOLIO
   PROJECTS.JS
   Project Preview Images + Screenshot Gallery
   ========================================================= */

(() => {
    "use strict";

    /* =========================================================
       CONFIGURATION
       ========================================================= */

    const BASE_PATH = "assets/images/projects/";

    const PROJECTS = {

        "digital-ghalla-mandi": {
            title: "Digital Ghalla Mandi",
            folder: "digital-ghalla-mandi",
            images: Array.from(
                { length: 24 },
                (_, i) =>
                    `screen-${String(i + 13).padStart(2, "0")}.png`
            )
        },

        "speech-emotion-recognition": {
            title: "Speech Emotion Recognition System",
            folder: "speech-emotion-recognition",
            images: Array.from(
                { length: 11 },
                (_, i) =>
                    `em_${String(i + 1).padStart(2, "0")}.png`
            )
        },

        "handwritten-recognition": {
            title: "Handwritten Character Recognition",
            folder: "handwritten-recognition",
            images: Array.from(
                { length: 6 },
                (_, i) =>
                    `screen-${String(i + 6).padStart(2, "0")}.png`
            )
        },

        "taskflow-dashboard": {
            title: "TaskFlow Responsive Dashboard",
            folder: "taskflow-dashboard",
            images: Array.from(
                { length: 4 },
                (_, i) =>
                    `tsk_${String(i + 1).padStart(2, "0")}.png`
            )
        },

        "flashcard-quiz": {
            title: "CodeAlpha Flashcard Quiz",
            folder: "flashcard-quiz",
            images: [
                "01_splash.png",
                "02_home.png",
                "03_flashcards.png",
                "04_study.png",
                "05_quiz.png",
                "06_quiz_result.png",
                "07_quiz_history.png"
            ]
        },

        "lms": {
            title: "Leave & Attendance Manager",
            folder: "lms",
            images: Array.from(
                { length: 17 },
                (_, i) =>
                    `lms_${i + 13}.png`
            )
        },

        "zimaadar": {
            title: "Zimaadar",
            folder: "zimaadar",
            images: Array.from(
                { length: 22 },
                (_, i) =>
                    `Picture${i + 1}.png`
            )
        },

       "shop-versa": {
    title: "ShopVersa",
    folder: "shop-versa",
    images: Array.from(
        { length: 7 },
        (_, i) =>
            `sv_${String(i + 1).padStart(2, "0")}.png`
    )
},

"taskflow-backend-api": {
    title: "TaskFlow Backend API",
    folder: "taskflow-backend-api",
    images: [
        "taskflow-backend-01.png",
        "taskflow-backend-02.png",
        "taskflow-backend-03.png"
    ]
}
};


    /* =========================================================
       PROJECTS TO REMOVE
       ========================================================= */

    const OLD_PROJECTS = [
        "To-Do Task Manager",
        "MediTrack",
        "Online Voting System",
        "Hospital Management System"
    ];


    /* =========================================================
       HELPERS
       ========================================================= */

    function normalizeText(text) {
        return String(text || "")
            .toLowerCase()
            .replace(/&/g, "and")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    }


    function getProjectKey(card) {

        if (!card) {
            return null;
        }

        const heading = card.querySelector(
            "h1, h2, h3, h4, h5"
        );

        if (!heading) {
            return null;
        }

        const title = normalizeText(
            heading.textContent
        );


        if (title.includes("digital-ghalla-mandi")) {
            return "digital-ghalla-mandi";
        }


        if (
            title.includes("speech-emotion") ||
            title.includes("speech-recognition")
        ) {
            return "speech-emotion-recognition";
        }


        if (
            title.includes("handwritten") ||
            title.includes("character-recognition")
        ) {
            return "handwritten-recognition";
        }
         if (
    title.includes("taskflow") &&
    title.includes("backend")
) {
    return "taskflow-backend-api";
}

        if (
            title.includes("taskflow") &&
            title.includes("dashboard")
        ) {
            return "taskflow-dashboard";
        }


        if (title.includes("flashcard")) {
            return "flashcard-quiz";
        }


        if (
            title.includes("leave") &&
            title.includes("attendance")
        ) {
            return "lms";
        }


        if (title.includes("zimaadar")) {
            return "zimaadar";
        }


        if (title.includes("shopversa") ||
            title.includes("shop-versa")) {
            return "shop-versa";
        }


        return null;
    }


    function getImageUrls(project) {

        if (
            !project ||
            !Array.isArray(project.images)
        ) {
            return [];
        }

        return project.images.map(
            filename =>
                `${BASE_PATH}${project.folder}/${filename}`
        );
    }


    /* =========================================================
       REMOVE OLD PROJECTS
       ========================================================= */

    function removeOldProjects() {

        const cards = document.querySelectorAll(
            ".project-card, .project-featured-card"
        );

        cards.forEach(card => {

            const heading = card.querySelector(
                "h1, h2, h3, h4, h5"
            );

            if (!heading) {
                return;
            }

            const title = heading.textContent.trim();

            const shouldRemove =
                OLD_PROJECTS.some(
                    oldProject =>
                        normalizeText(oldProject) ===
                        normalizeText(title)
                );

            if (shouldRemove) {
                card.remove();
            }

        });
    }


    /* =========================================================
       CREATE / UPDATE PROJECT PREVIEW IMAGE
       ========================================================= */

    function updateProjectPreviews() {

        const cards = document.querySelectorAll(
            ".project-card, .project-featured-card"
        );


        cards.forEach(card => {

            const projectKey =
                getProjectKey(card);

            if (!projectKey) {
                return;
            }


            const project =
                PROJECTS[projectKey];

            if (!project) {
                return;
            }


            const images =
                getImageUrls(project);

            if (!images.length) {
                return;
            }


            /*
               Find project image container.
            */

            let imageContainer =
                card.querySelector(
                    ".project-featured-image"
                );

            if (!imageContainer) {
                imageContainer =
                    card.querySelector(
                        ".project-card-image"
                    );
            }


            if (!imageContainer) {
                return;
            }


            /*
               Find existing image.
            */

            let image =
                imageContainer.querySelector("img");


            /*
               IMPORTANT:
               If HTML has no image, create one.
            */

            if (!image) {

                image =
                    document.createElement("img");

                imageContainer.appendChild(image);
            }


            /*
               Hide old placeholder text.
            */

            Array.from(
                imageContainer.children
            ).forEach(element => {

                if (
                    element !== image &&
                    element.textContent
                        .trim()
                        .toUpperCase()
                        .includes("PROJECT PREVIEW")
                ) {

                    element.style.display = "none";
                }

            });


            /*
               Save original image.
            */

            if (!image.dataset.originalSrc) {

                image.dataset.originalSrc =
                    image.getAttribute("src") || "";
            }


            /*
               Use FIRST screenshot.
            */

            image.src = images[0];

            image.alt =
                `${project.title} project preview`;

            image.classList.add(
                "az-project-preview-image"
            );

            image.loading = "lazy";


            /*
               If image fails, try original image.
            */

            image.onerror = function () {

                const fallback =
                    image.dataset.originalSrc;

                if (
                    fallback &&
                    image.src !== fallback
                ) {

                    image.src = fallback;
                }
            };

        });
    }


    /* =========================================================
       PREVIEW + GALLERY CSS
       ========================================================= */

    function addStyles() {

        if (
            document.getElementById(
                "ali-zain-projects-style"
            )
        ) {
            return;
        }


        const style =
            document.createElement("style");


        style.id =
            "ali-zain-projects-style";


        style.textContent = `

        /* ==========================================
           PROJECT PREVIEW
           ========================================== */

        .project-card-image,
        .project-featured-image {
            position: relative !important;
            overflow: hidden !important;
            background: #0d1423 !important;
        }


        .project-card-image img,
        .project-featured-image img {

            width: 100% !important;
            height: 100% !important;

            min-height: 200px;

            display: block !important;

            visibility: visible !important;

            opacity: 1 !important;

            object-fit: contain !important;

            object-position: center !important;

            padding: 8px !important;

            box-sizing: border-box;

            background: #0d1423 !important;

            transition:
                transform .35s ease,
                opacity .25s ease;
        }


        /*
           FEATURED PROJECT
        */

        .project-featured-image img {

            min-height: 320px !important;

            max-height: 100%;

            object-fit: contain !important;
        }


        .project-card:hover
        .project-card-image img {

            transform: scale(1.02);
        }


        .project-featured-card:hover
        .project-featured-image img {

            transform: scale(1.015);
        }


        /* ==========================================
           SCREENSHOT BUTTON
           ========================================== */

        .az-project-gallery-button {

            display: inline-flex;

            align-items: center;

            justify-content: center;

            gap: 8px;

            margin-top: 14px;

            padding: 10px 16px;

            border: 0;

            border-radius: 9px;

            background:
                linear-gradient(
                    135deg,
                    #6d5dfc,
                    #8b5cf6
                );

            color: #fff;

            font-family: inherit;

            font-size: 12px;

            font-weight: 700;

            cursor: pointer;

            transition:
                transform .2s ease,
                box-shadow .2s ease;
        }


        .az-project-gallery-button:hover {

            transform:
                translateY(-2px);

            box-shadow:
                0 8px 24px
                rgba(109,93,252,.35);
        }


        /* ==========================================
           GALLERY BACKDROP
           ========================================== */

        .az-gallery-backdrop {

            position: fixed;

            inset: 0;

            z-index: 999999;

            display: none;

            align-items: center;

            justify-content: center;

            padding: 20px;

            background:
                rgba(3,7,18,.94);

            backdrop-filter:
                blur(14px);
        }


        .az-gallery-backdrop.open {

            display: flex;
        }


        /* ==========================================
           GALLERY
           ========================================== */

        .az-gallery {

            width:
                min(1100px,96vw);

            height:
                min(850px,94vh);

            display: flex;

            flex-direction: column;

            overflow: hidden;

            border:
                1px solid
                rgba(255,255,255,.12);

            border-radius: 20px;

            background: #0d1324;

            color: #fff;

            box-shadow:
                0 30px 100px
                rgba(0,0,0,.65);
        }


        /* ==========================================
           GALLERY HEADER
           ========================================== */

        .az-gallery-header {

            display: flex;

            align-items: center;

            justify-content: space-between;

            gap: 15px;

            padding: 15px 18px;

            border-bottom:
                1px solid
                rgba(255,255,255,.08);
        }


        .az-gallery-title {

            margin: 0;

            font-size: 19px;

            line-height: 1.3;
        }


        .az-gallery-counter {

            margin-top: 4px;

            font-size: 12px;

            opacity: .6;
        }


        .az-gallery-close {

            width: 40px;

            height: 40px;

            border:
                1px solid
                rgba(255,255,255,.14);

            border-radius: 10px;

            background:
                rgba(255,255,255,.06);

            color: #fff;

            font-size: 24px;

            cursor: pointer;
        }


        .az-gallery-close:hover {

            background:
                rgba(255,255,255,.13);
        }


        /* ==========================================
           GALLERY MAIN VIEW
           ========================================== */

        .az-gallery-view {

            position: relative;

            flex: 1;

            min-height: 0;

            display: flex;

            align-items: center;

            justify-content: center;

            padding: 18px 65px;
        }


        .az-gallery-main {

            max-width: 100%;

            max-height: 100%;

            width: auto;

            height: auto;

            object-fit: contain;

            border-radius: 10px;

            box-shadow:
                0 20px 60px
                rgba(0,0,0,.45);
        }


        /* ==========================================
           NAVIGATION
           ========================================== */

        .az-gallery-nav {

            position: absolute;

            top: 50%;

            width: 44px;

            height: 44px;

            z-index: 5;

            border:
                1px solid
                rgba(255,255,255,.15);

            border-radius: 50%;

            background:
                rgba(255,255,255,.08);

            color: #fff;

            font-size: 22px;

            cursor: pointer;

            transform:
                translateY(-50%);
        }


        .az-gallery-nav:hover {

            background:
                rgba(255,255,255,.17);
        }


        .az-gallery-prev {

            left: 13px;
        }


        .az-gallery-next {

            right: 13px;
        }


        /* ==========================================
           THUMBNAILS
           ========================================== */

        .az-gallery-thumbnails {

            display: flex;

            gap: 8px;

            overflow-x: auto;

            padding:
                12px 14px 15px;

            border-top:
                1px solid
                rgba(255,255,255,.08);
        }


        .az-gallery-thumb {

            width: 70px;

            height: 52px;

            flex:
                0 0 auto;

            padding: 0;

            overflow: hidden;

            border:
                2px solid transparent;

            border-radius: 7px;

            background:
                rgba(255,255,255,.05);

            opacity: .55;

            cursor: pointer;
        }


        .az-gallery-thumb.active {

            opacity: 1;

            border-color: #fff;
        }


        .az-gallery-thumb img {

            width: 100%;

            height: 100%;

            display: block;

            object-fit: cover;
        }


        body.az-gallery-open {

            overflow: hidden;
        }


        /* ==========================================
           MOBILE
           ========================================== */

        @media (max-width: 900px) {

            .project-featured-image img {

                min-height: 260px !important;
            }
        }


        @media (max-width: 700px) {

            .project-card-image img,
            .project-featured-image img {

                min-height: 220px !important;

                padding: 6px !important;
            }


            .az-gallery {

                width: 96vw;

                height: 96vh;

                border-radius: 15px;
            }


            .az-gallery-view {

                padding:
                    12px 50px;
            }


            .az-gallery-title {

                font-size: 16px;
            }


            .az-gallery-nav {

                width: 38px;

                height: 38px;

                font-size: 19px;
            }


            .az-gallery-thumb {

                width: 60px;

                height: 46px;
            }
        }

        `;


        document.head.appendChild(style);
    }


    /* =========================================================
       CREATE GALLERY
       ========================================================= */

    function createGallery() {

        if (
            document.getElementById(
                "ali-zain-project-gallery"
            )
        ) {
            return;
        }


        const modal =
            document.createElement("div");


        modal.id =
            "ali-zain-project-gallery";


        modal.className =
            "az-gallery-backdrop";


        modal.innerHTML = `

            <div
                class="az-gallery"
                role="dialog"
                aria-modal="true"
            >

                <div class="az-gallery-header">

                    <div>

                        <h2
                            class="az-gallery-title"
                        ></h2>

                        <div
                            class="az-gallery-counter"
                        ></div>

                    </div>


                    <button
                        class="az-gallery-close"
                        type="button"
                        aria-label="Close"
                    >
                        &times;
                    </button>

                </div>


                <div class="az-gallery-view">

                    <button
                        class="
                            az-gallery-nav
                            az-gallery-prev
                        "
                        type="button"
                    >
                        &#10094;
                    </button>


                    <img
                        class="az-gallery-main"
                        alt=""
                    >


                    <button
                        class="
                            az-gallery-nav
                            az-gallery-next
                        "
                        type="button"
                    >
                        &#10095;
                    </button>

                </div>


                <div
                    class="az-gallery-thumbnails"
                ></div>

            </div>
        `;


        document.body.appendChild(modal);


        const mainImage =
            modal.querySelector(
                ".az-gallery-main"
            );


        const title =
            modal.querySelector(
                ".az-gallery-title"
            );


        const counter =
            modal.querySelector(
                ".az-gallery-counter"
            );


        const thumbnails =
            modal.querySelector(
                ".az-gallery-thumbnails"
            );


        const closeButton =
            modal.querySelector(
                ".az-gallery-close"
            );


        const previousButton =
            modal.querySelector(
                ".az-gallery-prev"
            );


        const nextButton =
            modal.querySelector(
                ".az-gallery-next"
            );


        let images = [];

        let currentIndex = 0;


        /* ==========================================
           RENDER CURRENT IMAGE
           ========================================== */

        function renderImage() {

            if (!images.length) {
                return;
            }


            mainImage.src =
                images[currentIndex];


            mainImage.alt =
                `${title.textContent} screenshot ${
                    currentIndex + 1
                }`;


            counter.textContent =
                `Screenshot ${
                    currentIndex + 1
                } of ${
                    images.length
                }`;


            Array.from(
                thumbnails.children
            ).forEach(
                (thumbnail, index) => {

                    thumbnail.classList.toggle(
                        "active",
                        index === currentIndex
                    );
                }
            );


            thumbnails
                .children[currentIndex]
                ?.scrollIntoView({
                    behavior: "smooth",
                    inline: "center",
                    block: "nearest"
                });
        }


        /* ==========================================
           OPEN GALLERY
           ========================================== */

        function openGallery(projectKey) {

            const project =
                PROJECTS[projectKey];


            if (!project) {
                return;
            }


            images =
                getImageUrls(project);


            if (!images.length) {
                return;
            }


            currentIndex = 0;


            title.textContent =
                project.title;


            thumbnails.innerHTML = "";


            images.forEach(
                (imageURL, index) => {

                    const button =
                        document.createElement(
                            "button"
                        );


                    button.type =
                        "button";


                    button.className =
                        "az-gallery-thumb";


                    button.setAttribute(
                        "aria-label",
                        `Screenshot ${index + 1}`
                    );


                    const image =
                        document.createElement(
                            "img"
                        );


                    image.src =
                        imageURL;


                    image.alt =
                        `${project.title} thumbnail ${index + 1}`;


                    image.onerror =
                        function () {

                            button.remove();
                        };


                    button.appendChild(
                        image
                    );


                    button.addEventListener(
                        "click",
                        () => {

                            /*
                               Find actual visible
                               thumbnail index safely.
                            */

                            currentIndex =
                                index;

                            renderImage();
                        }
                    );


                    thumbnails.appendChild(
                        button
                    );
                }
            );


            modal.classList.add(
                "open"
            );


            document.body.classList.add(
                "az-gallery-open"
            );


            renderImage();
        }


        /* ==========================================
           CLOSE
           ========================================== */

        function closeGallery() {

            modal.classList.remove(
                "open"
            );


            document.body.classList.remove(
                "az-gallery-open"
            );
        }


        closeButton.addEventListener(
            "click",
            closeGallery
        );


        /* ==========================================
           PREVIOUS
           ========================================== */

        previousButton.addEventListener(
            "click",
            () => {

                if (!images.length) {
                    return;
                }


                currentIndex =
                    (
                        currentIndex -
                        1 +
                        images.length
                    ) %
                    images.length;


                renderImage();
            }
        );


        /* ==========================================
           NEXT
           ========================================== */

        nextButton.addEventListener(
            "click",
            () => {

                if (!images.length) {
                    return;
                }


                currentIndex =
                    (
                        currentIndex +
                        1
                    ) %
                    images.length;


                renderImage();
            }
        );


        /* ==========================================
           CLICK BACKDROP
           ========================================== */

        modal.addEventListener(
            "click",
            event => {

                if (
                    event.target === modal
                ) {

                    closeGallery();
                }
            }
        );


        /* ==========================================
           KEYBOARD
           ========================================== */

        document.addEventListener(
            "keydown",
            event => {

                if (
                    !modal.classList.contains(
                        "open"
                    )
                ) {
                    return;
                }


                if (
                    event.key === "Escape"
                ) {

                    closeGallery();
                }


                if (
                    event.key === "ArrowLeft"
                ) {

                    previousButton.click();
                }


                if (
                    event.key === "ArrowRight"
                ) {

                    nextButton.click();
                }
            }
        );


        /* ==========================================
           ADD SCREENSHOT BUTTONS
           ========================================== */

        document
            .querySelectorAll(
                ".project-card, .project-featured-card"
            )
            .forEach(card => {

                const projectKey =
                    getProjectKey(card);


                if (!projectKey) {
                    return;
                }


                const project =
                    PROJECTS[projectKey];


                if (!project) {
                    return;
                }


                if (
                    card.querySelector(
                        ".az-project-gallery-button"
                    )
                ) {
                    return;
                }


                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";


                button.className =
                    "az-project-gallery-button";


                button.innerHTML = `
                    View Screenshots
                    <span>→</span>
                `;


                button.addEventListener(
                    "click",
                    event => {

                        event.preventDefault();

                        event.stopPropagation();

                        openGallery(
                            projectKey
                        );
                    }
                );


                const content =
                    card.querySelector(
                        ".project-card-content"
                    ) ||
                    card.querySelector(
                        ".project-featured-content"
                    );


                if (content) {

                    content.appendChild(
                        button
                    );
                }

            });


        window.AliZainProjectGallery = {

            open: openGallery,

            close: closeGallery
        };
    }


    /* =========================================================
       RENUMBER PROJECTS
       ========================================================= */

    function renumberProjects() {

        let number = 1;


        document
            .querySelectorAll(
                ".project-featured-card, " +
                ".projects-grid .project-card"
            )
            .forEach(card => {

                const formattedNumber =
                    String(number)
                        .padStart(2, "0");


                const badge =
                    card.querySelector(
                        ".project-number"
                    );


                const meta =
                    card.querySelector(
                        ".project-meta > span:first-child"
                    );


                if (badge) {

                    badge.textContent =
                        formattedNumber;
                }


                if (meta) {

                    meta.textContent =
                        formattedNumber;
                }


                number++;
            });
    }


    /* =========================================================
       INITIALIZE
       ========================================================= */

    function initializeProjects() {

        try {

            /*
               1. Remove unwanted projects
            */

            removeOldProjects();


            /*
               2. Add actual project images
            */

            updateProjectPreviews();


            /*
               3. Number projects
            */

            renumberProjects();


            /*
               4. Add CSS
            */

            addStyles();


            /*
               5. Create gallery
            */

            createGallery();


            /*
               6. Refresh icons
            */

            if (
                window.lucide &&
                typeof window.lucide.createIcons ===
                "function"
            ) {

                window.lucide.createIcons();
            }


            /*
               7. Re-run once because another
                  script may render cards later.
            */

            setTimeout(
                () => {

                    updateProjectPreviews();

                    renumberProjects();

                },
                300
            );


        } catch (error) {

            console.error(
                "Projects module error:",
                error
            );
        }
    }


    /* =========================================================
       START
       ========================================================= */

    if (
        document.readyState ===
        "loading"
    ) {

        document.addEventListener(
            "DOMContentLoaded",
            initializeProjects,
            { once: true }
        );

    } else {

        initializeProjects();
    }

})();