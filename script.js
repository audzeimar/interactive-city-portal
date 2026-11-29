var g_lastGame = "brak";
var g_numberOfGamesPlayed = 0;

function updateStatus() {
    var elStatus = window.document.getElementById("panel-statusu");
    if (!elStatus) {
        return;
    }

    var comment = "";

    switch (g_numberOfGamesPlayed) {
    case 1:
        comment = "Dopiero rozpoczynasz wirtualną podróż po Mińsku!";
        break;
    case 2:
        comment = "Poznajesz mińskie klimaty i ceny!";
        break;
    case 3:
        comment = "Znasz już całkiem dobrze mińskie realia!";
        break;
    default:
        comment = "Prawdziwy ekspert od Mińska i Białorusi!";
    }

    elStatus.innerHTML = "<p><em>Rozegrane interakcje: " +
        g_numberOfGamesPlayed +
        " | Ostatnia aktywność: " + g_lastGame +
        " &mdash; " + comment + "</em></p>";
}

function guessMonth() {
    var months = [
        "styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec",
        "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"
    ];

    var index = Math.floor(Math.random() * months.length);
    var randomMonth = months[index];

    var attempt = 1;
    var maxAttempt = 3;
    var guessed = false;

    window.alert("Gra 1: Komputer wylosował miesiąc pogody w Mińsku. Masz " +
        maxAttempt + " próby!");

    while (attempt <= maxAttempt && !guessed) {
        var strText = window.prompt("Próba " + attempt + " z " +
            maxAttempt + ". Podaj nazwę miesiąca (np. lipiec):");

        if (strText === null) {
            window.alert("Anulowano grę.");
            return;
        }

        var answer = strText.toLocaleLowerCase().trim();

        if (answer === randomMonth) {
            window.alert("Brawo! Odgadłeś miesiąc: " + randomMonth + "!");
            guessed = true;
        } else if (attempt < maxAttempt) {
            window.alert("To nie ten miesiąc. Spróbuj ponownie!");
        } else {
            window.alert("Koniec prób! Wylosowanym miesiącem był: " + randomMonth);
        }
        attempt += 1;
    }

    g_lastGame = "Miesiąc w Mińsku";
    g_numberOfGamesPlayed += 1;
    updateStatus();
}

function guessTheNumber3() {
    var random = Math.floor(Math.random() * 100) + 1;
    var maxAttempt = 3;
    var guessed = false;
    var i = 1;

    window.alert("Gra 2: Zgadnij liczbę skwerów i parków w Mińsku (1-100). Masz 3 próby!");

    for (i = 1; i <= maxAttempt; i += 1) {
        var str = window.prompt("Próba " + i + " z 3. Podaj przewidywaną liczbę parków:");
        if (str === null) {
            window.alert("Anulowano grę.");
            return;
        }

        var given = parseInt(str, 10);

        if (isNaN(given)) {
            window.alert("To nie jest poprawna liczba!");
        } else if (given === random) {
            window.alert("Trafienie idealne! Dokładna liczba to " + random + "!");
            guessed = true;
            break;
        } else if (given < random) {
            window.alert("W Mińsku jest ZA DUŻO zieleni na tę wartość!");
        } else {
            window.alert("Podana liczba jest ZA DUŻA.");
        }
    }
    if (!guessed) {
        window.alert("Koniec prób! Wylosowana liczba parków to: " + random);
    }

    g_lastGame = "Liczba parków w Mińsku (3 próby)";
    g_numberOfGamesPlayed += 1;
    updateStatus();
}

function guessTheNumberN() {
    var random = Math.floor(Math.random() * 100) + 1;
    var attempt = 0;
    var given = 0;

    window.alert("Gra 3: Zgadnij koszt (1-100 BYN) kolacji z draniki!");

    do {
        var str = window.prompt("Próba nr " + (attempt + 1) + ". Podaj kwotę w BYN (1-100):");
        if (str === null) {
            window.alert("Zrezygnowałeś z szacowania wydatków.");
            return;
        }

        given = parseInt(str, 10);

        if (isNaN(given)) {
            window.alert("Proszę wpisać prawidłową kwotę całkowitą.");
        } else {
            attempt += 1;

            if (given < random) {
                window.alert("Kwota " + given + " BYN jest za mała na tę restaurację!");
            } else if (given > random) {
                window.alert("Kwota " + given + " BYN jest za wysoka!");
            }
        }
    } while (given !== random);

    window.alert("GRATULACJE! Odgadłeś cenę " + random + " BYN w " + attempt + " próbach!");

    g_lastGame = "Cena obiadu w BYN (N prób)";
    g_numberOfGamesPlayed += 1;
    updateStatus();
}

function sumNumbers() {
    var strHowMany = window.prompt("Ile atrakcji w Mińsku zsumować (N)?");
    if (strHowMany === null) {
        return;
    }

    var n = parseInt(strHowMany, 10);
    if (isNaN(n) || n <= 0) {
        window.alert("Podano nieprawidłową ilość pozycji!");
        return;
    }

    var sum = 0;
    var i = 1;

    for (i = 1; i <= n; i += 1) {
        var strNumber = window.prompt("Podaj koszt pozycji nr " + i +
            " z " + n + " w BYN:\nDotychczasowa suma = " + sum + " BYN");
        if (strNumber === null) {
            window.alert("Przerwano sumowanie. Suma częściowa: " + sum + " BYN");
            break;
        }

        var x = parseFloat(strNumber);
        if (isNaN(x)) {
            window.alert("Błędny format kwoty! Pomijam tę wartość.");
        } else {
            sum += x;
            window.alert("Dopisano: " + x + " BYN\nAktualny budżet: " + sum + " BYN");
        }
    }

    var result = window.document.getElementById("wynik-sumowania");
    if (result) {
        result.innerHTML = "<strong>Szacowany łączny koszt " + n +
            " atrakcji wynosi: " + sum.toFixed(2) + " BYN</strong>";
    }

    g_lastGame = "Kalkulator budżetu mińskiego";
    g_numberOfGamesPlayed += 1;
    updateStatus();
}

window.addEventListener("load", function () {
    if (window.console) {
        window.console.log("Skrypt dla przewodnika po Mińsku został załadowany.");
    }
});