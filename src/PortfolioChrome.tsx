import { navigation } from './navigation';

export const figmaAssets = import.meta.env.BASE_URL + 'assets/figma/';

export function PortfolioHeader({ current }: { current: (typeof navigation)[number]['href'] }) {
  return (
    <header className="character-header">
      <div className="character-header__inner">
        <a className="character-brand" href="#top" aria-label="Portafina ホーム">Portafina</a>
        <nav className="character-nav" aria-label="メインメニュー">
          {navigation.map(({ headerLabel, href, frame }) => (
            <a key={frame} href={href} aria-current={href === current ? 'page' : undefined}>{headerLabel}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function PortfolioBanner() {
  return (
    <div className="character-banner" aria-hidden="true">
      <img src={figmaAssets + 'shared-town-banner.png'} alt="" />
    </div>
  );
}

export function PortfolioFooter() {
  return (
    <footer className="character-footer">
      <div>Portafina</div>
      <small>©2025 Tz</small>
    </footer>
  );
}
