

let slides = document.querySelectorAll(".slide");
let slideAktual = 0;

function ndryshoSlide(drejtimi) {

    if (slides.length === 0) {
        return;
    }

    slides[slideAktual].classList.remove("active");

    slideAktual = slideAktual + drejtimi;

    if (slideAktual >= slides.length) {
        slideAktual = 0;
    }

    if (slideAktual < 0) {
        slideAktual = slides.length - 1;
    }

    slides[slideAktual].classList.add("active");
}




function shfaqFjalekalimin(id) {

    let fusha = document.getElementById(id);

    if (fusha.type === "password") {
        fusha.type = "text";
    } else {
        fusha.type = "password";
    }
}




let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Regjistrimi u plotësua me sukses!");

        registerForm.reset();

    });

}




let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Formulari i kyçjes u plotësua!");

        loginForm.reset();

    });

}