// ======================================================
// RECEPTEN DATA
// ======================================================
// In dit bestand bewaren we alle gegevens van onze recepten.
//
// Elk recept is een OBJECT:
// {
//     id: ...,
//     naam: ...,
//     categorie: ...,
//     enz.
// }
//
// Onderaan stoppen we alle recepten samen in de array "recepten".
// ======================================================

// ======================================================
// RECEPT 1 - PASTA ALFREDO
// ======================================================

const pastaAlfredo = {
  id: 1,
  naam: "Pasta Alfredo",
  categorie: "Hoofdgerecht",
  type: "Pasta",
  bereidingstijd: 30,
  moeilijkheid: "Makkelijk",
  beoordeling: 5,
  beschrijving: "Een romige pasta met kip en champignons.",
  afbeelding: "FotoFavorieten/PastaAlfredo.jpg",
  personen: 4,

  ingredienten: [
    {
      hoeveelheid: 400,
      eenheid: "gram",
      naam: "Kipfilet",
    },
    {
      hoeveelheid: 100,
      eenheid: "gram",
      naam: "Paneermeel",
    },
    {
      hoeveelheid: 60,
      eenheid: "gram",
      naam: "Bloem",
    },
    {
      hoeveelheid: 2,
      eenheid: "stuks",
      naam: "Eieren",
    },
    {
      hoeveelheid: 1,
      eenheid: "eetlepel",
      naam: "Roomboter",
    },
    {
      hoeveelheid: 2,
      eenheid: "teentjes",
      naam: "Knoflook",
    },
    {
      hoeveelheid: 500,
      eenheid: "ml",
      naam: "Kookroom",
    },
    {
      hoeveelheid: 75,
      eenheid: "gram",
      naam: "Parmezaanse kaas",
    },
    {
      hoeveelheid: 300,
      eenheid: "gram",
      naam: "Fettuccine",
    },
    {
      hoeveelheid: 100,
      eenheid: "gram",
      naam: "Rucola of gemengde sla",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Komkommer",
    },
    {
      hoeveelheid: 200,
      eenheid: "gram",
      naam: "Cherrytomaatjes",
    },
    {
      hoeveelheid: 50,
      eenheid: "gram",
      naam: "Blauwe bessen",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Extra vierge olijfolie",
    },
    {
      hoeveelheid: 1,
      eenheid: "eetlepel",
      naam: "Citroensap",
    },
    {
      naam: "Zout en peper naar smaak",
    },
    {
      naam: "Olie om in te bakken",
    },
  ],
  bereidingsstappen: [
    "Snijd de kipfilet in dunne plakken en breng op smaak met peper en zout.",
    "Haal de kipfilet eerst door de bloem, daarna door het losgeklopte ei en vervolgens door het paneermeel.",
    "Verhit olie in een koekenpan en bak de kip aan beide kanten goudbruin en gaar.",
    "Kook ondertussen de fettuccine volgens de aanwijzingen op de verpakking.",
    "Smelt de roomboter in een ruime pan en voeg de fijngesneden knoflook toe.",
    "Bak de knoflook kort aan en voeg daarna de kookroom toe.",
    "Voeg de Parmezaanse kaas toe en roer tot er een romige saus ontstaat.",
    "Voeg indien nodig een beetje pastawater toe om de saus dunner te maken.",
    "Giet de pasta af en meng deze door de Alfredo-saus.",
    "Verdeel de pasta over de borden en leg de krokant gebakken kip erop.",
    "Breng eventueel verder op smaak met peper, zout en extra Parmezaanse kaas.",
  ],
};

// ======================================================
// RECEPT 2 - HONEY CHICKEN WINGS
// ======================================================

const honeyChicken = {
  id: 2,
  naam: "Honey Chicken Wings",
  categorie: "Hoofdgerecht",
  type: "Kip",
  bereidingstijd: 40,
  moeilijkheid: "Gemiddeld",
  beoordeling: 4,
  beschrijving: "Knapperige kippenvleugels met een zoete honingglazuur.",
  afbeelding: "FotoFavorieten/HoningKip.jpg",

  // Voor hoeveel personen het standaardrecept bedoeld is.
  personen: 4,

  // Een array met alle ingrediënten van dit recept.
  // Ieder ingrediënt is zelf weer een object.
  ingredienten: [
    {
      hoeveelheid: 900,
      eenheid: "gram",
      naam: "Kippenvleugels",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Olijfolie",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Creoolse kruidenmix",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Knoflookpoeder",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Gerookt paprikapoeder",
    },
    {
      hoeveelheid: 2,
      eenheid: "theelepels",
      naam: "Uienpoeder",
    },
    {
      hoeveelheid: 2,
      eenheid: "theelepels",
      naam: "Gedroogde oregano",
    },
    {
      hoeveelheid: 170,
      eenheid: "gram",
      naam: "Honing",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Hete saus",
    },
    {
      hoeveelheid: 1,
      eenheid: "eetlepel",
      naam: "Boter",
    },
    {
      hoeveelheid: 1,
      eenheid: "eetlepel",
      naam: "Appelazijn",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Chilivlokken",
    },
  ],
  // Een array met alle bereidingsstappen van dit recept.
  // Iedere stap is een string.
  bereidingsstappen: [
    "Verwarm de oven voor op 200 graden.",
    "Doe de kippenvleugels in een grote kom.",
    "Voeg olijfolie, Creoolse kruidenmix, knoflookpoeder, paprikapoeder, uienpoeder en oregano toe.",
    "Meng alles goed zodat de kip volledig bedekt is met kruiden.",
    "Leg de kippenvleugels op een bakplaat.",
    "Bak de kippenvleugels ongeveer 35 tot 40 minuten tot ze goudbruin en krokant zijn.",
    "Verwarm ondertussen honing, hete saus, boter, appelazijn en chilivlokken in een pannetje.",
    "Roer de saus goed door tot alles is gemengd.",
    "Doe de gebakken kippenvleugels in een kom.",
    "Giet de hot honey saus over de kip en meng alles goed.",
    "Serveer direct.",
  ],
};

// ======================================================
// RECEPT 3 - CHILI CON CARNE
// ======================================================

const chiliConCarne = {
  id: 3,
  naam: "Chili con Carne",
  categorie: "Hoofdgerecht",
  type: "Vlees",
  bereidingstijd: 30,
  moeilijkheid: "Makkelijk",
  beoordeling: 4,
  beschrijving: "Een pittige stoofpot met bonen en gehakt.",
  afbeelding: "FotoFavorieten/ChiliConCarne.jpg",
  personen: 4,
  ingredienten: [
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Olijfolie",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Rode ui",
    },
    {
      hoeveelheid: 2,
      eenheid: "teentjes",
      naam: "Knoflook",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Rode paprika",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Groene paprika",
    },
    {
      hoeveelheid: 300,
      eenheid: "gram",
      naam: "Rundergehakt",
    },
    {
      hoeveelheid: 500,
      eenheid: "gram",
      naam: "Tomatenblokjes",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Tomatenpuree",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Fijngesneden peterselie",
    },
    {
      hoeveelheid: 200,
      eenheid: "gram",
      naam: "Maïs",
    },
    {
      hoeveelheid: 225,
      eenheid: "gram",
      naam: "Bruine bonen",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Zoete Sriracha saus",
    },

    // Kruiden
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Zout",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Paprikapoeder",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Komijnpoeder",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Chilivlokken",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Zwarte peper",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Kerriepoeder",
    },

    // Overig
    {
      naam: "Tortillavellen",
    },
    {
      naam: "Geraspte kaas",
    },
  ],
  bereidingsstappen: [
    "Verhit de olijfolie in een pan en bak de ui, knoflook en paprika 2-3 minuten op matig vuur.",
    "Voeg het gehakt toe en bak het rul voor 1-2 minuten.",
    "Voeg de tomatenblokjes, tomatenpuree, peterselie en kruiden toe en roer alles goed door elkaar.",
    "Plaats de deksel schuin op de pan en kook het geheel 8-10 minuten op matig vuur.",
    "Voeg de maïs, bruine bonen en Sriracha saus toe en roer het geheel door.",
    "Laat het mengsel met de deksel op de pan 2-3 minuten op laag vuur pruttelen.",
    "Verdeel een pollepel van het chili con carne-mengsel over de bodem van een ovenschaal.",
    "Leg er een tortillavel bovenop en herhaal dit tot het mengsel op is.",
    "Verdeel de geraspte kaas erover en zet de schaal 10-12 minuten in een oven op 200 graden.",
    "Serveer de chili con carne met een groene salade. Je kunt de tortilla ook weglaten en de chili met rijst serveren.",
  ],
};

// ======================================================
// RECEPT 4 - TUNA MELT
// ======================================================

const tunaMelt = {
  id: 4,
  naam: "Tuna Melt",
  categorie: "Ontbijt",
  type: "Vis",
  bereidingstijd: 15,
  moeilijkheid: "Gemiddeld",
  beoordeling: 5,
  beschrijving: "Krokant brood met romige tonijnsalade en gesmolten kaas.",
  afbeelding: "FotoFavorieten/TunaMelt.jpg",

  personen: 2,

  ingredienten: [
    {
      hoeveelheid: 4,
      eenheid: "sneden",
      naam: "Brood",
    },
    {
      hoeveelheid: 1,
      eenheid: "blikje",
      naam: "Tonijn (100 gram uitgelekt)",
    },
    {
      hoeveelheid: 6,
      eenheid: "stuks",
      naam: "Kleine augurken",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Sjalot",
    },
    {
      hoeveelheid: 4,
      eenheid: "eetlepels",
      naam: "Mayonaise",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Grove mosterd",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Knoflookpoeder",
    },
    {
      hoeveelheid: 4,
      eenheid: "plakken",
      naam: "Kaas",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Roomboter",
    },
    {
      naam: "Zeezout naar smaak",
    },
    {
      naam: "Peper naar smaak",
    },
  ],

  bereidingsstappen: [
    "Snijd de sjalot fijn en snijd de augurken in kleine plakjes.",
    "Meng de tonijn met de sjalot, augurk, mayonaise, mosterd, knoflookpoeder, zout en peper.",
    "Besmeer de buitenkant van de sneetjes brood met roomboter.",
    "Beleg de binnenkant met kaas, tonijnsalade en nog een plak kaas.",
    "Leg de sneetjes brood op elkaar.",
    "Bak de tuna melts in een hete koekenpan aan beide kanten goudbruin totdat de kaas gesmolten is.",
    "Snijd de tuna melts door en serveer ze warm.",
  ],
};

const romigeKipkerrie = {
  id: 5,
  naam: "Romige Kipkerrie met Rijst",
  categorie: "Hoofdgerecht",
  type: "Kip",
  bereidingstijd: 25,
  moeilijkheid: "Makkelijk",
  beoordeling: 5,
  beschrijving:
    "Malse kipfilet in een romige kerriesaus met komijn, knoflook en rijst.",
  afbeelding: "FotoFavorieten/romigeKipkerrie.jpeg",

  personen: 2,

  ingredienten: [
    {
      hoeveelheid: 350,
      eenheid: "gram",
      naam: "Kipfilet",
    },
    {
      hoeveelheid: 175,
      eenheid: "gram",
      naam: "Ongekookte rijst",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Ui",
    },
    {
      hoeveelheid: 2,
      eenheid: "teentjes",
      naam: "Knoflook",
    },
    {
      hoeveelheid: 2,
      eenheid: "theelepels",
      naam: "Kerriepoeder",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Komijn",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Paprikapoeder",
    },
    {
      hoeveelheid: 0.25,
      eenheid: "theelepel",
      naam: "Zwarte peper",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "blokje",
      naam: "Kippenbouillon",
    },
    {
      hoeveelheid: 150,
      eenheid: "ml",
      naam: "Kookroom (of 200 ml kokosmelk)",
    },
    {
      hoeveelheid: 50,
      eenheid: "ml",
      naam: "Water",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Olie",
    },
    {
      naam: "Chilipoeder (optioneel)",
    },
    {
      naam: "Zout naar smaak",
    },
  ],

  bereidingsstappen: [
    "Kook 175 gram rijst volgens de aanwijzingen op de verpakking. Giet indien nodig af en laat met het deksel op de pan staan.",

    "Snijd de ui fijn, hak de knoflook en snijd 350 gram kipfilet in blokjes van ongeveer 2 tot 3 centimeter. Was daarna je handen en maak het gebruikte keukengerei schoon.",

    "Verhit 2 eetlepels olie in een hapjespan op middelhoog vuur. Voeg de gesneden ui toe en bak ongeveer 3 minuten tot deze zacht wordt.",

    "Zet het vuur iets lager. Voeg 2 theelepels kerriepoeder, een halve theelepel komijn, een halve theelepel paprikapoeder, een kwart theelepel zwarte peper, de knoflook en eventueel chilipoeder toe. Roer 30 seconden zodat de kruiden hun smaak vrijgeven.",

    "Voeg de kipblokjes toe en bak ongeveer 4 tot 5 minuten op middelhoog vuur. Schep regelmatig om. De kip hoeft in deze stap nog niet volledig gaar te zijn.",

    "Voeg 50 ml water toe en verkruimel een half kippenbouillonblokje boven de pan. Roer goed en schraap de smaakvolle aanbaksels van de bodem los.",

    "Schenk 150 ml kookroom erbij. Je kunt in plaats daarvan ook 200 ml kokosmelk gebruiken. Roer alles goed door elkaar.",

    "Laat de kipkerrie ongeveer 10 minuten zachtjes pruttelen zonder deksel. Roer regelmatig en laat de saus niet hard koken. Controleer of de kip volledig gaar is, bij voorkeur 75 °C in het midden.",

    "Controleer de dikte van de saus. Voeg een scheutje water toe als de saus te dik is, of laat iets langer inkoken als deze te dun is. Proef en voeg eventueel een beetje zout toe.",

    "Verdeel de rijst over twee borden en schep de romige kipkerrie ernaast of eroverheen. Serveer direct.",
  ],
};

const bbrSpeciaal = {
  id: 6,
  naam: "Surinaamse BBR Speciaal",
  categorie: "Hoofdgerecht",
  type: "Vlees",
  bereidingstijd: 40,
  moeilijkheid: "Gemiddeld",
  beoordeling: 5,
  beschrijving:
    "Surinaamse bruine bonen met rijst, malse kip en smaakvol zoutvlees in een kruidige saus.",
  afbeelding: "FotoFavorieten/BruinebonenKip.jpeg",

  personen: 2,

  ingredienten: [
    {
      hoeveelheid: 175,
      eenheid: "gram",
      naam: "Ongekookte rijst",
    },
    {
      hoeveelheid: 400,
      eenheid: "gram",
      naam: "Bruine bonen (uitgelekt)",
    },
    {
      hoeveelheid: 250,
      eenheid: "gram",
      naam: "Kipfilet of kippendijfilet",
    },
    {
      hoeveelheid: 150,
      eenheid: "gram",
      naam: "Zoutvlees",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Ui",
    },
    {
      hoeveelheid: 2,
      eenheid: "teentjes",
      naam: "Knoflook",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Tomaat",
    },
    {
      hoeveelheid: 1,
      eenheid: "eetlepel",
      naam: "Tomatenpuree",
    },
    {
      hoeveelheid: 1,
      eenheid: "eetlepel",
      naam: "Ketjap manis",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Gemalen komijn",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Zwarte peper",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Zonnebloemolie",
    },
    {
      hoeveelheid: 200,
      eenheid: "ml",
      naam: "Water",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Laurierblad",
    },
    {
      naam: "Madame Jeanette peper (optioneel, heel laten)",
    },
    {
      naam: "Selderij naar smaak",
    },
  ],

  bereidingsstappen: [
    "Snijd het zoutvlees in kleine stukken. Kook het in ruim water om een deel van het zout te verwijderen. Proef na het koken of het voldoende ontzout is. Herhaal indien nodig en giet af.",

    "Kook 175 gram rijst volgens de aanwijzingen op de verpakking. Houd de rijst daarna warm.",

    "Snijd 250 gram kip in blokjes. Snipper de ui, hak de knoflook fijn en snijd de tomaat in kleine stukken.",

    "Verhit 2 eetlepels zonnebloemolie in een ruime pan. Bak de ui ongeveer 3 minuten tot deze zacht wordt.",

    "Voeg de knoflook, tomatenpuree, gemalen komijn en zwarte peper toe. Roer ongeveer 30 seconden zodat de kruiden hun smaak afgeven.",

    "Voeg de kipblokjes en het ontzoute zoutvlees toe. Bak ongeveer 5 minuten en schep regelmatig om.",

    "Voeg de gesneden tomaat en 1 eetlepel ketjap manis toe. Roer alles goed door elkaar.",

    "Voeg de uitgelekte bruine bonen, 200 ml water en het laurierblad toe. Roer voorzichtig zodat de bonen heel blijven.",

    "Leg eventueel een hele Madame Jeanette peper in de saus voor extra smaak. Prik deze niet door als je het gerecht niet erg pittig wilt maken.",

    "Laat het gerecht ongeveer 15 minuten zachtjes pruttelen. Roer af en toe en voeg indien nodig een klein scheutje water toe.",

    "Controleer of de kip volledig gaar is, bij voorkeur 75 °C in het midden. Verwijder het laurierblad en de eventuele hele Madame Jeanette peper.",

    "Proef de saus. Voeg indien gewenst fijngesneden selderij toe. Extra zout is meestal niet nodig vanwege het zoutvlees.",

    "Schep de rijst op twee borden en serveer de bruine bonen met kip en zoutvlees ernaast of eroverheen.",
  ],
};

const ovenkipSaffraanrijst = {
  id: 7,
  naam: "Krokante Ovenkip met Saffraanrijst",
  categorie: "Hoofdgerecht",
  type: "Kip",
  bereidingstijd: 65,
  moeilijkheid: "Gemiddeld",
  beoordeling: 5,
  beschrijving:
    "Sappige kippenbouten uit de oven met honing, knoflook en kruiden, geserveerd met geurige saffraanrijst.",
  afbeelding: "FotoFavorieten/OvenKipSafraan.png",

  personen: 4,

  ingredienten: [
    {
      hoeveelheid: 4,
      eenheid: "stuks",
      naam: "Kippenbouten",
    },
    {
      hoeveelheid: 2,
      eenheid: "theelepels",
      naam: "Paprikapoeder",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Gerookte paprikapoeder",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Komijn",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Kerriepoeder",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Knoflookpoeder",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Uienpoeder (optioneel)",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Zout",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Zwarte peper",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Olijfolie",
    },
    {
      hoeveelheid: 1,
      eenheid: "eetlepel",
      naam: "Honing",
    },
    {
      hoeveelheid: 3,
      eenheid: "teentjes",
      naam: "Knoflook",
    },
    {
      hoeveelheid: 1,
      eenheid: "eetlepel",
      naam: "Citroensap",
    },
    {
      hoeveelheid: 300,
      eenheid: "gram",
      naam: "Basmatirijst",
    },
    {
      naam: "Een snufje saffraan",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Kleine ui",
    },
    {
      hoeveelheid: 1,
      eenheid: "eetlepel",
      naam: "Boter",
    },
    {
      hoeveelheid: 450,
      eenheid: "ml",
      naam: "Water (of volgens rijstverpakking)",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "blokje",
      naam: "Bouillon",
    },
    {
      naam: "Uienringen (optioneel)",
    },
    {
      naam: "Aardappelpartjes (optioneel)",
    },
  ],

  bereidingsstappen: [
    "Verwarm de oven voor op 200°C boven- en onderwarmte of 180°C hetelucht.",

    "Dep de vier kippenbouten droog met keukenpapier.",

    "Meng in een kommetje 2 theelepels paprikapoeder, 1 theelepel gerookte paprikapoeder, komijn, kerriepoeder, knoflookpoeder, eventueel uienpoeder, zout, zwarte peper, olijfolie, geperste knoflook en citroensap.",

    "Smeer alle kippenbouten goed in met de marinade. Verdeel de kruiden ook voorzichtig onder het vel waar dat gemakkelijk kan.",

    "Leg de kippenbouten met het vel omhoog in een ovenschaal. Voeg eventueel uienringen en aardappelpartjes toe onder de kip.",

    "Zet de ovenschaal ongeveer 45 tot 55 minuten in de oven. De exacte tijd hangt af van de grootte van de kippenbouten.",

    "Meng 1 eetlepel honing met een klein beetje warm water. Bestrijk de kip hiermee tijdens de laatste 10 tot 15 minuten van de oventijd.",

    "Wil je extra krokant vel? Zet dan eventueel de grill gedurende de laatste 2 tot 3 minuten aan. Houd de kip goed in de gaten zodat de honing niet verbrandt.",

    "Controleer de gaarheid van de kip met een keukenthermometer. Meet in het dikste gedeelte zonder het bot te raken. De kerntemperatuur moet minimaal 74°C zijn. Bij kippenbouten geeft 80 tot 85°C vaak een malser resultaat.",

    "Begin met de saffraanrijst wanneer de kip ongeveer 25 minuten in de oven staat. Spoel 300 gram basmatirijst af met koud water.",

    "Laat een snufje saffraan ongeveer 5 minuten trekken in een klein beetje warm water.",

    "Snipper de kleine ui en fruit deze in 1 eetlepel boter in een pan op middelhoog vuur.",

    "Voeg de afgespoelde rijst toe en bak ongeveer 1 minuut mee terwijl je blijft roeren.",

    "Voeg 450 ml water, het saffraanwater en een half bouillonblokje toe. Houd rekening met de hoeveelheid water die op de rijstverpakking staat.",

    "Breng de rijst aan de kook. Zet daarna het vuur laag en laat ongeveer 10 tot 12 minuten met het deksel op de pan garen, afhankelijk van de rijstsoort.",

    "Zet het vuur uit en laat de rijst nog ongeveer 5 minuten rusten met het deksel op de pan.",

    "Haal de kippenbouten uit de oven wanneer ze volledig gaar zijn. Verdeel de saffraanrijst over vier borden en serveer de kippenbouten erbij.",
  ],
};

const creamyBeefPasta = {
  id: 8,
  naam: "One Pot Creamy Beef Pasta",
  categorie: "Hoofdgerecht",
  type: "Pasta",
  bereidingstijd: 30,
  moeilijkheid: "Makkelijk",
  beoordeling: 5,
  beschrijving:
    "Heerlijke romige pasta met rundergehakt, tomaten, knoflook en Italiaanse kruiden. Een smaakvol gerecht dat volledig in één pan wordt bereid.",
  afbeelding: "FotoFavorieten/CreamyBeefPasta.jpg",

  personen: 4,

  ingredienten: [
    {
      hoeveelheid: 500,
      eenheid: "gram",
      naam: "Rundergehakt (12% vet)",
    },
    {
      hoeveelheid: 300,
      eenheid: "gram",
      naam: "Conchiglie pasta (pastaschelpjes)",
    },
    {
      hoeveelheid: 500,
      eenheid: "gram",
      naam: "Tomatenpassata",
    },
    {
      hoeveelheid: 600,
      eenheid: "ml",
      naam: "Runderbouillon",
    },
    {
      hoeveelheid: 180,
      eenheid: "ml",
      naam: "Volle slagroom",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Witte ui",
    },
    {
      hoeveelheid: 3,
      eenheid: "teentjes",
      naam: "Knoflook",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Tomatenpuree",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Worcestershiresaus",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Zout",
    },
    {
      hoeveelheid: 0.75,
      eenheid: "theelepel",
      naam: "Gerookt paprikapoeder",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Gedroogde oregano",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Zwarte peper",
    },
    {
      hoeveelheid: 0.25,
      eenheid: "theelepel",
      naam: "Chilivlokken",
    },
    {
      hoeveelheid: 0.25,
      eenheid: "theelepel",
      naam: "Gedroogde tijm",
    },
    {
      hoeveelheid: 1,
      eenheid: "eetlepel",
      naam: "Olijfolie",
    },
    {
      naam: "Verse peterselie (optioneel)",
    },
  ],

  bereidingsstappen: [
    "Snipper de witte ui en hak de drie teentjes knoflook fijn.",

    "Zorg dat de slagroom op kamertemperatuur is en verwarm de runderbouillon.",

    "Meng het zout, gerookte paprikapoeder, oregano, zwarte peper, chilivlokken en tijm in een kommetje.",

    "Verwarm de olijfolie in een ruime pan op middelhoog vuur. Fruit de ui totdat deze zacht en licht goudbruin is.",

    "Voeg de knoflook toe en bak deze ongeveer 1 minuut mee.",

    "Doe het rundergehakt in de pan en bak het rul en bruin. Laat eventueel enkele grotere stukjes gehakt over voor extra structuur.",

    "Verdeel het kruidenmengsel over het gehakt en roer goed door.",

    "Voeg de twee eetlepels tomatenpuree toe en bak ongeveer 1 minuut mee.",

    "Schenk de warme runderbouillon, tomatenpassata, slagroom en worcestershiresaus in de pan.",

    "Voeg de ongekookte pastaschelpjes rechtstreeks toe aan de saus.",

    "Breng het geheel aan de kook en roer regelmatig totdat de pasta beetgaar is en de saus een romige structuur heeft.",

    "Voeg indien nodig een scheutje heet water toe wanneer de saus te dik wordt voordat de pasta gaar is.",

    "Proef de saus en voeg eventueel extra zout, zwarte peper of chilivlokken toe.",

    "Verdeel de romige pasta over vier borden en garneer eventueel met fijngehakte verse peterselie.",
  ],
};
// ======================================================
// ALLE RECEPTEN
// ======================================================

// We stoppen de losse recept-objecten samen in één array.
// Daardoor kunnen we later bijvoorbeeld:
//
// for (let recept of recepten)
//
// gebruiken om door ALLE recepten heen te lopen.

const joconDePollo = {
  id: 9,
  naam: "Jocón de Pollo",
  categorie: "Hoofdgerecht",
  type: "Kip",
  bereidingstijd: 80,
  moeilijkheid: "Gemiddeld",
  beoordeling: 5,
  beschrijving:
    "Traditioneel Guatemalteeks kipgerecht met een rijke groene saus van tomatillo's, verse koriander, groene paprika, knoflook en geroosterde pompoenpitten. Heerlijk met witte rijst en maïstortilla's.",
  afbeelding: "FotoFavorieten/jocon.avif",

  personen: 4,

  ingredienten: [
    {
      hoeveelheid: 600,
      eenheid: "gram",
      naam: "Kipfilet",
    },
    {
      hoeveelheid: 350,
      eenheid: "gram",
      naam: "Tomatillo's (miltomate)",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Groene paprika",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Groene jalapeño",
    },
    {
      hoeveelheid: 1,
      eenheid: "bosje",
      naam: "Verse koriander",
    },
    {
      hoeveelheid: 3,
      eenheid: "stuks",
      naam: "Bosui",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Witte ui",
    },
    {
      hoeveelheid: 3,
      eenheid: "teentjes",
      naam: "Knoflook",
    },
    {
      hoeveelheid: 60,
      eenheid: "gram",
      naam: "Pompoenpitten (pepitoria)",
    },
    {
      hoeveelheid: 750,
      eenheid: "ml",
      naam: "Water",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Olijfolie",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Zout",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Zwarte peper",
    },
    {
      hoeveelheid: 300,
      eenheid: "gram",
      naam: "Witte rijst (bijgerecht)",
    },
    {
      hoeveelheid: 8,
      eenheid: "stuks",
      naam: "Maïstortilla's (optioneel)",
    },
    {
      naam: "Avocado (optioneel)",
    },
  ],

  bereidingsstappen: [
    "Verwijder de papieren schil van de tomatillo's en spoel ze grondig af onder koud water.",

    "Snijd de kipfilet in grote stukken en leg deze samen met de tomatillo's, 750 ml water en het zout in een ruime kookpan.",

    "Breng het water aan de kook. Zet het vuur lager en laat ongeveer 25 tot 30 minuten zachtjes koken totdat de kip volledig gaar is.",

    "Haal de kip en tomatillo's uit de pan en bewaar de overgebleven kippenbouillon voor de groene saus.",

    "Rooster de pompoenpitten in een droge koekenpan op middelhoog vuur gedurende ongeveer 3 tot 5 minuten. Blijf regelmatig roeren zodat ze niet verbranden.",

    "Maal de geroosterde pompoenpitten fijn met een blender of keukenmachine.",

    "Snijd de groene paprika, jalapeño, witte ui, bosui en knoflook in kleine stukken. Verwijder eventueel de zaadjes van de jalapeño voor een mildere saus.",

    "Verhit 2 eetlepels olijfolie in een koekenpan. Bak de ui, bosui, knoflook, groene paprika en jalapeño gedurende ongeveer 8 tot 10 minuten.",

    "Doe de gekookte tomatillo's, verse koriander, gemalen pompoenpitten en gebakken groenten in een blender. Voeg ongeveer 250 ml van de kippenbouillon toe.",

    "Mix alles totdat er een gladde, heldergroene saus ontstaat. Laat warme ingrediënten eerst iets afkoelen voordat je ze in een gesloten blender doet.",

    "Giet de groene saus in een ruime pan en laat deze ongeveer 10 minuten zachtjes pruttelen. Roer regelmatig en voeg indien nodig extra kippenbouillon toe.",

    "Voeg de gekookte kip toe aan de groene saus en laat het geheel nog ongeveer 10 minuten op laag vuur sudderen, zodat de kip de smaken van de saus opneemt.",

    "Controleer of de kip volledig gaar is en een kerntemperatuur van minimaal 74°C heeft bereikt.",

    "Proef de saus en breng indien nodig verder op smaak met zout en zwarte peper. De saus moet lichtgebonden zijn en niet te waterig.",

    "Bereid ondertussen 300 gram witte rijst volgens de aanwijzingen op de verpakking.",

    "Verwarm eventueel de maïstortilla's kort in een droge koekenpan en snijd de avocado in plakjes.",

    "Verdeel de witte rijst over vier borden. Serveer de kip met een royale hoeveelheid groene Jocón-saus en eventueel warme tortilla's en avocado.",
  ],
};

const pachesDePollo = {
  id: 10,
  naam: "Paches Guatemaltecos de Pollo",
  categorie: "Hoofdgerecht",
  type: "Kip",
  bereidingstijd: 180,
  moeilijkheid: "Moeilijk",
  beoordeling: 5,
  beschrijving:
    "Traditionele Guatemalteekse aardappeltamales uit Quetzaltenango, gevuld met sappige kip en een smaakvolle rode recadosaus van tomaten, gedroogde chilipepers en geroosterde zaden. Verpakt in bananenbladeren en langzaam gestoomd.",
  afbeelding: "FotoFavorieten/paches.avif",

  personen: 4,

  ingredienten: [
    {
      hoeveelheid: 1100,
      eenheid: "gram",
      naam: "Kruimige aardappelen",
    },
    {
      hoeveelheid: 700,
      eenheid: "gram",
      naam: "Kippendijfilet",
    },
    {
      hoeveelheid: 750,
      eenheid: "gram",
      naam: "Rijpe tomaten",
    },
    {
      hoeveelheid: 100,
      eenheid: "gram",
      naam: "Tomatillo's (miltomate)",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Witte ui",
    },
    {
      hoeveelheid: 4,
      eenheid: "teentjes",
      naam: "Knoflook",
    },
    {
      hoeveelheid: 25,
      eenheid: "gram",
      naam: "Pompoenpitten (pepitoria)",
    },
    {
      hoeveelheid: 25,
      eenheid: "gram",
      naam: "Sesamzaad (ajonjolí)",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Gedroogde chile guaque",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Gedroogde chile pasa",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Achiotepasta",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Gemalen piment",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Komijn",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Zwarte peper",
    },
    {
      hoeveelheid: 1.5,
      eenheid: "theelepels",
      naam: "Zout",
    },
    {
      hoeveelheid: 180,
      eenheid: "gram",
      naam: "Reuzel (manteca)",
    },
    {
      hoeveelheid: 2,
      eenheid: "stuks",
      naam: "Witte broodjes (pan francés)",
    },
    {
      hoeveelheid: 200,
      eenheid: "ml",
      naam: "Kippenbouillon",
    },
    {
      hoeveelheid: 8,
      eenheid: "stuks",
      naam: "Groene chilipepers (optioneel)",
    },
    {
      hoeveelheid: 8,
      eenheid: "stuks",
      naam: "Grote stukken bananenblad",
    },
    {
      naam: "Maxán-bladeren (optioneel)",
    },
    {
      naam: "Keukentouw of cibaque",
    },
    {
      naam: "Water om te stomen",
    },
  ],

  bereidingsstappen: [
    "Schil de aardappelen, snijd ze in gelijke stukken en spoel ze af met koud water.",

    "Breng een ruime pan met water en een beetje zout aan de kook. Kook de aardappelen ongeveer 20 tot 25 minuten totdat ze zacht zijn.",

    "Giet de aardappelen af en stamp ze fijn. Laat eventueel enkele kleine stukjes aardappel over voor de traditionele structuur van de paches.",

    "Snijd de kippendijfilet in acht ongeveer gelijke stukken. Breng de kip licht op smaak met zout en zwarte peper.",

    "Verwarm een droge koekenpan op middelhoog vuur. Rooster de tomaten, tomatillo's, ui en knoflook totdat ze zacht worden en licht geblakerde plekjes krijgen.",

    "Verwijder de steeltjes en zaadjes van de gedroogde chile guaque en chile pasa. Rooster de chilipepers kort in een droge pan zonder ze te laten verbranden.",

    "Laat de geroosterde chilipepers ongeveer 10 minuten weken in warm water zodat ze zacht worden.",

    "Rooster de pompoenpitten en het sesamzaad afzonderlijk in een droge koekenpan. Blijf regelmatig roeren totdat ze licht goudbruin zijn en geurig worden.",

    "Rooster de witte broodjes en laat ze kort weken in een gedeelte van de kippenbouillon.",

    "Doe de geroosterde tomaten, tomatillo's, ui, knoflook, zachte chilipepers, pompoenpitten, sesamzaad, broodjes, achiote, piment en komijn in een blender.",

    "Voeg geleidelijk de kippenbouillon toe en mix totdat er een gladde, dikke rode saus ontstaat. Deze saus wordt in Guatemala recado genoemd.",

    "Haal de saus eventueel door een fijne zeef om harde stukjes en velletjes te verwijderen.",

    "Verhit ongeveer 30 gram reuzel in een ruime pan. Voeg de recadosaus toe en laat deze ongeveer 10 tot 15 minuten zachtjes pruttelen. Breng op smaak met zout en peper.",

    "Laat de recadosaus iets afkoelen. Meng een paar eetlepels van de saus met de kip en laat de kip ongeveer 30 minuten afgedekt in de koelkast marineren.",

    "Meng de gestampte aardappelen met de resterende 150 gram reuzel en ongeveer de helft van de recadosaus.",

    "Roer het aardappelmengsel goed door totdat het een zachte, stevige en gelijkmatig gekleurde massa vormt. Voeg indien nodig een beetje extra recadosaus toe.",

    "Maak de bananenbladeren schoon en verwarm ze kort boven een warme pan of met heet water. Hierdoor worden de bladeren soepeler en gemakkelijker om te vouwen.",

    "Leg een groot stuk bananenblad op het werkblad. Leg eventueel een kleiner stuk maxán-blad in het midden.",

    "Schep een royale portie aardappelmengsel in het midden van het blad en maak een kleine ruimte voor de vulling.",

    "Leg een stuk gemarineerde kip op het aardappelmengsel en voeg één tot twee eetlepels recadosaus toe. Voeg eventueel een groene chilipeper toe.",

    "Bedek de kip met een beetje extra aardappelmengsel zodat de vulling grotendeels omsloten is.",

    "Vouw de zijkanten van het bananenblad naar binnen en sluit vervolgens de boven- en onderkant zodat er een stevig rechthoekig pakketje ontstaat.",

    "Bind het pakketje voorzichtig vast met keukentouw of cibaque. Herhaal deze stappen totdat alle acht paches klaar zijn.",

    "Bereid een grote stoompan voor. Leg eventueel overgebleven bananenbladeren op het stoomrek en voeg voldoende water toe onder het rek.",

    "Plaats de paches in de stoompan en sluit de pan met een deksel.",

    "Laat de paches ongeveer 90 tot 120 minuten rustig stomen. Controleer regelmatig het waterniveau en voeg indien nodig heet water toe.",

    "Open voorzichtig één pache om de gaarheid te controleren. De aardappelmassa moet stevig zijn en de kip moet een kerntemperatuur van minimaal 74°C hebben bereikt.",

    "Haal de paches uit de pan en laat ze ongeveer 5 tot 10 minuten rusten voordat je ze opent.",

    "Serveer de paches warm in hun geopende bananenbladeren, eventueel met Guatemalteeks witbrood en een kop koffie.",
  ],
};
const chuchitosDePollo = {
  id: 11,
  naam: "Chuchitos Guatemaltecos de Pollo",
  categorie: "Hoofdgerecht",
  type: "Kip",
  bereidingstijd: 150,
  moeilijkheid: "Moeilijk",
  beoordeling: 5,
  beschrijving:
    "Traditionele Guatemalteekse maïstamales gevuld met sappige kip en een kruidige rode recadosaus van tomaten, knoflook en chilipepers. Gewikkeld in gedroogde maïsbladeren en langzaam gestoomd.",
  afbeelding: "FotoFavorieten/chuchitos.avif",

  personen: 4,

  ingredienten: [
    {
      hoeveelheid: 400,
      eenheid: "gram",
      naam: "Genixtamaliseerd maïsmeel (Maseca)",
    },
    {
      hoeveelheid: 500,
      eenheid: "gram",
      naam: "Kippendijfilet",
    },
    {
      hoeveelheid: 600,
      eenheid: "gram",
      naam: "Rijpe tomaten",
    },
    {
      hoeveelheid: 100,
      eenheid: "gram",
      naam: "Tomatillo's (miltomate)",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Rode paprika",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Witte ui",
    },
    {
      hoeveelheid: 3,
      eenheid: "teentjes",
      naam: "Knoflook",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Gedroogde chile guaque",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Gedroogde chile pasa",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Komijn",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Zwarte peper",
    },
    {
      hoeveelheid: 1.5,
      eenheid: "theelepels",
      naam: "Zout",
    },
    {
      hoeveelheid: 100,
      eenheid: "gram",
      naam: "Reuzel of plantaardig bakvet",
    },
    {
      hoeveelheid: 500,
      eenheid: "ml",
      naam: "Kippenbouillon voor het maïsdeeg",
    },
    {
      hoeveelheid: 100,
      eenheid: "ml",
      naam: "Water voor de recadosaus",
    },
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Plantaardige olie",
    },
    {
      hoeveelheid: 16,
      eenheid: "stuks",
      naam: "Gedroogde maïsbladeren (tusa)",
    },
    {
      hoeveelheid: 50,
      eenheid: "gram",
      naam: "Guatemalteekse harde kaas (optioneel)",
    },
    {
      naam: "Verse peterselie (optioneel)",
    },
    {
      naam: "Keukentouw of reepjes maïsblad",
    },
    {
      naam: "Water om te stomen",
    },
  ],

  bereidingsstappen: [
    "Leg de gedroogde maïsbladeren in een grote kom met warm water. Laat ze ongeveer 30 minuten weken totdat ze zacht en gemakkelijk te vouwen zijn.",

    "Snijd de kippendijfilet in acht ongeveer gelijke stukken. Breng de kip licht op smaak met zout en zwarte peper.",

    "Was de tomaten, tomatillo's en rode paprika. Verwijder de papieren schil van de tomatillo's.",

    "Verwijder de steeltjes en zaadjes van de gedroogde chile guaque en chile pasa.",

    "Rooster de gedroogde chilipepers kort in een droge koekenpan. Zorg dat ze niet verbranden, omdat de saus hierdoor bitter kan worden.",

    "Laat de geroosterde chilipepers ongeveer 10 minuten weken in warm water.",

    "Snijd de tomaten, tomatillo's, rode paprika, witte ui en knoflook in grove stukken.",

    "Doe de groenten en geweekte chilipepers samen met 100 ml water in een pan. Laat het geheel ongeveer 10 tot 15 minuten koken totdat de groenten zacht zijn.",

    "Laat de groenten iets afkoelen en doe ze vervolgens samen met de komijn in een blender. Mix totdat er een gladde rode recadosaus ontstaat.",

    "Haal de saus eventueel door een fijne zeef om velletjes en grove stukjes te verwijderen.",

    "Verhit 2 eetlepels plantaardige olie in een pan. Voeg de recadosaus toe en laat deze ongeveer 10 minuten zachtjes pruttelen totdat de saus iets dikker wordt.",

    "Breng de recadosaus op smaak met zout en zwarte peper. Houd een gedeelte van de saus apart voor het serveren.",

    "Meng enkele eetlepels recadosaus met de stukken kip. Laat de kip afgedekt in de koelkast marineren terwijl je het maïsdeeg maakt.",

    "Doe 400 gram genixtamaliseerd maïsmeel in een grote mengkom.",

    "Voeg geleidelijk de lauwwarme kippenbouillon toe terwijl je het maïsmeel mengt. Gebruik niet direct alle bouillon, maar controleer tussendoor de structuur.",

    "Voeg 100 gram zachte reuzel of plantaardig bakvet en een gedeelte van het zout toe. Kneed het deeg totdat het zacht, soepel en gemakkelijk te vormen is.",

    "Is het deeg te droog of kruimelig? Voeg dan een klein beetje extra bouillon toe. Is het te nat? Voeg dan wat extra maïsmeel toe.",

    "Haal de geweekte maïsbladeren uit het water en laat ze uitlekken. Leg eventueel twee kleinere bladeren over elkaar wanneer één blad niet groot genoeg is.",

    "Verdeel het maïsdeeg in acht gelijke porties en vorm hiervan kleine balletjes.",

    "Leg een portie maïsdeeg in het midden van een maïsblad en druk het voorzichtig plat.",

    "Maak een kleine opening in het midden van het deeg. Voeg een stuk gemarineerde kip en één tot twee eetlepels recadosaus toe.",

    "Vouw het maïsdeeg voorzichtig rondom de vulling zodat de kip en saus grotendeels omsloten zijn.",

    "Vouw de zijkanten van het maïsblad naar binnen en vouw vervolgens de onderkant omhoog.",

    "Bind het pakketje indien nodig vast met een dun reepje maïsblad of keukentouw. Herhaal deze stappen totdat alle acht chuchitos klaar zijn.",

    "Vul een grote stoompan met voldoende water. Leg eventueel overgebleven maïsbladeren op het stoomrek.",

    "Plaats de chuchitos rechtop in de stoompan, bij voorkeur met de gevouwen opening omhoog. Zorg dat ze niet rechtstreeks in het kokende water staan.",

    "Sluit de pan met een deksel en laat de chuchitos ongeveer 60 tot 75 minuten op middelhoog vuur stomen.",

    "Controleer tijdens het stomen regelmatig het waterniveau en voeg indien nodig heet water toe.",

    "Open voorzichtig één chuchito om de gaarheid te controleren. Het maïsdeeg moet stevig zijn en gemakkelijk loskomen van het blad. De kip moet een kerntemperatuur van minimaal 74°C hebben bereikt.",

    "Haal de chuchitos uit de stoompan en laat ze ongeveer 5 tot 10 minuten rusten.",

    "Verwarm de apart gehouden recadosaus en serveer de chuchitos met extra saus, eventueel verkruimelde harde kaas en fijngehakte peterselie.",

    "Verwijder de maïsbladeren voordat je de chuchitos eet. Serveer twee chuchitos per persoon.",
  ],
};

const cacik = {
  id: 12,
  naam: "Cacık - Turkse Yoghurtdip",
  categorie: "Bijgerecht",
  type: "Vegetarisch",
  bereidingstijd: 15,
  moeilijkheid: "Makkelijk",
  beoordeling: 5,
  beschrijving:
    "Frisse Turkse yoghurtdip met geraspte komkommer, knoflook, verse dille, oregano en sumak. Een romig en verfrissend bijgerecht bij gegrild vlees, kip, rijst en Turks brood.",
  afbeelding: "FotoFavorieten/cacik.jpg",

  personen: 4,

  ingredienten: [
    {
      hoeveelheid: 150,
      eenheid: "gram",
      naam: "Turkse of Griekse yoghurt",
    },
    {
      hoeveelheid: 2,
      eenheid: "teentjes",
      naam: "Knoflook",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "stuk",
      naam: "Komkommer",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Gedroogde oregano",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Sumak",
    },
    {
      naam: "Een handje verse dille",
    },
    {
      naam: "Extra vierge olijfolie",
    },
    {
      naam: "Zout naar smaak",
    },
    {
      naam: "Zwarte peper naar smaak",
    },
  ],

  bereidingsstappen: [
    "Was de komkommer en rasp een halve komkommer met een grove rasp.",

    "Doe de geraspte komkommer in een vergiet en laat het overtollige vocht weglopen. Druk de komkommer eventueel aan met een lepel om extra vocht te verwijderen.",

    "Doe 150 gram Turkse of Griekse yoghurt in een mengkom.",

    "Pel de twee teentjes knoflook en pers deze boven de yoghurt uit.",

    "Was de verse dille en hak deze fijn.",

    "Meng 1 theelepel gedroogde oregano, een halve theelepel sumak en de fijngehakte dille door de yoghurt.",

    "Breng het yoghurtmengsel op smaak met zout en zwarte peper.",

    "Voeg de uitgelekte komkommer toe en meng voorzichtig totdat alle ingrediënten gelijkmatig verdeeld zijn.",

    "Schep de cacık in een serveerschaaltje en verdeel een beetje extra vierge olijfolie over de bovenkant.",

    "Serveer de cacık koud als bijgerecht bij gegrilde kip, köfte, kebab, rijst of Turks brood.",
  ],
};

const arrozConLeche = {
  id: 13,
  naam: "Arroz con Leche",
  categorie: "Dessert",
  type: "Vegetarisch",
  bereidingstijd: 45,
  moeilijkheid: "Makkelijk",
  beoordeling: 5,
  beschrijving:
    "Romige Mexicaanse rijstpudding met drie soorten melk, kaneel, vanille en sinaasappelschil. Afgewerkt met zoete perzik op siroop.",
  afbeelding: "FotoFavorieten/ArrozConLeche.webp",

  personen: 4,

  ingredienten: [
    {
      hoeveelheid: 1,
      eenheid: "cup",
      naam: "Witte rijst",
    },
    {
      hoeveelheid: 720,
      eenheid: "ml",
      naam: "Water",
    },
    {
      hoeveelheid: 3,
      eenheid: "stuks",
      naam: "Kaneelstokjes",
    },
    {
      naam: "Een snufje zout",
    },
    {
      hoeveelheid: 1,
      eenheid: "reep",
      naam: "Sinaasappelschil",
    },
    {
      hoeveelheid: 720,
      eenheid: "ml",
      naam: "Melk",
    },
    {
      hoeveelheid: 1,
      eenheid: "blik",
      naam: "Ongezoete geëvaporeerde melk",
    },
    {
      hoeveelheid: 1,
      eenheid: "blik",
      naam: "Gezoete gecondenseerde melk",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Vanille-extract",
    },
    {
      hoeveelheid: 1,
      eenheid: "blik",
      naam: "Perzikschijfjes op siroop",
    },
    {
      naam: "Rozijnen (optioneel, in plaats van perzik)",
    },
  ],

  bereidingsstappen: [
    "Spoel de rijst met lauwwarm water om overtollig zetmeel te verwijderen.",

    "Meng de gewone melk, geëvaporeerde melk en gecondenseerde melk in een steelpan. Verwarm het mengsel rustig op laag vuur en roer regelmatig.",

    "Doe in een tweede pan het water, de kaneelstokjes, sinaasappelschil en een snufje zout.",

    "Breng aan de kook en laat de kaneel met het deksel op de pan gedurende 2 tot 3 minuten zijn smaak afgeven.",

    "Voeg de rijst toe. Verlaag het vuur en kook totdat bijna al het water is opgenomen.",

    "Schenk het warme melkmengsel bij de rijst en voeg het vanille-extract toe.",

    "Laat de rijstpudding op middelhoog vuur ongeveer 20 tot 30 minuten zachtjes pruttelen. Roer tussendoor met een houten lepel om aanbranden te voorkomen.",

    "Controleer of de rijst volledig gaar is en de pudding nog een romige consistentie heeft.",

    "Verdeel de rijstpudding over vier schaaltjes en voeg de perzikschijfjes met wat siroop toe. Gebruik eventueel rozijnen als traditioneel alternatief.",
  ],
};

const menemen = {
  id: 14,
  naam: "Menemen - Turks Roerei",
  categorie: "Ontbijt",
  type: "Vegetarisch",
  bereidingstijd: 25,
  moeilijkheid: "Makkelijk",
  beoordeling: 5,
  beschrijving:
    "Traditioneel Turks roerei met sappige tomaten, groene paprika, ui, oregano en Aleppo-peper. Een heerlijk kruidig ontbijtgerecht, bereid in één pan en geserveerd met vers brood.",
  afbeelding: "FotoFavorieten/menemen.jpg",

  personen: 4,

  ingredienten: [
    {
      hoeveelheid: 2,
      eenheid: "eetlepels",
      naam: "Extra vierge olijfolie",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Gele ui",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Groene paprika",
    },
    {
      hoeveelheid: 2,
      eenheid: "stuks",
      naam: "Rijpe trostomaten",
    },
    {
      hoeveelheid: 3,
      eenheid: "eetlepels",
      naam: "Tomatenpuree",
    },
    {
      hoeveelheid: 0.5,
      eenheid: "theelepel",
      naam: "Gedroogde oregano",
    },
    {
      hoeveelheid: 1,
      eenheid: "theelepel",
      naam: "Aleppo-peper (Pul Biber)",
    },
    {
      hoeveelheid: 4,
      eenheid: "stuks",
      naam: "Grote eieren",
    },
    {
      naam: "Zout naar smaak",
    },
    {
      naam: "Zwarte peper naar smaak",
    },
    {
      naam: "Rode chilivlokken (optioneel)",
    },
    {
      naam: "Extra vierge olijfolie voor de garnering",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Stokbrood (optioneel)",
    },
  ],

  bereidingsstappen: [
    "Snipper de gele ui en snijd de groene paprika en trostomaten in kleine blokjes.",

    "Breek de vier eieren boven een kommetje en klop ze los met een vork.",

    "Verhit 2 eetlepels extra vierge olijfolie in een ruime koekenpan op middelhoog vuur.",

    "Fruit de ui en paprika met wat zout gedurende 4 tot 5 minuten. Laat de groenten zacht worden zonder de ui bruin te bakken.",

    "Voeg de tomatenblokjes en 3 eetlepels tomatenpuree toe.",

    "Breng op smaak met oregano, Aleppo-peper, zwarte peper en eventueel extra zout.",

    "Bak het tomatenmengsel 5 tot 7 minuten. De tomaten mogen zacht worden, maar moeten hun structuur gedeeltelijk behouden.",

    "Schuif het groentemengsel naar één kant van de pan en verlaag het vuur.",

    "Giet de losgeklopte eieren in het vrijgekomen gedeelte en roer voorzichtig totdat ze net gestold zijn.",

    "Meng het roerei voorzichtig met de tomatensaus en haal de pan direct van het vuur. Zo blijven de eieren zacht en romig.",

    "Werk het gerecht af met een beetje olijfolie, extra Aleppo-peper en eventueel chilivlokken.",

    "Serveer de menemen direct vanuit de pan met dikke sneetjes vers brood.",
  ],
};

const simitTosti = {
  id: 15,
  naam: "Simit Tosti met Sucuk, Ei en Feta",
  categorie: "Ontbijt",
  type: "Vlees",
  bereidingstijd: 15,
  moeilijkheid: "Makkelijk",
  beoordeling: 5,
  beschrijving:
    "Krokante Turkse sesamring gevuld met gebakken sucuk en gesmolten jong belegen kaas, gecombineerd met ei en verkruimelde feta. Een heerlijk hartig en vullend Turks ontbijt.",
  afbeelding: "FotoFavorieten/simit.jpg",

  personen: 1,

  ingredienten: [
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Simit (Turkse sesamring)",
    },
    {
      hoeveelheid: 8,
      eenheid: "plakjes",
      naam: "Sucuk (Turkse knoflookworst)",
    },
    {
      hoeveelheid: 2,
      eenheid: "plakken",
      naam: "Jong belegen kaas",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Ei",
    },
    {
      hoeveelheid: 20,
      eenheid: "gram",
      naam: "Feta",
    },
  ],

  bereidingsstappen: [
    "Snijd de simit horizontaal open, zodat je een bovenste en onderste helft krijgt.",

    "Verwarm een koekenpan op middelhoog vuur zonder boter of olie toe te voegen.",

    "Bak de acht plakjes sucuk aan beide kanten en leg ze vervolgens tijdelijk op een bord.",

    "Leg de onderste helft van de simit in dezelfde koekenpan.",

    "Verdeel de gebakken sucuk gelijkmatig over het brood en bedek de worst met de twee plakken kaas.",

    "Plaats de bovenste helft van de simit op de vulling.",

    "Klop het ei los met een vork en giet het voorzichtig in de centrale opening van de sesamring.",

    "Verdeel 20 gram verkruimelde feta over het ei.",

    "Dek de koekenpan af en laat het geheel verder garen totdat de kaas gesmolten is en het ei de gewenste gaarheid heeft.",

    "Haal de simit tosti voorzichtig uit de pan en serveer direct terwijl de kaas nog warm is.",
  ],
};

const pastaSpinazieZalm = {
  id: 16,
  naam: "Pasta met Spinazie en Zalm",
  categorie: "Hoofdgerecht",
  type: ["Pasta", "Vis"],
  bereidingstijd: 20,
  moeilijkheid: "Makkelijk",
  beoordeling: 5,
  beschrijving:
    "Romige tagliatelle met verse zalm, spinazie, cherrytomaatjes en knoflook. Een heerlijke combinatie van een zachte roomsaus, Italiaanse kruiden en fris citroensap.",
  afbeelding: "FotoFavorieten/pastaZalmSpinazie.jpg",

  personen: 4,

  ingredienten: [
    {
      hoeveelheid: 300,
      eenheid: "gram",
      naam: "Tagliatelle",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Ui",
    },
    {
      hoeveelheid: 2,
      eenheid: "teentjes",
      naam: "Knoflook",
    },
    {
      hoeveelheid: 300,
      eenheid: "gram",
      naam: "Verse zalmfilet",
    },
    {
      hoeveelheid: 300,
      eenheid: "gram",
      naam: "Cherrytomaatjes",
    },
    {
      hoeveelheid: 300,
      eenheid: "gram",
      naam: "Verse spinazie",
    },
    {
      hoeveelheid: 250,
      eenheid: "ml",
      naam: "Kookroom",
    },
    {
      hoeveelheid: 1,
      eenheid: "stuk",
      naam: "Citroen",
    },
    {
      hoeveelheid: 2,
      eenheid: "theelepels",
      naam: "Gedroogde basilicum",
    },
    {
      naam: "Geraspte Parmezaanse kaas (optioneel)",
    },
    {
      naam: "Olijfolie",
    },
    {
      naam: "Zout naar smaak",
    },
    {
      naam: "Zwarte peper naar smaak",
    },
  ],

  bereidingsstappen: [
    "Snipper de ui, hak de knoflook fijn en halveer de cherrytomaatjes.",

    "Snijd de verse zalmfilet in blokjes en pers de citroen uit.",

    "Kook de tagliatelle volgens de verpakking en bewaar bij het afgieten wat pastawater.",

    "Verhit olijfolie in een ruime koekenpan op middelhoog vuur.",

    "Fruit de ui en knoflook totdat ze zacht zijn.",

    "Bak de zalmblokjes kort totdat ze gaar zijn en schep ze vervolgens uit de pan.",

    "Bak de gehalveerde cherrytomaatjes in dezelfde pan totdat ze zachter worden.",

    "Voeg de spinazie in porties toe en wacht totdat de bladeren geslonken zijn.",

    "Schenk de kookroom erbij en voeg het citroensap en de gedroogde basilicum toe.",

    "Breng de saus op smaak met zout en zwarte peper. Laat ongeveer 2 minuten op laag vuur sudderen.",

    "Meng de tagliatelle en de gebakken zalm voorzichtig door de roomsaus.",

    "Verdun de saus indien nodig met wat achtergehouden pastawater.",

    "Verdeel de pasta over vier borden en garneer eventueel met Parmezaanse kaas en basilicum.",
  ],
};

const recepten = [
  pastaAlfredo,
  honeyChicken,
  chiliConCarne,
  tunaMelt,
  romigeKipkerrie,
  bbrSpeciaal,
  ovenkipSaffraanrijst,
  creamyBeefPasta,
  joconDePollo,
  pachesDePollo,
  chuchitosDePollo,
  cacik,
  arrozConLeche,
  menemen,
  simitTosti,
  pastaSpinazieZalm,
];
