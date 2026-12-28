import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { COLOURS, IMG, LOOKS, PRODUCTS } from '../data.js';
import { byId, emailOK, lineKey, lookTotal, money, useStore } from '../store.jsx';

export const HeartSVG = () => (
  <svg viewBox="0 0 24 24"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.8 5c1.7 0 3.3.9 4.2 2.3C12.9 5.9 14.5 5 16.2 5c2.4 0 4.3 2 4.3 4.6 0 3.7-3.5 6.9-8.5 10.9Z" /></svg>
);
export const CloseSVG = () => (
  <svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" /></svg>
);

export function Stars({ r, n }) {
  return (
    <span className="stars" aria-label={`Rated ${r} out of 5`}>
      {'★'.repeat(Math.round(r))}{'☆'.repeat(5 - Math.round(r))} <span>{r.toFixed(1)} ({n})</span>
    </span>
  );
}

export function Tag({ p }) {
  if (p.stock === 0) return <span className="tag">Sold out</span>;
  if (p.was) return <span className="tag">−{Math.round((1 - p.price / p.was) * 100)}%</span>;
  if (p.isNew) return <span className="tag">New</span>;
  if (p.reviews >= 200) return <span className="tag">Hit</span>;
  return null;
}

export function Swatches({ p, interactive, colourIdx, onColour }) {
  const cols = COLOURS[p.id] || [['Black', '#141414']];
  return (
    <div className="swatches">
      {cols.map((c, i) =>
        interactive ? (
          <button
            key={c[0]}
            className={`sw ${colourIdx === i ? 'on' : ''}`}
            style={{ background: c[1] }}
            onClick={() => onColour(i)}
            aria-label={`Colour ${c[0]}`}
            title={c[0]}
          />
        ) : (
          <span key={c[0]} className="sw" style={{ background: c[1] }} title={c[0]} />
        ),
      )}
      <span className="ncol">{cols.length} colour{cols.length === 1 ? '' : 's'}</span>
    </div>
  );
}

export function Card({ p }) {
  const { wishlist, toggleWish, addToCart } = useStore();
  const wished = wishlist.has(p.id);
  return (
    <article className="card">
      <div className="ph">
        <Tag p={p} />
        <Link to={`/product/${p.id}`} aria-label={p.name}>
          <img className="main" src={p.img} alt={p.name} loading="lazy" />
        </Link>
        <button
          className={`wish ${wished ? 'on' : ''}`}
          onClick={() => toggleWish(p.id)}
          aria-label={`${wished ? 'Remove from' : 'Add to'} wishlist: ${p.name}`}
        >
          <HeartSVG />
        </button>
        {p.stock > 0 ? (
          <div className="quickbar">
            <span className="qb-label">Add to basket: choose {p.vlabel.toLowerCase()}</span>
            <div className="qsizes">
              {p.variants.map((v) => (
                <button
                  key={v}
                  disabled={p.out.includes(v)}
                  title={p.out.includes(v) ? 'Sold out' : undefined}
                  aria-label={`Add ${p.name}, ${v}, to basket`}
                  onClick={() => addToCart(p.id, v)}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="quickbar">
            <Link className="link-u mono" to={`/product/${p.id}`}>Sold out. Join the waitlist</Link>
          </div>
        )}
      </div>
      <div className="meta">
        <div className="cat">{p.sub}</div>
        <div className="row1">
          <h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
          <div className="price">{p.was ? <s>{money(p.was)}</s> : null}{money(p.price)}</div>
        </div>
        <Swatches p={p} />
      </div>
    </article>
  );
}

export function Grid({ list, cls = 'g4' }) {
  if (!list.length)
    return (
      <div className="empty">
        <h3>Nothing matches yet</h3>
        <p>Try widening your filters, or browse the full collection.</p>
        <Link className="btn ghost" to="/shop">View everything</Link>
      </div>
    );
  return (
    <div className={`grid ${cls}`}>
      {list.map((p) => (
        <Card key={p.id} p={p} />
      ))}
    </div>
  );
}

export function LineItem({ i, editable = true, onNavigate }) {
  const { changeQty, removeLine } = useStore();
  const p = byId(i.id);
  const key = lineKey(i);
  return (
    <div className="line-item">
      <img src={p.img} alt={p.name} />
      <div>
        <h4><Link to={`/product/${p.id}`} onClick={onNavigate}>{p.name}</Link></h4>
        <div className="sub">
          {p.vlabel}: {i.variant}
          {i.colour && i.colour !== i.variant ? ' · Colour: ' + i.colour : ''}
          {i.gift ? ' · Gift wrapped' : ''}
        </div>
        {editable ? (
          <div style={{ display: 'flex', gap: '.8rem', alignItems: 'center', marginTop: '.5rem' }}>
            <span className="qty">
              <button onClick={() => changeQty(key, -1)} aria-label="Decrease quantity">−</button>
              <b>{i.qty}</b>
              <button onClick={() => changeQty(key, 1)} aria-label="Increase quantity">+</button>
            </span>
            <button className="link-u" onClick={() => removeLine(key)}>Remove</button>
          </div>
        ) : (
          <div className="sub">Qty {i.qty}</div>
        )}
      </div>
      <div className="price">{money(p.price * i.qty)}</div>
    </div>
  );
}

export function Summary({ deliveryFee }) {
  const { totals } = useStore();
  const t = totals(deliveryFee);
  return (
    <>
      <div className="totrow"><span>Subtotal</span><span>{money(t.sub)}</span></div>
      {t.disc ? (
        <div className="totrow" style={{ color: 'var(--ok)' }}>
          <span>VELOURINE10 (−10%)</span><span>−{money(t.disc)}</span>
        </div>
      ) : null}
      <div className="totrow"><span>Delivery</span><span>{t.fee === 0 ? 'Free' : money(t.fee)}</span></div>
      <div className="totrow grand"><span>Total</span><span>{money(t.total)}</span></div>
      <p className="hint" style={{ color: 'var(--muted)', fontSize: '.86rem' }}>
        VAT included. Free standard UK delivery over £150 · 60-day returns.
      </p>
    </>
  );
}

export function Upsell() {
  const { cart, addToCart } = useStore();
  const inCart = new Set(cart.map((i) => i.id));
  const picks = PRODUCTS.filter((p) => p.stock > 0 && !inCart.has(p.id))
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 2);
  if (!picks.length) return null;
  return (
    <div className="upsell">
      <h4>Add to your order</h4>
      {picks.map((p) => (
        <div className="up-row" key={p.id}>
          <img src={p.img} alt="" />
          <div>
            <div className="up-name">{p.name}</div>
            <div className="sub" style={{ color: 'var(--slate)', fontSize: '.84rem' }}>
              {p.sub} · <span className="price">{money(p.price)}</span> · choose {p.vlabel.toLowerCase()}
            </div>
          </div>
          <div className="qsizes up-vars">
            {p.variants.map((v) => (
              <button
                key={v}
                disabled={p.out.includes(v)}
                title={p.out.includes(v) ? 'Sold out' : undefined}
                aria-label={`Add ${p.name}, ${v}, to basket`}
                onClick={() => addToCart(p.id, v)}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Looks() {
  const { lookState, setLookState, lookSize, addLook } = useStore();
  const look = LOOKS[lookState.idx];
  const marker = lookState.marker !== null ? look.items[lookState.marker] : null;
  const mp = marker ? byId(marker[0]) : null;
  const setMarker = (i) =>
    setLookState((s) => ({ ...s, marker: s.marker === i ? null : i }));
  return (
    <section id="looks">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">Looks of the season</span>
            <h2>Styled by us</h2>
          </div>
          <Link className="link-u mono" to="/looks">All looks</Link>
        </div>
        <div className="look-tabs" role="tablist">
          {LOOKS.map((l, i) => (
            <button
              key={l.name}
              role="tab"
              aria-selected={i === lookState.idx}
              className={i === lookState.idx ? 'on' : ''}
              onClick={() => setLookState((s) => ({ ...s, idx: i, marker: null }))}
            >
              <b>0{i + 1}</b>{l.name}
            </button>
          ))}
        </div>
        <div className="look-grid">
          <div className="look-photo">
            <img src={look.img} alt={look.alt} />
            {look.items.map((it, i) => (
              <button
                key={it[0] + i}
                className={`hotspot ${lookState.marker === i ? 'on' : ''}`}
                style={{ left: `${it[1]}%`, top: `${it[2]}%` }}
                onClick={() => setMarker(i)}
                aria-label={`View ${byId(it[0]).name} in this look`}
              >
                {lookState.marker === i ? '−' : '+'}
              </button>
            ))}
            {mp ? (
              <div
                className="look-card"
                style={{
                  left: `max(12px,min(${marker[1]}%,calc(100% - 312px)))`,
                  top: `max(12px,min(${marker[2]}%,calc(100% - 360px)))`,
                }}
              >
                <div className="lc-top">
                  <img src={mp.img} alt="" />
                  <div>
                    <div className="cat mono" style={{ color: 'var(--slate)' }}>{mp.sub}</div>
                    <h4>{mp.name}</h4>
                    <div className="price">{mp.was ? <s>{money(mp.was)}</s> : null}{money(mp.price)}</div>
                    <div className="sub" style={{ color: 'var(--slate)', fontSize: '.85rem' }}>
                      Colour: {(COLOURS[mp.id] || [['Black']])[0][0]}
                    </div>
                  </div>
                  <button
                    className="close"
                    onClick={() => setLookState((s) => ({ ...s, marker: null }))}
                    aria-label="Close item card"
                  >
                    ×
                  </button>
                </div>
                <div className="qb-label mono" style={{ color: 'var(--slate)', margin: '.9rem 0 .5rem' }}>
                  Choose {mp.vlabel.toLowerCase()}
                </div>
                <div className="qsizes">
                  {mp.variants.map((v) => {
                    const on = lookSize(lookState.idx, mp.id) === v;
                    return (
                      <button
                        key={v}
                        className={on ? 'on' : ''}
                        style={on ? { background: 'var(--ink)', color: '#fff', borderColor: 'var(--ink)' } : undefined}
                        disabled={mp.out.includes(v)}
                        onClick={() =>
                          setLookState((s) => ({
                            ...s,
                            sizes: { ...s.sizes, [s.idx + ':' + mp.id]: v },
                          }))
                        }
                      >
                        {v}
                      </button>
                    );
                  })}
                </div>
                <Link className="link-u mono" style={{ display: 'inline-block', marginTop: '1rem' }} to={`/product/${mp.id}`}>
                  View product details
                </Link>
              </div>
            ) : null}
          </div>
          <div className="look-info">
            <span className="eyebrow">Look 0{lookState.idx + 1} / 0{LOOKS.length}</span>
            <h3>{look.name}</h3>
            <p>{look.desc}</p>
            <div className="hint-dash">Tap a marker + on the photo to see the item</div>
            {look.items.map((it, i) => {
              const p = byId(it[0]);
              return (
                <button
                  key={it[0] + i}
                  className={`look-item ${lookState.marker === i ? 'sel' : ''}`}
                  onClick={() => setMarker(i)}
                >
                  <img src={p.img} alt="" />
                  <span>
                    <h4>{p.name}</h4>
                    <span className="sub">
                      {(COLOURS[p.id] || [['Black']])[0][0]} · {p.vlabel}: {lookSize(lookState.idx, p.id)}
                    </span>
                  </span>
                  <span className="price">{p.was ? <s>{money(p.was)}</s> : null}{money(p.price)}</span>
                </button>
              );
            })}
            <button className="btn add-look" onClick={() => addLook(lookState.idx)}>
              Add the look · {money(lookTotal(look))}
            </button>
            <p style={{ color: 'var(--slate)', fontSize: '.9rem' }}>
              Sizes can be exchanged free within 60 days. Pay in 4 interest-free instalments at checkout.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const SALE_END = (() => {
  const d = new Date();
  d.setHours(23, 59, 59, 0);
  d.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7));
  return d.getTime();
})();
export const MAX_OFF = Math.max(
  ...PRODUCTS.filter((p) => p.was).map((p) => Math.round((1 - p.price / p.was) * 100)),
);

function useCountdown() {
  const calc = () => {
    const diff = Math.max(0, SALE_END - Date.now());
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor(diff / 3600000) % 24,
      m: Math.floor(diff / 60000) % 60,
      s: Math.floor(diff / 1000) % 60,
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function Sale() {
  const sale = PRODUCTS.filter((p) => p.was && p.stock > 0).slice(0, 4);
  const t = useCountdown();
  const pad = (v) => String(v).padStart(2, '0');
  return (
    <section className="black-sec">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="eyebrow">Winter sale</span>
            <h2>Up to {MAX_OFF}% off selected styles</h2>
          </div>
          <Link className="link-u mono" to="/shop?cat=Sale">All discounted styles</Link>
        </div>
        <p className="mono" style={{ color: 'var(--stone)', margin: '0 0 1rem' }}>Time left</p>
        <div className="countdown" aria-label="Sale countdown">
          <div><b>{pad(t.d)}</b><span>Days</span></div>
          <div><b>{pad(t.h)}</b><span>Hours</span></div>
          <div><b>{pad(t.m)}</b><span>Minutes</span></div>
          <div><b>{pad(t.s)}</b><span>Seconds</span></div>
        </div>
        <Grid list={sale} />
      </div>
    </section>
  );
}

export function Club() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState(null);
  return (
    <section className="black-sec" style={{ borderTop: '1px solid #2c2c2c' }}>
      <div className="wrap">
        <div className="club-grid">
          <div>
            <span className="eyebrow">Velourine Club</span>
            <h2>Perks for members</h2>
            <ul className="club-perks">
              <li>−10% off your first order with code VELOURINE10</li>
              <li>Private sales and early access to limited pieces</li>
              <li>Birthday gift from the studio</li>
              <li>Free size exchanges and two-year repairs</li>
            </ul>
          </div>
          <div>
            <p style={{ color: '#d8d8d8', maxWidth: 440 }}>
              One considered email a week: new collections first, studio notes, and members-only prices. No noise.
            </p>
            <form
              className="club-form"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                if (!emailOK(email)) setMsg({ cls: 'msg err', text: 'Please enter a valid email address.' });
                else {
                  setMsg({ cls: 'msg ok', text: 'Welcome to the Club. Your 10% code is VELOURINE10.' });
                  setEmail('');
                }
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email address"
              />
              <button type="submit">Join</button>
            </form>
            <p className={msg ? msg.cls : 'msg'}>{msg ? msg.text : ''}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Stylist() {
  return (
    <section>
      <div className="wrap">
        <div className="stylist">
          <div>
            <span className="eyebrow">Personal stylist</span>
            <h2>A stylist, on us</h2>
            <p>
              Tell us the occasion and your usual sizes; a studio stylist will pull a rail, or a video-call
              shortlist, with honest advice on fit. Free, and no obligation to buy.
            </p>
            <div style={{ display: 'flex', gap: '.7rem', flexWrap: 'wrap', marginTop: '1.6rem' }}>
              <Link className="btn" to="/looks">Looks of the season</Link>
              <Link className="btn ghost" to="/size-guide">Find my size</Link>
            </div>
          </div>
          <img src={IMG.boutique} alt="Inside the Velourine Marylebone boutique" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState(null);
  return (
    <section className="news">
      <div className="wrap">
        <span className="eyebrow">Velourine Club</span>
        <h2>First sight of new collections</h2>
        <p>
          One considered email a week. Early access, studio notes, and 10% off your first order with code{' '}
          <b>VELOURINE10</b>.
        </p>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!emailOK(email)) setMsg({ cls: 'msg err', text: 'Please enter a valid email address.' });
            else {
              setMsg({ cls: 'msg ok', text: 'Welcome to the letter. Your 10% code is VELOURINE10.' });
              setEmail('');
            }
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            aria-label="Email address"
          />
          <button type="submit">Subscribe</button>
        </form>
        <p className={msg ? msg.cls : 'msg'}>{msg ? msg.text : ''}</p>
      </div>
    </section>
  );
}

export function Steps({ current }) {
  const steps = ['1 · Details & delivery', '2 · Payment', '3 · Done'];
  return (
    <div className="steps">
      {steps.map((s, i) => (
        <div key={s} className={i + 1 === current ? 'on' : i + 1 < current ? 'done' : ''}>{s}</div>
      ))}
    </div>
  );
}

export function Timeline({ o }) {
  const steps = ['Confirmed', 'Preparing', 'Dispatched', 'Delivered'];
  return (
    <div className="timeline">
      {steps.map((s, i) => (
        <div key={s} className={`step ${i <= o.stage ? 'done' : ''}`}>{s}</div>
      ))}
    </div>
  );
}

export function ModalHead({ title, sub }) {
  const { setModal } = useStore();
  return (
    <header>
      <div>
        <h3>{title}</h3>
        {sub ? <p style={{ color: 'var(--slate)', margin: '.4rem 0 0' }}>{sub}</p> : null}
      </div>
      <button className="iconbtn" onClick={() => setModal(null)} aria-label="Close">
        <CloseSVG />
      </button>
    </header>
  );
}

const SIZE_TABLE = [
  [6, 80, 62, 88, 34],
  [8, 84, 66, 92, 36],
  [10, 88, 70, 96, 38],
  [12, 92, 74, 100, 40],
  [14, 97, 79, 105, 42],
  [16, 102, 84, 110, 44],
];

export function SizeGuideModal() {
  const { setModal } = useStore();
  const [vals, setVals] = useState({ bust: '', waist: '', hip: '' });
  const [msg, setMsg] = useState(null);
  const findSize = () => {
    const bust = +vals.bust, waist = +vals.waist, hip = +vals.hip;
    if (!bust && !waist && !hip) {
      setMsg({ cls: 'msg err', text: 'Enter at least one measurement in centimetres.' });
      return;
    }
    let bestRow = SIZE_TABLE[2], bestScore = 1e9;
    SIZE_TABLE.forEach((r) => {
      let score = 0, n = 0;
      [[bust, r[1]], [waist, r[2]], [hip, r[3]]].forEach((pair) => {
        if (pair[0]) { score += Math.abs(pair[0] - pair[1]); n++; }
      });
      if (n && score / n < bestScore) { bestScore = score / n; bestRow = r; }
    });
    setMsg({
      cls: 'msg ok',
      text: `We recommend UK ${bestRow[0]} (bust ${bestRow[1]}cm · waist ${bestRow[2]}cm · hip ${bestRow[3]}cm). Between sizes in tailoring, size up.`,
    });
  };
  return (
    <>
      <ModalHead title="Size guide" sub="Garment measurements in centimetres. Between sizes? Our tailoring prefers the larger size." />
      <table>
        <tbody>
          <tr><th>UK</th><th>Bust</th><th>Waist</th><th>Hip</th><th>EU</th></tr>
          {SIZE_TABLE.map((r) => (
            <tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td></tr>
          ))}
        </tbody>
      </table>
      <h4 className="mono" style={{ margin: '1.8rem 0 .8rem' }}>Find my size</h4>
      <div className="formgrid">
        <div className="field">
          <label htmlFor="fmBust">Bust (cm)</label>
          <input id="fmBust" type="number" min="60" max="140" placeholder="88" value={vals.bust}
            onChange={(e) => setVals({ ...vals, bust: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="fmWaist">Waist (cm)</label>
          <input id="fmWaist" type="number" min="45" max="130" placeholder="70" value={vals.waist}
            onChange={(e) => setVals({ ...vals, waist: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="fmHip">Hip (cm)</label>
          <input id="fmHip" type="number" min="65" max="150" placeholder="96" value={vals.hip}
            onChange={(e) => setVals({ ...vals, hip: e.target.value })} />
        </div>
        <div className="field">
          <label>&nbsp;</label>
          <button className="btn" type="button" onClick={findSize}>Recommend my size</button>
        </div>
      </div>
      <p className={msg ? msg.cls : 'msg'}>{msg ? msg.text : ''}</p>
      <p style={{ color: 'var(--slate)' }}>
        <Link className="link-u" to="/size-guide" onClick={() => setModal(null)}>Full size guide page</Link> · Model wears UK 10.
      </p>
    </>
  );
}

export function InstalmentsModal({ p, onAdd }) {
  const [term, setTerm] = useState(4);
  const per = p.price / term;
  const now = new Date();
  const rows = Array.from({ length: term }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() + i, now.getDate());
    return (
      <div className="totrow" key={i}>
        <span>
          Payment {i + 1} · {d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
          {i === 0 ? ' · today' : ''}
        </span>
        <span className="price">{money(per)}</span>
      </div>
    );
  });
  return (
    <>
      <ModalHead title="Pay in instalments" sub={`${p.name} · ${money(p.price)} · interest-free, no fees when paid on time.`} />
      <div className="mono" style={{ color: 'var(--slate)' }}>Choose a term</div>
      <div className="term-row">
        {[2, 4, 6].map((t) => (
          <button key={t} className={term === t ? 'on' : ''} onClick={() => setTerm(t)}>
            {t} payments
          </button>
        ))}
      </div>
      <div className="schedule">
        {rows}
        <div className="totrow grand"><span>Total</span><span className="price">{money(p.price)}</span></div>
      </div>
      <p style={{ color: 'var(--slate)', fontSize: '.9rem' }}>
        Demo only. Instalments are illustrated here and confirmed at checkout. Subject to status with a real provider.
      </p>
      <button className="btn" style={{ width: '100%' }} onClick={onAdd}>
        Add to basket · {term} × {money(per)}
      </button>
    </>
  );
}

export function LegalModal({ kind }) {
  if (kind === 'privacy')
    return (
      <>
        <ModalHead title="Privacy" sub="How Velourine London handles your information." />
        <p>We collect only what an order needs: your name, address, email and order history. Card payments are processed by our payment provider; we never see or store full card numbers.</p>
        <p>Essential cookies run the basket and checkout. Analytics cookies run only with your consent, and we use no advertising trackers. You can request a copy or deletion of your data at any time via hello@velourine.example.</p>
        <p style={{ color: 'var(--slate)' }}>Concept store for portfolio demonstration. No real data is collected or stored.</p>
      </>
    );
  return (
    <>
      <ModalHead title="Terms" sub="The short, plain-English version." />
      <p>Prices are in GBP and include VAT. Standard UK delivery is £4.95 and free over £150; next-day delivery is £7.95 when you order by 2pm Monday to Thursday.</p>
      <p>You have 60 days to return or exchange unworn items free of charge. Beauty items must be unopened unless faulty. Garments and bags include a two-year repair promise.</p>
      <p style={{ color: 'var(--slate)' }}>Concept store for portfolio demonstration. No real orders are taken.</p>
    </>
  );
}
