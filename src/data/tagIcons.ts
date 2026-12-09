import {
  type SimpleIcon,
  siAngular,
  siAxios,
  siBootstrap,
  siBun,
  siClaudecode,
  siCodewars,
  siCss,
  siCssmodules,
  siDocker,
  siEslint,
  siExpress,
  siFormik,
  siGit,
  siGithubactions,
  siGithubpages,
  siHtml5,
  siJavascript,
  siJest,
  siMobx,
  siModelcontextprotocol,
  siNextdotjs,
  siNgrx,
  siNodedotjs,
  siNpm,
  siPostgresql,
  siPython,
  siReact,
  siReactivex,
  siReactquery,
  siReactrouter,
  siRedux,
  siRust,
  siSass,
  siSvg,
  siTailwindcss,
  siTokio,
  siTypescript,
  siVite,
} from 'simple-icons'
import playwright from '../assets/tech/playwright.svg'
import vscode from '../assets/tech/vscode.svg'

/** What a skill pill shows before its name: a brand logo (Simple Icons, one colour), a colour
 *  logo file where Simple Icons has none, or an emoji for browser features and ideas without a
 *  logo of their own. */
export type TagIcon =
  | { kind: 'logo'; path: string; color?: string }
  | { kind: 'image'; src: string }
  | { kind: 'emoji'; emoji: string }

/** The brand colour, unless it is so dark or so light that it would vanish on one of the
 *  themes' cards: then the pill's own text colour. */
const logo = (icon: SimpleIcon): TagIcon => {
  const [r, g, b] = [0, 2, 4].map((i) => Number.parseInt(icon.hex.slice(i, i + 2), 16) / 255)
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return {
    kind: 'logo',
    path: icon.path,
    color: light > 0.12 && light < 0.85 ? `#${icon.hex}` : undefined,
  }
}
const emoji = (e: string): TagIcon => ({ kind: 'emoji', emoji: e })

export const tagIcons: Record<string, TagIcon> = {
  Algorithms: emoji('🧮'),
  Angular: logo(siAngular),
  Axios: logo(siAxios),
  // Axum has no logo of its own; it is built on Tokio.
  Axum: logo(siTokio),
  Bootstrap: logo(siBootstrap),
  Bun: logo(siBun),
  Canvas: emoji('🎨'),
  'Claude Code': logo(siClaudecode),
  CLI: emoji('⌨️'),
  Codewars: logo(siCodewars),
  CSS: logo(siCss),
  'CSS Modules': logo(siCssmodules),
  'Data visualisation': emoji('📊'),
  Docker: logo(siDocker),
  Emotion: emoji('👩‍🎤'),
  ESLint: logo(siEslint),
  Express: logo(siExpress),
  Formik: logo(siFormik),
  Git: logo(siGit),
  'GitHub Actions': logo(siGithubactions),
  'GitHub Pages': logo(siGithubpages),
  HTML: logo(siHtml5),
  IndexedDB: emoji('🗄️'),
  JavaScript: logo(siJavascript),
  Jest: logo(siJest),
  'Lively Wallpaper': emoji('🖼️'),
  MCP: logo(siModelcontextprotocol),
  MikroORM: emoji('🗃️'),
  MobX: logo(siMobx),
  'Next.js': logo(siNextdotjs),
  NgRx: logo(siNgrx),
  'Node.js': logo(siNodedotjs),
  npm: logo(siNpm),
  PlantUML: emoji('🌱'),
  Playwright: { kind: 'image', src: playwright },
  PostgreSQL: logo(siPostgresql),
  Python: logo(siPython),
  React: logo(siReact),
  'React Query': logo(siReactquery),
  'React Router': logo(siReactrouter),
  Redux: logo(siRedux),
  'REST API': emoji('🔌'),
  Rust: logo(siRust),
  RxJS: logo(siReactivex),
  Sass: logo(siSass),
  'Sass modules': logo(siSass),
  SVG: logo(siSvg),
  'Tailwind CSS': logo(siTailwindcss),
  TypeScript: logo(siTypescript),
  Vite: logo(siVite),
  'VS Code extension': { kind: 'image', src: vscode },
  'Web Audio': emoji('🔊'),
  'Web Workers': emoji('⚙️'),
  WebSocket: emoji('🔁'),
}
