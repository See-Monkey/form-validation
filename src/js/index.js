console.log("Hi, Mom!");

import "../css/style.css";

const form = document.querySelector("#userForm");
const emailInput = document.querySelector("#emailInput");
emailInput.setCustomValidity("Please enter an email address.");
const emailErrorMsg = document.querySelector(".emailErrorMsg");
const countryInput = document.querySelector("#countryInput");
countryInput.setCustomValidity("Please enter a country");
const countryErrorMsg = document.querySelector(".countryErrorMsg");
const postalCodeInput = document.querySelector("#postalCodeInput");
postalCodeInput.setCustomValidity("Please enter a postal code");
const postalCodeErrorMsg = document.querySelector(".postalCodeErrorMsg");
const passwordInput = document.querySelector("#passwordInput");
passwordInput.setCustomValidity("Please enter a password");
const passwordErrorMsg = document.querySelector(".passwordErrorMsg");
const passwordConfirm = document.querySelector("#passwordConfirm");
passwordConfirm.setCustomValidity("Please re-enter the password in the confirmation box");
const passwordConfirmErrorMsg = document.querySelector(".passwordConfirmErrorMsg");

const emailRegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

emailInput.addEventListener("input", () => {
    emailInput.setCustomValidity("");
    emailErrorMsg.textContent = "";
    emailErrorMsg.classList.remove("active");
    if (emailInput.validity.valueMissing) {
        emailInput.setCustomValidity("Please enter an email address.");
    } else if (emailInput.validity.typeMismatch) {
        emailInput.setCustomValidity("Must be a valid email address.");
    } else if (!emailRegExp.test(emailInput.value)) {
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
    passwordConfirm.setCustomValidity("");
    passwordErrorMsg.textContent = "";
    passwordConfirmErrorMsg.textContent = "";
    passwordErrorMsg.classList.remove("active");
    if (passwordInput.validity.valueMissing) {
        passwordInput.setCustomValidity("Please enter a password.");
    } else if (passwordInput.validity.tooShort) {
        passwordInput.setCustomValidity("Password must be 8 characters minimum");
    } else if (passwordInput.value !== passwordConfirm.value){
        passwordConfirm.setCustomValidity("Passwords do not match");
    }
    if (!passwordInput.validity.valid || !passwordConfirm.validity.valid) {
        passwordErrorMsg.textContent = passwordInput.validationMessage;
        passwordConfirmErrorMsg.textContent = passwordConfirm.validationMessage;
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

form.addEventListener("submit", (event) => {
    event.preventDefault();
    let errorMsg = ""

    switch (true) {
    case (!emailInput.validity.valid):
        errorMsg += emailInput.validationMessage + "\n";
        //falls through
    case (!countryInput.validity.valid):
        errorMsg += countryInput.validationMessage + "\n";
        //falls through
    case (!postalCodeInput.validity.valid):
        errorMsg += postalCodeInput.validationMessage + "\n";
        //falls through
    case (!passwordInput.validity.valid):
        errorMsg += passwordInput.validationMessage + "\n";
        //falls through
    case (!passwordConfirm.validity.valid):
        errorMsg += passwordConfirm.validationMessage + "\n";
        //falls through
    case (errorMsg !== ""):
        alert(errorMsg);
        break;
    case (errorMsg === ""):
        alert("High five!");
    }
});

