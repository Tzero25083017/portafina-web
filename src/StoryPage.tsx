import { useRef, useState } from 'react';
import { openRpg } from './navigation';
import { figmaAssets, PortfolioBanner, PortfolioFooter, PortfolioHeader } from './PortfolioChrome';
import './story.css';

type Box = readonly [number, number, number, number];

const projects = [
  {
    number: '01',
    title: '英単語学習 × リズムRPG',
    subtitle: 'ゲーム感覚で楽しく学べる英単語学習システム',
    description: '音楽のリズムに合わせて英単語を入力し、モンスターと戦う学習ゲームです。\u2028 英語学習に「リズム」と「RPG」の要素を組み合わせ、楽しみながら継続できる学習体験を目指しました。',
    tags: ['Unity', 'C#', 'MySQL', 'UI/UX'],
    boxes: [[787, 68, 532, 56], [787, 149, 335, 36], [668, 216, 651, 110]],
    tagsBox: [681, 362, 765, 34],
    preview: [86, 70, 523, 387],
    detail: [1038, 428, 287, 61],
  },
  {
    number: '02',
    title: 'クラス出欠管理システム',
    subtitle: '学生の出欠情報を一元管理するWebシステム',
    description: '学生の出席・欠席・遅刻・早退を登録・管理できるシステムです。\u2028 出席率の自動集計や学生情報の管理など、学校業務の効率化を意識して設計しました。',
    tags: ['Java', 'SQL', 'HTML/CSS', 'JavaScript'],
    boxes: [[188, 587, 532, 56], [188, 668, 335, 36], [69, 735, 651, 110]],
    tagsBox: [82, 881, 765, 34],
    preview: [777, 604, 542, 384],
    detail: [69, 958, 287, 59],
    image: { file: 'story-attendance-system.png', box: [-58, -36, 600, 456] },
  },
  {
    number: '03',
    title: 'ポートフォリオ制作',
    subtitle: 'デザインからコーディングまで行ったWebサイト',
    description: 'デザインからコーディングまで一貫して制作したポートフォリオサイトです。\u2028 FigmaでUIをデザインをWeb上に実装しました。',
    tags: ['Figma', 'UI/UX'],
    boxes: [[744, 1103, 532, 56], [744, 1187, 335, 36], [745, 1253, 575, 110]],
    tagsBox: [757, 1397, 288, 34],
    preview: [202, 1131, 478, 368],
    detail: [1041, 1462, 278, 61],
    image: { file: 'story-portfolio-preview.png', box: [-163, -57, 804, 468] },
  },
] as const;

function box([left, top, width, height]: Box) {
  const px = (value: number) => `calc(${value} * var(--art-unit))`;
  return { left: px(left), top: px(top), width: px(width), height: px(height) };
}

function HistoricalVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const source = import.meta.env.BASE_URL + 'assets/video/' + encodeURIComponent('5月30日_1.mp4');

  async function togglePlayback() {
    const media = video.current;
    if (!media) return;
    if (media.paused) {
      try {
        await media.play();
        setFailed(false);
      } catch {
        setFailed(true);
      }
    } else {
      media.pause();
    }
  }

  return (
    <>
      <video ref={video} style={box([-92, 7, 719, 388])} src={source} playsInline preload="metadata"
        aria-label="開発初期の映像" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)} onError={() => setFailed(true)} />
      <div className="story-video-bar">
        <span>開発初期の映像</span>
        <button type="button" onClick={togglePlayback}>{playing ? '一時停止' : '再生'}</button>
      </div>
      {failed && <p className="story-video-error" role="status">映像を再生できませんでした。</p>}
    </>
  );
}

export function StoryPage() {
  return (
    <div className="character-page story-page">
      <PortfolioHeader current="#story" />
      <PortfolioBanner />
      <main className="story-art" aria-label="作品の記録">
        <h1 className="story-heading">作品の記録</h1>
        <img className="story-art__background" src={figmaAssets + 'story-project-cards-background.png'} alt="" />
        {projects.map(project => {
          const [firstLine, secondLine] = project.description.split('\u2028');
          return (
          <article className="story-project" key={project.number}>
            <h2 className="story-project__title" style={box(project.boxes[0])}>
              <span className="story-project__number">{project.number} </span>{project.title}
            </h2>
            <p className="story-project__subtitle" style={box(project.boxes[1])}>{project.subtitle}</p>
            <div className="story-preview" style={box(project.preview)}>
              {'image' in project
                ? <img src={figmaAssets + project.image.file} style={box(project.image.box)} alt={project.title} />
                : <HistoricalVideo />}
            </div>
            <p className="story-project__description" style={box(project.boxes[2])}>{firstLine}<br />{secondLine}</p>
            <ul className="story-project__tags" style={box(project.tagsBox)}>
              {project.tags.map(tag => <li key={tag}>{tag}</li>)}
            </ul>
            {project.number === '01' && <p className="story-project__update">現在は純RPGに変更されています。</p>}
            {project.number === '01' ? (
              <a className="story-project__detail" style={box(project.detail)} href="#rpg" onClick={openRpg}>
                <span>詳細を見る</span>
              </a>
            ) : (
              <button className="story-project__detail" style={box(project.detail)} type="button" disabled>
                <span>詳細を見る</span><small>準備中</small>
              </button>
            )}
          </article>
          );
        })}
        <p className="story-in-progress">まだまだ制作中…！</p>
      </main>
      <PortfolioFooter />
    </div>
  );
}
