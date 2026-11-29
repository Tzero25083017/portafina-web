import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { openRpg } from './navigation';
import { figmaAssets, PortfolioBanner, PortfolioFooter, PortfolioHeader } from './PortfolioChrome';
import './story.css';

type Box = readonly [number, number, number, number];

type DesktopCard = {
  offset: number;
  height: number;
  boxes: readonly [Box, Box, Box];
  tagsBox: Box;
  tagSpacing: number;
  preview: Box;
  detail: Box;
  detailMask?: { box: Box; sample: readonly [number, number] };
  update?: Box;
};

type Quest = {
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  tags?: readonly string[];
  desktop?: DesktopCard;
  preview?: { kind: 'historical-video' } | { kind: 'image'; file: string; box: Box };
  destination?: '#rpg';
  update?: string;
};

const projects: readonly Quest[] = [
  {
    number: '01',
    title: '英単語学習 × リズムRPG',
    subtitle: 'ゲーム感覚で楽しく学べる英単語学習システム',
    description: '音楽のリズムに合わせて英単語を入力し、モンスターと戦う学習ゲームです。\u2028 英語学習に「リズム」と「RPG」の要素を組み合わせ、楽しみながら継続できる学習体験を目指しました。',
    tags: ['Unity', 'C#', 'MySQL', 'UI/UX'],
    preview: { kind: 'historical-video' },
    destination: '#rpg',
    update: '現在は純RPGに変更されています。',
    desktop: {
      offset: 0, height: 532,
      boxes: [[787,68,532,56], [787,149,335,36], [668,216,651,110]],
      tagsBox: [681,362,765,34], tagSpacing: 162,
      preview: [53,44,587,449], detail: [1038,428,287,61],
      update: [680, 434, 330, 48],
    },
  },
  {
    number: '02',
    title: 'クラス出欠管理システム',
    subtitle: '学生の出欠情報を一元管理するWebシステム',
    description: '学生の出席・欠席・遅刻・早退を登録・管理できるシステムです。\u2028 出席率の自動集計や学生情報の管理など、学校業務の効率化を意識して設計しました。',
    tags: ['Java', 'SQL', 'HTML/CSS', 'JavaScript'],
    preview: { kind: 'image', file: 'story-attendance-system.png', box: [-58, -36, 600, 456] },
    desktop: {
      offset: 532, height: 528,
      boxes: [[188,55,532,56], [188,136,335,36], [69,203,651,110]],
      tagsBox: [82,349,765,34], tagSpacing: 162,
      preview: [777,72,542,384], detail: [69,426,287,59],
      detailMask: { box: [53, 407, 319, 88], sample: [382, 939] },
    },
  },
  {
    number: '03',
    title: 'ポートフォリオ制作',
    subtitle: 'デザインからコーディングまで行ったWebサイト',
    description: 'デザインからコーディングまで一貫して制作したポートフォリオサイトです。\u2028 FigmaでUIをデザインをWeb上に実装しました。',
    tags: ['Figma', 'UI/UX'],
    preview: { kind: 'image', file: 'story-portfolio-preview.png', box: [-163, -57, 804, 468] },
    desktop: {
      offset: 1060, height: 512,
      boxes: [[744,43,532,56], [744,127,335,36], [745,193,575,110]],
      tagsBox: [757,337,288,34], tagSpacing: 144,
      preview: [202,71,478,368], detail: [1041,402,278,61],
      detailMask: { box: [1026, 390, 318, 87], sample: [383, 940] },
    },
  },
  {
    number: '04',
    title: '個人開発｜就職活動管理アプリ',
    description: '就職活動の情報を整理するために制作した個人開発のWebアプリです。',
  },
  {
    number: '05',
    title: '職務経験｜デジタルコンテンツ制作・販売',
    description: '中国のIT企業で、デジタルコンテンツの制作・販売に携わりました。また、業務で使用する画像合成ツールの制作にも取り組みました。',
  },
];

function box([left, top, width, height]: Box) {
  const px = (value: number) => `calc(${value} * var(--art-unit))`;
  return { left: px(left), top: px(top), width: px(width), height: px(height) };
}

function HistoricalVideo({ layout }: { layout?: Box }) {
  const video = useRef<HTMLVideoElement>(null);
  const started = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const source = import.meta.env.BASE_URL + 'assets/video/' + encodeURIComponent('5月30日_1.mp4');

  async function togglePlayback() {
    const media = video.current;
    if (!media) return;
    if (media.paused) {
      try {
        if (!started.current) {
          started.current = true;
          if (media.readyState > 0) media.currentTime = 0;
        }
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
    <figure className="story-video" style={layout && box(layout)}>
      <div className="story-video__frame">
        <div className="story-video__opening">
          <video ref={video} src={source} playsInline preload="auto" aria-label="開発初期の映像"
            onLoadedMetadata={({ currentTarget }) => {
              if (!started.current && currentTarget.duration > 5) currentTarget.currentTime = 5;
            }}
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)} onError={() => setFailed(true)} />
          {failed && <p className="story-video-error" role="status">映像を再生できませんでした。</p>}
        </div>
        <button
          className={playing ? 'story-video__control story-video__control--pause' : 'story-video__control'}
          type="button"
          onClick={togglePlayback}
        >{playing ? '一時停止' : '再生'}</button>
      </div>
      <figcaption>開発初期の映像</figcaption>
    </figure>
  );
}

function QuestCard({ project }: { project: Quest }) {
  const { desktop, preview } = project;
  const [firstLine, secondLine] = project.description.split('\u2028');

  return (
    <article
      className={desktop ? 'story-project story-project--figma' : 'story-project story-project--flow'}
      style={desktop && {
        '--quest-height': desktop.height,
        '--quest-offset': desktop.offset,
        '--quest-tag-spacing': desktop.tagSpacing,
      } as CSSProperties}
    >
      <h2 className="story-project__title" style={desktop && box(desktop.boxes[0])}>
        <span className="story-project__number">{project.number} </span>{project.title}
      </h2>
      {project.subtitle && (
        <p className="story-project__subtitle" style={desktop && box(desktop.boxes[1])}>{project.subtitle}</p>
      )}
      {preview?.kind === 'image' && (
        <div className="story-preview" style={desktop && box(desktop.preview)}>
          <img src={figmaAssets + preview.file} style={box(preview.box)} alt={project.title} />
        </div>
      )}
      {preview?.kind === 'historical-video' && <HistoricalVideo layout={desktop?.preview} />}
      <p className="story-project__description" style={desktop && box(desktop.boxes[2])}>
        {firstLine}{secondLine && <><br />{secondLine}</>}
      </p>
      {Boolean(project.tags?.length) && (
        <ul className="story-project__tags" style={desktop && box(desktop.tagsBox)}>
          {project.tags?.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
      )}
      {project.update && (
        <p className="story-project__update" style={desktop?.update && box(desktop.update)}>{project.update}</p>
      )}
      {project.destination ? (
        <a className="story-project__detail" style={desktop && box(desktop.detail)} href={project.destination} onClick={openRpg}>
          <span>詳細を見る</span>
        </a>
      ) : null}
      {desktop?.detailMask && (
        <div
          className="story-project__detail-mask"
          aria-hidden="true"
          style={{
            ...box(desktop.detailMask.box),
            backgroundPosition: desktop.detailMask.sample.map(value => `calc(${-value} * var(--art-unit))`).join(' '),
          }}
        />
      )}
    </article>
  );
}

export function StoryPage() {
  return (
    <div className="character-page story-page">
      <PortfolioHeader current="#story" />
      <PortfolioBanner />
      <main className="story-art" aria-labelledby="story-heading">
        <h1 className="story-heading" id="story-heading">作品の記録</h1>
        <img className="story-art__background" src={figmaAssets + 'story-project-cards-background.png'} alt="" />
        {projects.map(project => <QuestCard key={project.number} project={project} />)}
        <div className="story-closing">
          <p className="story-in-progress">まだまだ制作中…！</p>
        </div>
      </main>
      <PortfolioFooter />
    </div>
  );
}
