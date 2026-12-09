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
    '„Hello, world!” Mindenki ezzel kezd, én valami mást akartam mutatni. Gyerekkoromban játszottunk egy szerelemszámolós játékot, ebből lett az első kódom.',
  'Rika Ipsum':
    'Annyi projektnek kell lorem ipsum, innen jött az ötlet: elkészítettem a saját halandzsaszöveg-generátoromat, a Rika Ipsumot. Bekezdést, mondatot, szót vagy karaktert gyárt, kérésre emojikkal és <p> tagekkel.',
  Rikatas:
    'A Codewarson kicsit szamuráj lettem: katákat oldottam meg JavaScriptben, és most bárki megnézheti a megoldásaimat. Név, metódus vagy kyu szerint is kereshetsz köztük.',
  'Front-end Lab':
    'Az első junior front-end tanfolyamom házi feladatai, egy csokorba gyűjtve: minden a HTML-től a CSS-en át a JavaScriptig, egy oldalon.',
  'Rika Cheat Sheets':
    'Hasznos snippetek, fejlesztési elvek és egy roadmap, amin a saját fejlődésemet is látni akartam. Az első naptól gyűjtögettem őket, és egy idő után annyi lett, hogy saját oldalt kaptak. Így vizuálisan is jól átláthatók, és a mai napig bővülnek új dolgokkal.',
  "Rika's Skill Visualizer":
    'A legeslegelső React-projektem. Mindig szerettem, ha valamit képben is láthatok, ezért eszembe jutott: mi lenne, ha a megtanult skilljeim úgy rajzolódnának ki, mint egy fa az ágaival?',
  'React Fundamentals':
    'Egy React Fundamentals tanfolyam házi feladata: egy kurzus-app, ami hétről hétre nőtt, a komponensektől és a routingtól a Reduxig és a tesztekig.',
  'Angular Fundamentals':
    'Kíváncsiságból ugyanazt a kurzus-appot, amit Reactben megírtam, Angularban is elkészítettem, űrlapokkal, routinggal, service-ekkel és NgRx store-ral. Sajnos az Angular és én nem lettünk barátok.',
  RikaBuild:
    'Az első junior munkám: mobilapp építkezéseknek, anyag- és gépbérlés rendeléséhez és a szállítások rögzítéséhez. Hogy meg tudjam mutatni, min dolgoztam, újraépítettem saját dizájnnal és egy kitalált céggel. A legelső feladatom a landing page volt: az ügyfél többször is megdicsérte, és mindig is nagyon büszke voltam rá.',
  'Project Ramp-up':
    'Junior fejlesztőként meg kellett mutatnom az ügyfélnek, mire vagyok képes: ez volt a ramp-up feladatom. Böngésző a JSONPlaceholder API posztjaihoz, albumaihoz, fotóihoz, felhasználóihoz és teendőihez, React Queryvel, Axiosszal és Sass-szal.',
  'Node.js Mentoring':
    'A junior éveim vége felé T-alakú tudásban kezdtem gondolkodni, ezért belekóstoltam a backendbe is: egy Node.js mentorprogramban REST API-kat és Express-szolgáltatásokat írva gyakoroltam.',
  'Next.js Blog':
    'Ezt a blogot egy projektre való jelentkezéskor kellett elkészítenem: reszponzív blog Figma-tervből, lapozható posztokkal egy mock API-ból, részletoldalakkal, címkékkel, olvasási idővel és világos / sötét témával. Statikus export, így a GitHub Pagesen is fut.',
  'Maze Escape Solver':
    'Imádom a fejtörőket, így amikor megjelent a DT Maze Challenge felhívása, azonnal jelentkeztem. A programom beolvas egy 17×17-es labirintust, és A* kereséssel megkeresi a kijáratig vezető legrövidebb utat. Helyezést nem értem el vele, de minden percét élveztem, és az oldalon a megoldásai interaktívan visszajátszhatók.',
  Rikaflix:
    'Egy haladó React-tanfolyam házi feladatából nőtt ki: streamingoldal-stílusú film- és sorozatböngésző Express-backenddel, amelyben a REST API minden mozdulata benne van, a címek lekérésétől a felvételen és a szerkesztésen át a törlésig (GET, POST, PUT, DELETE). Az élő oldalon a böngészőben fut, szerver nélkül.',
  'Rika Mentoring':
    'A mentorálás évei alatt épített React-projektjeim, 50 leckébe rendezve az első lépésektől a haladóig, magyarul és angolul. Még épül: egyelőre csak az 1. lecke kész, a többi kártya üres.',
  'json-tabifier':
    'Nyílt forráskódú npm-csomag, több mint 35 000 letöltéssel: egy CLI, ami a package.json és más JSON-fájlok értékeit szép oszlopba rendezi, egyetlen érték megváltoztatása nélkül. Nulla függőség, --check mód a CI-hoz és élő játszótér.',
  'Rika Unicorn Theme':
    'A VS Code rengeteg témája között elveszve egyik csomagot sem éreztem igazán a magaménak, ezért megalkottam a saját színvilágomat és a saját ikonjaimat. VS Code-bővítmény négy színtémával és 71 fájl- és mappaikonnal: igazi unikornis téma.',
  Rikatrix:
    'Eléggé kocka vagyok, és imádom a Mátrixot, ezért érdekelt, meg tudom-e csinálni a híres kódesőt, csak egy csajosabb színben. Így lett belőle animált Windows-háttérkép a Livelyhoz, rózsaszínben, levendulában és jégkékben.',
  'CoderGames Solutions':
    'Mivel szeretem a rejtvényeket, utólag is nekiálltam a CoderGames feladatainak: 2020-tól 2026-ig az összes kiadott feladat megoldva, és az oldalon te magad is kipróbálhatod őket.',
  'Rika Data Refinement':
    'Sorozatfüggő vagyok, és amikor a Végtelen munkaidőben (Severance) megláttam azt a fura programot, amin a szereplők dolgoznak, elhatároztam, hogy elkészítem a saját Macrodata Refinementemet. Csak a móka kedvéért.',
  "Rika's One Night Ultimate Game":
    'Az egyik kedvenc társasjátékom, a One Night Ultimate Werewolf és a kiegészítői digitálisan, akár 12 játékosnak egyszerre. 2022-ben kezdtem el, sokáig kézzel írtam a kódot, 2026-ban pedig Claude-dal fejeztem be.',
  // DRAFT – Rika's to review.
  'Rika Stupido':
    'Egy kártyajáték, amit régen sokat játszottam online, újraépítve a saját dizájnommal: lobbi csevegéssel, darabonként összerakható avatarok, és napi, heti meg összesített ranglista.',
  'No Pressure':
    'Egygombos fejtörőjáték. Egyedül vagy egy süllyedő hajóban, és a hajóablak-gomb adja a parancsokat: nyomd, ne nyomd, számolj, tartsd, emlékezz. Ha hibázol, eláraszt a víz. Egy game jam-játék ihlette, de a feladványai, a grafikája és a zenéje mind sajátok.',
  'Wicked Plan':
    'Nem hivatalos rajongói oldal egy streamingen futó műsor nyomán. Még dolgozom rajta.',
  'Rika AI Dev Kit':
    'Ezek az eszközök az AI-jal végzett mindennapi munkám során alakultak ki, és úgy éreztem, érdemes megosztani őket a világgal. Minden AI kódoló agent rövid áttekintést kap a projektről, az ellenőrzések és a tesztek csak azt jelentik, ami elbukott, és több agent dolgozhat egymás mellett egy repón úgy, hogy nem akadályozzák egymás munkáját, közös feladattáblával és egy weboldallal, ahol nyomon követhetők. Claude Code pluginként és npm-csomagként.',
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
