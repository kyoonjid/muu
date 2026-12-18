# muu

내 음악 취향을 확인하고, 새로운 음악을 발견하고, 좋아하는 곡을 모아두는 개인 음악 아카이빙 대시보드예요.
Figma의 **UI / Overview** 프레임(2026 AI Study)을 바탕으로 구현했어요.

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
src/
├── App.jsx                # 페이지 레이아웃 + 상태 (메뉴, 좋아요, 재생 중인 곡)
├── data.js                # 화면 기획서 기준 가상 데이터
├── styles/
│   ├── tokens.css         # 색상 · 간격 · 모서리 토큰, 강조 그라데이션
│   └── base.css
└── components/
    ├── Sidebar.jsx        # 로고, 메뉴, 프로필
    ├── TopBar.jsx         # 인사말, 검색
    ├── Card.jsx           # 섹션 + 카드 (벤토 그리드)
    ├── charts.jsx         # My Taste 막대, Weekly 알약 막대, Time Pattern 도넛
    ├── music.jsx          # 앨범 행, 곡 카드, 좋아요 버튼, 플레이리스트 카드, 재생바
    └── icons.jsx
```

| Figma 컴포넌트 | 코드 |
| --- | --- |
| Bar / Column | `ColumnChart` |
| Bar / Pill | `PillChart` |
| Donut + Legend Item | `DonutChart` |
| Album Row (Featured) | `AlbumRow` |
| Song Card · Like Button | `SongCard` · `LikeButton` |
| Playlist Card · Cover Art | `PlaylistCard` (`.cover-art--1..3`) |

## 인터랙션

- 사이드바 메뉴 선택
- **For You** 곡 좋아요 / 좋아요 취소
- Trending 앨범이나 For You 커버를 누르면 재생바에 해당 곡이 올라가요. 재생 / 일시정지, 이전 / 다음 곡 이동

## 참고

- 청취 통계는 모두 화면 기획서에 따른 가상 데이터예요.
- 앨범 커버는 Apple iTunes CDN에서 불러오며, 저장소에는 포함되어 있지 않아요. 커버 이미지의 저작권은 각 권리자에게 있어요.
