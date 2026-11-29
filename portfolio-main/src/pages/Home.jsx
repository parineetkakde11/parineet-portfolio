import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SceneBackground from '../components/SceneBackground';
import Particles from '../components/Particles';
import LoadingScreen from '../components/LoadingScreen';
import Hud from '../components/Hud';
import Spawn from '../sections/Spawn';
import About from '../sections/About';
import Projects from '../sections/Projects';
import Skills from '../sections/Skills';
import Achievements from '../sections/Achievements';
import Contact from '../sections/Contact';
import { SECTIONS, sectionIndex } from '../data/navigation';
import { playClick, playOpening, playTravel, startAmbient, startOnFirstGesture } from '../audio/sound';
import { usePageMeta } from '../hooks/usePageMeta';

const SEEN_KEY = 'mc-entered';
const TRAVEL_LOCK_MS = 900;
const SCENES = [Spawn, About, Projects, Skills, Achievements, Contact];

/** True when the event happened inside something that can still scroll that way. */
function canScrollInside(target, deltaY) {
  let el = target instanceof Element ? target : null;
  while (el && el !== document.body) {
    const style = getComputedStyle(el);
    if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 1) {
      if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
      if (deltaY < 0 && el.scrollTop > 0) return true;
    }
    el = el.parentElement;
  }
  return false;
}

export default function Home() {
  usePageMeta({
    description:
      'Parineet Kakde — Backend Developer and AI Application Developer building asynchronous Python/FastAPI backends, microservices and real-time voice AI workflows.',
    path: '/',
  });

  const { hash } = useLocation();
  const initial = Math.max(0, sectionIndex(decodeURIComponent(hash.slice(1))));
  const [index, setIndex] = useState(initial);
  const [imageReady, setImageReady] = useState(false);
  // Skip the title screen for returning visitors in the same tab, and for deep links.
  const [entered, setEntered] = useState(() => Boolean(hash) || sessionStorage.getItem(SEEN_KEY) === '1');
  const [showLoader, setShowLoader] = useState(!entered);
  // Only the visit that goes through "Enter World" plays the opening.
  const [opening, setOpening] = useState(false);
  const lockedUntil = useRef(0);
  const indexRef = useRef(index);

  const go = useCallback((next, { sound = true } = {}) => {
    const target = Math.max(0, Math.min(SECTIONS.length - 1, next));
    if (target === indexRef.current) return;
    indexRef.current = target;
    lockedUntil.current = performance.now() + TRAVEL_LOCK_MS;
    setIndex(target);
    if (sound) playTravel();
    const { id } = SECTIONS[target];
    history.replaceState(null, '', id === 'spawn' ? window.location.pathname : `#${id}`);
  }, []);

  const step = useCallback(
    (dir) => {
      if (performance.now() < lockedUntil.current) return;
      go(indexRef.current + dir);
    },
    [go],
  );

  // Page stays put; the world moves instead.
  useEffect(() => {
    document.documentElement.classList.add('is-world');
    return () => document.documentElement.classList.remove('is-world');
  }, []);

  // Wheel, swipe and keyboard travel between scenes.
  useEffect(() => {
    if (!entered) return undefined;
    let wheelSum = 0;
    let wheelReset = 0;
    const onWheel = (event) => {
      if (event.ctrlKey || canScrollInside(event.target, event.deltaY)) return;
      event.preventDefault();
      wheelSum += event.deltaY;
      clearTimeout(wheelReset);
      wheelReset = setTimeout(() => (wheelSum = 0), 180);
      if (Math.abs(wheelSum) > 40) {
        step(Math.sign(wheelSum));
        wheelSum = 0;
      }
    };

    let touchY = null;
    let touchTarget = null;
    const onTouchStart = (event) => {
      touchY = event.touches[0].clientY;
      touchTarget = event.target;
    };
    const onTouchEnd = (event) => {
      if (touchY === null) return;
      const dy = touchY - event.changedTouches[0].clientY;
      touchY = null;
      if (Math.abs(dy) < 60 || canScrollInside(touchTarget, dy)) return;
      step(Math.sign(dy));
    };

    const onKey = (event) => {
      const tag = event.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'VIDEO' || event.metaKey || event.ctrlKey || event.altKey) return;
      if (['ArrowDown', 'PageDown', 'ArrowRight'].includes(event.key) || (event.key === ' ' && tag !== 'BUTTON' && tag !== 'A')) {
        event.preventDefault();
        step(1);
      } else if (['ArrowUp', 'PageUp', 'ArrowLeft'].includes(event.key)) {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'Home') go(0);
      else if (event.key === 'End') go(SECTIONS.length - 1);
      else {
        const n = Number(event.key);
        if (n >= 1 && n <= SECTIONS.length) go(n - 1);
      }
    };

    const onGoto = (event) => go(sectionIndex(event.detail));

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('mc:goto', onGoto);
    return () => {
      clearTimeout(wheelReset);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mc:goto', onGoto);
    };
  }, [entered, go, step]);

  // Returning visitors: music starts on their first interaction.
  useEffect(() => {
    if (entered) return startOnFirstGesture();
    return undefined;
  }, [entered]);

  // Every stone button clicks.
  useEffect(() => {
    const onClick = (event) => {
      if (event.target.closest('.mc-btn, .hotbar__slot, .tab, .server')) playClick();
    };
    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);

  const handleReady = useCallback(() => setImageReady(true), []);
  const handleEnter = useCallback(() => {
    sessionStorage.setItem(SEEN_KEY, '1');
    playOpening();
    setTimeout(startAmbient, 1400);
    setOpening(true);
    setEntered(true);
  }, []);
  const handleOpened = useCallback(() => setShowLoader(false), []);

  return (
    <>
      <SceneBackground index={index} onReady={handleReady} intro={!entered} />
      <Particles />
      {showLoader && <LoadingScreen ready={imageReady} onEnter={handleEnter} onDone={handleOpened} />}
      <Hud index={index} onSelect={go} entered={entered} opening={opening} />

      <main id="main-content" className={`world-ui ${entered ? 'is-in' : ''} ${opening ? 'is-opening' : ''}`}>
        {SCENES.map((Scene, i) => {
          const state = i === index ? 'is-active' : i < index ? 'is-before' : 'is-after';
          return (
            <div
              key={SECTIONS[i].id}
              className={`scene-slot scene-slot--${SECTIONS[i].camera.side} ${state}`}
              inert={i !== index}
              aria-hidden={i !== index}
            >
              <Scene active={entered && i === index} />
            </div>
          );
        })}
      </main>
    </>
  );
}
