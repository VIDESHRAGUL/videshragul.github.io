import { createRoot } from 'react-dom/client';
import './styles.css';
import { Cursor } from './cursor';

const repo = 'https://github.com/VIDESHRAGUL/fray';
const youtube = 'https://www.youtube.com/@FreyXFray';
const x = 'https://x.com/FreyxFray';
const instagram = 'https://www.instagram.com/fr3yviw0r1d/';
const external = { target: '_blank', rel: 'noreferrer' };

// A sample of what Fray does — deliberately high-level. The detailed docs stay private.
const features = [
  ['Recon → report', 'Runs the whole engagement end to end — enumeration, testing, and a written-up finding — with no manual steering between steps.'],
  ['50+ specialist agents', 'Per-surface experts: web, SSO/IdP, cloud, APIs, and more. Each one knows the tradecraft for its corner.'],
  ['One MCP tool server', 'Wraps nmap, nuclei, ffuf, httpx, subfinder, sqlmap and friends behind a single interface the agents call.'],
  ['Multi-model routing', 'Routes each task to a fitting model and keeps an eye on budget, instead of burning one big model on everything.'],
  ['Scope-aware by design', 'Built around target-scope checks, so it works the list you give it — not whatever it stumbles onto.'],
  ['Submission-ready output', 'Structured findings and evidence, shaped into reports you can actually hand to a programme.']
];

function FrayPage() {
  return (
    <>
      <Cursor />
      <header className="navbar">
        <div className="nav-inner">
          <a className="logo" href="/">Frey <span>× Fray</span></a>
          <nav className="nav-links" aria-label="Main">
            <a href="/#about">About</a>
            <a href="/#videos">Videos</a>
            <a href="/#follow">Follow</a>
            <a href="/fray/" aria-current="true">Fray</a>
          </nav>
          <a className="btn primary" href={repo} {...external}>View on GitHub</a>
        </div>
      </header>

      <main>
        <section id="top" data-accent="gold">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">Open source · MIT · v1.0</div>
              <h2>Meet <span>Fray</span></h2>
              <p>
                An autonomous bug bounty platform. Multi-model, multi-agent — it runs
                recon through reporting on its own, so you point it at scope and read
                the findings, not babysit the tools.
              </p>
            </div>
            <div className="actions">
              <a className="btn primary" href={repo} {...external}>View on GitHub</a>
              <a className="btn" href={`${repo}/releases/tag/v1.0`} {...external}>Release v1.0</a>
            </div>
            <p className="fine">For authorized security testing only — test what you have permission to test.</p>
          </div>
        </section>

        <section data-accent="ice">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">What it does</div>
              <h2>A quick look</h2>
              <p>A sample of the moving parts. The full internal docs stay private.</p>
            </div>
            <div className="video-grid">
              {features.map(([title, body]) => (
                <div className="panel" key={title}>
                  <div className="panel-title">{title}</div>
                  <div className="panel-body"><p>{body}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-accent="coral">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">Get started</div>
              <h2>Clone and run</h2>
              <p>It's MIT-licensed — grab it, read it, make it yours.</p>
            </div>
            <div className="panel code">
              <code>git clone https://github.com/VIDESHRAGUL/fray.git</code>
            </div>
            <p className="fine">
              Copy <code>conf/secrets.env.example</code> → <code>conf/secrets.env</code> and drop in your own
              provider keys. Nothing real is committed — the example file is placeholders only.
            </p>
            <div className="actions">
              <a className="btn primary" href={repo} {...external}>Open the repo</a>
              <a className="btn" href={`${repo}#readme`} {...external}>Read the README</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div>
            <div className="logo">Frey <span>× Fray</span></div>
            <p>
              Fray is built by Frey × Fray. Artwork elsewhere on this site from{' '}
              <em>Fisheye Placebo</em> by <a href="https://www.deviantart.com/yuumei" {...external}>yuumei</a>.
            </p>
          </div>
          <div className="footer-links">
            <a href="/">Home</a>
            <a href={youtube} {...external}>YouTube</a>
            <a href={x} {...external}>X</a>
            <a href={instagram} {...external}>Instagram</a>
          </div>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<FrayPage />);
