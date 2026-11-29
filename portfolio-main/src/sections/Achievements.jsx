import { useEffect } from 'react';
import { FileText } from 'lucide-react';
import { achievements } from '../data/achievements';
import { certificates } from '../data/certificates';
import PixelIcon from '../components/PixelIcon';
import ScenePanel from '../components/ScenePanel';
import { playChime } from '../audio/sound';

const TONE_ICON = { red: 'trophy', cyan: 'diamond', green: 'emerald', gold: 'torch' };

export default function Achievements({ active }) {
  // "Advancement made" ding when arriving here.
  useEffect(() => {
    if (!active) return undefined;
    const id = setTimeout(playChime, 650);
    return () => clearTimeout(id);
  }, [active]);

  return (
    <ScenePanel id="achievements" eyebrow="Advancements" title="Achievements" className="panel--wide">

        <ul className="advancements">
          {achievements.map((a, i) => {
            const challenge = a.tone === 'red';
            return (
              <li key={a.id} className={`toast ${challenge ? 'toast--challenge' : ''}`} style={{ '--i': i }}>
                <span className="slot slot--sm"><PixelIcon name={TONE_ICON[a.tone] ?? 'emerald'} size={26} /></span>
                <div>
                  <p className="toast__kind">{challenge ? 'Challenge Complete!' : 'Advancement Made!'}</p>
                  <h3 className="toast__title">{a.title} <span className="toast__year">{a.year}</span></h3>
                  <p className="toast__rank">{a.rank.replace(/^★\s*/, '')}</p>
                  <p className="panel__text panel__text--sm">{a.description}</p>
                </div>
              </li>
            );
          })}
        </ul>

        {certificates.length > 0 && (
          <div id="certificates" className="certs">
            <h3 className="inv-group__title">Certificates — Item Frames</h3>
            <ul className="certs__grid">
              {certificates.map((cert) => (
                <li key={cert.id}>
                  <a className="cert item-frame" href={cert.url} target="_blank" rel="noreferrer" aria-label={`Open certificate: ${cert.title}`}>
                    {cert.isPdf ? (
                      <FileText size={40} aria-hidden="true" />
                    ) : (
                      <img src={cert.url} alt="" loading="lazy" decoding="async" width="320" height="226" />
                    )}
                    <span className="cert__title">{cert.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
    </ScenePanel>
  );
}
