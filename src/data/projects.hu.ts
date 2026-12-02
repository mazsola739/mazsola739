import type { Level } from './projects.ts'

/**
 * The Hungarian texts of the levels and the projects. projects.ts stays the source of the cards;
 * this file only has their texts, the levels by id and the projects by title. A project missing
 * from here shows its English text, so a new card never breaks the Hungarian page.
 */
export const levelsHu: Record<number, Omit<Level, 'id'>> = {
  1: {
    title: 'Noob',
    tagline: 'Hello, world!',
    description:
      'A kezdetek: HTML, CSS és JavaScript. Megküzdöttem az első házi feladataimmal, elkészült az első Git-repóm, és az első React-appomon próbálgattam a szárnyaimat.',
  },
  2: {
    title: 'Junior',
    // The two "works on my machine" lines stay in English, as developers say them.
    tagline: 'It works on my machine.',
    description:
      'Az első lépéseim programozóként: React-, Angular- és Node.js-tanfolyamokon tanultam, és jöttek a kihívások is, egy ramp-up és egy projekt. Mivel szeretem a kihívásokat, egy hackathonra is beneveztem, és egy interjúfeladatot is megoldottam. Közben rám ragadt a TypeScript, a Redux, a React Router, az Express és a Docker, egy agilis csapatban sprintről sprintre haladtunk, a Git pedig a mindennapjaim része lett.',
  },
  3: {
    title: 'Medior',
    tagline: 'It works on your machine too.',
    description:
      'A következő lépés: egyre jobban kinyíltam a világ felé. Egy mentorprogramban a saját tudásomat is igyekeztem továbbadni, és mindenféle érdekes dolgot kipróbáltam: megoldottam egy programozóverseny összes feladatát, írtam egy npm-csomagot, amely rendet tesz a JSON-fájlokban, és egy VS Code-bővítményt, hogy a saját színeimben lássam a kódot. Kíváncsiságból még egy Windows-háttérképet is készítettem. Közben különböző hobbiprojekteken kezdtem dolgozni. Megismertem a Tailwind CSS-t, az Emotiont, a Formikot és a Yarnt, a kód rendben tartásához pedig a Prettiert, az ESLintet és a Huskyt.',
  },
  4: {
    title: 'Mazsola',
    tagline: 'Szenior, napon tökéletesre aszalva.',
    description:
      "Komplexebb programok, összetettebb logikai megoldások, és közben barátkozni kezdtem az AI-jal: így született meg a Rika's One Night Ultimate Game, egy valós idejű többjátékos játék saját szerverrel. Az AI segítségével tanultam meg a Rustot az Axummal és a Tokióval, a MobX-et, a Playwrightot, a Vite-ot, a Vitestet és a Bunt, és a Prettier meg az ESLint helyett a Biome-ra váltottam. Amire a legbüszkébb vagyok: a saját kis fejlesztőkörnyezetem a játékhoz, amit én találtam ki, és az AI-jal közösen építettem fel.",
  },
}

export const projectDescriptionsHu: Record<string, string> = {
  Matchmaker:
    'Az első kódom, a saját „Hello, world!”-öm: egy szerelemkalkulátor, egy játék nyomán, amit az iskolában papíron játszottunk. Beírsz két nevet, megszámolja bennük az I LOVE YOU betűit, és soronként összeadja a számjegyeket, amíg egy szerelemszázalék marad. 2020-ban írtam CodePenen, 2026-ban felújítottam.',
  'Rika Ipsum':
    'Halandzsaszöveg-generátor 13 ízben, a Loremtől a Superherón és a Meow-n át a Palindrome-ig, a Pirate- és a Meme Ipsumig. Bekezdést, mondatot, szót vagy karaktert gyárt, kérésre emojikkal és <p> tagekkel. Egyetlen HTML-fájl, build és függőségek nélkül; 2026-ban felfrissítve.',
  Rikatas:
    'A Codewars-házim a Junior Front-End Online Programból: 173 katából 169-et oldottam meg JavaScriptben, és oldalt is csináltam hozzájuk. Kereshetsz név vagy metódus szerint, szűrhetsz kyu szerint, elolvashatod a feladatot és a megoldásomat, és megnézheted, melyik metódusokat használtam a legtöbbet.',
  'Front-end Lab':
    'A házi feladataim a Front-end Labről, az első fejlesztői állásom előtti tanfolyamról: 15 feladat a HTML alapjaitól a History API-s routingig. Egyszerű kezdő megoldások sima HTML-ben, CSS-ben, Bootstrapben és JavaScriptben, 2026-ban kicsinosítva.',
  'Rika Cheat Sheets':
    'Amit a noob napjaimban megszerettem vagy végre megértettem, 2021-től mind ide került. 2026-ban saját oldallá nőtt, angolul és magyarul: kézzel rajzolt puskák, 167 JavaScript-snippet, egy kipipálható roadmap és 50 fejlesztési elv poszter-mémekkel.',
  "Rika's Skill Visualizer":
    'Az első React-appom. Mindig szerettem a vizuális áttekintéseket, és eszembe jutott: mi lenne, ha a tudásomat úgy lehetne látni, mint egy fát az ágaival? Illessz be egy skill-listát JSON-ként, és gondolattérképet rajzol belőle, minden skillt 0-tól 8 csillagig értékelve. A 2026-os skilljeimmel nyit, három térképen (front end, back end és minden más), mellettük a 2021 júniusi térképeimmel.',
  'React Fundamentals':
    'A házim egy 2021-es React Fundamentals tanfolyamról: egy kurzus-app, ami hétről hétre nőtt, a komponensektől és a routingtól a Reduxig és a tesztekig. 2026-ban felújítottam, olyan egyszerűen, ahogy a tanfolyam kérte, a feladatlapok wireframe-jeinek kinézetével, saját backenddel, ami a böngészőben is fut.',
  'Angular Fundamentals':
    'A házim egy 2021-es Angular Fundamentals tanfolyamról: egy kurzus-app űrlapokkal, routinggal, service-ekkel és NgRx store-ral. Az Angularral sosem lettünk barátok, és a régi kód is elveszett, ezért 2026-ban újraírtam a feladatlapokból, a tanfolyam Figma-tervének kinézetével, ugyanazon a backenden, mint a React-verziót.',
  RikaBuild:
    'Ügyfélprojekt a junior éveimből: mobilapp építkezéseknek, anyag- és gépbérlés rendeléséhez és a szállítások rögzítéséhez. A kódja az ügyfélnél maradt, ezért 2026-ban nulláról, emlékezetből újraépítettem, saját dizájnnal, kívánságtekercsek, céhek és paktumok meséjeként.',
  'Project Ramp-up':
    'A betanuló feladatom az első junior fejlesztői projektem előtt, két hét alatt készült 2022-ben: böngésző a JSONPlaceholder API posztjaihoz, albumaihoz, fotóihoz, felhasználóihoz és teendőihez. 2026-ban befejeztem, ami nyitva maradt, az akkori eszközökkel (React, React Query, Axios, Sass), csak a Create React Appről Vite-ra költöztettem.',
  'Node.js Mentoring':
    'A házi feladataim egy 2023-as Node.js mentorprogramból: hét modul, egy REPL-parancstól és a saját EventEmitteremtől a streameken, a teszteken, egy REST API-n és egy Express-szolgáltatáson át a PostgreSQL-ig és a MikroORM-ig. A nagy része egyenesen a böngészőben fut.',
  'Next.js Blog':
    'Egy junior front-end állásjelentkezés házi feladata: reszponzív blog Figma-tervből, lapozható posztokkal egy mock API-ból, részletoldalakkal, címkékkel, olvasási idővel, RSS-feeddel és világos / sötét témával. Statikus export, így a GitHub Pagesen is fut.',
  'Maze Escape Solver':
    'A nevezésem a DT Maze Challenge hackathonra: beolvas egy 17×17-es labirintust XML-ként, és A* kereséssel megtalálja a kijáratig vezető legkevesebb lépést, csapdakioldást és kerületforgatást. 450 véletlen labirintuson tesztelve; az oldalon interaktívan visszajátszhatók a megoldások.',
  Rikaflix:
    'Streamingoldal-stílusú film- és sorozatböngésző 600+ címmel: keresés, műfajszűrők, rendezés, lapozás, részletoldal és hozzáadás / szerkesztés / törlés. Egy React-mentorprogram házijaként indult, és teljesen a böngészőben fut, szerver nélkül.',
  'json-tabifier':
    'Nyílt forráskódú npm-csomag, az elmúlt évben több mint 35 000 letöltéssel: egy CLI, ami a package.json és más JSON-fájlok értékeit szép oszlopba rendezi, egyetlen érték megváltoztatása nélkül. Nulla függőség, --check mód a CI-hoz és élő játszótér.',
  'Rika Unicorn Theme':
    'VS Code-bővítmény négy színtémával és 71 fájl- és mappaikonnal: virágok, pillangók, csillagok, és egy unikornis a README-fájloknak. Minden színt egyetlen unikornisos képből vettem, és a kódszínek átmennek a WCAG kontrasztellenőrzésen.',
  Rikatrix:
    'Animált Windows-háttérkép a Livelyhoz: Mátrix-eső rózsaszínben, levendulában és jégkékben, csillámmal, négy témával és az egeret követő reflektorfénnyel. Az eredeti Mátrix-kódot állítólag sushis szakácskönyvekből szkennelték be, így itt az eső igazi sushis szavakat ír ki katakanával.',
  'CoderGames Solutions':
    'A CoderGames, a Deutsche Telekom IT Solutions programozóversenyének összes kiadott feladata 2020-tól 2026-ig: 37 feladat, mindegyikhez leírás, ellenőrzött megoldás, vizualizáció és játszótér. Közben öt hibát is találtam a hivatalos anyagban.',
  'Rika Data Refinement':
    'Csak a móka kedvéért: a Macrodata Refinement terminál a Végtelen munkaidőből (Severance). A félelmetes számok nyugodtnak tűnnek, amíg a kurzor közel nem ér, akkor megduzzadnak és remegni kezdenek. Jelöld ki és finomítsd őket öt tárolóba. Fájlok és részlegek a sorozatból, negyedéves jutalmak és idézetek, mind canvasra rajzolva.',
  "Rika's One Night Ultimate Game":
    'A kedvenc társasjátékom, a One Night Ultimate Werewolf a weben: akár 12 játékos, angol vagy magyar narrátor, robotok az üres székeken. 2022-ben egyedül kezdtem, még az AI előtt; 2026-ban újraépítettem Claude-dal és egy Rust-szerverrel.',
  'Wicked Plan':
    "51 fejtörő és partijáték a böngészőben, nem hivatalos rajongói projekt a Netflix The Devil's Plan című műsora nyomán: egyszemélyes fejtörők, valamint blöffölős, licitálós és rejtett szerepes játékok botok ellen. Minden játék szabályai egy seedelt Rust-modulban vannak, WebAssemblyn át futnak, és 1000 véletlenszerű botjátszmával vannak tesztelve.",
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
