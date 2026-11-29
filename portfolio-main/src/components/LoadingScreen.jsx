import { useEffect, useRef, useState } from 'react';

const STEPS = ['Loading world', 'Planting cherry trees', 'Lighting lanterns', 'Spawning player'];

/**
 * Title screen shown while the background image loads. The bar follows real progress:
 * it creeps up to 90% on its own and finishes once `ready` is true.
 *
 * "Enter World" plays the opening: the text fades, a line of light glows along the
 * middle, then the screen splits (top half up, bottom half down) to reveal the world.
 * `onEnter` fires when the doors start opening, `onDone` once they are gone.
 */
const OPENING_MS = 2000;

export default function LoadingScreen({ ready, onEnter, onDone }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const buttonRef = useRef(null);
  const done = ready && progress >= 100;

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (ready) return Math.min(100, p + 8);
        return Math.min(90, p + Math.max(1, (90 - p) * 0.08));
      });
    }, 60);
    return () => clearInterval(id);
  }, [ready]);

  useEffect(() => {
    if (done) buttonRef.current?.focus();
  }, [done]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const enter = () => {
    if (leaving) return;
    setLeaving(true);
    onEnter();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(onDone, reduced ? 0 : OPENING_MS);
  };

  const step = STEPS[Math.min(STEPS.length - 1, Math.floor((progress / 100) * STEPS.length))];

  return (
    <div className={`loading ${leaving ? 'loading--opening' : ''}`} role="dialog" aria-modal="true" aria-labelledby="loading-title">
      <div className="loading__door loading__door--top" aria-hidden="true" />
      <div className="loading__door loading__door--bottom" aria-hidden="true" />
      <div className="loading__seam" aria-hidden="true" />
      <div className="loading__inner">
        <p id="loading-title" className="loading__greeting">
          Hi! Thanks for stopping by
          <span className="loading__heart" aria-hidden="true">♥</span>
        </p>
        <p className="loading__hint">Scroll or use the hotbar (keys 1–6) to explore</p>

        {done ? (
          <button ref={buttonRef} type="button" className="mc-btn mc-btn--wide" onClick={enter}>
            Enter World
          </button>
        ) : (
          <div className="loading__progress">
            <div
              className="loading__bar"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              aria-label="Loading world"
            >
              <span style={{ width: `${progress}%` }} />
            </div>
            <p className="loading__step">
              {step}… {Math.round(progress)}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
