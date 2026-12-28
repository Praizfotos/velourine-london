import { Link } from 'react-router-dom';
import { IMG, PRODUCTS } from '../data.js';
import { byId, useStore } from '../store.jsx';
import { Card, Club, Grid, Looks, Newsletter, Sale, Stylist } from '../components/ui.jsx';

export function HomePage() {
  const { recent } = useStore();
  const fresh = PRODUCTS.filter((p) => p.isNew);
  const best = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 4);
  const recentList = recent.map(byId).filter(Boolean).slice(0, 4);
  return (
    <>
      <div className="hero">
        <div className="bg" role="img" aria-label="Model in a copper silk slip dress in warm studio light"></div>
        <div className="hero-cta">
          <Link className="btn light" to="/shop">View the collection</Link>
        </div>
      </div>
      <div className="wrap">
        <div className="statement">
          <p className="big">
            <span className="indent">Designed in Marylebone,</span> Velourine pairs sharply cut clothing with a
            small, serious beauty ritual, with pieces chosen to work together, season after season.
          </p>
          <div className="cols">
            <div>
              <p>Four small collections a year, never weekly drops. Every fabric is named on the label, every fit is sampled at least three times before it earns a place here.</p>
              <p>Start with the trench or the blazer, add silk for evening, finish with leather and gold. The palette is deliberately narrow so nothing argues.</p>
            </div>
            <div>
              <p>Order online for delivery anywhere in the UK, or collect from Chiltern Street and try your size with a stylist before you decide.</p>
              <p>Free standard delivery over £150, 60-day returns, and pay in instalments, interest-free.</p>
            </div>
          </div>
          <p className="more">
            <Link className="link-u mono" to="/shop">View the collection →</Link>
          </p>
        </div>
      </div>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">New arrivals</span>
              <h2>New this season</h2>
            </div>
            <Link className="link-u mono" to="/shop?cat=New">All new arrivals</Link>
          </div>
          <Grid list={fresh.slice(0, 4)} />
        </div>
      </section>
      <div className="brand-panel">
        <div className="wrap">
          <span className="eyebrow">About the brand</span>
          <p className="big" style={{ marginTop: '1.2rem' }}>
            <span className="indent">We make fewer, better things:</span> traceable wool, mulberry silk and
            full-grain leather, cut in small batches by partner ateliers in Portugal and Italy. When a piece
            sells out, we waitlist it rather than rush a poorer version into the world.
          </p>
          <div className="brand-row">
            <div className="note">
              <p>Genuine leather in our totes and bags; mulberry silk, traceable wool and a small, serious beauty ritual, made in small batches, designed in Marylebone since 2019.</p>
              <Link className="btn" to="/shop?cat=Bags">Shop leather</Link>{' '}
              <Link className="btn ghost" to="/about" style={{ marginLeft: '.6rem' }}>Our story</Link>
            </div>
            <img src={IMG.slip} alt="Model in a champagne silk slip dress" loading="lazy" />
          </div>
        </div>
      </div>
      <Looks />
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">Bestsellers · {best.length}</span>
              <h2>Most loved</h2>
            </div>
            <Link className="link-u mono" to="/shop">All bestsellers</Link>
          </div>
          <div className="mixed">
            <Link className="editorial" to="/product/mayfair-blazer">
              <img src={IMG.blazer} alt="Model in the Mayfair tailored blazer" loading="lazy" />
              <span className="t">
                <span className="eyebrow">Tailoring</span>
                <br />
                <b style={{ textTransform: 'uppercase' }}>The Mayfair Blazer</b>
              </span>
            </Link>
            {best.map((p) => (
              <Card key={p.id} p={p} />
            ))}
          </div>
          {recentList.length ? (
            <>
              <div className="sec-head" style={{ marginTop: '4.5rem' }}>
                <div>
                  <span className="eyebrow">Pick up where you left off</span>
                  <h2>Recently viewed</h2>
                </div>
              </div>
              <Grid list={recentList} />
            </>
          ) : null}
        </div>
      </section>
      <Sale />
      <Club />
      <Stylist />
    </>
  );
}

export function LooksPage() {
  return (
    <>
      <div className="wrap">
        <div className="pagehead">
          <div className="crumbs"><Link to="/">Home</Link> / Looks</div>
          <h1>Looks</h1>
          <p>Ready-made outfits. Tap a marker on the photo to see the item, choose your size, and add the whole look to your basket.</p>
        </div>
      </div>
      <Looks />
      <Club />
      <Stylist />
    </>
  );
}

export function ClubPage() {
  return (
    <>
      <div className="wrap">
        <div className="pagehead">
          <div className="crumbs"><Link to="/">Home</Link> / Club</div>
          <h1>Velourine Club</h1>
          <p>Private sales, early access to limited pieces, a birthday gift and 10% off your first order.</p>
        </div>
      </div>
      <Club />
      <Stylist />
      <Newsletter />
    </>
  );
}
