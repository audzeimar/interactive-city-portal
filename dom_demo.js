"use strict";

(function () {
    var minskAttractions = [
        "Wrota Mińska (Bliźniacze wieże przy dworcu)",
        "Park Janki Kupały nad Świsłoczą",
        "Biblioteka Narodowa Białorusi (Futurystyczny rombokuboktaedr)",
        "Czerwony Kościół przy Placu Niepodległości",
        "Ulica Oktyabrskaya (Strefa street artu i kawiarni)",
        "Wyspa Męstwa i Smutku (Ostrów Łez)",
        "Katedra Świętego Ducha w Górnym Miastku"
    ];

    var attractionIndex = 0;

    function createPlaceItem(text) {
        var newLi = window.document.createElement("li");
        var textNode = window.document.createTextNode(text);
        newLi.appendChild(textNode);

        return newLi;
    }

    function getNextAttractionName(defaultPrefix) {
        var placeName = minskAttractions[attractionIndex % minskAttractions.length];
        attractionIndex += 1;
        return defaultPrefix + ":" + placeName;
    }

    window.addEventListener("DOMContentLoaded", function() {
        var placesList = window.document.getElementById("minsk-places-list");
        var btnAppend = window.document.getElementById("btn-dom-append");
        var btnInsert = window.document.getElementById("btn-dom-insert");
        var btnReplace = window.document.getElementById("btn-dom-replace");
        var btnRemove = window.document.getElementById("btn-dom-remove");

        if(!placesList) {
            return;
        }

        if (btnAppend) {
            btnAppend.addEventListener("click", function() {
                var name = getNextAttractionName("Punkt na trasie");
                var li = createPlaceItem(name);
                placesList.appendChild(li);
            });
        }

        if (btnInsert) {
            btnInsert.addEventListener("click", function() {
                var name = getNextAttractionName("PRIOTYTET");
                var li = createPlaceItem(name);
                if (placesList.firstChild) {
                    placesList.insertBefore(li, placesList.firstChild);
                }else{
                    placesList.appendChild(li);
                }

            });
        }

        if (btnReplace) {
            btnReplace.addEventListener("click", function() {
                if (placesList.children.length > 0) {
                     var name = getNextAttractionName("ZAMIENIONO");
                     var newLi = createPlaceItem(name);
                     placesList.replaceChild(newLi, placesList.children[0]);
                } else {
                    window.alert("Twoja lista jest pusta! Dodaj najpierw jakieś miejsce.");                
                }
            });
        }

        if (btnRemove) {
            btnRemove.addEventListener("click", function() {
                if (placesList.lastChild) {
                    var lastEl = placesList.lastChild;
                    var parent = lastEl.parentNode;
                    parent.removeChild(lastEl);
                } else {
                    window.alert("Brak miejsc do usunięcia z listy");
                }
            });
        }
    });
}());