import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'This page does not exist. Head back to the portfolio of Parineet Kakde.',
    path: '/404',
  });

  return (
    <main className="death-screen" aria-labelledby="page-title">
      <h1 id="page-title" className="death-screen__title">You Died!</h1>
      <p className="death-screen__reason">Player fell out of the world (404: page not found)</p>
      <p className="death-screen__score">
        Score: <span>404</span>
      </p>
      <Link to="/" className="mc-btn mc-btn--wide">Respawn</Link>
    </main>
  );
}
