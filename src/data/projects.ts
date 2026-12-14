import angularFundamentals from '../assets/projects/angular-fundamentals.webp'
import codergames from '../assets/projects/codergames.webp'
import frontEndLab from '../assets/projects/front-end-lab.webp'
import jsonTabifier from '../assets/projects/json-tabifier.webp'
import matchmaker from '../assets/projects/matchmaker.webp'
import mazeEscapeSolver from '../assets/projects/maze-escape-solver.webp'
import nextjsBlog from '../assets/projects/nextjs-blog.webp'
import noPressure from '../assets/projects/no-pressure.webp'
import nodejsMentoring from '../assets/projects/nodejs-mentoring.webp'
import projectRampup from '../assets/projects/project-rampup.webp'
import reactFundamentals from '../assets/projects/react-fundamentals.webp'
import rikaAiDevkit from '../assets/projects/rika-ai-devkit.webp'
import rikaBuild from '../assets/projects/rika-build.webp'
import rikaCheatSheets from '../assets/projects/rika-cheat-sheets.webp'
import rikaDataRefinement from '../assets/projects/rika-data-refinement.webp'
import rikaIpsum from '../assets/projects/rika-ipsum.webp'
import rikaMentoring from '../assets/projects/rika-mentoring.webp'
import rikaOnug from '../assets/projects/rika-onug.webp'
import rikaStupido from '../assets/projects/rika-stupido.webp'
import rikaUnicornTheme from '../assets/projects/rika-unicorn-theme.webp'
import rikaflix from '../assets/projects/rikaflix.webp'
import rikatas from '../assets/projects/rikatas.webp'
import rikatrix from '../assets/projects/rikatrix.webp'
import skillVisualizer from '../assets/projects/skill-visualizer.webp'
import wickedPlan from '../assets/projects/wicked-plan.webp'

export type Level = {
  id: number
  /** Fun name of the level, from noob to raisin. */
  title: string
  /** One-line joke under the title. */
  tagline: string
  description: string
}

export type Project = {
  title: string
  /** A little logo, an emoji: the round badge of the project on the support page. */
  logo?: string
  /** A shorter title for tight spots, like the level lists of the support page. */
  shortTitle?: string
  /** Which level (Level.id) the project belongs to. */
  level: number
  year: string
  description: string
  tags: string[]
  /** A little joke about the project, after the tags: a pill in bold, so it stands out from them. */
  fun?: string
  /** Live demo, e.g. a GitHub Pages or GitLab Pages URL. */
  live?: string
  /** Source code – only link public repos, private ones give visitors a 404. */
  repo?: string
  /** Source code on GitLab, next to (or instead of) GitHub. */
  gitlab?: string
  /** Screenshot: put it in src/assets/projects/ and import it here. */
  image?: string
  /** Which part of the screenshot stays in the card's wide frame (CSS object-position); the top by default. */
  imageFocus?: string
  /**
   * Still being built: the card gets an "Under construction" label beside its title and goes to
   * the end of its level. Its links open as usual.
   */
  underConstruction?: boolean
}

/**
 * The projects go from simple to complex, one level at a time: from noob to raisin. The page
 * shows them the other way round, Raisin on top.
 */
export const levels: Level[] = [
  {
    id: 1,
    title: 'Noob',
    tagline: 'Hello, world!',
    description:
      'The beginning: HTML, CSS and JavaScript. I wrestled with my first homework, made my first Git repo, and tried my wings on my first React app.',
  },
  {
    id: 2,
    title: 'Junior',
    tagline: 'It works on my machine.',
    description:
      'My first steps as a programmer: I learned on React, Angular and Node.js courses, and the challenges came too, a ramp-up and a project. Since I love a challenge, I entered a hackathon and solved an interview task as well. Along the way TypeScript, Redux, React Router, Express and Docker stuck with me, we moved sprint by sprint in an Agile team, and Git became part of my everyday life.',
  },
  {
    id: 3,
    title: 'Medior',
    tagline: 'It works on your machine too.',
    description:
      'The next step: I opened up more and more to the world. In a mentoring program I tried to pass on what I know, and I gave all sorts of interesting things a go: I solved every task of a coding competition, wrote an npm package that tidies up JSON files, and a VS Code extension so I can see my code in my own colours. Out of curiosity I even made a Windows wallpaper. My hobby projects kept piling up, too. I got to know Tailwind CSS, Emotion, Formik and Yarn, and Prettier, ESLint and Husky to keep the code tidy.',
  },
  {
    id: 4,
    title: 'Raisin',
    tagline: 'Senior, sun-dried to perfection.',
    description:
      "More complex programs, trickier logic, and a new teammate, AI, who quickly became a friend. That is how Rika's One Night Ultimate Game was born, a real-time multiplayer game with its own server. With AI's help I learned Rust with Axum and Tokio, MobX, Playwright, Vite, Vitest and Bun, and switched from Prettier and ESLint to Biome. What I'm proudest of: my own little dev environment for the game, which I came up with and built together with AI.",
  },
]

/** Projects are added here one by one, oldest first; the page shows each level newest first. */
export const projects: Project[] = [
  {
    title: 'Matchmaker',
    logo: '💘',
    level: 1,
    year: '2020',
    description:
      '"Hello, world!" Everyone starts with that; I wanted to show something else. As kids we played a paper love-calculator game, and that became my first code.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    fun: 'Hello, world!',
    live: 'https://mazsola739.github.io/rika-hello-world/',
    repo: 'https://github.com/mazsola739/rika-hello-world',
    image: matchmaker,
  },
  {
    title: 'Rika Ipsum',
    logo: '📜',
    level: 1,
    year: '2021',
    description:
      'So many projects need lorem ipsum that it gave me an idea: I made my own nonsense text generator, Rika Ipsum. It makes paragraphs, sentences, words or characters, with optional emojis and <p> tags.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    fun: 'Lorem ipsum',
    live: 'https://mazsola739.github.io/rika-ipsum/',
    repo: 'https://github.com/mazsola739/rika-ipsum',
    image: rikaIpsum,
  },
  {
    title: 'Front-end Lab',
    logo: '🧪',
    level: 1,
    year: '2021',
    description:
      'The homework from my first junior front-end course, gathered in one bunch: everything from HTML through CSS to JavaScript, on one page.',
    tags: ['HTML', 'CSS', 'Sass', 'Bootstrap', 'JavaScript', 'ESLint', 'Git'],
    fun: 'Noob',
    live: 'https://mazsola739.gitlab.io/rika-fl-hu1/',
    gitlab: 'https://gitlab.com/mazsola739/rika-fl-hu1',
    image: frontEndLab,
  },
  {
    title: 'Rikatas',
    logo: '⚔️',
    level: 1,
    year: '2021',
    description:
      'On Codewars I became a bit of a samurai: I solved katas in JavaScript, and now anyone can look at my solutions. Search them by name, method or kyu.',
    tags: ['JavaScript', 'HTML', 'CSS', 'Codewars'],
    fun: 'Kata samurai 侍',
    live: 'https://mazsola739.github.io/rikatas/',
    repo: 'https://github.com/mazsola739/rikatas',
    image: rikatas,
  },
  {
    title: 'Rika Cheat Sheets',
    logo: '📝',
    level: 1,
    year: '2021',
    description:
      'Snippets, development principles and a roadmap to track my own progress. I’ve collected them since day one, until they outgrew my notes and got a site of their own, where new things keep turning up.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    fun: 'Cheat sheet',
    live: 'https://mazsola739.github.io/rika-cheat-sheets/',
    repo: 'https://github.com/mazsola739/rika-cheat-sheets',
    image: rikaCheatSheets,
  },
  {
    title: "Rika's Skill Visualizer",
    logo: '📊',
    level: 1,
    year: '2021',
    description:
      "My very first React project. I've always liked seeing things as a picture, so I wondered: what if the skills I've learned could be drawn like a tree with its branches?",
    tags: ['React', 'JavaScript', 'CSS', 'PlantUML', 'Git'],
    fun: 'Self-rated ⭐',
    live: 'https://mazsola739.github.io/skill-visualizer/',
    repo: 'https://github.com/mazsola739/skill-visualizer',
    image: skillVisualizer,
  },
  {
    title: 'React Fundamentals',
    logo: '⚛️',
    level: 2,
    year: '2021',
    description:
      'The homework of a React Fundamentals course: a courses app that grew week by week, from components and routing to Redux and tests.',
    tags: ['React', 'JavaScript', 'Redux', 'React Router', 'CSS'],
    fun: 'Hodor',
    live: 'https://mazsola739.gitlab.io/rika-react-fundamentals/',
    gitlab: 'https://gitlab.com/mazsola739/rika-react-fundamentals',
    image: reactFundamentals,
  },
  {
    title: 'Angular Fundamentals',
    logo: '🅰️',
    level: 2,
    year: '2021',
    description:
      'Out of curiosity, I built the same courses app I had written in React in Angular too, with forms, routing, services and an NgRx store. Sadly, Angular and I never became friends.',
    tags: ['Angular', 'TypeScript', 'NgRx', 'RxJS', 'Sass'],
    fun: 'Not my taste',
    live: 'https://mazsola739.gitlab.io/rika-angular-fundamentals/',
    gitlab: 'https://gitlab.com/mazsola739/rika-angular-fundamentals',
    image: angularFundamentals,
  },
  {
    title: 'Project Ramp-up',
    logo: '🚀',
    level: 2,
    year: '2022',
    description:
      'As a junior developer I had to show the client what I could do: this was my ramp-up task. A browser for the posts, albums, photos, users and todos of the JSONPlaceholder API, with React Query, Axios and Sass.',
    tags: ['React', 'TypeScript', 'React Query', 'Axios', 'Sass', 'REST API'],
    fun: 'Meow',
    live: 'https://mazsola739.github.io/project-rampup/',
    repo: 'https://github.com/mazsola739/project-rampup',
    image: projectRampup,
  },
  {
    title: 'RikaBuild',
    logo: '🏗️',
    level: 2,
    year: '2021–2022',
    description:
      'My first junior job: a mobile app for construction sites, for ordering materials and plant hire and recording deliveries. I rebuilt it with my own design and a made-up company. The landing page was my very first task, and the client praised it more than once.',
    tags: ['React', 'TypeScript', 'React Router', 'CSS Modules'],
    fun: 'Once upon a site',
    live: 'https://mazsola739.github.io/rika-build/',
    repo: 'https://github.com/mazsola739/rika-build',
    image: rikaBuild,
  },
  {
    title: 'Node.js Mentoring',
    logo: '🟢',
    level: 2,
    year: '2023',
    description:
      'Towards the end of my junior years I started thinking T-shaped, so I had a taste of the back end too: in a Node.js mentoring program I practised by writing REST APIs and Express services.',
    tags: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'MikroORM', 'Jest'],
    fun: 'Teapot',
    live: 'https://mazsola739.gitlab.io/rika-nodejs/',
    gitlab: 'https://gitlab.com/mazsola739/rika-nodejs',
    image: nodejsMentoring,
  },
  {
    title: 'Next.js Blog',
    logo: '✍️',
    level: 2,
    year: '2023',
    description:
      'I had to build this blog when applying for a project: a responsive blog from a Figma design, with paginated posts from a mock API, detail pages, tags, reading time and a light / dark theme. A static export, so it runs on GitHub Pages too.',
    tags: ['Next.js', 'React', 'TypeScript', 'Sass modules'],
    fun: 'Yet another framework',
    live: 'https://mazsola739.github.io/rika-nextjs-blog/',
    repo: 'https://github.com/mazsola739/rika-nextjs-blog',
    image: nextjsBlog,
    imageFocus: 'center',
  },
  {
    title: 'Maze Escape Solver',
    logo: '🧭',
    level: 2,
    year: '2024',
    description:
      "I love puzzles, so when the DT Maze Challenge call came out, I signed up straight away. My program reads a 17×17 maze and finds the shortest way to the exit with A* search. It didn't win a place, but I enjoyed every minute, and you can replay its solutions on the site.",
    tags: ['TypeScript', 'Node.js', 'Docker'],
    fun: 'Got lost',
    live: 'https://mazsola739.github.io/rika-hacka/',
    repo: 'https://github.com/mazsola739/rika-hacka',
    image: mazeEscapeSolver,
    imageFocus: 'center',
  },
  {
    title: 'Rikaflix',
    logo: '🍿',
    level: 3,
    year: '2024',
    description:
      'Born from an advanced React course’s homework: a streaming-style browser for films and series, with an Express back end that handles every REST move, from listing titles to adding, editing and deleting them. On the live site it runs right in the browser.',
    tags: ['React', 'TypeScript', 'Redux', 'Axios', 'Emotion', 'Formik'],
    live: 'https://mazsola739.github.io/rikaflix/',
    repo: 'https://github.com/mazsola739/rikaflix',
    image: rikaflix,
  },
  {
    title: 'Rika Mentoring',
    logo: '🧑‍🏫',
    level: 3,
    year: '2023–2026',
    description:
      'The React projects I built over the years of mentoring, collected into 50 lessons from first steps to advanced, in English and Hungarian. Under construction: for now only lesson 1 is ready, the other lessons are empty cards.',
    tags: ['React', 'Vite', 'JavaScript', 'GitHub Pages'],
    live: 'https://mazsola739.github.io/rika-mentoring/',
    repo: 'https://github.com/mazsola739/rika-mentoring',
    image: rikaMentoring,
    underConstruction: true,
  },
  {
    title: 'json-tabifier',
    logo: '🗂️',
    level: 3,
    year: '2025',
    description:
      'An open-source npm package with over 35,000 downloads: a CLI that lines up the values of package.json and other JSON files in a neat column, without changing a single value. Zero dependencies, a --check mode for CI and a live playground.',
    tags: ['Node.js', 'JavaScript', 'CLI', 'npm'],
    fun: 'OCD relief',
    live: 'https://mazsola739.github.io/json-tabifier/',
    repo: 'https://github.com/mazsola739/json-tabifier',
    image: jsonTabifier,
  },
  {
    title: 'Rika Unicorn Theme',
    logo: '🎨',
    level: 3,
    year: '2026',
    description:
      'Lost among the many VS Code themes, I never felt any pack was truly mine, so I created my own colours and my own icons. A VS Code extension with four colour themes and 71 file and folder icons: a true unicorn theme.',
    tags: ['VS Code extension', 'JavaScript', 'SVG'],
    fun: 'Unicorn',
    live: 'https://mazsola739.github.io/rika-unicorn-theme/',
    repo: 'https://github.com/mazsola739/rika-unicorn-theme',
    image: rikaUnicornTheme,
  },
  {
    title: 'Rikatrix',
    logo: '💊',
    level: 3,
    year: '2026',
    description:
      "I'm quite a geek and I love The Matrix, so I wanted to see if I could make the famous code rain, just in a softer, prettier palette. It became an animated Windows wallpaper for Lively, in pink, lavender and ice blue.",
    tags: ['React', 'TypeScript', 'Canvas', 'Vite', 'Lively Wallpaper', 'GitHub Actions'],
    fun: 'Matrix',
    live: 'https://mazsola739.github.io/rikatrix/',
    repo: 'https://github.com/mazsola739/rikatrix',
    image: rikatrix,
  },
  {
    title: 'CoderGames Solutions',
    logo: '🎮',
    level: 3,
    year: '2026',
    description:
      'Since I love riddles, I took on the CoderGames tasks afterwards: every task published from 2020 to 2026 is solved, and you can try them yourself on the site.',
    tags: [
      'TypeScript',
      'Node.js',
      'Algorithms',
      'JavaScript',
      'Web Workers',
      'Data visualisation',
    ],
    fun: 'Coder challenge',
    live: 'https://mazsola739.github.io/rika-codergames/',
    repo: 'https://github.com/mazsola739/rika-codergames',
    image: codergames,
  },
  {
    title: 'Rika Data Refinement',
    logo: '🔢',
    level: 3,
    year: '2025',
    description:
      "I'm a TV series addict, and when I saw the strange program the characters work on in Severance, I decided to make my own Macrodata Refinement. Just for fun.",
    tags: ['React', 'TypeScript', 'Canvas', 'Web Audio', 'IndexedDB', 'Tailwind CSS'],
    fun: 'Severance',
    live: 'https://mazsola739.github.io/rika-data-refinement/',
    repo: 'https://github.com/mazsola739/rika-data-refinement',
    image: rikaDataRefinement,
  },
  {
    title: "Rika's One Night Ultimate Game",
    logo: '🐺',
    shortTitle: 'One Night Ultimate Game',
    level: 4,
    year: '2022–2026',
    description:
      'One of my favourite board games, One Night Ultimate Werewolf and its expansions, made digital, for up to 12 players at once. I started it in 2022 and wrote the code by hand for a long time; in 2026 I finished it with Claude.',
    tags: ['Rust', 'Axum', 'WebSocket', 'React', 'TypeScript', 'MobX', 'Tailwind CSS'],
    live: 'https://mazsola739.github.io/rika-onug-showcase/',
    image: rikaOnug,
  },
  {
    // DRAFT – Rika's to review: the text, the tags and the level.
    title: 'Rika Stupido',
    logo: '🃏',
    level: 4,
    year: '2026',
    description:
      'A card game I loved playing online, rebuilt in my own design: a lobby with chat, avatars put together piece by piece, and a daily, weekly and all-time leaderboard.',
    tags: ['React', 'TypeScript', 'React Router', 'Vite', 'SVG'],
    live: 'https://mazsola739.github.io/rika-stupido/',
    // The code button is ready: uncomment once the repo is public.
    // repo: 'https://github.com/mazsola739/rika-stupido',
    image: rikaStupido,
    underConstruction: true,
  },
  {
    title: 'No Pressure',
    logo: '🔴',
    level: 4,
    year: '2026',
    description:
      "A one-button puzzle game. You're alone in a sinking vessel, and the porthole button gives the orders: press, don't press, count, hold, remember. Fail, and the room floods. Inspired by a game-jam game, but the puzzles, the graphics and the music are all its own.",
    tags: ['React', 'TypeScript', 'Vite', 'Canvas', 'Web Audio', 'Python'],
    live: 'https://mazsola739.github.io/no-pressure/',
    repo: 'https://github.com/mazsola739/no-pressure',
    image: noPressure,
    imageFocus: 'center',
    underConstruction: true,
  },
  {
    title: 'Wicked Plan',
    logo: '😈',
    level: 4,
    year: '2026',
    description:
      'An unofficial fan site inspired by a show on a streaming service. Still a work in progress.',
    tags: ['Rust', 'React', 'TypeScript', 'Vite', 'Bun'],
    live: 'https://mazsola739.github.io/wicked-plan/',
    repo: 'https://github.com/mazsola739/wicked-plan',
    image: wickedPlan,
    underConstruction: true,
  },
  {
    title: 'Rika AI Dev Kit',
    logo: '🤖',
    level: 4,
    year: '2026',
    description:
      'Tools born from my everyday work with AI: every coding agent gets a short overview of the project, the checks report only what failed, and several agents share one repository without getting in each other’s way. As Claude Code plugins and an npm package.',
    tags: ['Bun', 'JavaScript', 'Git', 'Claude Code', 'MCP', 'GitHub Actions'],
    fun: "Don't panic",
    live: 'https://mazsola739.github.io/rika-ai-devkit/',
    repo: 'https://github.com/mazsola739/rika-ai-devkit',
    image: rikaAiDevkit,
  },
]

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
