/** A floating in-world panel: fixed header, scrollable body. */
export default function ScenePanel({ id, eyebrow, title, className = '', children }) {
  return (
    <section id={id} className={`scene-panel mc-panel ${className}`} aria-labelledby={`${id}-title`}>
      <header className="scene-panel__head">
        <p className="panel__eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mc-heading">{title}</h2>
      </header>
      <div className="scene-panel__body" tabIndex={0} aria-label={`${title} content`}>
        {children}
      </div>
    </section>
  );
}
