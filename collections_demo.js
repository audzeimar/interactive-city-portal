"use strict";

(function () {
    window.addEventListener("DOMContentLoaded", function () {
        var btnCheck = window.document.getElementById("btn-check-collections");
        var output = window.document.getElementById("collections-output");

        if (!btnCheck || !output) {
            return;
        }

        btnCheck.addEventListener("click", function () {
            var info = "KOLEKCJE DOM:\n\n";

            var img = window.document.images.item(0);
            info += "Images (" + window.document.images.length + "): " + (img ? img.src : "brak") + "\n";

            var link = window.document.links.item(0);
            info += "Links (" + window.document.links.length + "): " + (link ? link.href : "brak") + "\n";

            var form = window.document.forms.namedItem("contact-form-main");
            info += "Forms (" + window.document.forms.length + "): " + (form ? "znaleziono 'contact-form-main'" : "brak") + "\n";

            var anchor = window.document.anchors.item(0);
            info += "Anchors (" + window.document.anchors.length + "): " + (anchor ? anchor.name : "brak");

            output.textContent = info;
            output.style.display = "block";
        });
    });
}());