import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { COLOURS, IMG, LOOKS, PRODUCTS, REVIEWS, SIZES } from '../data.js';
import { byId, emailOK, lookTotal, money, useStore } from '../store.jsx';
import {
  Grid, HeartSVG, InstalmentsModal, SizeGuideModal, Stars, Swatches,
} from '../components/ui.jsx';
import { NotFound } from './Misc.jsx';

export function ProductPage() {
  const { id } = useParams();
  const p = byId(id);
  const { wishlist, toggleWish, addToCart, setRecent, setModal, addLook } = useStore();
  const [variant, setVariant] = useState(null);
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);
  const [colour, setColour] = useState(0);
  const [gift, setGift] = useState(false);
  const [variantMsg, setVariantMsg] = useState('');
  const [variantErr, setVariantErr] = useState(false);
  const [waitEmail, setWaitEmail] = useState('');
  const [waitMsg, setWaitMsg] = useState(null);
  const [addedReviews, setAddedReviews] = useState([]);
  const [rev, setRev] = useState({ name: '', stars: '5', text: '' });
  const [revMsg, setRevMsg] = useState(null);
  const variantRowRef = useRef(null);

  useEffect(() => {
    setVariant(null);
    setQty(1);
    setImgIdx(0);
    setColour(0);
    setGift(false);
    setVariantMsg('');
    setVariantErr(false);
    setWaitEmail('');
    setWaitMsg(null);
    setAddedReviews([]);
    setRev({ name: '', stars: '5', text: '' });
    setRevMsg(null);
    if (p) setRecent((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 8));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!p) return <NotFound />;

  const lookForImg = LOOKS.find((l) => l.items.some((it) => it[0] === id));
  const gallery = [p.img, lookForImg ? lookForImg.img : p.alt, IMG.boutique];
  const related = PRODUCTS.filter((x) => x.id !== id && (x.cat === p.cat || x.sub === p.sub)).slice(0, 4);
  const lookIdx = Math.max(0, LOOKS.findIndex((l) => l.items.some((it) => it[0] === id)));
  const look = LOOKS[lookIdx];
  const colourName = (COLOURS[p.id] || [['Black']])[colour][0];
  const baseReviews = REVIEWS.default.map((r, i, a) => a[(i + id.length) % a.length]);

  const stockLine =
    p.stock === 0 ? (
      <p className="stock out">Sold out. Join the waitlist below and we will email you first.</p>
    ) : variant && p.low.includes(variant) ? (
      <p className="stock low">Low stock in {variant}: only a few remaining.</p>
    ) : p.stock <= 5 ? (
      <p className="stock low">Low stock: only a few remaining.</p>
    ) : (
      <p className="stock in">In stock · Order by 2pm for next-day delivery</p>
    );

  const chooseVariant = (v) => {
    setVariant(v);
    setVariantMsg('');
    setVariantErr(false);
    const ci = (COLOURS[p.id] || []).findIndex((c) => c[0] === v);
    if (['Colour', 'Shade', 'Colourway'].includes(p.vlabel) && ci >= 0) setColour(ci);
  };

  const chooseColour = (i) => {
    setColour(i);
    const cname = (COLOURS[p.id] || [])[i][0];
    if (['Colour', 'Shade', 'Colourway'].includes(p.vlabel) && p.variants.includes(cname) && !p.out.includes(cname)) {
      setVariant(cname);
      setVariantMsg('');
      setVariantErr(false);
    }
  };

  const addFromPDP = () => {
    if (!variant) {
      setVariantMsg('Please choose a ' + p.vlabel.toLowerCase() + ' first. We would rather not guess.');
      setVariantErr(true);
      const vr = variantRowRef.current;
      if (vr) {
        vr.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const first = vr.querySelector('button:not([disabled])');
        if (first) first.focus({ preventScroll: true });
      }
      return false;
    }
    addToCart(p.id, variant, qty, true, { colour: colourName, gift });
    return true;
  };

  const openInstalments = () =>
    setModal(
      <InstalmentsModal
        p={p}
        onAdd={() => {
          setModal(null);
          addFromPDP();
        }}
      />,
    );

  return (
    <>
      <div className="wrap">
        <div className="crumbs" style={{ paddingTop: '1.6rem' }}>
          <Link to="/">Home</Link> / <Link to={`/shop?cat=${p.cat}`}>{p.cat}</Link> /{' '}
          <Link to={`/shop?cat=${p.sub}`}>{p.sub}</Link> / {p.name}
        </div>
        <div className="pdp">
          <div className="gallery">
            <div className="main">
              <img src={gallery[imgIdx]} alt={p.name} />
            </div>
            <div className="thumbs">
              {gallery.map((g, i) => (
                <button
                  key={i}
                  className={imgIdx === i ? 'on' : ''}
                  onClick={() => setImgIdx(i)}
                  aria-label={`View ${['product photo', 'styled look', 'Marylebone boutique'][i]}`}
                >
                  <img src={g} alt="" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="eyebrow">{p.sub}</span>
            <h1>{p.name}</h1>
            <Stars r={p.rating} n={p.reviews} />
            <div className="price-row">
              <span className="price">{p.was ? <s>{money(p.was)}</s> : null}{money(p.price)}</span>
              {p.was ? <span className="save-tag">Save {money(p.was - p.price)}</span> : null}
            </div>
            <div className="instal-box">
              <div>
                <b>4 × {money(p.price / 4)}</b>
                <span>Pay in instalments, interest-free</span>
              </div>
              <button className="link-u mono" onClick={openInstalments}>How it works</button>
            </div>
            <p style={{ fontSize: '1.02rem' }}>{p.desc}</p>
            {stockLine}
            <div className="vlabel">
              <span>Colour: {colourName}</span>
            </div>
            <Swatches p={p} interactive colourIdx={colour} onColour={chooseColour} />
            <div className="vlabel">
              <span>{p.vlabel}{variant ? ': ' + variant : ': choose one'}</span>
              {p.cat === 'Fashion' ? (
                <span className="links">
                  <button onClick={() => setModal(<SizeGuideModal />)}>Size guide</button> ·{' '}
                  <button onClick={() => setModal(<SizeGuideModal />)}>Find my size</button>
                </span>
              ) : null}
            </div>
            <div className={`vars ${variantErr ? 'err' : ''}`} ref={variantRowRef}>
              {p.variants.map((v) => (
                <button
                  key={v}
                  className={`var ${variant === v ? 'on' : ''}`}
                  disabled={p.out.includes(v)}
                  title={p.out.includes(v) ? 'Sold out' : undefined}
                  onClick={() => chooseVariant(v)}
                >
                  {v}{p.out.includes(v) ? ' · sold out' : ''}
                </button>
              ))}
            </div>
            <p className="msg err" role="alert">{variantMsg}</p>
            {p.variants === SIZES ? (
              <p className="mono" style={{ color: 'var(--slate)', marginTop: '.7rem' }}>
                True to size · Model wears UK 10
              </p>
            ) : null}
            <label className="gift-row">
              <input
                type="checkbox"
                checked={gift}
                onChange={(e) => setGift(e.target.checked)}
                aria-label="Add gift wrapping"
              />
              <span>
                <b>Gift wrapping</b>
                <span>Velourine signature box, ribbon and card, included free.</span>
              </span>
            </label>
            {p.stock > 0 ? (
              <>
                <div className="buyrow">
                  <span className="qty">
                    <button onClick={() => setQty(Math.max(1, Math.min(9, qty - 1)))} aria-label="Decrease quantity">−</button>
                    <b>{qty}</b>
                    <button onClick={() => setQty(Math.max(1, Math.min(9, qty + 1)))} aria-label="Increase quantity">+</button>
                  </span>
                  <button className="btn" style={{ flex: 1 }} onClick={addFromPDP}>
                    Add to basket · <span>{money(p.price * qty)}</span>
                  </button>
                  <button
                    className={`heart-sq ${wishlist.has(p.id) ? 'on' : ''}`}
                    onClick={() => toggleWish(p.id)}
                    aria-label={`${wishlist.has(p.id) ? 'Remove from' : 'Add to'} wishlist`}
                  >
                    <HeartSVG />
                  </button>
                </div>
                <button className="btn ghost instal-btn" onClick={openInstalments}>
                  Pay in instalments · 4 × {money(p.price / 4)}
                </button>
              </>
            ) : (
              <>
                <form
                  className="promo"
                  style={{ marginTop: '1.6rem' }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!emailOK(waitEmail))
                      setWaitMsg({ cls: 'msg err', text: 'Enter a valid email and we will write the moment it returns.' });
                    else {
                      setWaitMsg({ cls: 'msg ok', text: 'You are on the waitlist, first to know, we promise.' });
                      setWaitEmail('');
                    }
                  }}
                >
                  <input
                    type="email"
                    value={waitEmail}
                    onChange={(e) => setWaitEmail(e.target.value)}
                    placeholder="Email for restock alerts"
                    aria-label="Email for restock alerts"
                  />
                  <button className="btn" type="submit">Join waitlist</button>
                </form>
                <p className={waitMsg ? waitMsg.cls : 'msg'}>{waitMsg ? waitMsg.text : ''}</p>
                <button className="btn ghost" onClick={() => toggleWish(p.id)}>
                  {wishlist.has(p.id) ? 'Saved to wishlist' : 'Save to wishlist'}
                </button>
              </>
            )}
            <div className="delivery-lines">
              <p><b>Standard delivery</b> £4.95, free over £150 · Next-day £7.95 (order by 2pm)</p>
              <p><b>Returns</b> within 60 days, free of charge</p>
            </div>
            <details open>
              <summary>Description &amp; composition</summary>
              <p>{p.desc}</p>
              <p>{p.details}</p>
            </details>
            <details>
              <summary>Delivery &amp; returns</summary>
              <p>
                Standard UK delivery £4.95 (free over £150), 2–4 working days. Next-day £7.95 when you order by
                2pm, Monday–Thursday. Click &amp; collect from Marylebone is always free. 60 days to return or
                exchange with a prepaid label. Full details on our{' '}
                <Link className="link-u" to="/shipping">shipping page</Link>.
              </p>
            </details>
            <details>
              <summary>In-store availability</summary>
              <p>
                Marylebone studio, 14 Chiltern Street: {p.stock > 0 ? 'in stock in most sizes today' : 'currently sold out in store'}.
                Reserve by phone on 020 7946 0814 and collect within 4 hours.
              </p>
            </details>
            <details>
              <summary>Size guide</summary>
              <p>
                True to UK sizing.{' '}
                <button className="link-u" onClick={() => setModal(<SizeGuideModal />)}>
                  Open the size guide and size finder
                </button>{' '}
                or see the <Link className="link-u" to="/size-guide">full guide</Link>.
              </p>
            </details>
          </div>
        </div>
        <section style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <div>
              <span className="eyebrow">Shop the look</span>
              <h2>{look.name}</h2>
            </div>
            <Link className="link-u mono" to="/looks">All looks</Link>
          </div>
          <div className="look-grid">
            <div className="look-photo">
              <img src={look.img} alt={look.alt} style={{ height: 520 }} />
            </div>
            <div className="look-info">
              <p>{look.desc}</p>
              {look.items.map((it) => {
                const q = byId(it[0]);
                return (
                  <Link className="look-item" to={`/product/${q.id}`} key={it[0]}>
                    <img src={q.img} alt="" />
                    <span>
                      <h4>{q.name}</h4>
                      <span className="sub">{q.sub} · {(COLOURS[q.id] || [['Black']])[0][0]}</span>
                    </span>
                    <span className="price">{money(q.price)}</span>
                  </Link>
                );
              })}
              <button className="btn add-look" onClick={() => addLook(lookIdx)}>
                Add the look · {money(lookTotal(look))}
              </button>
            </div>
          </div>
        </section>
        <section style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <div>
              <span className="eyebrow">Bought together</span>
              <h2>Complete the set</h2>
            </div>
          </div>
          <Grid list={related} />
        </section>
        <section style={{ paddingTop: 0 }}>
          <div className="sec-head">
            <div>
              <span className="eyebrow">Customer reviews</span>
              <h2>{p.rating.toFixed(1)} from {p.reviews} reviews</h2>
            </div>
          </div>
          <div>
            {addedReviews.map((r, i) => (
              <div className="review" key={'new' + i}>
                <span className="stars">{'★'.repeat(r[2])}{'☆'.repeat(5 - r[2])}</span>
                <p>{r[3]}</p>
                <b>{r[0]}</b> · Just now · Verified buyer
              </div>
            ))}
            {baseReviews.map((r, i) => (
              <div className="review" key={i}>
                <span className="stars">{'★'.repeat(r[2])}{'☆'.repeat(5 - r[2])}</span>
                <p>{r[3]}</p>
                <b>{r[0]}</b> · {r[1]} · Verified buyer
              </div>
            ))}
          </div>
          <form
            className="panel"
            style={{ marginTop: '2rem' }}
            onSubmit={(e) => {
              e.preventDefault();
              const name = rev.name.trim();
              const text = rev.text.trim();
              if (!name || text.length < 4) {
                setRevMsg({ cls: 'msg err', text: 'Add your name and a few words of review.' });
                return;
              }
              setAddedReviews((prev) => [[name, '', +rev.stars, text], ...prev]);
              setRevMsg({ cls: 'msg ok', text: 'Thank you. Your review is live above.' });
              setRev({ name: '', stars: '5', text: '' });
            }}
          >
            <h3>Write a review</h3>
            <div className="formgrid" style={{ marginTop: '1.2rem' }}>
              <div className="field">
                <label htmlFor="revName">Your name</label>
                <input id="revName" required value={rev.name} onChange={(e) => setRev({ ...rev, name: e.target.value })} />
              </div>
              <div className="field">
                <label htmlFor="revStars">Rating</label>
                <select id="revStars" value={rev.stars} onChange={(e) => setRev({ ...rev, stars: e.target.value })}>
                  <option value="5">★★★★★</option>
                  <option value="4">★★★★☆</option>
                  <option value="3">★★★☆☆</option>
                  <option value="2">★★☆☆☆</option>
                  <option value="1">★☆☆☆☆</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="revText">Review</label>
                <textarea id="revText" rows="3" required value={rev.text} onChange={(e) => setRev({ ...rev, text: e.target.value })} />
              </div>
            </div>
            <button className="btn" style={{ marginTop: '1rem' }} type="submit">Publish review</button>
            <p className={revMsg ? revMsg.cls : 'msg'}>{revMsg ? revMsg.text : ''}</p>
          </form>
        </section>
      </div>
      {p.stock > 0 ? (
        <div className="sticky-bar">
          <span className="price">{money(p.price)}</span>
          <button className="btn" onClick={addFromPDP}>Add to basket</button>
        </div>
      ) : null}
    </>
  );
}
