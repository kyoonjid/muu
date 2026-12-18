import { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import { Card, Section } from './components/Card.jsx';
import { ColumnChart, DonutChart, PillChart } from './components/charts.jsx';
import { AlbumRow, PlaylistCard, Player, SongCard } from './components/music.jsx';
import * as data from './data.js';
import './App.css';

export default function App() {
  const [activeNav, setActiveNav] = useState(data.nav[0]);
  const [query, setQuery] = useState('');
  const [likes, setLikes] = useState(() => Object.fromEntries(data.forYou.map((s) => [s.id, s.liked])));
  const [track, setTrack] = useState(data.nowPlaying);
  const [playing, setPlaying] = useState(false);

  // Prev / next walk through everything on the page that can be played.
  const queue = useMemo(() => [data.nowPlaying, ...data.forYou, ...data.trending], []);

  const play = (item) => {
    setTrack(item);
    setPlaying(true);
  };

  const step = (dir) => {
    const i = queue.findIndex((t) => t.id === track.id);
    play(queue[(i + dir + queue.length) % queue.length]);
  };

  return (
    <div className="app">
      <Sidebar items={data.nav} active={activeNav} onSelect={setActiveNav} user={data.user} />

      <main className="main">
        <TopBar query={query} onQueryChange={setQuery} />

        <Section title="Analyze">
          <div className="grid grid--analyze">
            <Card title="My Taste">
              <ColumnChart data={data.genres} />
            </Card>
            <Card title="Weekly">
              <PillChart data={data.weekly} />
            </Card>
            <Card title="Time Pattern">
              <DonutChart data={data.timePattern} />
            </Card>
          </div>
        </Section>

        <Section title="Discover">
          <div className="grid grid--discover">
            <Card title="Trending">
              <div className="album-list">
                {data.trending.map((item, i) => (
                  <AlbumRow key={item.id} rank={i + 1} item={item} onPlay={play} />
                ))}
              </div>
            </Card>
            <Card title="For You">
              <div className="song-cards">
                {data.forYou.map((item) => (
                  <SongCard
                    key={item.id}
                    item={item}
                    liked={likes[item.id]}
                    onToggleLike={() => setLikes((l) => ({ ...l, [item.id]: !l[item.id] }))}
                    onPlay={play}
                  />
                ))}
              </div>
            </Card>
          </div>
        </Section>

        <Section title="Archive">
          <Card
            title="Playlists"
            action={
              <button type="button" className="pill-button">
                + New Playlist
              </button>
            }
          >
            <div className="playlist-cards">
              {data.playlists.map((item) => (
                <PlaylistCard key={item.id} item={item} />
              ))}
            </div>
          </Card>
        </Section>

        <Player
          track={track}
          playing={playing}
          onTogglePlay={() => setPlaying((p) => !p)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      </main>
    </div>
  );
}
