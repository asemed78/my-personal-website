
console.log("Welcome to Ahmed's Personal Website!");

// Contact form demonstration
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        document.getElementById("formMessage").textContent =
            "Thank you, " + name + "! Your form is ready.";

        contactForm.reset();

    });

}

