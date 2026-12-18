import './Card.css';

export function Section({ title, children }) {
  return (
    <section className="section" aria-label={title}>
      <h2 className="section__title">{title}</h2>
      {children}
    </section>
  );
}

export function Card({ title, action, className = '', children }) {
  return (
    <article className={`card ${className}`}>
      <header className="card__head">
        <h3 className="card__title">{title}</h3>
        {action}
      </header>
      {children}
    </article>
  );
}
