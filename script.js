/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


/* =========================
   DARK / LIGHT MODE
========================= */

const themeBtn = document.getElementById("themeBtn");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "light");

        themeBtn.textContent = "🌙";

    }

});


/* =========================
   IMAGE SLIDER
========================= */

const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("dots");

let currentSlide = 0;


/* Create dots */

slides.forEach(function (_, index) {

    const dot = document.createElement("span");

    dot.classList.add("dot");

    if (index === 0) {
        dot.classList.add("active");
    }

    dot.addEventListener("click", function () {

        currentSlide = index;

        showSlide(currentSlide);

    });

    dotsContainer.appendChild(dot);

});


const dots = document.querySelectorAll(".dot");


function showSlide(index) {

    slides.forEach(function (slide) {
        slide.classList.remove("active");
    });

    dots.forEach(function (dot) {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");

    dots[index].classList.add("active");

}


nextBtn.addEventListener("click", function () {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);

});


prevBtn.addEventListener("click", function () {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);

});


/* Auto play */

setInterval(function () {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);

}, 4000);


/* =========================
   MODAL
========================= */

const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const modalAction = document.getElementById("modalAction");


openModal.addEventListener("click", function () {

    modal.classList.add("show");

});


closeModal.addEventListener("click", function () {

    modal.classList.remove("show");

});


modalAction.addEventListener("click", function () {

    modal.classList.remove("show");

    document.getElementById("contact")
        .scrollIntoView({
            behavior: "smooth"
        });

});


/* Close modal outside */

modal.addEventListener("click", function (event) {

    if (event.target === modal) {

        modal.classList.remove("show");

    }

});


/* =========================
   BACK TO TOP
========================= */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});


topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   ANIMATED COUNTERS
========================= */

const counters = document.querySelectorAll(".counter");

let counterStarted = false;


function startCounters() {

    if (counterStarted) return;

    if (window.scrollY + window.innerHeight <
        document.getElementById("stats").offsetTop) {
        return;
    }

    counterStarted = true;

    counters.forEach(function (counter) {

        const target =
            Number(counter.getAttribute("data-target"));

        let number = 0;

        const interval = setInterval(function () {

            number++;

            counter.textContent = number;

            if (number >= target) {

                clearInterval(interval);

            }

        }, 20);

    });

}


window.addEventListener("scroll", startCounters);


/* =========================
   FORM VALIDATION
========================= */

const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");


function validateName() {

    const value = nameInput.value.trim();

    if (value.length < 3) {

        document.getElementById("nameError")
            .textContent =
            "Name must contain at least 3 characters.";

        return false;

    }

    document.getElementById("nameError").textContent = "";

    return true;
}


function validateEmail() {

    const value = emailInput.value.trim();

    const pattern =
        /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!pattern.test(value)) {

        document.getElementById("emailError")
            .textContent =
            "Please enter a valid email.";

        return false;

    }

    document.getElementById("emailError").textContent = "";

    return true;
}


function validatePhone() {

    const value = phoneInput.value.trim();

    const pattern = /^[0-9]{10}$/;

    if (!pattern.test(value)) {

        document.getElementById("phoneError")
            .textContent =
            "Phone must contain 10 digits.";

        return false;

    }

    document.getElementById("phoneError").textContent = "";

    return true;
}


function validateMessage() {

    const value = messageInput.value.trim();

    if (value.length < 10) {

        document.getElementById("messageError")
            .textContent =
            "Message must contain at least 10 characters.";

        return false;

    }

    document.getElementById("messageError").textContent = "";

    return true;
}


/* Real-time validation */

nameInput.addEventListener("input", validateName);

emailInput.addEventListener("input", validateEmail);

phoneInput.addEventListener("input", validatePhone);

messageInput.addEventListener("input", validateMessage);


/* Submit */

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const validName = validateName();
    const validEmail = validateEmail();
    const validPhone = validatePhone();
    const validMessage = validateMessage();


    if (
        validName &&
        validEmail &&
        validPhone &&
        validMessage
    ) {

        alert(
            "Form submitted successfully! 🚀"
        );

        form.reset();

    }

});