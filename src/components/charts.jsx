import './charts.css';

/* My Taste — editorial columns (Figma: Bar / Column) */
export function ColumnChart({ data }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="columns" role="list">
      {data.map((d) => {
        const top = d.value === max;
        return (
          <div key={d.label} className={`column${top ? ' is-top' : ''}`} role="listitem">
            <span className="column__label">{d.label}</span>
            <div className="column__stack">
              <span className="column__value">{d.value}%</span>
              <span className="column__bar" style={{ '--h': d.value / max }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* Weekly — rounded pills with label inside (Figma: Bar / Pill) */
export function PillChart({ data }) {
  const max = Math.max(...data.map((d) => d.hours));
  return (
    <div className="pills" role="list">
      {data.map((d) => {
        const top = d.hours === max;
        return (
          <div key={d.day} className={`pill${top ? ' is-top' : ''}`} role="listitem" aria-label={`${d.day} ${d.hours} hours`}>
            <span className="pill__value">{d.hours}h</span>
            <span className="pill__bar" style={{ '--h': d.hours / max }}>
              <span className="pill__label">{d.day}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* Time Pattern — donut + legend (Figma: donut chart + Legend Item) */
export function DonutChart({ data, size = 168, thickness = 26 }) {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const gap = 2.5;
  const top = data.reduce((a, b) => (b.value > a.value ? b : a));
  let offset = 0;

  return (
    <div className="donut">
      <div className="donut__ring" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
          <defs>
            <linearGradient id="accent-ring" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#f6c86a" />
              <stop offset="0.45" stopColor="#f29a45" />
              <stop offset="1" stopColor="#ec7426" />
            </linearGradient>
          </defs>
          <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
            {data.map((d) => {
              const len = (d.value / 100) * c;
              const seg = (
                <circle
                  key={d.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={r}
                  fill="none"
                  stroke={d.color}
                  strokeWidth={thickness}
                  strokeDasharray={`${Math.max(len - gap, 0)} ${c}`}
                  strokeDashoffset={-offset - gap / 2}
                />
              );
              offset += len;
              return seg;
            })}
          </g>
        </svg>
        <div className="donut__center">
          <strong>{top.label}</strong>
          <span>{top.value}%</span>
        </div>
      </div>
      <ul className="legend">
        {[...data].reverse().map((d) => (
          <li key={d.label} className={`legend__item${d === top ? ' is-top' : ''}`}>
            <span className="legend__dot" style={{ background: d === top ? 'var(--accent-gradient)' : d.color }} />
            <span className="legend__label">{d.label}</span>
            <span className="legend__value">{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
