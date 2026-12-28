import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ARTICLES, COLLECTIONS, IMG } from '../data.js';
import { byId, emailOK } from '../store.jsx';
import { Grid, Newsletter } from '../components/ui.jsx';

export function NotFound() {
  return (
    <div className="wrap">
      <section>
        <div className="empty">
          <span className="eyebrow">404</span>
          <h3 style={{ fontSize: '2.2rem' }}>This page has slipped away</h3>
          <p>The link may be old, or the piece may have sold out and moved on.</p>
          <Link className="btn" to="/">Return home</Link>{' '}
          <Link className="btn ghost" to="/shop">Shop the collection</Link>
        </div>
      </section>
    </div>
  );
}

export function CollectionsPage() {
  return (
    <>
      <div className="wrap">
        <div className="pagehead">
          <div className="crumbs"><Link to="/">Home</Link> / Collections</div>
          <h1>Collections</h1>
          <p>Four small edits, each built around how our customers actually dress and live.</p>
        </div>
        <section>
          <div className="grid g2">
            {COLLECTIONS.map((c) => (
              <Link className="tile" style={{ aspectRatio: '16/11' }} to={`/collections/${c.id}`} key={c.id}>
                <img src={c.img} alt={c.name} />
                <div className="t">
                  <h3>{c.name}</h3>
                  <p>{c.blurb} · {c.ids.length} pieces</p>
                  <span className="link-u">Explore the edit</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <Newsletter />
    </>
  );
}

export function CollectionPage() {
  const { id } = useParams();
  const c = COLLECTIONS.find((x) => x.id === id);
  if (!c) return <NotFound />;
  return (
    <>
      <div className="hero small">
        <div className="bg" style={{ backgroundImage: `url(${c.img})` }}></div>
        <div className="wrap" style={{ width: '100%' }}>
          <div className="inner">
            <span className="eyebrow">Collection</span>
            <h1>{c.name}</h1>
            <p>{c.blurb}</p>
          </div>
        </div>
      </div>
      <div className="wrap">
        <section>
          <Grid list={c.ids.map(byId).filter(Boolean)} />
          <p style={{ marginTop: '2.5rem' }}>
            <Link className="link-u" to="/collections">← All collections</Link>
          </p>
        </section>
      </div>
      <Newsletter />
    </>
  );
}

export function JournalPage() {
  return (
    <>
      <div className="wrap">
        <div className="pagehead">
          <div className="crumbs"><Link to="/">Home</Link> / Journal</div>
          <h1>The Journal</h1>
          <p>Style notes, beauty rituals and craft, from the Marylebone studio.</p>
        </div>
        <section>
          <div className="grid g3">
            {ARTICLES.map((a) => (
              <article className="card" key={a.id}>
                <div className="ph" style={{ aspectRatio: '4/3' }}>
                  <Link to={`/journal/${a.id}`}>
                    <img className="main" src={a.img} alt={a.title} />
                  </Link>
                </div>
                <div className="meta">
                  <div className="cat">{a.cat} · {a.mins} min read · {a.date}</div>
                  <h3><Link to={`/journal/${a.id}`}>{a.title}</Link></h3>
                  <p style={{ color: 'var(--muted)' }}>{a.intro}</p>
                  <Link className="link-u" to={`/journal/${a.id}`}>Read the story</Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
      <Newsletter />
    </>
  );
}

export function ArticlePage() {
  const { id } = useParams();
  const a = ARTICLES.find((x) => x.id === id);
  if (!a) return <NotFound />;
  const others = ARTICLES.filter((x) => x.id !== id);
  return (
    <>
      <article className="article">
        <div className="crumbs">
          <Link to="/">Home</Link> / <Link to="/journal">Journal</Link> / {a.cat}
        </div>
        <h1>{a.title}</h1>
        <p style={{ color: 'var(--muted)' }}>{a.date} · {a.mins} minute read · By the Velourine studio</p>
        <div className="heroimg">
          <img src={a.img} alt={a.title} />
        </div>
        <p style={{ fontSize: '1.2rem' }}>{a.intro}</p>
        {a.body.map((s) => (
          <div key={s[0]}>
            <h2>{s[0]}</h2>
            <p>{s[1]}</p>
          </div>
        ))}
        <p style={{ marginTop: '2.5rem' }}>
          <Link className="btn ghost" to="/shop">Shop the pieces mentioned</Link>
        </p>
        <h2>More from the journal</h2>
        {others.map((o) => (
          <p key={o.id}>
            <Link className="link-u" to={`/journal/${o.id}`}>{o.title}</Link> · {o.mins} min
          </p>
        ))}
      </article>
      <Newsletter />
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <div className="hero small">
        <div className="bg" style={{ backgroundImage: `url(${IMG.boutique})` }}></div>
        <div className="wrap" style={{ width: '100%' }}>
          <div className="inner">
            <span className="eyebrow">Our story</span>
            <h1>Considered,<br /><em>not seasonal.</em></h1>
            <p>Founded in Marylebone in 2019 by two friends tired of wardrobes that fell apart by spring.</p>
          </div>
        </div>
      </div>
      <div className="wrap">
        <section>
          <div className="prose">
            <h2>Why we exist</h2>
            <p>Velourine began with a simple frustration: beautiful clothes that did not survive a London winter, and beauty products that promised everything and explained nothing. We set out to make fewer, better things: fashion in traceable natural fibres, and a beauty ritual in small, honest steps.</p>
            <p>Every piece is designed in our Chiltern Street studio, sampled at least three times, and produced in small batches with partner ateliers in Portugal and Italy. When something sells out, we waitlist it rather than rush a poorer version into the world.</p>
            <h2>What we will not do</h2>
            <ul>
              <li>Chase weekly trend drops or artificial scarcity.</li>
              <li>Use virgin plastic in packaging. Every parcel is paper-based and recyclable.</li>
              <li>Hide behind vague claims. Fibre origins and factory partners are listed on every product page.</li>
            </ul>
          </div>
          <div className="values" style={{ marginTop: '3.5rem' }}>
            <div className="value">
              <div className="num">01</div>
              <h3>Traceable fibres</h3>
              <p>RWS wool, mulberry silk and full-grain leather from audited suppliers, named on every label.</p>
            </div>
            <div className="value">
              <div className="num">02</div>
              <h3>Repair, not replace</h3>
              <p>Free repairs for two years on every garment and bag, handled by our Marylebone atelier.</p>
            </div>
            <div className="value">
              <div className="num">03</div>
              <h3>Honest beauty</h3>
              <p>Fragrance-free where it matters, refillable where it counts, and ingredient percentages printed on the box.</p>
            </div>
          </div>
          <div className="stats" style={{ marginTop: '4rem' }}>
            <div><b>2019</b><span>Founded in London</span></div>
            <div><b>42k</b><span>Customers</span></div>
            <div><b>4</b><span>Collections a year</span></div>
            <div><b>92%</b><span>Natural fibres</span></div>
          </div>
        </section>
      </div>
      <Newsletter />
    </>
  );
}

export function ContactPage() {
  const [vals, setVals] = useState({ name: '', email: '', topic: 'Order & delivery', msg: '' });
  const [bad, setBad] = useState({});
  const [msg, setMsg] = useState(null);
  return (
    <div className="wrap">
      <div className="pagehead">
        <div className="crumbs"><Link to="/">Home</Link> / Contact</div>
        <h1>Contact us</h1>
        <p>Real people in Marylebone, Monday to Saturday. We reply within one working day.</p>
      </div>
      <section>
        <div className="grid g2">
          <div className="panel">
            <h3>The studio</h3>
            <p>14 Chiltern Street<br />Marylebone, London W1U 7PY</p>
            <p>hello@velourine.example<br />020 7946 0814</p>
            <p>Mon–Sat 10am–6pm · Sun 11am–5pm<br />Nearest tube: Baker Street / Bond Street</p>
            <p>
              <Link className="link-u" to="/shipping">Shipping &amp; returns</Link> ·{' '}
              <Link className="link-u" to="/faq">FAQ</Link> ·{' '}
              <Link className="link-u" to="/account">Track an order</Link>
            </p>
          </div>
          <form
            className="panel"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              const b = {
                name: !vals.name.trim(),
                email: !emailOK(vals.email),
                msg: vals.msg.trim().length < 10,
              };
              setBad(b);
              if (b.name || b.email || b.msg) return;
              setMsg({
                cls: 'msg ok',
                text: `Thank you, ${vals.name.trim().split(' ')[0]}. Your message is with the studio. Expect a reply within one working day (demo: nothing was sent).`,
              });
              setVals({ name: '', email: '', topic: 'Order & delivery', msg: '' });
            }}
          >
            <h3 className="serif" style={{ fontSize: '1.9rem', marginBottom: '1.2rem' }}>Send a message</h3>
            <div className="formgrid">
              <div className={`field ${bad.name ? 'bad' : ''}`}>
                <label htmlFor="cName">Name</label>
                <input id="cName" autoComplete="name" value={vals.name} onChange={(e) => setVals({ ...vals, name: e.target.value })} />
                <span className="ferr">Please tell us your name.</span>
              </div>
              <div className={`field ${bad.email ? 'bad' : ''}`}>
                <label htmlFor="cEmail">Email</label>
                <input id="cEmail" type="email" autoComplete="email" value={vals.email} onChange={(e) => setVals({ ...vals, email: e.target.value })} />
                <span className="ferr">Enter a valid email address.</span>
              </div>
              <div className="field full">
                <label htmlFor="cTopic">Topic</label>
                <select id="cTopic" value={vals.topic} onChange={(e) => setVals({ ...vals, topic: e.target.value })}>
                  <option>Order &amp; delivery</option>
                  <option>Returns &amp; exchanges</option>
                  <option>Sizing advice</option>
                  <option>Beauty advice</option>
                  <option>Press &amp; partnerships</option>
                </select>
              </div>
              <div className={`field full ${bad.msg ? 'bad' : ''}`}>
                <label htmlFor="cMsg">Message</label>
                <textarea id="cMsg" rows="5" value={vals.msg} onChange={(e) => setVals({ ...vals, msg: e.target.value })} />
                <span className="ferr">Please write a few words (at least 10 characters).</span>
              </div>
            </div>
            <button className="btn" style={{ marginTop: '1.2rem' }} type="submit">Send message</button>
            <p className={msg ? msg.cls : 'msg'}>{msg ? msg.text : ''}</p>
          </form>
        </div>
      </section>
    </div>
  );
}

const FAQS = [
  ['How long does UK delivery take?', 'Standard delivery is 2–4 working days (£4.95, free over £150). Order by 2pm Monday–Thursday for next-day delivery (£7.95). Click & collect from Marylebone is free and usually ready within 4 hours.'],
  ['What is your returns policy?', '60 days, free of charge, with a prepaid label in every parcel. Items should be unworn with tags attached; beauty products unopened unless faulty. Refunds land within 5 working days of arrival.'],
  ['How does sizing run?', 'True to UK sizing. Our tailoring is cut with a defined waist, so if you are between sizes, we suggest sizing up. Full measurements are on the size guide page.'],
  ['Is the beauty range suitable for sensitive skin?', 'Our skincare is fragrance-free and dermatologist reviewed, but every skin is different. Patch-test new actives for 48 hours, and write to us for a personal routine.'],
  ['Do you offer gift wrapping?', 'Every order arrives in our signature black box with tissue and a handwritten note card on request at checkout. The Evening Ritual Set is gift-boxed as standard.'],
  ['Can I change or cancel an order?', 'Within 2 hours of ordering, yes. Call 020 7946 0814 or reply to your confirmation email. After dispatch, our 60-day returns cover you.'],
];

export function FaqPage() {
  return (
    <>
      <div className="wrap">
        <div className="pagehead">
          <div className="crumbs"><Link to="/">Home</Link> / FAQ</div>
          <h1>Questions, answered</h1>
          <p>Anything else? <Link className="link-u" to="/contact">Write to the studio</Link>. We reply within one working day.</p>
        </div>
        <section>
          <div className="prose">
            {FAQS.map((f, i) => (
              <details key={f[0]} open={i === 0}>
                <summary>{f[0]}</summary>
                <p>{f[1]}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
      <Newsletter />
    </>
  );
}

export function ShippingPage() {
  return (
    <>
      <div className="wrap">
        <div className="pagehead">
          <div className="crumbs"><Link to="/">Home</Link> / Shipping &amp; returns</div>
          <h1>Shipping &amp; returns</h1>
          <p>Clear prices, honest timings, and 60 days to change your mind.</p>
        </div>
        <section>
          <div className="prose">
            <h2>UK delivery options</h2>
            <table>
              <tbody>
                <tr><th>Option</th><th>Timing</th><th>Price</th></tr>
                <tr><td><b>Standard</b></td><td>2–4 working days</td><td>£4.95 · free over £150</td></tr>
                <tr><td><b>Next-day</b></td><td>Order by 2pm Mon–Thu</td><td>£7.95</td></tr>
                <tr><td><b>Click &amp; collect</b></td><td>Ready in ~4 hours, Marylebone</td><td>Free</td></tr>
              </tbody>
            </table>
            <h2>International</h2>
            <p>We ship to the EU, US and UAE in 5–9 working days from £12. Duties are calculated at checkout where possible; any local charges remain the recipient's responsibility.</p>
            <h2>Returns &amp; exchanges</h2>
            <p>You have <b>60 days</b> from delivery. Use the prepaid label in your parcel, or drop returns at the Marylebone studio. Exchanges ship free. Refunds are issued to the original payment method within 5 working days of arrival. Beauty items must be unopened unless faulty, for hygiene reasons.</p>
            <h2>Faulty items</h2>
            <p>If anything arrives less than perfect, contact us within 30 days for a free replacement or full refund, and our two-year repair promise covers garments and bags beyond that.</p>
          </div>
        </section>
      </div>
      <Newsletter />
    </>
  );
}

export function SizePage() {
  const rows = [
    [6, 80, 62, 88, 34, 2], [8, 84, 66, 92, 36, 4], [10, 88, 70, 96, 38, 6],
    [12, 92, 74, 100, 40, 8], [14, 97, 79, 105, 42, 10], [16, 102, 84, 110, 44, 12],
  ];
  return (
    <>
      <div className="wrap">
        <div className="pagehead">
          <div className="crumbs"><Link to="/">Home</Link> / Size guide</div>
          <h1>Size guide</h1>
          <p>All measurements in centimetres. Between sizes? Our tailoring prefers the larger size; knitwear is forgiving either way.</p>
        </div>
        <section>
          <div className="prose">
            <table>
              <tbody>
                <tr><th>UK</th><th>Bust</th><th>Waist</th><th>Hip</th><th>EU</th><th>US</th></tr>
                {rows.map((r) => (
                  <tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td><td>{r[5]}</td></tr>
                ))}
              </tbody>
            </table>
            <h2>How to measure</h2>
            <p><b>Bust:</b> around the fullest point, tape level. <b>Waist:</b> at the natural crease when you bend sideways. <b>Hip:</b> around the fullest point, roughly 20cm below the waist.</p>
            <p>Still unsure? <Link className="link-u" to="/contact">Ask the studio</Link> and tell us the piece and your usual size elsewhere, and we will advise honestly, even if the answer is to wait for a restock.</p>
          </div>
        </section>
      </div>
      <Newsletter />
    </>
  );
}
