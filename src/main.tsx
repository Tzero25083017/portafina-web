import { useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/piedra/latin-400.css';
import '@fontsource/pixelify-sans/latin-600.css';
import '@fontsource/noto-sans-jp/700.css';
import './styles.css';
import { CharacterPage } from './CharacterPage';
import { StoryPage } from './StoryPage';
import { SupportPage } from './SupportPage';
import { RpgPage } from './RpgPage';
import { navigation, usePage } from './navigation';

const backgroundVideo =
  import.meta.env.BASE_URL + 'assets/video/' + encodeURIComponent('序列 01_2.mp4');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Home() {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <main className="entrance">
      <video
        aria-hidden="true"
        className="entrance__background"
        src={backgroundVideo}
        autoPlay={!reduceMotion}
        loop
        muted
        playsInline
        preload="auto"
        onError={() => setVideoFailed(true)}
      />
      <h1 className="entrance__title">Porta fina</h1>
      <nav aria-label="メインメニュー" className="entrance__menu">
        {navigation.map(({ label, english, frame, href }) => (
          <a key={frame} href={href} className="entrance__button">
            {label} <span lang="en">/ {english}</span>
          </a>
        ))}
      </nav>
      {videoFailed && (
        <p className="entrance__video-status" role="status">
          背景動画を再生できませんでした。
        </p>
      )}
    </main>
  );
}

function App() {
  const page = usePage();

  useLayoutEffect(() => {
    const headings = {
      top: 'Portafina',
      top2: 'キャラクター | Portafina',
      story: 'ストーリー | Portafina',
      sup: '技術サポート | Portafina',
      rpg: 'Rhythm Words | Portafina',
    };
    document.title = headings[page];
    window.scrollTo(0, page === 'story' ? window.history.state?.storyScroll ?? 0 : 0);
  }, [page]);

  if (page === 'top2') return <CharacterPage />;
  if (page === 'story') return <StoryPage />;
  if (page === 'sup') return <SupportPage />;
  if (page === 'rpg') return <RpgPage />;
  return <Home />;
}

createRoot(document.getElementById('root')!).render(<App />);
