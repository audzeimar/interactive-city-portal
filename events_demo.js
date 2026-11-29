"use strict";

(function () {
    function updateEventDisplay(e, eventName) {
        var output = window.document.getElementById("event-info-display");
        if (!output) {
            return;
        }

        var pressedKeys = [];
        if (e.altKey) {
            pressedKeys.push("ALT");
        }
        if (e.ctrlKey) {
            pressedKeys.push("CTRL");
        }
        if (e.shiftKey) {
            pressedKeys.push("SHIFT");
        }

        var keysString = pressedKeys.length > 0 ? pressedKeys.join(" + ") : "Brak";
        
        var codeValue = e.keyCode || e.which || 0;

        output.innerHTML =
            "<strong>Zdarzenie:</strong> " + eventName + "<br>" +
            "<strong>Pozycja w oknie:</strong> X: " + e.clientX + "px, Y: " + e.clientY + "px<br>" +
            "<strong>Pozycja na ekranie:</strong> X: " + e.screenX + "px, Y: " + e.screenY + "px<br>" +
            "<strong>Klawisze modyfikujące:</strong> " + keysString + "<br>" +
            "<strong>Kod klawisza:</strong> " + codeValue;
    }

    window.addEventListener("DOMContentLoaded", function () {
        var trackerZone = window.document.getElementById("mouse-tracker-zone");

        if (!trackerZone) {
            return;
        }

        trackerZone.addEventListener("mousemove", function (e) {
            updateEventDisplay(e, "mousemove (Ruch myszą)");
        });

        trackerZone.addEventListener("mousedown", function (e) {
            updateEventDisplay(e, "mousedown (Kliknięto przycisk myszy)");
        });

        trackerZone.addEventListener("mouseover", function (e) {
            this.style.borderColor = "#eb0e7c";
            this.style.backgroundColor = "#ffe0f0";
            updateEventDisplay(e, "mouseover (Kursor wszedł w strefę)");
        });

        trackerZone.addEventListener("mouseout", function (e) {
            this.style.borderColor = "#f356ac";
            this.style.backgroundColor = "#ffffff";
            updateEventDisplay(e, "mouseout (Kursor opuścił strefę)");
        });

        trackerZone.addEventListener("keydown", function (e) {
            updateEventDisplay(e, "keydown (Wciśnięto klawisz)");
        });
    });
}());