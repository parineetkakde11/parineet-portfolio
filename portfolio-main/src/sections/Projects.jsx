import { useState } from 'react';
import { codeLink, featuredProject as fp, projects } from '../data/projects';
import PixelIcon from '../components/PixelIcon';
import ScenePanel from '../components/ScenePanel';
import SmartImage from '../components/SmartImage';

const PROJECT_ICONS = { truck: 'redstone', qr: 'compass', hub: 'anvil' };

const ITEMS = [
  { id: fp.id, title: 'AI Voice Sales', icon: 'diamond', legendary: true },
  ...projects.map((p) => ({ id: p.id, title: p.title, icon: PROJECT_ICONS[p.icon] ?? 'cube' })),
];

function ItemTags({ items }) {
  return (
    <ul className="item-tags">
      {items.map((item) => (
        <li key={item} className="item-tag">{item}</li>
      ))}
    </ul>
  );
}

function Featured() {
  const code = codeLink(fp, 'View Source');
  return (
    <article className="project-detail">
      <div className="item-frame">
        <video controls preload="none" poster={fp.image.src} aria-label={`Demo video: ${fp.title}`} width="640" height="360">
          <source src={fp.videoUrl} type="video/mp4" />
        </video>
      </div>
      <p className="enchanted">✦ Legendary Item</p>
      <h3 className="project-detail__title project-detail__title--legendary">{fp.title}</h3>
      <p className="project-detail__tagline">{fp.tagline}</p>
      <p className="panel__text panel__text--sm">{fp.mission}</p>
      <ol className="recipe" aria-label="How it works">
        {fp.pipeline.map((step) => (
          <li key={step.step} className="recipe__step">
            <span className="recipe__num">{step.step}</span>
            <span><strong>{step.title.replace(/:$/, '')}</strong> — {step.text}</span>
          </li>
        ))}
      </ol>
      <ItemTags items={fp.stack} />
      <div className="btn-row">
        <a className="mc-btn" href={fp.demoUrl} target="_blank" rel="noreferrer">Watch Demo</a>
        <a className="mc-btn" href={code.href} target="_blank" rel="noreferrer">{code.label}</a>
      </div>
    </article>
  );
}

function Project({ project }) {
  const code = codeLink(project, 'View Source');
  return (
    <article className="project-detail">
      <div className="item-frame">
        <SmartImage src={project.image.src} alt={project.image.alt} width={640} height={360} />
      </div>
      <h3 className="project-detail__title">{project.title}</h3>
      <p className="project-detail__tagline">{project.subtitle}</p>
      <p className="panel__text panel__text--sm">{project.description}</p>
      <ItemTags items={project.tech} />
      <div className="btn-row">
        <a className="mc-btn" href={code.href} target="_blank" rel="noreferrer">{code.label}</a>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(ITEMS[0].id);
  const project = projects.find((p) => p.id === selected);

  return (
    <ScenePanel id="projects" eyebrow="Chest Contents" title="Projects" className="panel--wide">
      <div className="chest">
        <div className="chest__tabs" role="tablist" aria-label="Projects">
          {ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={selected === item.id}
              aria-controls="project-panel"
              className={`tab ${selected === item.id ? 'is-selected' : ''} ${item.legendary ? 'tab--legendary' : ''}`}
              onClick={() => setSelected(item.id)}
            >
              <span className="slot slot--sm"><PixelIcon name={item.icon} size={24} /></span>
              <span className="tab__name">{item.title}</span>
            </button>
          ))}
        </div>
        <div id="project-panel" role="tabpanel" aria-labelledby={`tab-${selected}`} className="chest__detail" key={selected}>
          {project ? <Project project={project} /> : <Featured />}
        </div>
      </div>
    </ScenePanel>
  );
}
