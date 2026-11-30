'use client';
// Disciple mission briefing (disciple.vip, the rocket launchpad built by Strategy Coin): countdown hero, two video feeds, flight plan (the flywheel), IGNITE out to Disciple.
import { useEffect, useState } from 'react'; import { Mark } from '../mark';

// ---- Video src can be a YouTube / Vimeo link or a direct .mp4 (e.g. /disciple/hype.mp4 in public/). Empty = "signal incoming". ----
const DISCIPLE_URL = 'https://disciple.vip/';
const FLYWHEEL_URL = 'https://disciple.vip/strategy'; // "What's The Strategy" page (disciple PR #816)
const FEEDS = [
  { id: '01', name: 'Product walkthrough', cam: 'FEED 01 · COCKPIT CAM', src: '', poster: '' },
  { id: '02', name: 'Launch footage', cam: 'FEED 02 · PAD CAM', src: '', poster: '' }
];
// Flight plan = the flywheel, one rocket stage per step. Mirrors disciple.vip/strategy (web/content/strategy.ts):
// no buyback/burn/guarantee language, "Team" never "owner".
const STAGES = [
  ['Launch', 'New rockets on Disciple launch paired with $STRATEGY by default.'],
  ['Boost', 'Every BOOST routes USDG → MSTR → $STRATEGY → the rocket. $STRATEGY gets bought on the way in.'],
  ['Max-Q', 'Buying $STRATEGY adds MSTR to the $STRATEGY/MSTR pool. More MSTR behind every 1M coins.'],
  ['Orbit', 'At orbit, the $STRATEGY a rocket raised is locked in its LP for good. More rockets, more $STRATEGY. Repeat.']
];
const T0 = 10;

function embed(src) {
  const yt = src.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return 'https://www.youtube-nocookie.com/embed/' + yt[1] + '?rel=0&modestbranding=1';
  const vm = src.match(/vimeo\.com\/(\d+)/);
  if (vm) return 'https://player.vimeo.com/video/' + vm[1];
  return null;
}

function Feed({ f }) {
  const url = f.src && embed(f.src);
  return (
    <figure className="feed">
      <div className="feed-bar"><span><i className="rec" aria-hidden="true" />{f.cam}</span><span>{f.src ? 'LIVE' : 'STANDING BY'}</span></div>
      <div className="feed-screen">
        {url ? <iframe src={url} title={f.name} loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          : f.src ? <video src={f.src} poster={f.poster || undefined} controls playsInline preload="metadata" />
          : <div className="feed-idle"><Mark fill="var(--red)" style={{ width: 64 }} /><b>SIGNAL INCOMING</b><span>{f.name}</span></div>}
      </div>
      <figcaption>{f.id} / {f.name}</figcaption>
    </figure>
  );
}

function Rocket({ lit }) {
  return (
    <div className={'rocket' + (lit ? ' lit' : '')} aria-hidden="true">
      <img src="/disciple/rocket.webp" alt="" width="221" height="609" />
      <span className="flame" />
    </div>
  );
}

export default function View() {
  const [t, setT] = useState(T0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setT(0); return; }
    const id = setInterval(() => setT(v => (v > 0 ? v - 1 : v)), 1000);
    return () => clearInterval(id);
  }, []);
  const lift = t === 0;
  return (<>
    <section className="ds-hero"><div className="in">
      <div className="ds-copy">
        <div className="ds-file">MISSION FILE 021 · DISCIPLE · CLEARANCE: HOLDERS</div>
        <div className="ds-clock" role="timer" aria-live="off">{lift ? 'LIFTOFF' : 'T-00:00:' + String(t).padStart(2, '0')}</div>
        <h1><img className="ds-word" src="/disciple/disciple-wordmark-light.svg" alt="DISCIPLE" width="4676" height="836" /><span>is go.</span></h1>
        <p className="steps">step 1: hold MSTR<br />step 2: hold the thing that holds MSTR<br />step 3: launch rockets on it</p>
        <p className="lede">Disciple is the rocket launchpad on Robinhood Chain. Every coin is a rocket, altitude is price, and every new rocket is paired with $STRATEGY by default.</p>
        <div className="hero-ctas">
          <a className="pillbtn" href={DISCIPLE_URL} target="_blank" rel="noopener" style={{ background: '#ffffff', color: '#b51d27' }}>IGNITE · OPEN DISCIPLE</a>
          <a className="pillbtn" href="#flight" style={{ background: 'var(--bg)', color: '#ffffff' }}>FLIGHT PLAN</a>
        </div>
      </div>
      <div className="ds-pad"><div className={'ds-lift' + (lift ? ' up' : '')}><Rocket lit={t <= 3} /></div>
        <a className={'ds-orbit' + (lift ? ' on' : '')} href={DISCIPLE_URL} target="_blank" rel="noopener" tabIndex={lift ? 0 : -1}><b>Orbit reached</b><span>follow it to disciple.vip ↗</span></a>
        <div className="ds-gantry" aria-hidden="true" /></div>
    </div></section>

    <div className="ticker" aria-hidden="true"><div><span>{'GO FOR LAUNCH ✦ $BTC → $MSTR → $STRATEGY → DISCIPLE ✦ THERE IS NO SECOND BEST ✦ '.repeat(3)}</span><span>{'GO FOR LAUNCH ✦ $BTC → $MSTR → $STRATEGY → DISCIPLE ✦ THERE IS NO SECOND BEST ✦ '.repeat(3)}</span></div></div>

    <section id="feeds"><h2 className="sec-h">Mission footage</h2><p className="sub" style={{ margin: '0 0 28px' }}>Two feeds from the pad. One shows how Disciple flies. One shows why it matters.</p>
      <div className="feeds">{FEEDS.map(f => <Feed key={f.id} f={f} />)}</div>
    </section>

    <section id="flight" style={{ scrollMarginTop: 16 }}><h2 className="sec-h">Flight plan</h2><p className="sub" style={{ margin: '0 0 28px' }}>How Disciple feeds $STRATEGY. Every stage burns into the next.</p>
      <ol className="stages">{STAGES.map(([k, v], i) => (
        <li key={k} className={i === STAGES.length - 1 ? 'hot' : ''}><div className="k">Stage 0{i + 1}</div><div className="d">{k}</div><p>{v}</p></li>
      ))}</ol>
      <a className="btn" href={FLYWHEEL_URL} target="_blank" rel="noopener">read the full flywheel →</a>
    </section>

    <section className="ds-go">
      <div style={{ flex: '999 1 420px' }}><div className="d" style={{ fontSize: 34, lineHeight: 1.05 }}>All systems go.</div><div style={{ fontSize: 13, marginTop: 8 }}>Launch a rocket, BOOST a rocket, or just hold the coin every rocket is paired with.</div></div>
      <a className="btn" href={DISCIPLE_URL} target="_blank" rel="noopener" style={{ background: 'var(--ink)', color: 'var(--bg)', boxShadow: '5px 5px 0 var(--bg)', marginTop: 0 }}>launch disciple ↗</a>
    </section>
  </>);
}
