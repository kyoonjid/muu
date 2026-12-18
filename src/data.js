// Mock data from the screen spec (가상 데이터). Album artwork is loaded from Apple's iTunes CDN.
const art = (path) => `https://is1-ssl.mzstatic.com/image/thumb/${path}/600x600bb.jpg`;

export const user = { name: 'Jamie Park' };

export const nav = ['Overview', 'Discover', 'My Library', 'Playlists'];

export const genres = [
  { label: 'K-POP', value: 38 },
  { label: 'R&B', value: 22 },
  { label: 'INDIE', value: 18 },
];

export const weekly = [
  { day: 'Mon', hours: 14 },
  { day: 'Tue', hours: 19 },
  { day: 'Wed', hours: 11 },
  { day: 'Thu', hours: 22 },
  { day: 'Fri', hours: 27 },
  { day: 'Sat', hours: 24 },
  { day: 'Sun', hours: 11 },
];

// Clockwise from 12 o'clock, matching the donut in Figma.
export const timePattern = [
  { label: 'Morning', value: 12, color: 'var(--chart-seg-1)' },
  { label: 'Afternoon', value: 18, color: 'var(--chart-seg-2)' },
  { label: 'Evening', value: 28, color: 'var(--chart-seg-3)' },
  { label: 'Night', value: 42, color: 'url(#accent-ring)' },
];

export const trending = [
  {
    id: 'awe',
    title: 'AWE',
    artist: 'XG',
    cover: art('Music211/v4/ae/69/ce/ae69ce7b-6007-c83a-f692-93ebfca55449/ANTCD-A0000014930.jpg'),
  },
  {
    id: 'get-up',
    title: 'Get Up',
    artist: 'NewJeans',
    cover: art('Music116/v4/d3/4b/7e/d34b7e1e-af3b-43b6-2949-7a8c652a1bc9/196922462726_Cover.jpg'),
  },
  {
    id: 'i-hear-you',
    title: 'I Hear You',
    artist: 'Peggy Gou',
    cover: art('Music211/v4/5d/67/1e/5d671e2a-5130-5296-69ac-0457c8a8ed94/191404137574.png'),
  },
];

export const forYou = [
  {
    id: 'hypnotize',
    title: 'HYPNOTIZE',
    artist: 'XG',
    liked: true,
    cover: art('Music211/v4/d2/40/bc/d240bc00-1056-57c1-3ec8-cd57f957bcaf/4571694810689.jpg'),
  },
  {
    id: 'open-your-eyes',
    title: 'Open Your Eyes',
    artist: 'CLOSE YOUR EYES',
    liked: true,
    cover: art('Music211/v4/e9/69/a1/e969a185-b4ef-4463-ed51-9ce189e46c2d/26UM1IM17933.rgb.jpg'),
  },
  {
    id: 'do-it',
    title: 'Do It! (feat. 이윤정)',
    artist: '하우스룰즈',
    liked: false,
    cover: art('Music114/v4/22/ba/de/22bade6f-193c-1d25-62d0-423b82cee082/mzi.bspvfbig.jpg'),
  },
];

export const nowPlaying = {
  id: 'manphasickzuck',
  title: 'Manphasickzuck',
  artist: 'Silica Gel',
  cover: art('Music221/v4/9b/5d/9a/9b5d9a83-7854-9793-4087-72ef6fd10cdf/8721555509535.png'),
};

export const playlists = [
  { id: 'hous333', name: 'hous333', count: 24, art: 1 },
  { id: 'duuduu', name: 'DuuDuu', count: 18, art: 2 },
  { id: 'studying', name: 'Studying', count: 32, art: 3 },
];
