import './Sidebar.css';

function Logo() {
  return (
    <div className="logo" aria-label="muu">
      <span className="logo__mark" aria-hidden="true">
        <i style={{ height: 9 }} />
        <i style={{ height: 16 }} />
        <i style={{ height: 11 }} />
      </span>
      {/* Wordmark outlined from Figma (All Round Gothic Bold) */}
      <svg className="logo__word" width="55" height="18" viewBox="0 0 55 18" aria-hidden="true">
        <path
          fill="currentColor"
          d="M-5.07832e-05 17.342V6.57804C-5.07832e-05 2.02804 2.65195 3.95775e-05 6.08395 3.95775e-05C8.13795 3.95775e-05 9.77595 0.80604 10.7899 2.34004C11.804 0.80604 13.4419 3.95775e-05 15.4959 3.95775e-05C18.9279 3.95775e-05 21.58 2.02804 21.58 6.57804V17.342H17.368V6.57804C17.368 4.60204 16.406 3.90004 15.1319 3.90004C13.884 3.90004 12.896 4.60204 12.896 6.57804V17.342H8.68395V6.57804C8.68395 4.60204 7.69595 3.90004 6.44795 3.90004C5.17395 3.90004 4.21195 4.60204 4.21195 6.57804V17.342H-5.07832e-05ZM31.0334 17.68C26.3534 17.68 23.7534 14.924 23.7534 10.53V0.33804H27.9654V10.53C27.9654 12.61 28.9274 13.78 31.0074 13.78C33.1394 13.78 34.1014 12.636 34.1014 10.53V0.33804H38.2094V10.53C38.2094 14.898 35.6354 17.68 31.0334 17.68ZM47.6521 17.68C42.9721 17.68 40.3721 14.924 40.3721 10.53V0.33804H44.5841V10.53C44.5841 12.61 45.5461 13.78 47.6261 13.78C49.7581 13.78 50.7201 12.636 50.7201 10.53V0.33804H54.8281V10.53C54.8281 14.898 52.2541 17.68 47.6521 17.68Z"
        />
      </svg>
    </div>
  );
}

export default function Sidebar({ items, active, onSelect, user }) {
  return (
    <aside className="sidebar">
      <Logo />
      <nav className="sidebar__nav" aria-label="Main">
        {items.map((item) => (
          <button
            key={item}
            type="button"
            className={`nav-item${item === active ? ' is-active' : ''}`}
            aria-current={item === active ? 'page' : undefined}
            onClick={() => onSelect(item)}
          >
            {item}
          </button>
        ))}
      </nav>
      <div className="sidebar__profile">
        <span className="avatar" aria-hidden="true" />
        <div>
          <p className="sidebar__name">{user.name}</p>
          <p className="sidebar__caption">View profile</p>
        </div>
      </div>
    </aside>
  );
}
