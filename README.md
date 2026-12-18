# muu

A personal music archiving dashboard — check your listening taste, find new music, and keep what you love.
Built from the **UI / Overview** Figma frame (2026 AI Study).

**Live:** https://kyoonjid.github.io/muu/

![Analyze · Discover · Archive](https://img.shields.io/badge/sections-Analyze%20·%20Discover%20·%20Archive-151515)

## Stack

- React 19 + Vite
- Plain CSS with design tokens (`src/styles/tokens.css`) mirroring the Figma variables
- Font: [Wanted Sans](https://github.com/wanteddev/wanted-sans) (SemiBold / Regular, −2% tracking)

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

```
src/
├── App.jsx                # page layout + state (nav, likes, now playing)
├── data.js                # mock data from the screen spec
├── styles/
│   ├── tokens.css         # Color · Spacing · Radius tokens, accent gradient
│   └── base.css
└── components/
    ├── Sidebar.jsx        # logo, nav, profile
    ├── TopBar.jsx         # greeting, search
    ├── Card.jsx           # Section + Card (bento grid)
    ├── charts.jsx         # My Taste columns, Weekly pills, Time Pattern donut
    ├── music.jsx          # Album row, Song card, Like button, Playlist card, Player
    └── icons.jsx
```

| Figma component | Code |
| --- | --- |
| Bar / Column | `ColumnChart` |
| Bar / Pill | `PillChart` |
| Donut + Legend Item | `DonutChart` |
| Album Row (Featured) | `AlbumRow` |
| Song Card · Like Button | `SongCard` · `LikeButton` |
| Playlist Card · Cover Art | `PlaylistCard` (`.cover-art--1..3`) |

## Interactions

- Sidebar navigation state
- Like / unlike in **For You**
- Click a Trending album or For You cover to load it into the player; play / pause, previous / next

## Notes

- All listening stats are mock data (가상 데이터) per the screen spec.
- Album artwork is loaded from Apple's iTunes CDN and is not included in this repository. Artwork © the respective rights holders.
