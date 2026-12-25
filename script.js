
"use strict";

/* =========================================
   MAHUFF DIGITAL — MAIN JAVASCRIPT
   EMAILJS INTEGRATION
========================================= */


/* EMAILJS CONFIGURATION */

const EMAILJS_PUBLIC_KEY = "Y7FbLgpnQdKVrwiya";
const EMAILJS_SERVICE_ID = "mahuff_gm";

const CUSTOMER_ENQUIRY_TEMPLATE = "template_rfmgpus";
const AUTO_REPLY_TEMPLATE = "mahuff_auto_reply";


/* INITIALIZE EMAILJS */

if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });
}


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

    document.addEventListener("click", (event) => {

        const clickedInsideMenu = navbar.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navbar.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* AUTOMATIC COPYRIGHT YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* CONTACT FORM — EMAILJS */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    const formNote = document.getElementById("formNote");

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value.trim();

        /* VALIDATION */

        if (!name || !email || !service || !message) {

            formNote.textContent = "Please complete all fields.";
            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formNote.textContent = "Please enter a valid email address.";
            return;

        }

        if (typeof emailjs === "undefined") {

            formNote.textContent =
                "Email service could not load. Please refresh the page.";

            return;

        }

        /* PREVENT MULTIPLE SUBMISSIONS */

        submitButton.disabled = true;
        submitButton.textContent = "Sending Enquiry...";

        formNote.textContent = "Please wait. Sending your enquiry...";

        /* TEMPLATE PARAMETERS */

        const templateParams = {
            name: name,
            email: email,
            service: service,
            message: message
        };

        let enquirySent = false;

        try {

            /* SEND ENQUIRY TO MAHUFF DIGITAL */

            await emailjs.send(
                EMAILJS_SERVICE_ID,
                CUSTOMER_ENQUIRY_TEMPLATE,
                templateParams
            );

            enquirySent = true;

            /* SEND AUTOMATIC CUSTOMER REPLY */

            try {

                await emailjs.send(
                    EMAILJS_SERVICE_ID,
                    AUTO_REPLY_TEMPLATE,
                    templateParams
                );

                formNote.textContent =
                    "Thank you, " + name +
                    "! Your enquiry has been sent successfully. " +
                    "A confirmation email has been sent to your inbox.";

            } catch (replyError) {

                console.error("Auto-reply error:", replyError);

                formNote.textContent =
                    "Your enquiry was sent successfully, but the " +
                    "confirmation email could not be sent.";

            }

            contactForm.reset();

        } catch (error) {

            console.error("EmailJS error:", error);

            if (enquirySent) {

                formNote.textContent =
                    "Your enquiry was sent, but another email could not be delivered.";

            } else {

                formNote.textContent =
                    "Sorry, your enquiry could not be sent. Please try again.";

            }

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Project Enquiry ↗";

        }

    });

}


/* SMOOTH SCROLL */

const internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});
