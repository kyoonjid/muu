import { useRef } from 'react';
import { SearchIcon } from './icons.jsx';
import './TopBar.css';

export default function TopBar({ query, onQueryChange }) {
  const inputRef = useRef(null);

  return (
    <header className="topbar">
      <h1 className="topbar__greeting">Hello, Listener</h1>
      <form className="topbar__search" role="search" onSubmit={(e) => e.preventDefault()}>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search songs, artists"
          aria-label="Search songs, artists"
        />
        <button type="submit" className="icon-button icon-button--dark" aria-label="Search" onClick={() => inputRef.current?.focus()}>
          <SearchIcon />
        </button>
      </form>
    </header>
  );
}
