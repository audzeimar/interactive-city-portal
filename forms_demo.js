"use strict";

(function () {
    var helpTexts = {
        "name": "Wpisz swoje imię lub pseudonim (używaj tylko liter).",
        "surname": "Wpisz nazwisko (pole jest wymagane do wysłania).",
        "birth-month": "Wybierz swój miesiąc urodzenia z rozwijanej listy.",
        "email": "Podaj poprawny adres e-mail w formacie: nazwa@domena.pl.",
        "phone": "Numer telefonu wpisz w formacie: +XX XXX-XXX-XXX."
    };

    window.addEventListener("DOMContentLoaded", function () {
        var helpBox = window.document.getElementById("form-help-box");
        var inputs = window.document.querySelectorAll("form input, form select, form textarea");
        var forms = window.document.forms;
        var i = 0;

        for (i = 0; i < inputs.length; i += 1) {
            inputs[i].addEventListener("focus", function () {
                var fieldId = this.id;
                if (helpBox && helpTexts[fieldId]) {
                    helpBox.textContent = "Podpowiedź: " + helpTexts[fieldId];
                    helpBox.style.display = "block";
                }
            });

            inputs[i].addEventListener("blur", function () {
                if (helpBox) {
                    helpBox.textContent = "";
                    helpBox.style.display = "none";
                }
            });
        }

        for (i = 0; i < forms.length; i += 1) {
            forms[i].addEventListener("submit", function (e) {
                var confirmSubmit = window.confirm("Czy na pewno chcesz wysłać formularz?");
                if (!confirmSubmit) {
                    e.preventDefault(); 
                }
            });

            forms[i].addEventListener("reset", function (e) {
                var confirmReset = window.confirm("Czy na pewno chcesz wyczyścić wszystkie wprowadzone dane?");
                if (!confirmReset) {
                    e.preventDefault(); 
                }
            });
        }
    });
}());