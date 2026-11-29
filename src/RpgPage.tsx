import { useState } from 'react';
import { figmaAssets, PortfolioBanner, PortfolioFooter, PortfolioHeader } from './PortfolioChrome';
import { returnToStory } from './navigation';
import './rpg.css';

const panels = [
  {
    "file": "rpg-01-title-and-team",
    "dimensions": [
      1,
      1394,
      775,
      1036,
      576
    ],
    "lines": [
      "英単語の勉強を「冒険」に変える",
      "幻想菓子工房",
      "英語探求RPG Rhythm Words",
      "PRESS START",
      "チーム：幻想菓子工房"
    ]
  },
  {
    "file": "rpg-02-learning-challenges",
    "dimensions": [
      0,
      1394,
      777,
      1032,
      575
    ],
    "lines": [
      "英語学習における最大の敵は「継続」である",
      "ステータス異常1：挫折率の高さ",
      "67.6%の学習者が目標達成前に挫折を経験。",
      "ステータス異常2：継続困難",
      "60.4%が「学習の継続」を最大の課題と回答。",
      "ボスの必殺技：3ヶ月の壁",
      "挫折した人の81.4%が開始から3ヶ月以内に",
      "学習を放棄している。",
      "BOSS：3ヶ月の壁",
      "単なる暗記はつまらない。成長が実感できず、",
      "作業になってしまうのが挫折の原因。"
    ]
  },
  {
    "file": "rpg-03-game-loop",
    "dimensions": [
      2,
      1393,
      773,
      1031,
      572
    ],
    "lines": [
      "リズム×RPGで、学習を「中毒性のある遊び」へ",
      "遭遇 (Encounter)",
      "モンスター出現！",
      "入力 (Type)",
      "T",
      "リズムに合わせて",
      "英単語をタイピング。",
      "攻撃 (Attack)",
      "正確な入力で",
      "敵にダメージ。",
      "成長 (Level Up)",
      "スコアを獲得し、",
      "楽しく反復学習。",
      "操作はシンプルなキーボード入力のみ。フロー状態 (没頭) を",
      "生み出し、無意識に単語を反復させるゲームデザイン。"
    ]
  },
  {
    "file": "rpg-04-prototype",
    "dimensions": [
      4,
      1391,
      775,
      1030,
      574
    ],
    "lines": [
      "プロトタイプ実装状況：プレイ画面の解剖",
      "英単語入力システム：",
      "リアルタイムな正誤判定機能。",
      "MARKET",
      "モンスター出現ロジック：",
      "ステージ進行に応じた敵の生成。",
      "HP管理システム：",
      "プレイヤーと敵の体力ゲージ連動。",
      "スコア＆リズム判定：",
      "BGMに合わせた入力タイミングの評価。"
    ]
  },
  {
    "file": "rpg-05-market-comparison",
    "dimensions": [
      0,
      1395,
      779,
      1030,
      575
    ],
    "lines": [
      "エドテック市場における圧倒的な「継続力」",
      "ターゲット市場：拡大する学習ゲーム・EdTech市場",
      "従来の単語帳・教材 ｜ 一般的な学習アプリ ｜ 本作（リズム×RPG）",
      "没入感 (Immersion) ｜ 低 ｜ 中 ｜ 高（世界観とBGM）",
      "フィードバック (Feedback Speed) ｜ 遅い ｜ 普通 ｜ 即時（打撃音と演出）",
      "中毒性・継続性 (Replayability) ｜ 無し ｜ 報酬バッジのみ ｜ 高い（ゲームとしての純粋な面白さ）",
      "他の学習アプリとの差別化ポイントは、「勉強をゲーム化」する",
      "のではなく、「面白いゲームの武器が英単語」であること。"
    ]
  }
];

export function RpgPage() {
  const [coverUnavailable, setCoverUnavailable] = useState(false);

  return (
    <div className="character-page rpg-page">
      <PortfolioHeader current="#story" />
      <PortfolioBanner />
      <main>
        <p className="rpg-context">以下は、開発初期の『Rhythm Words』の企画資料です。現在はRPGとして開発を進めています。</p>
        {panels.map(({ file, dimensions: [x, width, height, sourceWidth, sourceHeight], lines }, index) => {
          const [heading, ...body] = lines;
          return (
            <section className={index === 0 && coverUnavailable ? 'rpg-panel rpg-panel--text-only' : 'rpg-panel'} key={file}>
              {(index !== 0 || !coverUnavailable) && <img
                src={figmaAssets + file + '.png'}
                alt=""
                width={sourceWidth}
                height={sourceHeight}
                onError={index === 0 ? () => setCoverUnavailable(true) : undefined}
                style={{
                  marginInlineStart: `calc(${x} * var(--art-unit))`,
                  width: `calc(${width} * var(--art-unit))`,
                  height: `calc(${height} * var(--art-unit))`,
                }}
              />}
              <div className="rpg-panel__text">
                {index === 0 ? <h1>{heading}</h1> : <h2>{heading}</h2>}
                {body.map(line => <p key={line}>{line}</p>)}
              </div>
            </section>
          );
        })}
        <div className="rpg-return">
          <a href="#story" onClick={returnToStory}>
            <img src={figmaAssets + 'rpg-back-button.png'} alt="戻る" width="2172" height="724" />
          </a>
        </div>
      </main>
      <PortfolioFooter />
    </div>
  );
}
