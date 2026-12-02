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
      'A következő lépés: egyre jobban kinyíltam a világ felé. Egy mentorprogramban a saját tudásomat is igyekeztem továbbadni, és mindenféle érdekes dolgot kipróbáltam: megoldottam egy programozóverseny összes feladatát, írtam egy npm-csomagot, amely rendet tesz a JSON-fájlokban, és egy VS Code-bővítményt, hogy a saját színeimben lássam a kódot. Kíváncsiságból még egy Windows-háttérképet is készítettem. A hobbiprojektjeim száma is szépen gyarapodott. Megismertem a Tailwind CSS-t, az Emotiont, a Formikot és a Yarnt, a kód rendben tartásához pedig a Prettiert, az ESLintet és a Huskyt.',
  },
  4: {
    title: 'Mazsola',
    tagline: 'Szenior, napon tökéletesre aszalva.',
    description:
      "Komplexebb programok, összetettebb logikai megoldások, és egy új csapattárs, az AI, akivel hamar összebarátkoztunk. Így született meg a Rika's One Night Ultimate Game, egy valós idejű többjátékos játék saját szerverrel. Az AI segítségével tanultam meg a Rustot az Axummal és a Tokióval, a MobX-et, a Playwrightot, a Vite-ot, a Vitestet és a Bunt, és a Prettier meg az ESLint helyett a Biome-ra váltottam. Amire a legbüszkébb vagyok: a saját kis fejlesztőkörnyezetem a játékhoz, amit én találtam ki, és az AI-jal közösen építettem fel.",
  },
}

export const projectDescriptionsHu: Record<string, string> = {
  Matchmaker:
    'Mindenki „Hello, world!”-del kezd, én valami mást mutatok. Gyerekkorunkban a lányokkal játszottunk egy játékot: felírtuk egy fiú és egy lány nevét, egy bizonyos szisztéma szerint összeadtuk a betűket, és kijött, hány százalékig szerelmesek egymásba. Ebből lett az első kódom: beírsz két nevet, megszámolja bennük az I LOVE YOU betűit, és soronként összeadja a számjegyeket, amíg ki nem jön a szerelemszázalék.',
  'Rika Ipsum':
    'Annyi projektnek kell töltelékszöveg, hogy nem akartam mindenhova lorem ipsumot tenni, ezért készítettem el a Rika Ipsumot, egy halandzsaszöveg-generátort. Bekezdést, mondatot, szót vagy karaktert gyárt, kérésre emojikkal és <p> tagekkel.',
  Rikatas:
    'A Codewarson megoldott házi feladataim JavaScriptben. Összegyűjtöttem őket egy oldalra, szűrési lehetőségekkel: név, metódus vagy kyu szerint is kereshetsz, elolvashatod a feladatot és a megoldásomat, és megnézheted, melyik metódusokat használtam a legtöbbet.',
  'Front-end Lab':
    'Az első hivatalos képzésem házi feladatai: amikor egy junior front-end tanfolyamra jelentkeztem, ez volt a feladatsor. Itt egy helyen megtalálod mindet, a HTML-től a CSS-en át a JavaScriptig.',
  'Rika Cheat Sheets':
    'Hasznos snippetek, fejlesztési elvek és egy roadmap, amin a saját fejlődésemet is látni akartam. A kezdetektől gyűjtöttem őket, most pedig saját oldalt kaptak, hogy vizuálisan is jól átlátható legyen, és a mai napig bővül új dolgokkal.',
  "Rika's Skill Visualizer":
    'A legeslegelső React-appom. Mindig szerettem a vizuális megjelenítéseket, innen jött az ötlet: mi lenne, ha a megtanult skilljeimet úgy lehetne látni, mint egy családfát az ágaival? Illessz be egy skill-listát JSON-ként, és fába rendezi őket, minden skillt 0-tól 8 csillagig értékelve. A 2026-os skilljeimmel nyit, három fán (front end, back end és minden más), mellettük a 2021 júniusiakkal.',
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
