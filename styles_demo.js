"use strict";

(function(){
    window.addEventListener("DOMContentLoaded", function () {
        var selectBg = window.document.getElementById("theme-bg-color");
        var selectText = window.document.getElementById("theme-text-color");
        var selectFont = window.document.getElementById("theme-font-family");

        if (selectBg) {
            selectBg.addEventListener("change", function() {
                window.document.body.style.background = this.value;
            });
        }
        
        if (selectText) {
            selectText.addEventListener("change", function() {
                window.document.body.style.color = this.value;
            });
        }

        if (selectFont) {
            selectFont.addEventListener("change", function() {
                window.document.body.style.fontFamily = this.value;
            });
        }

    });
}());