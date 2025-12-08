const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault(); 

    const name = contactForm.querySelector("#name").value;
    const email = contactForm.querySelector("#email").value;
    const message = contactForm.querySelector("#message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields!");
    } else {
        alert("Message sent successfully! ✅ (Demo only)");
        contactForm.reset(); 
    }
});

