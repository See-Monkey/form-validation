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
    emailInput.setCustomValidity("");
    emailErrorMsg.textContent = "";
    emailErrorMsg.classList.remove("active");
    if (emailInput.validity.valueMissing) {
        emailInput.setCustomValidity("Please enter an email address.");
    } else if (emailInput.validity.typeMismatch) {
        emailInput.setCustomValidity("Must be a valid email address, such as name@example.com");
    }
    if (!emailInput.validity.valid) {
        emailErrorMsg.textContent = emailInput.validationMessage;
        emailErrorMsg.classList.add("active");
    }
});

countryInput.addEventListener("input", () => {
    countryInput.setCustomValidity("");
    countryErrorMsg.textContent = "";
    countryErrorMsg.classList.remove("active");
    if (countryInput.validity.valueMissing) {
        countryInput.setCustomValidity("Please enter a country");
    }
    if (!countryInput.validity.valid) {
        countryErrorMsg.textContent = countryInput.validationMessage;
        countryErrorMsg.classList.add("active");
    }
});

postalCodeInput.addEventListener("input", () => {
    postalCodeInput.setCustomValidity("");
    postalCodeErrorMsg.textContent = "";
    postalCodeErrorMsg.classList.remove("active");
    if (postalCodeInput.validity.valueMissing) {
        postalCodeInput.setCustomValidity("Please enter a postal code");
    } else if (postalCodeInput.validity.patternMismatch) {
        postalCodeInput.setCustomValidity("Postal code must be a 5 digit number");
console.log("invalid");
    }
    if (!postalCodeInput.validity.valid) {
        postalCodeErrorMsg.textContent = postalCodeInput.validationMessage;
        postalCodeErrorMsg.classList.add("active");
    }
});

passwordInput.addEventListener("input", () => {
    passwordInput.setCustomValidity("");
    passwordErrorMsg.textContent = "";
    passwordErrorMsg.classList.remove("active");
    if (passwordInput.validity.valueMissing) {
        passwordInput.setCustomValidity("Please enter a password.");
    } else if (passwordInput.validity.tooShort) {
        passwordInput.setCustomValidity("Password must be 8 characters minimum");
    }
    if (!passwordInput.validity.valid) {
        passwordErrorMsg.textContent = passwordInput.validationMessage;
        passwordErrorMsg.classList.add("active");
    }

});

passwordConfirm.addEventListener("input", () => {
    passwordConfirm.setCustomValidity(""); 
    passwordConfirmErrorMsg.textContent = "";
    passwordConfirmErrorMsg.classList.remove("active");
    if (passwordConfirm.validity.valueMissing) {
        passwordConfirm.setCustomValidity("Please enter a password.");
    } else if (passwordConfirm.validity.tooShort) {
        passwordConfirm.setCustomValidity("Password must be 8 characters minimum");
    } else if (passwordConfirm.value !== passwordInput.value) {
        passwordConfirm.setCustomValidity("Passwords do not match");
    }
    if (!passwordConfirm.validity.valid) {
        passwordConfirmErrorMsg.textContent = passwordConfirm.validationMessage;
        passwordConfirmErrorMsg.classList.add("active");
    }
});

form.addEventListener("submit", () => {

});

