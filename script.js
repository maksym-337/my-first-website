
const form = document.getElementById("requestForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const data = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        service: form.service.value.trim(),
        budget: Number(form.budget.value)
    };

    console.log("Заявка:", data);

    message.textContent =
        "Formularz działa! Integracja z systemem zgłoszeń zostanie podłączona wkrótce.";

    message.style.color = "#65b98a";

    form.reset();
});
