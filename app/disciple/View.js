'use client';
// Disciple mission briefing (disciple.vip, the rocket launchpad built by Strategy Coin): cinematic countdown hero, two video feeds, the flywheel as four stages, links out to Disciple.
import { useEffect, useState } from 'react'; import { Mark } from '../mark';

// ---- Video src can be a YouTube / Vimeo link or a direct .mp4 (e.g. /disciple/hype.mp4 in public/). Empty = "signal incoming". ----
const DISCIPLE_URL = 'https://disciple.vip/';
const FLYWHEEL_URL = 'https://disciple.vip/strategy'; // "What's The Strategy" page (disciple PR #816)
const FEEDS = [
  { id: '01', name: 'Disciple launch video', cam: 'FEED 01 · COCKPIT CAM', src: '/disciple/launch.mp4', poster: '/disciple/launch-poster.webp' },
  { id: '02', name: 'One small step', cam: 'FEED 02 · PAD CAM', src: '/disciple/one-small-step.mp4', poster: '/disciple/one-small-step-poster.webp' }
];
// The flywheel, one rocket stage per step. Mirrors disciple.vip/strategy (web/content/strategy.ts):
// no buyback/burn/guarantee language, "Team" never "owner".
const STAGES = [
  ['Launch', 'New rockets on Disciple are paired with $STRATEGY by default.'],
  ['Boost', 'Every BOOST buys MSTR first. USDG → MSTR → $STRATEGY → rocket.'],
  ['Stack', 'That MSTR lands in the $STRATEGY/MSTR pool and stays on-chain. At orbit, the $STRATEGY is locked for good.'],
  ['Mint', 'More on-chain demand for MSTR. Robinhood MSTR is minted by market makers against real shares.']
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

export default function View() {
  const [t, setT] = useState(T0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setT(0); return; }
    const id = setInterval(() => setT(v => (v > 0 ? v - 1 : v)), 1000);
    return () => clearInterval(id);
  }, []);
  const lift = t === 0;
  return (<>
    <section className={'ds-hero' + (lift ? ' lift' : '')}>
      <img className="ds-bg" src="/disciple/hero.webp" alt="" width="1920" height="1080" fetchPriority="high" />
      <div className="ds-moon" aria-hidden="true"><Mark fill="#ffffff" /></div>
      <div className="in"><div className="ds-copy">
        <div className="ds-clock" role="timer" aria-live="off">{lift ? 'LIFTOFF' : 'T-00:00:' + String(t).padStart(2, '0')}</div>
        <img className="ds-word" src="/disciple/disciple-wordmark-light.svg" alt="DISCIPLE" width="4676" height="836" />
        <p className="steps">step 1: launch a rocket on Disciple<br />step 2: every BOOST buys MSTR<br />step 3: the MSTR stacks in the $STRATEGY pool</p>
        <h1>SEND MSTR<br />TO THE <span>MOON.</span></h1>
        <div className="hero-ctas">
          <a className="pillbtn" href={DISCIPLE_URL} target="_blank" rel="noopener" style={{ background: 'var(--red)', color: '#ffffff' }}>OPEN DISCIPLE ↗</a>
          <a className="pillbtn ghost" href="#flywheel">WHY IT’S GOOD FOR MSTR ↓</a>
        </div>
      </div></div>
    </section>

    <div className="ticker" aria-hidden="true"><div><span>{'GO FOR LAUNCH ✦ $BTC → $MSTR → $STRATEGY → DISCIPLE ✦ THERE IS NO SECOND BEST ✦ '.repeat(3)}</span><span>{'GO FOR LAUNCH ✦ $BTC → $MSTR → $STRATEGY → DISCIPLE ✦ THERE IS NO SECOND BEST ✦ '.repeat(3)}</span></div></div>

    <section id="feeds"><h2 className="sec-h" style={{ marginBottom: 28 }}>Mission footage</h2>
      <div className="feeds">{FEEDS.map(f => <Feed key={f.id} f={f} />)}</div>
    </section>

    <section id="flywheel" style={{ scrollMarginTop: 16 }}><h2 className="sec-h" style={{ marginBottom: 28 }}>Why it’s good for MSTR</h2>
      <ol className="stages">{STAGES.map(([k, v], i) => (
        <li key={k} className={i === STAGES.length - 1 ? 'hot' : ''}><div className="k">Stage 0{i + 1}</div><div className="d">{k}</div><p>{v}</p></li>
      ))}</ol>
      <a className="btn" href={FLYWHEEL_URL} target="_blank" rel="noopener">read the full flywheel →</a>
    </section>

    <section className="ds-go">
      <div style={{ flex: '999 1 420px' }}><div className="d" style={{ fontSize: 34, lineHeight: 1.05 }}>Every rocket is an MSTR buy.</div></div>
      <a className="btn" href={DISCIPLE_URL} target="_blank" rel="noopener" style={{ background: 'var(--ink)', color: 'var(--bg)', boxShadow: '5px 5px 0 var(--bg)', marginTop: 0 }}>launch a rocket ↗</a>
    </section>
  </>);
}
