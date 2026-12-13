import { useState } from "react";

type Section = "home" | "messages" | "voice" | "discover";

const navigation: { id: Section; label: string; glyph: string }[] = [
  { id: "home", label: "Overview", glyph: "⌂" },
  { id: "messages", label: "Messages", glyph: "▤" },
  { id: "voice", label: "Voice rooms", glyph: "◖" },
  { id: "discover", label: "Discover", glyph: "◎" },
];

function App() {
  const [section, setSection] = useState<Section>("home");

  return (
    <main className="app-shell">
      <aside className="rail">
        <div className="brand-mark" aria-label="VEXRUST">V<span>R</span></div>
        <div className="rail-divider" />
        <button className="community active" aria-label="Home">V</button>
        <button className="community add" aria-label="Add community">+</button>
        <div className="rail-bottom"><span className="status-dot" /></div>
      </aside>

      <aside className="sidebar">
        <div className="wordmark">VEXRUST<span> / BETA</span></div>
        <div className="workspace-label">YOUR SPACE</div>
        <nav className="navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              key={item.id}
              className={section === item.id ? "nav-item selected" : "nav-item"}
              onClick={() => setSection(item.id)}
            >
              <span className="nav-glyph">{item.glyph}</span>
              {item.label}
              {item.id === "messages" && <span className="nav-count">0</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="avatar">MK</div>
          <div className="profile-copy"><strong>Local profile</strong><span>Not connected</span></div>
          <span className="profile-menu">···</span>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumb">VEXRUST <span>/</span> {section.toUpperCase()}</div>
          <div className="topbar-right"><span className="connection-dot" /> LOCAL PREVIEW</div>
        </header>

        {section === "home" ? (
          <div className="content">
            <div className="eyebrow"><span /> YOUR NEXT SESSION STARTS HERE</div>
            <h1>Make room<br />for <em>your people.</em></h1>
            <p className="intro">A home for your squad, your conversations, and every session in between.</p>

            <div className="action-row">
              <button className="primary-action" onClick={() => setSection("discover")}>Explore communities <span>↗</span></button>
              <button className="secondary-action" onClick={() => setSection("messages")}>Open messages</button>
            </div>

            <div className="section-rule"><span>YOUR VEXRUST</span><span>01 — 03</span></div>
            <div className="feature-grid">
              <article className="feature-card">
                <div className="feature-index">01 / SOCIAL</div>
                <div className="feature-icon">⌁</div>
                <h2>Find your circle.</h2>
                <p>Communities and conversations built around the games you play.</p>
                <span className="coming-soon">IN DEVELOPMENT</span>
              </article>
              <article className="feature-card">
                <div className="feature-index">02 / REALTIME</div>
                <div className="feature-icon">◖</div>
                <h2>Stay in the moment.</h2>
                <p>Voice spaces designed to keep your party connected.</p>
                <span className="coming-soon">IN DEVELOPMENT</span>
              </article>
              <article className="feature-card">
                <div className="feature-index">03 / CREATOR</div>
                <div className="feature-icon">⌘</div>
                <h2>Built for your setup.</h2>
                <p>A future home for stream status and creator workflows.</p>
                <span className="coming-soon">PLANNED</span>
              </article>
            </div>
            <footer className="content-footer"><span>VEXRUST / EARLY DEVELOPMENT</span><span>BUILT FOR THE SQUAD.</span></footer>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-mark">V<span>R</span></div>
            <div className="eyebrow"><span /> MODULE PREVIEW</div>
            <h1>{navigation.find((item) => item.id === section)?.label}</h1>
            <p>This module is mapped into the interface. Its service and data layer have not been implemented yet.</p>
            <button className="secondary-action" onClick={() => setSection("home")}>Back to overview</button>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
