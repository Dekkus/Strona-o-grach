 let kolorek = Math.random() * 1000000
        kolorek = Math.floor(kolorek)
        kolorek = "#" + kolorek

        document.body.style.background = kolorek

let gry = [
  ["Minecraft", "Gra survivalowa w otwartym świecie, klocki i kreatywność."],
  ["Fortnite", "Battle royale z budowaniem lub bez i kolorową grafiką."],
  ["GTA V", "Gra akcji w otwartym świecie o gangsterskim życiu."],
  ["CS2", "Sieciowa strzelanka drużynowa, terroryści kontra antyterroryści."],
  ["League of Legends", "Popularna gra MOBA oparta na rywalizacji drużynowej."]
]

let lista = document.getElementById("lista");
let input = document.getElementById("szukaj");

function pokazGry(filtr) {
  lista.innerHTML = "";
  for (let i = 0; i < gry.length; i++) {
    if (!filtr || gry[i][0].toLowerCase().includes(filtr.toLowerCase())) {
      lista.innerHTML +=
        "<div class='karta'>" +
          "<h3>" + gry[i][0] + "</h3>" +
          "<p>" + gry[i][1] + "</p>" +
        "</div>";
    }
  }
}

pokazGry();

input.addEventListener("keyup", function() {
  pokazGry(input.value);
});

function Zaloguj() {
    let login = document.getElementById("login").value;
    let welcome = document.getElementById("welcome");

    if (login === "") {
        alert("Uzupełnij login!");
    } else {
        alert("Witaj " + login + "!");
    }
}

let cytaty = [
  "Nie odkładaj na jutro tego, co możesz zrobić dziś.",
  "Fortuna sprzyja odważnym.",
  "Kto rano wstaje, temu Pan Bóg daje.",
  "Błąd jest częścią nauki.",
  "Życie jest jak gra, graj mądrze."
];

let losowy = cytaty[Math.floor(Math.random() * cytaty.length)];

document.getElementById("cytat").innerHTML = "<p>" + losowy + "</p>";