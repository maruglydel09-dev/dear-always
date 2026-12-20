import React, { useEffect, useState } from 'react';
import FlowerIllustration from './components/FlowerIllustration.jsx';

const flowers = [
  { name: 'Garden Rose', meaning: 'Gratitude & enduring affection', note: 'A timeless bloom for words that stay.', color: 'Blush · coral · cream' },
  { name: 'Sweet Pea', meaning: 'A lovely goodbye & gratitude', note: 'Delicate, fragrant, and quietly thoughtful.', color: 'Pink · lilac · ivory' },
  { name: 'Cosmos', meaning: 'Harmony & peacefulness', note: 'For someone who makes life feel lighter.', color: 'White · rose · magenta' },
  { name: 'Anemone', meaning: 'Anticipation & sincerity', note: 'A little wonder with a graceful presence.', color: 'Ivory · wine · violet' },
  { name: 'Peony', meaning: 'Good wishes & happy beginnings', note: 'A generous, many-layered garden favourite.', color: 'Soft pink · coral · white' },
  { name: 'Tulip', meaning: 'Perfect love & fresh starts', note: 'A graceful cup-shaped bloom in spring colours.', color: 'Apricot · red · lilac' },
  { name: 'Ranunculus', meaning: 'Radiant charm', note: 'Tightly layered petals, like little paper lanterns.', color: 'Butter · peach · rose' },
  { name: 'Dahlia', meaning: 'Inner strength & creativity', note: 'A sculptural flower with a thousand details.', color: 'Burgundy · blush · cream' },
  { name: 'Hydrangea', meaning: 'Heartfelt gratitude', note: 'A cloud of tiny four-petal florets.', color: 'Blue · lilac · antique pink' },
  { name: 'Lavender', meaning: 'Calm & devotion', note: 'Slender fragrant sprigs for a quiet finishing touch.', color: 'Violet · dusty purple' },
  { name: "Baby's Breath", meaning: 'Everlasting love', note: 'Airy little blossoms that soften every bouquet.', color: 'White · blush' },
  { name: 'Lily of the Valley', meaning: 'A return to happiness', note: 'Tiny bell flowers on gently arching stems.', color: 'Porcelain white' },
  { name: 'Marigold', meaning: 'Warmth & creativity', note: 'Golden ruffled petals with a sunny presence.', color: 'Golden yellow · burnt orange' },
  { name: 'Poppy', meaning: 'Remembrance & imagination', note: 'Silky, tissue-thin petals around a dark centre.', color: 'Scarlet · peach · cream' },
  { name: 'Iris', meaning: 'Wisdom & hope', note: 'Distinctive falls and upright standards.', color: 'Indigo · violet · pale blue' },
  { name: 'Forget-me-not', meaning: 'True remembrance', note: 'Tiny five-petal blue flowers, made for little spaces.', color: 'Sky blue · white · yellow' },
  { name: 'Chamomile', meaning: 'Patience & comfort', note: 'Cheerful little daisies with sunny centres.', color: 'White · butter yellow' },
  { name: 'Bluebell', meaning: 'Gratitude & humility', note: 'Delicate bells that bring a woodland touch.', color: 'Periwinkle · blue' },
  { name: 'Stock', meaning: 'A happy, lasting bond', note: 'A tall flowering spike with clustered ruffled florets.', color: 'Mauve · cream · rose' },
  { name: 'Waxflower', meaning: 'Lasting affection', note: 'Tiny starry blooms with fine evergreen foliage.', color: 'White · soft pink' },
];

const nav = ['The collection', 'Bouquet studio', 'Custom keepsakes'];

function Sprig({ className = '' }) {
  return <svg className={`sprig ${className}`} viewBox="0 0 180 300" fill="none" aria-hidden="true">
    <path d="M88 286C90 224 83 166 104 105C115 73 132 47 151 18" stroke="currentColor" strokeWidth="1.5" />
    <path d="M91 235C65 210 43 204 20 208C31 229 56 244 91 235Z" stroke="currentColor" strokeWidth="1.3" />
    <path d="M96 196C119 174 143 169 164 177C151 198 127 207 96 196Z" stroke="currentColor" strokeWidth="1.3" />
    <path d="M103 151C79 132 64 109 62 87C88 96 105 119 103 151Z" stroke="currentColor" strokeWidth="1.3" />
    <path d="M119 105C140 91 154 70 154 51C132 59 119 78 119 105Z" stroke="currentColor" strokeWidth="1.3" />
    <path d="M89 286C89 265 87 250 91 235M96 196L103 151M119 105L151 18" stroke="currentColor" strokeWidth=".8" />
    <circle cx="151" cy="18" r="3" stroke="currentColor" strokeWidth="1.2" />
  </svg>;
}

export default function App() {
  const [active, setActive] = useState('The collection');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    const sections = nav.map(item => document.getElementById(item === 'The collection' ? 'collection' : item === 'Bouquet studio' ? 'studio' : 'keepsakes')).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id === 'collection' ? nav[0] : visible.target.id === 'studio' ? nav[1] : nav[2]);
    }, { rootMargin: '-105px 0px -52% 0px', threshold: [0, .15, .35, .6] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const jump = (item) => {
    setActive(item);
    document.getElementById(item === 'The collection' ? 'collection' : item === 'Bouquet studio' ? 'studio' : 'keepsakes')?.scrollIntoView({ behavior: 'smooth' });
  };

  return <main>
    <header className="topbar">
      <a className="wordmark" href="#top" onClick={() => setActive('The collection')}>dear, always<span>✳</span></a>
      <nav aria-label="Main navigation">{nav.map(item => <button key={item} aria-current={active === item ? 'location' : undefined} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => jump(item)}>{item}</button>)}</nav>
      <button className="bag-button" onClick={() => jump('Bouquet studio')}>Your bouquet <span>({selected.length})</span></button>
    </header>

    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">A LITTLE SOMETHING, MEANINGFULLY MADE</p>
        <h1>Some feelings<br/>deserve <em>flowers.</em></h1>
        <p className="hero-text">Thoughtful digital gifts, gathered with meaning. Choose your blooms, find the words, and make a keepsake that feels like them.</p>
        <div className="hero-actions"><button className="primary-button" onClick={() => jump('Bouquet studio')}>Make something meaningful <span>↗</span></button><button className="text-button" onClick={() => jump('The collection')}>Explore the flowers <span>↓</span></button></div>
        <p className="hand-note">made slowly, sent with love</p>
      </div>
      <div className="hero-art" aria-label="Botanical sketch-inspired flower composition">
        <div className="art-paper"><span className="plate-label">PLATE NO. 01</span><Sprig className="sprig-one"/><Sprig className="sprig-two"/><div className="art-caption">A study in<br/><i>thoughtfulness</i></div><span className="plate-number">01 — 04</span></div>
        <span className="hero-stamp">GATHERED<br/>FOR YOU</span>
      </div>
      <div className="hero-bottom"><span>01 / A MORE PERSONAL KIND OF GIFT</span><span>SCROLL TO DISCOVER ↓</span></div>
    </section>

    <section className="intro-strip"><span className="strip-mark">✳</span><p>Not just a bouquet. <em>A feeling, in bloom.</em></p><span className="strip-mark">✳</span></section>

    <section className="collection section-pad" id="collection">
      <div className="section-heading"><div><p className="eyebrow">THE BOTANICAL LIBRARY · 01</p><h2>Flowers with<br/><em>something to say.</em></h2></div><p className="section-aside">Every bloom carries a little meaning. Find the one that says what you might not know how to put into words.</p></div>
      <div className="flower-grid">{flowers.map((flower, i) => <article className="flower-card" key={flower.name}>
        <div className={`flower-art flower-art-${i + 1}`}><span className="flower-index">0{i + 1}</span><FlowerIllustration species={flower.name}/></div>
        <div className="flower-info"><div><h3>{flower.name}</h3><p>{flower.meaning}</p><p className="flower-colors">{flower.color}</p></div><button aria-label={`Add ${flower.name} to bouquet`} className={selected.includes(flower.name) ? 'add-flower added' : 'add-flower'} onClick={() => setSelected(old => old.includes(flower.name) ? old.filter(x => x !== flower.name) : [...old, flower.name])}>{selected.includes(flower.name) ? '✓' : '+'}</button></div>
        <p className="flower-note">{flower.note}</p>
      </article>)}</div>
      <p className="collection-footnote">20 botanical varieties · from statement blooms to the tiniest finishing flowers.</p>
    </section>

    <section className="studio section-pad" id="studio">
      <div className="studio-copy"><p className="eyebrow">YOUR LITTLE WORKSHOP · 02</p><h2>Gather a few<br/><em>good things.</em></h2><p>Build a bouquet around a person, a memory, or a feeling. Pick your flowers first; we'll help you bring the details together.</p><button className="light-button" onClick={() => jump('The collection')}>Choose your flowers <span>↗</span></button></div>
      <div className="studio-preview"><div className="preview-card"><span className="preview-kicker">A NOTE FOR SOMEONE</span><div className={`bouquet-art ${selected.length ? 'has-flowers' : ''}`} aria-label="Your bouquet preview"><div className="bouquet-wrap-back" aria-hidden="true"><span className="wrap-back-fold wrap-back-fold-left"/><span className="wrap-back-fold wrap-back-fold-right"/></div><div className="bouquet-wrap-side bouquet-wrap-side-left" aria-hidden="true"/><div className="bouquet-wrap-side bouquet-wrap-side-right" aria-hidden="true"/>{selected.length ? selected.map((f,i)=><div key={f} className={`bouquet-stem stem-${i%7}`} style={{zIndex: 2 + (i%3)}}><FlowerIllustration species={f}/></div>) : <div className="bouquet-empty">Choose blooms<br/>to begin gathering</div>}<div className="bouquet-paper"><span className="paper-fold paper-fold-left"/><span className="paper-fold paper-fold-right"/><span className="wrap-front-seam"/></div><div className="bouquet-ribbon"><span className="ribbon-knot"/><span className="ribbon-loop ribbon-loop-left"/><span className="ribbon-loop ribbon-loop-right"/><span className="ribbon-tail ribbon-tail-left"/><span className="ribbon-tail ribbon-tail-right"/></div></div><div className="preview-flower-row">{selected.length ? selected.join(' · ') : <span>Your flowers will gather here</span>}</div><div className="preview-rule"/><p className="preview-message">“I saw these and<br/>thought of you.”</p><span className="preview-signoff">with love, always</span></div><span className="preview-caption">YOUR BOUQUET, YOUR WORDS</span></div>
    </section>

    <section className="keepsakes section-pad" id="keepsakes"><p className="eyebrow">MADE JUST FOR THEM · 03</p><h2>Some things are<br/><em>worth keeping.</em></h2><p className="keepsake-copy">Have a special idea in mind? From a one-of-a-kind digital gift to a custom keepsake, tell us a little about it and we'll dream it up together.</p><a className="outline-link" href="mailto:hello@dear-always.example?subject=Custom%20keepsake%20enquiry">Tell us your idea <span>↗</span></a><Sprig className="keepsake-sprig"/></section>

    <footer><div className="footer-top"><a className="wordmark" href="#top">dear, always<span>✳</span></a><p>A thoughtful thing, for someone dear.</p><form onSubmit={e => {e.preventDefault(); if(email.trim()) setSubscribed(true);}}><label htmlFor="email">A little note from us, now and then.</label><div className="email-row"><input id="email" type="email" placeholder="Your email address" value={email} onChange={e=>setEmail(e.target.value)} required/><button aria-label="Subscribe">↗</button></div>{subscribed && <small>Thank you — we'll be in touch when there's something lovely to share.</small>}</form></div><div className="footer-bottom"><span>© 2026 DEAR, ALWAYS</span><span>GATHERED WITH MEANING · MADE WITH CARE</span></div></footer>
  </main>;
}
