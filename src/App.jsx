import { useState, useMemo } from "react";
import { CITY_CONFIG as city } from "./config/cityConfig.js";
import AdCard from "./components/AdCard.jsx";

const TABS = [
  { id: "transport", label: "Transport", icon: "🚇" },
  { id: "explore", label: "Explore", icon: "🏛️" },
  { id: "deals", label: "Deals", icon: "💰" },
];

function Stars({ rating }) {
  return (
    <span className="stars" aria-label={`${rating} out of 5`}>
      <span className="star-fill">★</span> {rating.toFixed(1)}
    </span>
  );
}

function TransportTab() {
  const [q, setQ] = useState("");
  const lines = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return city.transport;
    return city.transport.filter(
      (l) =>
        l.name.toLowerCase().includes(t) ||
        l.line.toLowerCase().includes(t) ||
        l.type.toLowerCase().includes(t) ||
        l.note.toLowerCase().includes(t)
    );
  }, [q]);

  return (
    <div className="tab-content">
      <input
        className="search"
        placeholder="Search lines, stops or modes…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <div className="list">
        {lines.map((l) => (
          <div className="line-card" key={l.id}>
            <div className="line-badge" style={{ background: l.color }}>
              <span className="line-icon">{l.icon}</span>
              <span className="line-code">{l.line}</span>
            </div>
            <div className="line-body">
              <div className="line-name">{l.name}</div>
              <div className="line-note">{l.note}</div>
              <div className="line-meta">
                <span>⏱ {l.freq}</span>
                <span>🕒 {l.hours}</span>
              </div>
            </div>
          </div>
        ))}
        {lines.length === 0 && <p className="empty">No lines match “{q}”.</p>}
      </div>
    </div>
  );
}

function ExploreTab() {
  const [cat, setCat] = useState("All");
  const cats = ["All", ...new Set(city.attractions.map((a) => a.category))];
  const items = cat === "All" ? city.attractions : city.attractions.filter((a) => a.category === cat);

  return (
    <div className="tab-content">
      <div className="chips">
        {cats.map((c) => (
          <button key={c} className={"chip" + (c === cat ? " chip-on" : "")} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid">
        {items.map((a) => (
          <div className="attraction" key={a.id}>
            <div className="attraction-head">
              <span className="attraction-icon">{a.icon}</span>
              <span className="attraction-price">{a.price}</span>
            </div>
            <div className="attraction-name">{a.name}</div>
            <div className="attraction-area">📍 {a.area}</div>
            <div className="attraction-desc">{a.description}</div>
            <div className="attraction-foot">
              <Stars rating={a.rating} />
              <span className="reviews">{a.reviews.toLocaleString()} reviews</span>
            </div>
            {a.ticketUrl ? (
              <a className="ticket-btn" href={a.ticketUrl} target="_blank" rel="noopener noreferrer sponsored">
                Get Tickets ↗
              </a>
            ) : (
              <div className="ticket-btn ticket-free">Free entry</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function DealsTab() {
  return (
    <div className="tab-content">
      <p className="section-intro">
        Curated partner offers. Every booking made through these links earns commission.
      </p>
      <div className="list">
        {city.ads.hotels.map((ad) => (
          <AdCard key={ad.id} ad={ad} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("transport");
  const t = city.theme;
  const styleVars = {
    "--ink": t.ink, "--deep": t.deep, "--accent": t.accent,
    "--accent-soft": t.accentSoft, "--gold": t.gold,
    "--surface": t.surface, "--surface-alt": t.surfaceAlt, "--teal": t.teal,
  };

  return (
    <div className="app" style={styleVars}>
      <div className="phone">
        <header className="hero">
          <div className="hero-bg" />
          <div className="hero-inner">
            <div className="brand">
              <span className="brand-mark">◈</span> WanderPass
            </div>
            <h1 className="hero-city">{city.name}</h1>
            <p className="hero-tagline">{city.tagline} · {city.country}</p>

            <a className="banner" href={city.ads.banner.url} target="_blank" rel="noopener noreferrer sponsored">
              <div>
                <div className="banner-headline">{city.ads.banner.headline}</div>
                <div className="banner-sub">{city.ads.banner.sub}</div>
              </div>
              <span className="banner-cta">{city.ads.banner.cta} →</span>
            </a>
          </div>
        </header>

        <main className="main">
          {tab === "transport" && <TransportTab />}
          {tab === "explore" && <ExploreTab />}
          {tab === "deals" && <DealsTab />}
        </main>

        <nav className="tabbar">
          {TABS.map((x) => (
            <button
              key={x.id}
              className={"tab-btn" + (x.id === tab ? " tab-on" : "")}
              onClick={() => setTab(x.id)}
            >
              <span className="tab-icon">{x.icon}</span>
              <span className="tab-label">{x.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
