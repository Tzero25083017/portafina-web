import type { CSSProperties } from 'react';
import { figmaAssets as assets, PortfolioBanner, PortfolioFooter, PortfolioHeader } from './PortfolioChrome';
import './character.css';

const unit = (value: number) => `calc(${value} * var(--art-unit))`;

const profile = [
  '名前：　トウ セイ',
  '志望職種：     プログラマー',
  '学校：     東京ビジネスアカデミ',
  '所属：      ITビジネス 2年 ',
];
const biography = 'プログラミングの技術とデザイン経験を活かし、使いやすいサービスを形にできるエンジニアを目指しています。';

type Box = readonly [x: number, y: number, width: number, height: number];
type Icon = { file: string; label: string; frame: Box; image: Box; crop?: boolean };

const skills: (Icon & { proficiency: string })[] = [
  { file: 'skill-java', label: 'JAVA', frame: [96, 868, 118, 120], image: [0, -12, 118, 132], proficiency: '習熟度　◆ ◆ ◆ ◇ ◇' },
  { file: 'skill-python', label: 'PYTHON', frame: [528, 868, 118, 120], image: [0.44, -22.94, 118, 142.53], crop: true, proficiency: '習熟度　◆ ◆ ◆ ◆ ◇' },
  { file: 'skill-web-design', label: 'WEB DESIGN', frame: [960, 868, 118, 120], image: [-4, -6, 125, 126], proficiency: '習熟度　◆ ◆ ◆◆ ◆' },
  { file: 'skill-php', label: 'PHP', frame: [96, 1074, 118, 120], image: [-11, -14, 139, 134], proficiency: '習熟度　◆ ◆ ◆ ◇ ◇' },
  { file: 'skill-sql', label: 'SQL', frame: [528, 1074, 118, 120], image: [-6, -18, 130, 138], proficiency: '習熟度　◆ ◆ ◆ ◆ ◇' },
  { file: 'skill-javascript', label: 'JAVASCRIPT', frame: [960, 1074, 118, 120], image: [-5, -23, 123, 143], proficiency: '習熟度　◆ ◆ ◆◇◇' },
];

const tools: Icon[] = [
  { file: 'tool-microsoft-office', label: 'Microsoft Office', frame: [267, 1379, 117, 118], image: [0, -6, 117, 130] },
  { file: 'tool-figma', label: 'Figma', frame: [450, 1379, 117, 118], image: [0, -5, 117, 128] },
  { file: 'tool-photoshop', label: 'Photoshop', frame: [633, 1379, 117, 118], image: [4, -3, 110, 123] },
  { file: 'tool-premiere-pro', label: 'Premiere Pro', frame: [816, 1379, 117, 118], image: [3, -4, 111, 122] },
  { file: 'tool-unity', label: 'Unity', frame: [999, 1377, 117, 118], image: [0, 0, 111, 121] },
];

function box([x, y, width, height]: Box): CSSProperties {
  return { left: unit(x), top: unit(y), width: unit(width), height: unit(height) };
}

function CroppedIcon({ file, label, frame, image, crop }: Icon) {
  return (
    <div className="character-icon" style={box(frame)}>
      <img src={assets + file + '.png'} alt={label} style={{ ...box(image), objectFit: crop ? 'fill' : 'cover' }} />
    </div>
  );
}

export function CharacterPage() {
  return (
    <div className="character-page">
      <PortfolioHeader current="#top2" />
      <PortfolioBanner />

      <main className="character-art">
        <img className="character-art__background" src={assets + 'top2-profile-background.png'} alt="" />
        <section className="character-profile">
          <h1 className="character-section-title">CHARACTER PROFILE</h1>
          <CroppedIcon file="top2-character-portrait" label="キャラクターのイラスト" frame={[125, 136, 345, 374]} image={[-3.46, 0.14, 354.25, 354.25]} crop />
          <div className="character-profile__facts">
            {profile.map(fact => <p key={fact}>{fact}</p>)}
          </div>
          <p className="character-profile__bio">{biography}</p>
        </section>

        <section className="character-skills">
          <h2 className="character-section-title">SKILL</h2>
          <ul>
            {skills.map(skill => (
              <li key={skill.file}>
                <CroppedIcon {...skill} />
                <p className="character-skills__rating" style={box([skill.frame[0] + 124, skill.frame[1] + 1, 215, 119])}>
                  {skill.proficiency}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="character-tools">
          <h2 className="character-section-title">EQUIPMENT / TOOL</h2>
          <ul>
            {tools.map(tool => <li key={tool.file}><CroppedIcon {...tool} /></li>)}
          </ul>
        </section>

        <section className="character-works">
          <h2 className="character-section-title">WORKS</h2>
          <button type="button" disabled className="character-works__status">準備中</button>
        </section>
      </main>

      <PortfolioFooter />
    </div>
  );
}
