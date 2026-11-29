import { useEffect, useState } from 'react';
import { SECTIONS } from '../data/navigation';
import { resume } from '../data/socialLinks';
import { isSoundOn, onSoundChange, setSoundOn } from '../audio/sound';
import PixelIcon from './PixelIcon';

function SpeakerIcon({ on }) {
  return (
    <svg viewBox="0 0 16 16" width="20" height="20" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2" y="6" width="3" height="4" fill="#fff" />
      <rect x="5" y="5" width="1" height="6" fill="#fff" />
      <rect x="6" y="4" width="1" height="8" fill="#fff" />
      <rect x="7" y="3" width="1" height="10" fill="#fff" />
      {on ? (
        <>
          <rect x="10" y="6" width="1" height="4" fill="#fff" />
          <rect x="12" y="4" width="1" height="8" fill="#fff" />
        </>
      ) : (
        <>
          <rect x="10" y="6" width="1" height="1" fill="#ff5c55" />
          <rect x="11" y="7" width="1" height="2" fill="#ff5c55" />
          <rect x="12" y="9" width="1" height="1" fill="#ff5c55" />
          <rect x="12" y="6" width="1" height="1" fill="#ff5c55" />
          <rect x="10" y="9" width="1" height="1" fill="#ff5c55" />
        </>
      )}
    </svg>
  );
}

/** Sound toggle, help and resume (top right), hotbar navigation (bottom). */
export default function Hud({ index, onSelect, entered, opening }) {
  const [helpOpen, setHelpOpen] = useState(false);
  const [sound, setSound] = useState(isSoundOn);

  useEffect(() => onSoundChange(setSound), []);

  useEffect(() => {
    const onKey = (event) => {
      const tag = event.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (event.key === 'Escape') setHelpOpen(false);
      if (event.key === '?') setHelpOpen((open) => !open);
      if (event.key === 'm' || event.key === 'M') setSoundOn(!isSoundOn());
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const current = SECTIONS[index];

  return (
    <div className={`hud ${entered ? 'is-in' : ''} ${opening ? 'is-opening' : ''} ${index === 0 ? 'hud--spawn' : ''}`}>
      <div className="hud-top">
        <button
          type="button"
          className="mc-btn mc-btn--icon"
          onClick={() => setSoundOn(!sound)}
          aria-pressed={sound}
          title={sound ? 'Mute (M)' : 'Unmute (M)'}
        >
          <SpeakerIcon on={sound} />
          <span className="sr-only">Sound</span>
        </button>
        <a className="mc-btn mc-btn--icon" href={resume.href} target="_blank" rel="noreferrer" title="Open resume">
          <PixelIcon name="scroll" size={20} />
          <span className="sr-only">Resume</span>
        </a>
        <button type="button" className="mc-btn mc-btn--icon" onClick={() => setHelpOpen(true)} aria-haspopup="dialog" title="Controls (?)">
          ?
        </button>
      </div>

      <div className="scene-arrows">
        <button
          type="button"
          className="scene-arrow"
          onClick={() => onSelect(index - 1)}
          disabled={index === 0}
          aria-label="Previous section"
        >
          ▲
        </button>
        <span className="scene-arrows__count" aria-hidden="true">
          {index + 1}/{SECTIONS.length}
        </span>
        <button
          type="button"
          className="scene-arrow"
          onClick={() => onSelect(index + 1)}
          disabled={index === SECTIONS.length - 1}
          aria-label="Next section"
        >
          ▼
        </button>
      </div>

      <nav className="hotbar" aria-label="Sections">
        <p key={current.id} className="hotbar__label" aria-live="polite">{current.label}</p>
        <ul className="hotbar__slots">
          {SECTIONS.map((section, i) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`hotbar__slot ${i === index ? 'is-active' : ''}`}
                aria-current={i === index ? 'location' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  onSelect(i);
                }}
              >
                <span className="hotbar__key" aria-hidden="true">{i + 1}</span>
                <PixelIcon name={section.icon} size={28} />
                <span className="sr-only">{section.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {helpOpen && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="help-title" onClick={() => setHelpOpen(false)}>
          <div className="mc-panel modal__box" onClick={(event) => event.stopPropagation()}>
            <h2 id="help-title" className="mc-heading">Controls</h2>
            <ul className="help-list">
              <li><kbd>Scroll</kbd> <kbd>Swipe</kbd> <kbd>↑</kbd><kbd>↓</kbd> travel</li>
              <li><kbd>1</kbd>–<kbd>6</kbd> jump to a hotbar slot</li>
              <li><kbd>M</kbd> sound on / off</li>
              <li><kbd>?</kbd> controls, <kbd>Esc</kbd> close</li>
            </ul>
            <button type="button" className="mc-btn mc-btn--wide" onClick={() => setHelpOpen(false)} autoFocus>
              Back to Game
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
