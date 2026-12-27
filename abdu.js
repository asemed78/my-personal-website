
// ======================================
// 1. MOBILE NAVIGATION MENU
// ======================================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuBtn.textContent = isOpen ? "✕" : "☰";

        menuBtn.setAttribute("aria-expanded", isOpen);

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close menu after clicking a navigation link

    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.setAttribute("aria-label", "Open navigation menu");

        });

    });


    // Close menu when returning to desktop screen

    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {

            navLinks.classList.remove("active");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

        }

    });

}

// ======================================
// 2. SCROLL REVEAL ANIMATIONS
// ======================================

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".about-content, " +
    ".skill-card, " +
    ".project-card, " +
    ".education-card, " +
    ".contact-item, " +
    ".social-media"
);

// Add animation class to each element

revealElements.forEach(function(element, index) {

    element.classList.add("reveal");

    // Slight delay for cards appearing in sequence
    element.style.setProperty(
        "--reveal-delay",
        (index % 3) * 120 + "ms"
    );

});

// Detect elements entering the screen

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function(entries, observer) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function(element) {
        observer.observe(element);
    });

} else {

    // Fallback for older browsers
    revealElements.forEach(function(element) {
        element.classList.add("is-visible");
    });

}



// ======================================
// 3. TYPING ANIMATION
// ======================================

const typingElement = document.querySelector(".typing-text");

if (typingElement) {

    const words = [
        "Information Technology Student",
        "Database Enthusiast",
        "Aspiring Software Developer",
        "Aspiring Web Developer"
    ];

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {

        typingElement.textContent = words[0];

    } else {

        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            typingElement.textContent =
                currentWord.substring(0, charIndex);

            let delay = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex < currentWord.length) {

                charIndex++;

            } else if (!isDeleting && charIndex === currentWord.length) {

                isDeleting = true;
                delay = 1500;

            } else if (isDeleting && charIndex > 0) {

                charIndex--;

            } else {

                isDeleting = false;

                wordIndex = (wordIndex + 1) % words.length;

                delay = 400;

            }

            setTimeout(typeEffect, delay);

        }

        typeEffect();

    }

}



// ======================================
// 4. ACTIVE NAVIGATION AND SCROLL TOP
// ======================================

// Select navigation links and page sections

const sectionLinks = document.querySelectorAll(
    ".nav-links a[href^='#']"
);

const pageSections = document.querySelectorAll(
    "main section[id]"
);

const scrollTopButton = document.getElementById("scroll-top");


// Update navigation and scroll button

function updatePageNavigation() {

    let currentSection = "home";

    pageSections.forEach(function(section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 160) {
            currentSection = section.id;
        }

    });

    // Highlight the current navigation link

    sectionLinks.forEach(function(link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active-link");
        }

    });

    // Show the scroll button after scrolling

    if (scrollTopButton) {

        if (window.scrollY > 400) {
            scrollTopButton.classList.add("show");
        } else {
            scrollTopButton.classList.remove("show");
        }

    }

}


// Listen for page scrolling

window.addEventListener("scroll", updatePageNavigation, {
    passive: true
});


// Scroll to top when button is clicked

if (scrollTopButton) {

    scrollTopButton.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// Set the correct navigation link on page load

updatePageNavigation();


// ======================================
// 5. CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get visitor information

        const name = document.getElementById("visitor-name").value.trim();

        const email = document.getElementById("visitor-email").value.trim();

        const subject = document.getElementById("visitor-subject").value.trim();

        const message = document.getElementById("visitor-message").value.trim();


        // Check empty fields

        if (!name || !email || !subject || !message) {

            formStatus.textContent = "Please complete all fields.";

            formStatus.style.color = "#ef4444";

            return;

        }


        // Check message length

        if (message.length < 10) {

            formStatus.textContent =
                "Your message must contain at least 10 characters.";

            formStatus.style.color = "#ef4444";

            return;

        }


        // Display success message

        formStatus.textContent =
            "Your information is valid! Preparing your email...";

        formStatus.style.color = "#4ade80";


        // Prepare email

        const recipient = "ahmedasemed09@gmail.com";

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );


        // Open visitor's default email application

        const mailLink =
            "mailto:" + recipient +
            "?subject=" + emailSubject +
            "&body=" + emailBody;

        window.location.href = mailLink;

    });

}


// ======================================
// 6. DARK / LIGHT MODE SWITCH
// ======================================

const themeButton = document.getElementById("theme-btn");
const themeIcon = themeButton
    ? themeButton.querySelector("i")
    : null;


// Apply selected theme

function applyTheme(theme) {

    if (theme === "light") {

        document.body.classList.add("light-theme");

        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");

        themeButton.setAttribute(
            "aria-label",
            "Switch to dark theme"
        );

    } else {

        document.body.classList.remove("light-theme");

        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");

        themeButton.setAttribute(
            "aria-label",
            "Switch to light theme"
        );

    }

}


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

if (themeButton && themeIcon) {

    applyTheme(savedTheme);


    // Switch theme when clicked

    themeButton.addEventListener("click", function() {

        const isLightMode =
            document.body.classList.contains("light-theme");

        const newTheme = isLightMode ? "dark" : "light";

        applyTheme(newTheme);

        // Remember visitor's theme preference

        localStorage.setItem("portfolio-theme", newTheme);

    });

}



// ======================================
// 7. WEBSITE LOADING SCREEN
// ======================================

const loader = document.getElementById("loader");

window.addEventListener("load", function() {

    // Wait briefly before hiding the loader

    setTimeout(function() {

        if (loader) {

            loader.classList.add("hidden");

        }

    }, 500);

});
