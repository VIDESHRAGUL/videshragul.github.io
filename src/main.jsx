import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const images = {
  hero: new URL('../3.png', import.meta.url).href,
  portrait: new URL('../8.png', import.meta.url).href,
  frey: new URL('../profile-focus.jpg', import.meta.url).href,
  brandArt: new URL('../brand-art.jpg', import.meta.url).href
};

const youtube = 'https://www.youtube.com/@FreyXFray';
const x = 'https://x.com/FreyxFray';
const instagram = 'https://www.instagram.com/fr3yviw0r1d/';

const stats = [
  ['Attack', 'How it works'],
  ['Defend', 'How to stop it'],
  ['AD', 'Active Directory security'],
  ['AI', 'AI security']
];

const topics = [
  'Active Directory attacks',
  'Windows login and session theft',
  'AI security and AI-driven attacks',
  'Real-world breaches',
  'Red team tools',
  'Detection and hardening'
];

// Newest first. Add a video here after it goes public.
const videos = [
  ['IPfyoKeGBxk', 'AI Security', 'How Attackers Steal an AI Model (and How to Stop Them)'],
  ['fhL8K2vrOcg', 'Windows', 'How Attackers Steal a Windows Login Without the Password'],
  ['P8RjFLw8HUE', 'Privacy', "Claude Desktop's Hidden Device Check, Explained"],
  ['fb0HEGNYiS8', 'Breach Breakdown', 'How 6 Indian Banks Got Hacked in 12 Days'],
  ['Erv4-UYG5sU', 'Red Team Tools', 'Penelope: the netcat upgrade red teamers love (and how to catch it)'],
  ['1AZFlgnEWtw', 'AI + Active Directory', 'AI Just Hacked a Windows Domain in Plain English']
];

const brandCards = [
  {
    label: 'YouTube',
    title: '@FreyXFray',
    body: 'The home base. Full animated explainers that break down one attack at a time, in plain English.',
    link: youtube,
    cta: 'Watch the channel'
  },
  {
    label: 'X / Twitter',
    title: '@FreyxFray',
    body: 'Red team and Active Directory security: visual attack flows, short threads, and quick detection tips.',
    link: x,
    cta: 'Follow on X'
  },
  {
    label: 'Instagram',
    title: '@fr3yviw0r1d',
    body: 'Short vertical videos and carousels made from the main explainers.',
    link: instagram,
    cta: 'See the reels'
  },
  {
    label: 'YouTube Shorts',
    title: '60-second version',
    body: 'Short on time? Get the key idea behind an attack, and the fix, in under a minute.',
    link: `${youtube}/shorts`,
    cta: 'Watch the shorts'
  }
];

const sections = [
  ['about', 'About'],
  ['videos', 'Videos'],
  ['follow', 'Follow']
];

// New tab for anything that leaves the site.
const external = { target: '_blank', rel: 'noreferrer' };

function Nav() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    document.querySelectorAll('section[id]').forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="navbar">
      <div className="nav-inner">
        <a className="logo" href="#home">Frey <span>× Fray</span></a>
        <nav className="nav-links" aria-label="Main">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
          ))}
        </nav>
        <a className="btn primary" href={`${youtube}?sub_confirmation=1`} {...external}>Subscribe</a>
      </div>
    </header>
  );
}

function Hero() {
  const figure = useRef(null);

  const move = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const dx = ((event.clientX - box.left) / box.width - 0.5) * 16;
    const dy = ((event.clientY - box.top) / box.height - 0.5) * 10;
    figure.current.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  return (
    <div className="hero panel" onMouseMove={move} onMouseLeave={() => { figure.current.style.transform = ''; }}>
      <div className="hero-shape" />
      <img className="hero-back" src={images.hero} alt="" />
      <img ref={figure} className="hero-figure" src={images.portrait} alt="Fisheye Placebo artwork by yuumei" />
      <div className="hero-copy">
        <div className="eyebrow">Cybersecurity, animated</div>
        <h1>Frey <span>× Fray</span></h1>
        <p>See how real cyber attacks work, and learn how to defend against them. Animated, and explained simply.</p>
        <div className="actions">
          <a className="btn primary" href={youtube} {...external}>Watch on YouTube</a>
          <a className="btn" href={x} {...external}>Follow on X</a>
        </div>
      </div>
    </div>
  );
}

function Cursor() {
  useEffect(() => {
    // Fine-pointer devices only; touch screens keep the native cursor.
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0, frame = 0;

    const move = (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = `${mx}px`; dot.style.top = `${my}px`;
    };
    const animate = () => {
      rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
      ring.style.left = `${rx}px`; ring.style.top = `${ry}px`;
      frame = requestAnimationFrame(animate);
    };
    const over = (e) => document.body.classList.toggle(
      'cursor-active', !!(e.target.closest && e.target.closest('a, button, .panel'))
    );

    document.body.classList.add('has-cursor');
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    animate();
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.body.classList.remove('has-cursor', 'cursor-active');
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
    </>
  );
}

function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <section id="home" className="hero-section" data-accent="gold">
          <div className="wrap">
            <Hero />
            <div className="metrics">
              {stats.map(([value, label]) => (
                <div className="metric panel" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" data-accent="ice">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">About</div>
              <h2>Learn the attack. Learn the defence.</h2>
              <p>Frey × Fray turns complex cyber attacks into clear animated stories. No heavy jargon, and you don't need to be an expert to follow along.</p>
            </div>
            <div className="about-grid">
              <div className="panel about-art">
                <img className="art-fill" src={images.frey} alt="Fisheye Placebo artwork by yuumei" />
                <div className="art-copy">
                  <h3>Created by Frey</h3>
                  <p>Certified Ethical Hacker (CEH) and Certified Red Team Professional (CRTP)</p>
                </div>
              </div>
              <div className="panel">
                <div className="panel-title">How we teach</div>
                <div className="panel-body">
                  <p>First we show what the attacker does, step by step, in a safe lab.</p>
                  <p>Then we switch sides: how to spot it, and how to shut it down.</p>
                  <p>Every video covers both halves, because knowing the attack is only useful if you can stop it.</p>
                </div>
              </div>
              <div className="panel">
                <div className="panel-title">Topics</div>
                <ul className="topics">
                  {topics.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="videos" data-accent="coral">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">Videos</div>
              <h2>Latest videos</h2>
            </div>
            <div className="video-grid">
              {videos.map(([id, topic, title]) => (
                <a className="video panel" key={id} href={`https://youtu.be/${id}`} {...external}>
                  <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" width="480" height="270" />
                  <div>
                    <span>{topic}</span>
                    <h3>{title}</h3>
                  </div>
                </a>
              ))}
            </div>
            <a className="btn" href={`${youtube}/videos`} {...external}>See all videos</a>
          </div>
        </section>

        <section id="follow" data-accent="violet">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">Follow</div>
              <h2>Find Frey × Fray</h2>
              <p>Have a topic you want explained? Send us a message on X or Instagram.</p>
            </div>
            <div className="follow-grid">
              <div className="panel follow-art">
                <img className="art-fill" src={images.brandArt} alt="Fisheye Placebo artwork by yuumei" loading="lazy" />
              </div>
              <div className="tiles">
                {brandCards.map((item) => (
                  <a className="tile panel" key={item.label} href={item.link} {...external}>
                    <div className="panel-title">{item.label}</div>
                    <div className="panel-body">
                      <strong>{item.title}</strong>
                      <p>{item.body}</p>
                      <em>{item.cta}</em>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div>
            <div className="logo">Frey <span>× Fray</span></div>
            <p>
              Artwork from <em>Fisheye Placebo</em> by{' '}
              <a href="https://www.deviantart.com/yuumei" {...external}>yuumei</a>. All rights belong to the artist. Thank you for the incredible art. This site is not affiliated with or endorsed by yuumei.
            </p>
          </div>
          <div className="footer-links">
            <a href={youtube} {...external}>YouTube</a>
            <a href={x} {...external}>X</a>
            <a href={instagram} {...external}>Instagram</a>
          </div>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
