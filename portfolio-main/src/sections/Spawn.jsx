import { goToSection } from '../utils/goToSection';

const SPLASHES = ['Now with AI voice agents!', 'FastAPI powered!', 'Async all the way down!', '100% hand-crafted!', 'Webhooks included!'];
const splash = SPLASHES[Math.floor(Math.random() * SPLASHES.length)];

export default function Spawn() {
  return (
    <section id="spawn" className="spawn" aria-labelledby="spawn-title">
      <div className="logo">
        <h1 id="spawn-title" className="logo__title">
          <span>PARINEET</span>
          <span>KAKDE</span>
        </h1>
        <p className="logo__splash" aria-hidden="true">{splash}</p>
      </div>

      <button type="button" className="start-prompt" onClick={() => goToSection('about')}>
        Scroll to explore
        <svg className="start-prompt__arrow" viewBox="0 0 7 4" width="21" height="12" shapeRendering="crispEdges" aria-hidden="true">
          <path d="M0 0h1v1H0zM6 0h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM2 2h1v1H2zM4 2h1v1H4zM3 3h1v1H3z" fill="currentColor" />
        </svg>
      </button>
    </section>
  );
}
