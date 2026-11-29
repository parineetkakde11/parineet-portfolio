import { useEffect, useRef } from 'react';
import { SECTIONS } from '../data/navigation';

const IMAGE = '/images/background.webp';
const clamp = (v, max) => Math.max(-max, Math.min(max, v));

/** Translate/zoom that puts the scene's focus point in view beside its panel. */
function cameraTransform({ fx, fy, zoom, side }, narrow) {
  const max = (zoom - 1) * 50; // keep the image edges off-screen
  const bias = narrow || side === 'center' ? 0 : side === 'left' ? 18 : -18;
  const x = clamp(-(fx - 50) * zoom + bias, max);
  const y = clamp(-(fy - 50) * zoom, max);
  return `translate3d(${x}%, ${y}%, 0) scale(${zoom})`;
}

/**
 * Full-screen background. Each scene moves the "camera" to a different part
 * of the picture; the pointer adds a gentle look-around parallax.
 */
export default function SceneBackground({ index, onReady, intro = false }) {
  const imgRef = useRef(null);
  const lookRef = useRef(null);
  const readyRef = useRef(onReady);
  useEffect(() => {
    readyRef.current = onReady;
  });

  useEffect(() => {
    const img = imgRef.current;
    const done = () => readyRef.current?.();
    if (img.complete) done();
    else {
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    }
  }, []);

  useEffect(() => {
    const apply = () => {
      const narrow = window.innerWidth < 860;
      imgRef.current.style.transform = cameraTransform(SECTIONS[index].camera, narrow);
    };
    apply();
    window.addEventListener('resize', apply);
    return () => window.removeEventListener('resize', apply);
  }, [index]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;
    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * -1.6;
        const y = (event.clientY / window.innerHeight - 0.5) * -1.2;
        lookRef.current.style.transform = `translate3d(${x}%, ${y}%, 0)`;
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div className={`scene ${intro ? 'is-intro' : ''}`} aria-hidden="true">
      <div ref={lookRef} className="scene__look">
        <img ref={imgRef} className="scene__img" src={IMAGE} alt="" decoding="async" fetchPriority="high" />
      </div>
      <div className="scene__shade" />
    </div>
  );
}
