import { figmaAssets, PortfolioBanner, PortfolioFooter, PortfolioHeader } from './PortfolioChrome';
import './support.css';

const members = [
  ['Webデザインの先生', 'DESIGN'],
  ['ChatGPT', 'AI'],
  ['Claude', 'CODE'],
  ['Gemini', 'RESEARCH'],
  ['Sora', 'VIDEO'],
] as const;

export function SupportPage() {
  return (
    <div className="character-page support-page">
      <PortfolioHeader current="#sup" />
      <PortfolioBanner />
      <main className="support-main">
        <img className="support-art" src={figmaAssets + 'sup-support-members.png'} alt="" />
        <div className="support-copy">
          <h1>技術サポート</h1>
          <h2 lang="en">SUPPORT MEMBERS</h2>
          <p>この冒険を支えてくれた仲間たち</p>
          <ul>
            {members.map(([name, role]) => <li key={name}>{name} <span lang="en">{role}</span></li>)}
          </ul>
          <p lang="en">THANK YOU!</p>
          <p>これからも<br />もっと面白いものを<br />つくっていきます！</p>
          <p className="support-book-titles" lang="en">DESIGN · CODE · AI · GAME · FUTURE</p>
        </div>
      </main>
      <PortfolioFooter />
    </div>
  );
}
