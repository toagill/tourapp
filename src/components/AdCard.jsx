export default function AdCard({ ad }) {
  return (
    <a className="ad-card" href={ad.url} target="_blank" rel="noopener noreferrer sponsored"
       style={{ "--ad-color": ad.color }}>
      <div className="ad-logo">{ad.logo}</div>
      <div className="ad-body">
        <div className="ad-top">
          <span className="ad-partner">{ad.partner}</span>
          <span className="ad-badge">{ad.badge}</span>
        </div>
        <div className="ad-headline">{ad.headline}</div>
        <div className="ad-sub">{ad.sub}</div>
        <div className="ad-commission">↗ {ad.commission}</div>
      </div>
      <div className="ad-cta">{ad.cta}</div>
    </a>
  );
}
