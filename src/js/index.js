console.log("Hi, Mom!");

import "../css/style.css";

const form = document.querySelector("#userForm");
const emailInput = document.querySelector("#emailInput");
const emailErrorMsg = document.querySelector(".emailErrorMsg");
const countryInput = document.querySelector("#countryInput");
const countryErrorMsg = document.querySelector(".countryErrorMsg");
const postalCodeInput = document.querySelector("#postalCodeInput");
const postalCodeErrorMsg = document.querySelector(".postalCodeErrorMsg");
const passwordInput = document.querySelector("#passwordInput");
const passwordErrorMsg = document.querySelector(".passwordErrorMsg");
const passwordConfirm = document.querySelector("#passwordConfirm");
const passwordConfirmErrorMsg = document.querySelector(".passwordConfirmErrorMsg");

emailInput.addEventListener("input", () => {
    if (emailInput.validity.valid) {
        emailErrorMsg.textContent = "";
        emailErrorMsg.classList.remove("active");
    } else {

        emailErrorMsg.textContent = emailInput.validationMessage;
        emailErrorMsg.classList.add("active");
    }
});

countryInput.addEventListener("input", () => {
    if (countryInput.validity.valid) {
        countryErrorMsg.textContent = "";
        countryErrorMsg.classList.remove("active");
    } else {
        
        countryErrorMsg.textContent = countryInput.validationMessage;
        countryErrorMsg.classList.add("active");
    }
});

postalCodeInput.addEventListener("input", () => {
    if (postalCodeInput.validity.valid) {
        postalCodeErrorMsg.textContent = "";
        postalCodeErrorMsg.classList.remove("active");
    } else {
        
        postalCodeErrorMsg.textContent = postalCodeInput.validationMessage;
        postalCodeErrorMsg.classList.add("active");
    }
});

passwordInput.addEventListener("input", () => {
    if (passwordInput.validity.valid) {
        passwordErrorMsg.textContent = "";
        passwordErrorMsg.classList.remove("active");
    } else {
        
        passwordErrorMsg.textContent = passwordInput.validationMessage;
        passwordErrorMsg.classList.add("active");
    }
});

passwordConfirm.addEventListener("input", () => {
    if (passwordConfirm.validity.valid) {
        passwordConfirmErrorMsg.textContent = "";
        passwordConfirmErrorMsg.classList.remove("active");
    } else {
        
        passwordConfirmErrorMsg.textContent = passwordConfirm.validationMessage;
        passwordConfirmErrorMsg.classList.add("active");
    }
});

form.addEventListener("submit", () => {

});

