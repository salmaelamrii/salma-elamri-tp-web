const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");
const bookingForm = document.querySelector("#booking-form");
const bookingStatus = document.querySelector("#booking-status");
const dateInput = document.querySelector("#date");

function getToday() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
}

dateInput.min = getToday();

menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

mainNav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
        mainNav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    }
});

bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = bookingForm.elements.name.value.trim();
    const date = dateInput.value;
    const guests = Number(bookingForm.elements.guests.value);

    if (name.length < 2) {
        bookingStatus.textContent = "Veuillez saisir votre nom.";
    } else if (!date || date < getToday()) {
        bookingStatus.textContent = "Veuillez choisir une date à partir d'aujourd'hui.";
    } else if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
        bookingStatus.textContent = "Le nombre de personnes doit être entre 1 et 20.";
    } else {
        bookingStatus.textContent = `Merci ${name}, demande validée pour ${guests} personne(s). (démonstration)`;
        bookingForm.reset();
    }
});
