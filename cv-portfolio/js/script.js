const themeButton = document.querySelector("#theme-button");
const topButton = document.querySelector("#top-button");
const skillsSection = document.querySelector("#competences");
const skillList = document.querySelector(".skills");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeButton.textContent = isDark ? "Mode clair" : "Mode sombre";
}

applyTheme(localStorage.getItem("theme") === "dark");

themeButton.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark");
    applyTheme(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

window.addEventListener("scroll", () => {
    topButton.hidden = window.scrollY < 300;
});

topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        skillList.classList.add("animate");
        observer.disconnect();
    }
}, { threshold: 0.3 });

observer.observe(skillsSection);

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const message = contactForm.elements.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
        formStatus.textContent = "Veuillez saisir votre nom.";
    } else if (!emailPattern.test(email)) {
        formStatus.textContent = "Veuillez saisir un e-mail valide.";
    } else if (message.length < 10) {
        formStatus.textContent = "Le message doit contenir au moins 10 caractères.";
    } else {
        formStatus.textContent = "Formulaire valide. Merci ! (démonstration : aucun envoi réel)";
        contactForm.reset();
    }
});
