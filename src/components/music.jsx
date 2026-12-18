import { HeartIcon, NextIcon, PauseIcon, PlayIcon, PrevIcon } from './icons.jsx';
import './music.css';

export function LikeButton({ liked, onToggle, label }) {
  return (
    <button
      type="button"
      className={`like${liked ? ' is-on' : ''}`}
      aria-pressed={liked}
      aria-label={`${liked ? 'Unlike' : 'Like'} ${label}`}
      onClick={onToggle}
    >
      <HeartIcon filled={liked} />
    </button>
  );
}

/* Trending (Figma: Album Row / Featured) */
export function AlbumRow({ rank, item, onPlay }) {
  return (
    <button type="button" className="album-row" onClick={() => onPlay(item)}>
      <span className={`album-row__rank${rank === 1 ? ' is-first' : ''}`}>{rank}</span>
      <img className="album-row__cover" src={item.cover} alt="" loading="lazy" />
      <span className="album-row__info">
        <span className="album-row__title">{item.title}</span>
        <span className="album-row__artist">{item.artist}</span>
      </span>
    </button>
  );
}

/* For You (Figma: Song Card) */
export function SongCard({ item, liked, onToggleLike, onPlay }) {
  return (
    <div className="song-card">
      <button type="button" className="song-card__cover" onClick={() => onPlay(item)} aria-label={`Play ${item.title}`}>
        <img src={item.cover} alt="" loading="lazy" />
      </button>
      <div className="song-card__meta">
        <div className="song-card__info">
          <p className="song-card__title">{item.title}</p>
          <p className="song-card__artist">{item.artist}</p>
        </div>
        <LikeButton liked={liked} onToggle={onToggleLike} label={item.title} />
      </div>
    </div>
  );
}

/* Archive (Figma: Playlist Card + Cover Art) */
export function PlaylistCard({ item }) {
  return (
    <button type="button" className="playlist-card">
      <span className={`cover-art cover-art--${item.art}`} aria-hidden="true" />
      <span className="playlist-card__name">{item.name}</span>
      <span className="playlist-card__count">{item.count}곡</span>
    </button>
  );
}

export function Player({ track, playing, onTogglePlay, onPrev, onNext }) {
  return (
    <section className="player" aria-label="Now playing">
      <img className="player__cover" src={track.cover} alt="" />
      <div className="player__info">
        <p className="player__title">{track.title}</p>
        <p className="player__artist">{track.artist}</p>
      </div>
      <div className="player__controls">
        <button type="button" className="icon-button icon-button--sm" aria-label="Previous" onClick={onPrev}>
          <PrevIcon />
        </button>
        <button type="button" className="icon-button icon-button--dark" aria-label={playing ? 'Pause' : 'Play'} onClick={onTogglePlay}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button type="button" className="icon-button icon-button--sm" aria-label="Next" onClick={onNext}>
          <NextIcon />
        </button>
      </div>
    </section>
  );
}
