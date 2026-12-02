function toonRecept(id) {
  window.location.href = `recept.html?id=${id}`;
}

// RECEPTEN-CONTAINER OPZOEKEN FILTER

const receptenContainer = document.getElementById("recepten-container");
const zoekbalk = document.getElementById("zoek-recept");
const categorieKnoppen = document.querySelectorAll(".categorie-knop");
const typeKnoppen = document.querySelectorAll(".type-knop");
const gerechtFilters = document.querySelector(".gerecht-filters");
const typeFilters = document.querySelector(".type-filters");
const volgendeKnop = document.querySelector(".filter-volgende");
const terugKnop = document.querySelector(".filter-terug");
const favorietenKnop = document.getElementById("mijn-favorieten");

let alleenFavorieten = false;
favorietenKnop.addEventListener("click", function () {
  alleenFavorieten = !alleenFavorieten;
  huidigePagina = 1; // nieuw filter = weer bij pagina 1 beginnen

  favorietenKnop.classList.toggle("actief", alleenFavorieten);

  filterRecepten();
});

let huidigeFilterPagina = 0;

terugKnop.addEventListener("click", function () {
  if (huidigeFilterPagina === 1) {
    gerechtFilters.style.display = "flex";
    typeFilters.style.display = "none";

    huidigeFilterPagina = 0;
  } else {
    typeFilters.style.display = "flex";
    gerechtFilters.style.display = "none";

    huidigeFilterPagina = 1;
  }
});

volgendeKnop.addEventListener("click", function () {
  if (huidigeFilterPagina === 0) {
    gerechtFilters.style.display = "none";
    typeFilters.style.display = "flex";

    huidigeFilterPagina = 1;
  } else {
    typeFilters.style.display = "none";
    gerechtFilters.style.display = "flex";

    huidigeFilterPagina = 0;
  }
});

let gekozenCategorie = "Alles";
let gekozenType = "Alles";
let zoektekst = "";

let willekeurigeRecepten = [...recepten];

willekeurigeRecepten.sort(function () {
  return Math.random() - 0.5;
});

// Op de receptenpagina (zonder data-max) zetten we ze op alfabet, dan vind je ze makkelijker
if (!receptenContainer.dataset.max) {
  willekeurigeRecepten.sort(function (a, b) {
    return a.naam.localeCompare(b.naam);
  });
}

function filterRecepten() {
  let gefilterdeRecepten = willekeurigeRecepten.filter(function (recept) {
    let categorieKlopt =
      gekozenCategorie === "Alles" || recept.categorie === gekozenCategorie;

    // type kan één woord zijn ("Kip") of een lijstje (["Pasta", "Vis"])
    let typeKlopt;

    if (Array.isArray(recept.type)) {
      typeKlopt = gekozenType === "Alles" || recept.type.includes(gekozenType);
    } else {
      typeKlopt = gekozenType === "Alles" || recept.type === gekozenType;
    }
    let zoektekstKlopt = recept.naam
      .toLowerCase()
      .includes(zoektekst.toLowerCase());

    let favorietKlopt = !alleenFavorieten || favorieten.includes(recept.id);

    return categorieKlopt && typeKlopt && zoektekstKlopt && favorietKlopt;
  });
  // Homepage: data-max="6", dus gewoon de eerste 6 laten zien
  let maximaal = Number(receptenContainer.dataset.max);

  if (maximaal) {
    toonRecepten(gefilterdeRecepten.slice(0, maximaal));
  } else {
    // Receptenpagina: 15 per pagina
    // Pagina 1 = recept 0 t/m 14, pagina 2 = recept 15 t/m 29, enz.
    let start = (huidigePagina - 1) * receptenPerPagina;

    toonRecepten(gefilterdeRecepten.slice(start, start + receptenPerPagina));
    toonPaginaKnoppen(gefilterdeRecepten.length);
  }

  // Alleen op recepten.html staat dit element
  const aantalElement = document.getElementById("aantal-recepten");

  if (aantalElement) {
    aantalElement.textContent = gefilterdeRecepten.length + " recepten gevonden";
  }
}

// PAGINA'S (alleen op recepten.html)

const receptenPerPagina = 15;
let huidigePagina = 1;

function toonPaginaKnoppen(aantalRecepten) {
  const paginaKnoppen = document.getElementById("pagina-knoppen");

  // Math.ceil rondt naar boven af: 16 recepten = 2 pagina's
  let aantalPaginas = Math.ceil(aantalRecepten / receptenPerPagina);

  paginaKnoppen.innerHTML = "";

  // Maar 1 pagina? Dan hebben we geen knoppen nodig
  if (aantalPaginas <= 1) {
    return;
  }

  for (let i = 1; i <= aantalPaginas; i++) {
    paginaKnoppen.innerHTML += `
      <button
        type="button"
        class="pagina-knop ${i === huidigePagina ? "actief" : ""}"
        aria-label="Pagina ${i}"
        onclick="naarPagina(${i})"
      >
        ${i}
      </button>
    `;
  }
}

function naarPagina(nummer) {
  huidigePagina = nummer;

  filterRecepten();

  // Terug naar boven, anders blijf je onderaan de pagina staan
  document.getElementById("favorieten").scrollIntoView({ behavior: "smooth" });
}

// Kleurt de knop die nu aan staat (CSS: .categorie-knop.actief / .type-knop.actief)
function toonActieveKnop() {
  for (let knop of categorieKnoppen) {
    knop.classList.toggle("actief", knop.dataset.categorie === gekozenCategorie);
  }

  for (let knop of typeKnoppen) {
    knop.classList.toggle("actief", knop.dataset.type === gekozenType);
  }
}

for (let knop of categorieKnoppen) {
  knop.addEventListener("click", function () {
    gekozenCategorie = knop.dataset.categorie;
    huidigePagina = 1; // nieuw filter = weer bij pagina 1 beginnen

    // Eén filter tegelijk: het type gaat terug naar "Alles".
    // Anders zoek je bijv. naar een dessert dat ook pasta is en zie je niks.
    gekozenType = "Alles";

    if (gekozenCategorie === "Alles") {
      zoektekst = "";
      zoekbalk.value = "";
    }

    toonActieveKnop();
    filterRecepten();
  });
}

for (let knop of typeKnoppen) {
  knop.addEventListener("click", function () {
    gekozenType = knop.dataset.type;
    huidigePagina = 1; // nieuw filter = weer bij pagina 1 beginnen

    // Zelfde idee: de categorie gaat terug naar "Alles"
    gekozenCategorie = "Alles";

    toonActieveKnop();
    filterRecepten();
  });
}

// Bij het laden staat "Alles" aan
toonActieveKnop();

zoekbalk.addEventListener("input", function () {
  zoektekst = zoekbalk.value;
  huidigePagina = 1; // nieuw filter = weer bij pagina 1 beginnen

  filterRecepten();
});

// FAVORIETEN

// Hier bewaren we onze favoriete recepten
let favorieten = JSON.parse(localStorage.getItem("favorieten")) || [];

function wisselFavoriet(id) {
  if (favorieten.includes(id)) {
    let plek = favorieten.indexOf(id);

    favorieten.splice(plek, 1);
  } else {
    // Voeg het recept toe aan favorieten
    favorieten.push(id);
  }
  localStorage.setItem("favorieten", JSON.stringify(favorieten));
  filterRecepten();
}

// ALLE RECEPTEN TONEN

function toonRecepten(lijst) {
  receptenContainer.innerHTML = "";

  for (let recept of lijst) {
    receptenContainer.innerHTML += `
      <div class="col-md-4">
        <div class="card">
          <div class="recept-foto">
            <img
              src="${recept.afbeelding}"
              class="card-img-top"
              alt="${recept.naam}"
            >

            <button
              type="button"
              class="favoriet-knop ${favorieten.includes(recept.id) ? "is-favoriet" : ""}"
              aria-label="Favoriet wijzigen voor ${recept.naam}"
              onclick="wisselFavoriet(${recept.id})"
            >
              ${favorieten.includes(recept.id) ? "♥" : "♡"}
            </button>
          </div>

          <div class="card-body">
            <span class="recept-categorie">
              ${recept.categorie}
            </span>

            <h5 class="card-title">
              ${recept.naam}
            </h5>

            <p class="card-text">
              ${recept.beschrijving}
            </p>

            <p class="card-text">
              ⭐ ${recept.beoordeling}
            </p>

            <span class="recept-tijd">
              🕒 ${recept.bereidingstijd}
            </span>

            <button
              class="btn btn-primary"
              onclick="toonRecept(${recept.id})"
            >
              Bekijk recept
            </button>
          </div>
        </div>
      </div>
        `;
  }
}

// 4. PAGINA STARTEN

filterRecepten();

// 5. SLIDESHOW IN DE ZIJBALK ("Meer inspiratie")

const slideLink = document.getElementById("slide-link");
const slideFoto = document.getElementById("slide-foto");
const slideNaam = document.getElementById("slide-naam");
const slideCategorie = document.getElementById("slide-categorie");
const slideBolletjes = document.getElementById("slide-bolletjes");

let huidigeSlide = 0;

// De slideshow staat alleen op de homepage
if (slideLink) {

  // Voor elk recept een bolletje maken
  for (let i = 0; i < willekeurigeRecepten.length; i++) {
    slideBolletjes.innerHTML += `
      <button type="button" aria-label="Toon gerecht ${i + 1}"></button>
    `;
  }

  const bolletjes = slideBolletjes.querySelectorAll("button");

  function toonSlide(nummer) {
    huidigeSlide = nummer;

    let recept = willekeurigeRecepten[nummer];

    // Even vervagen, dan pas de nieuwe foto laten zien
    slideLink.classList.add("vervagen");

    setTimeout(function () {
      slideFoto.src = recept.afbeelding;
      slideFoto.alt = recept.naam;
      slideNaam.textContent = recept.naam;
      slideCategorie.textContent = recept.categorie;
      slideLink.href = `recept.html?id=${recept.id}`;

      slideLink.classList.remove("vervagen");
    }, 300);

    // Het actieve bolletje kleuren
    for (let i = 0; i < bolletjes.length; i++) {
      bolletjes[i].classList.toggle("actief", i === nummer);
    }
  }

  // Klikken op een bolletje
  for (let i = 0; i < bolletjes.length; i++) {
    bolletjes[i].addEventListener("click", function () {
      toonSlide(i);
    });
  }

  // Elke 4 seconden het volgende gerecht
  setInterval(function () {
    toonSlide((huidigeSlide + 1) % willekeurigeRecepten.length);
  }, 4000);

  toonSlide(0);
}
