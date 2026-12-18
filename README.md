# muu

내 음악 취향을 확인하고, 새로운 음악을 발견하고, 좋아하는 곡을 모아두는 개인 음악 아카이빙 대시보드예요.

**사이트:** https://muu-beta.vercel.app

## 기술 스택

- React 19 + Vite
- 순수 CSS + 디자인 토큰 (`src/styles/tokens.css`): Figma 변수(Color · Spacing · Radius)를 그대로 옮겼어요
- 폰트: [Wanted Sans](https://github.com/wanteddev/wanted-sans) (SemiBold / Regular, 자간 -2%)

## 실행 방법

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ 에 배포용 빌드 생성
```

## 폴더 구조

```
├── index.html             # 진입 HTML (Wanted Sans 폰트 로드)
├── public/favicon.svg     # muu 로고 마크
└── src/
    ├── main.jsx           # React 진입점
    ├── App.jsx            # 페이지 레이아웃 + 상태 (메뉴, 좋아요, 재생 중인 곡)
    ├── App.css            # 그리드 + 반응형 브레이크포인트
    ├── data.js            # 화면 기획서 기준 가상 데이터
    ├── styles/
    │   ├── tokens.css     # 색상 · 간격 · 모서리 토큰, 강조 그라데이션
    │   └── base.css       # 초기화 + 기본 타이포
    └── components/        # icons.jsx 외에는 같은 이름의 .css 파일이 함께 있어요
        ├── Sidebar.jsx    # 로고, 메뉴, 프로필
        ├── TopBar.jsx     # 인사말, 검색
        ├── Card.jsx       # 섹션 + 카드 (벤토 그리드)
        ├── charts.jsx     # My Taste 막대, Weekly 알약 막대, Time Pattern 도넛
        ├── music.jsx      # 앨범 행, 곡 카드, 좋아요 버튼, 플레이리스트 카드, 재생바
        └── icons.jsx      # 하트, 검색, 재생 등 SVG 아이콘
```

| Figma 컴포넌트 | 코드 |
| --- | --- |
| Bar / Column | `ColumnChart` |
| Bar / Pill | `PillChart` |
| Donut + Legend Item | `DonutChart` |
| Album Row (Featured) | `AlbumRow` |
| Song Card · Like Button | `SongCard` · `LikeButton` |
| Playlist Card · Cover Art | `PlaylistCard` (`.cover-art--1..3`) |

## 반응형

| 화면 너비 | 레이아웃 |
| --- | --- |
| 1201px 이상 | 사이드바 고정, Analyze 3열, Discover 1:2 |
| 961–1200px | Analyze 2열, Discover 1열 |
| 641–960px | 상단 가로 메뉴바, Analyze 1열 |
| 640px 이하 | 곡 · 플레이리스트 카드 1열 |

## 인터랙션

- 사이드바 메뉴 선택
- **For You** 곡 좋아요 / 좋아요 취소
- Trending 앨범이나 For You 커버를 누르면 재생바에 해당 곡이 올라가요. 재생 / 일시정지, 이전 / 다음 곡 이동

## 참고

- 청취 통계는 모두 화면 기획서에 따른 가상 데이터예요.
- 앨범 커버는 Apple iTunes CDN에서 불러오며, 저장소에는 포함되어 있지 않아요. 커버 이미지의 저작권은 각 권리자에게 있어요.
