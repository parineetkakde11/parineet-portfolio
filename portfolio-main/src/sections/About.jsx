import { availability, bio, stats, statusReadout } from '../data/profile';
import PixelIcon from '../components/PixelIcon';
import ScenePanel from '../components/ScenePanel';

const STAT_ICONS = ['book', 'compass', 'torch', 'sword'];

export default function About() {
  return (
    <ScenePanel id="about" eyebrow="Player Profile" title="About Me">

        <div className="vitals" aria-label="Player vitals">
          <div className="vitals__hearts" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <PixelIcon key={i} name="heart" size={18} />
            ))}
          </div>
          <div className="xp">
            <div className="xp__bar" aria-hidden="true"><span style={{ width: '72%' }} /></div>
            <span className="xp__level">{availability}</span>
          </div>
        </div>

        {bio.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="panel__text">{paragraph}</p>
        ))}

        <dl className="stat-grid">
          {stats.map((stat, i) => (
            <div key={stat.label} className="stat">
              <span className="slot slot--sm"><PixelIcon name={STAT_ICONS[i % STAT_ICONS.length]} size={22} /></span>
              <div>
                <dt>{stat.label}</dt>
                <dd className={stat.tone ? `tone-${stat.tone}` : undefined}>{stat.value}</dd>
              </div>
            </div>
          ))}
        </dl>

        <div className="chat" aria-label="Status log">
          {statusReadout.map((line) => (
            <p key={line.text} className={`chat__line chat__line--${line.tone}`}>
              {line.tone === 'command' ? <span className="chat__who">&lt;Parineet&gt; </span> : null}
              {line.text.replace(/^>\s*/, '')}
            </p>
          ))}
        </div>
    </ScenePanel>
  );
}
