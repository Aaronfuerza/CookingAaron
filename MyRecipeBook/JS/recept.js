// ======================================================
// 1. ID UIT DE URL HALEN
// ======================================================

// Leest de URL, bijvoorbeeld: recept.html?id=2
const parameters = new URLSearchParams(window.location.search);

// Haalt "2" uit ?id=2 en maakt er een getal van
const id = Number(parameters.get("id"));

// ======================================================
// 2. HET JUISTE RECEPT ZOEKEN
// ======================================================

// Zoekt in de recepten-array naar het recept met hetzelfde ID
const gekozenRecept = recepten.find(function (recept) {
  return recept.id === id;
});

// Bestaat het recept niet (bijvoorbeeld een verkeerde link)? Terug naar home.
if (!gekozenRecept) {
  window.location.href = "index.html";
}

// ======================================================
// 3. HTML-ELEMENTEN OPZOEKEN
// ======================================================

// We zoeken alle plekken in recept.html die we straks willen vullen
const naamElement = document.getElementById("recept-naam");
const categorieElement = document.getElementById("recept-categorie");
const beoordelingElement = document.getElementById("recept-beoordeling");
const bereidingstijdElement = document.getElementById("recept-bereidingstijd");
const moeilijkheidElement = document.getElementById("recept-moeilijkheid");
const beschrijvingElement = document.getElementById("recept-beschrijving");
const afbeeldingElement = document.getElementById("recept-afbeelding");
const ingredientenLijst = document.getElementById("recept-ingredienten");
const stappenLijst = document.getElementById("recept-stappen");
const personenElement = document.getElementById("recept-personen");
const plusKnop = document.getElementById("personen-plus");
const minKnop = document.getElementById("personen-min");

// ======================================================
// 4. RECEPTGEGEVENS OP DE PAGINA ZETTEN
// ======================================================

// We pakken de gegevens uit gekozenRecept en zetten ze in de HTML
document.title = gekozenRecept.naam + " - Aaron's Kookboek";
naamElement.textContent = gekozenRecept.naam;
categorieElement.textContent = gekozenRecept.categorie;
beschrijvingElement.textContent = gekozenRecept.beschrijving;
bereidingstijdElement.textContent = gekozenRecept.bereidingstijd + " minuten";
moeilijkheidElement.textContent = gekozenRecept.moeilijkheid;
// Afbeelding heeft src en alt nodig in plaats van textContent
afbeeldingElement.src = gekozenRecept.afbeelding;
afbeeldingElement.alt = gekozenRecept.naam;
personenElement.textContent = gekozenRecept.personen;

// ======================================================
// 6. BEREIDINGSSTAPPEN OP DE PAGINA ZETTEN
// ======================================================

for (let stap of gekozenRecept.bereidingsstappen) {
  stappenLijst.innerHTML += `
        <li>
            ${stap}
        </li>
    `;
}

// ======================================================
// 7. PERSONEN CALCULATOR
// ======================================================
let aantalPersonen = gekozenRecept.personen;

plusKnop.addEventListener("click", function () {
  aantalPersonen++;

  personenElement.textContent = aantalPersonen;

  BerekenIngredienten();
});

minKnop.addEventListener("click", function () {
  if (aantalPersonen > 1) {
    aantalPersonen--;
  }
  personenElement.textContent = aantalPersonen;

  BerekenIngredienten();
});

// Functies

function BerekenIngredienten() {
  let factor = aantalPersonen / gekozenRecept.personen;

  ingredientenLijst.innerHTML = "";

  for (let ingredient of gekozenRecept.ingredienten) {
    if (ingredient.hoeveelheid) {
      let nieuweHoeveelheid = ingredient.hoeveelheid * factor;
      let afgerondeHoeveelheid = Math.round(nieuweHoeveelheid * 100) / 100;

      ingredientenLijst.innerHTML += `
            <li>
            <input type="checkbox" class="ingredient-checkbox">
              ${afgerondeHoeveelheid} ${ingredient.eenheid} ${ingredient.naam}
            </li>
            
        `;
    } else {
      ingredientenLijst.innerHTML += `
        <li>
        <input type="checkbox" class="ingredient-checkbox">
            ${ingredient.naam} 
        </li>

        
    `;
    }
  }

  // Pas na de loop: nu bestaan alle checkboxes
  let checkboxes = document.querySelectorAll(".ingredient-checkbox");

  for (let checkbox of checkboxes) {
    checkbox.addEventListener("change", function () {
      let ingredientRegel = checkbox.parentElement;

      if (checkbox.checked) {
        ingredientRegel.style.textDecoration = "line-through";
        ingredientRegel.style.opacity = "0.5";
      } else {
        ingredientRegel.style.textDecoration = "none";
        ingredientRegel.style.opacity = "1";
      }
    });
  }
}

BerekenIngredienten();
// Sterren beoordeling
let beoordeling = gekozenRecept.beoordeling;

let sterren = "";

for (let i = 0; i < beoordeling; i++) {
  sterren += "★";
}

let legeSterren = 5 - beoordeling;
for (let i = 0; i < legeSterren; i++) {
  sterren += "☆";
}
beoordelingElement.textContent = sterren;

// ======================================================
// 8. FAVORIET (zelfde lijst als op de homepage)
// ======================================================

const favorietKnop = document.getElementById("favoriet-knop");

let favorieten = JSON.parse(localStorage.getItem("favorieten")) || [];

function toonFavoriet() {
  let isFavoriet = favorieten.includes(gekozenRecept.id);

  favorietKnop.textContent = isFavoriet ? "♥" : "♡";
  favorietKnop.classList.toggle("is-favoriet", isFavoriet);
}

favorietKnop.addEventListener("click", function () {
  if (favorieten.includes(gekozenRecept.id)) {
    let plek = favorieten.indexOf(gekozenRecept.id);

    favorieten.splice(plek, 1);
  } else {
    favorieten.push(gekozenRecept.id);
  }

  localStorage.setItem("favorieten", JSON.stringify(favorieten));
  toonFavoriet();
});

toonFavoriet();
