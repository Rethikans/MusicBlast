
// FESTIVAL COUNTDOWN

const festivalDate = new Date(
    "2027-03-20T17:00:00+05:30"
).getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = festivalDate - now;

    if (difference <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// REGISTRATION FORM

const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const ticket = document.getElementById("ticket").value;
    const quantity = document.getElementById("quantity").value;
    const terms = document.getElementById("terms").checked;

    const error = document.getElementById("errorMessage");

    error.textContent = "";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[6-9][0-9]{9}$/;

    if (name.length < 3) {
        error.textContent = "Please enter your full name.";
        return;
    }

    if (!emailPattern.test(email)) {
        error.textContent = "Enter a valid email address.";
        return;
    }

    if (!phonePattern.test(phone)) {
        error.textContent = "Enter a valid 10-digit mobile number.";
        return;
    }

    if (ticket === "") {
        error.textContent = "Please select a ticket.";
        return;
    }

    if (!terms) {
        error.textContent = "Please accept the confirmation checkbox.";
        return;
    }

    const registration = {
        name: name,
        email: email,
        phone: phone,
        ticket: ticket,
        quantity: quantity,
        id: "MB" + Date.now().toString().slice(-8)
    };

    sessionStorage.setItem(
        "musicBlastRegistration",
        JSON.stringify(registration)
    );

    window.location.href = "confirmation.html";
});

