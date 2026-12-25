const units = {
    length: { "Mètre": 1, "Kilomètre": 1000, "Centimètre": 0.01, "Mile": 1609.344 },
    mass: { "Kilogramme": 1, "Gramme": 0.001, "Tonne": 1000, "Livre": 0.45359237 },
    temperature: { "Celsius": null, "Fahrenheit": null, "Kelvin": null }
};

const converterForm = document.querySelector("#converter");
const categorySelect = document.querySelector("#category");
const valueInput = document.querySelector("#value");
const fromSelect = document.querySelector("#from");
const toSelect = document.querySelector("#to");
const swapButton = document.querySelector("#swap");
const result = document.querySelector("#result");

function fillUnits() {
    const names = Object.keys(units[categorySelect.value]);
    [fromSelect, toSelect].forEach((select) => {
        select.replaceChildren(...names.map((name) => new Option(name, name)));
    });
    toSelect.selectedIndex = 1;
}

function toCelsius(value, unit) {
    if (unit === "Fahrenheit") {
        return (value - 32) * 5 / 9;
    }
    if (unit === "Kelvin") {
        return value - 273.15;
    }
    return value;
}

function fromCelsius(value, unit) {
    if (unit === "Fahrenheit") {
        return value * 9 / 5 + 32;
    }
    if (unit === "Kelvin") {
        return value + 273.15;
    }
    return value;
}

function showResult(message, isError) {
    result.textContent = message;
    result.classList.toggle("error", isError);
}

function convert() {
    const rawValue = valueInput.value.trim().replace(",", ".");
    const value = Number(rawValue);
    const category = categorySelect.value;
    const from = fromSelect.value;
    const to = toSelect.value;

    if (rawValue === "") {
        showResult("Veuillez saisir une valeur.", true);
        return;
    }
    if (!Number.isFinite(value)) {
        showResult("La valeur doit être un nombre.", true);
        return;
    }
    if (category === "temperature" && toCelsius(value, from) < -273.15) {
        showResult("Température inférieure au zéro absolu.", true);
        return;
    }
    if (category !== "temperature" && value < 0) {
        showResult("La valeur doit être positive.", true);
        return;
    }

    const converted = category === "temperature"
        ? fromCelsius(toCelsius(value, from), to)
        : value * units[category][from] / units[category][to];

    const formatted = converted.toLocaleString("fr-FR", { maximumSignificantDigits: 8 });
    showResult(`${formatted} ${to}`, false);
}

categorySelect.addEventListener("change", () => {
    fillUnits();
    convert();
});

swapButton.addEventListener("click", () => {
    [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];
    convert();
});

converterForm.addEventListener("submit", (event) => event.preventDefault());
valueInput.addEventListener("input", convert);
fromSelect.addEventListener("change", convert);
toSelect.addEventListener("change", convert);

fillUnits();
