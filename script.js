// JavaScript for the mobile navigation menu



const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    const menuIsOpen = navLinks.classList.contains("show");
    menuBtn.setAttribute("aria-expanded", menuIsOpen);
});

// Close the menu after clicking a navigation link
const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// Contact form basic validation
// Contact form connected to backend

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    try {
        const response = await fetch(
            "http://13.235.86.249/api/v1/contact",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    message
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        formMessage.textContent =
            "Thank you! Your message was submitted successfully.";

        contactForm.reset();

    } catch (error) {
        formMessage.textContent =
            "Unable to submit your message. Please try again.";

        console.error(error);
    }
});

// Display current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
