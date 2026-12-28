import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data.js';
import { byId, emailOK, money, useStore } from '../store.jsx';
import { Grid, LineItem, Newsletter, Steps, Summary, Timeline } from '../components/ui.jsx';

function PromoForm({ idSuffix }) {
  const { applyPromo } = useStore();
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  return (
    <>
      <form
        className="promo"
        onSubmit={(e) => {
          e.preventDefault();
          if (!applyPromo(code)) setErr('That code is not valid. Check the spelling and try again.');
        }}
      >
        <input
          id={`promoInput${idSuffix}`}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Promo code (try VELOURINE10)"
          aria-label="Promo code"
        />
        <button className="btn ghost" type="submit">Apply</button>
      </form>
      <p className="msg err">{err}</p>
    </>
  );
}

export function CartPage() {
  const { cart, promo, totals } = useStore();
  if (!cart.length)
    return (
      <div className="wrap">
        <div className="pagehead"><h1>Your basket</h1></div>
        <section>
          <div className="empty">
            <h3>Your basket is empty</h3>
            <p>Beautiful things await in the collection.</p>
            <Link className="btn" to="/shop">Start shopping</Link>
          </div>
        </section>
      </div>
    );
  const t = totals();
  const toFree = Math.max(0, 150 - (t.sub - t.disc));
  return (
    <div className="wrap">
      <div className="pagehead">
        <div className="crumbs"><Link to="/">Home</Link> / Basket</div>
        <h1>Your basket</h1>
        <p>{toFree > 0 ? <>Add <b>{money(toFree)}</b> more for free standard delivery.</> : 'Free standard delivery unlocked.'}</p>
        <div className="progress" style={{ maxWidth: 480 }}>
          <i style={{ width: `${Math.min(100, ((t.sub - t.disc) / 150) * 100)}%` }}></i>
        </div>
      </div>
      <section>
        <div className="checkout" style={{ paddingTop: 0 }}>
          <div>
            {cart.map((i) => (
              <LineItem key={i.id + i.variant + (i.colour || '') + i.gift} i={i} />
            ))}
            <p style={{ marginTop: '1.4rem' }}>
              <Link className="link-u" to="/shop">← Continue shopping</Link>
            </p>
          </div>
          <div className="panel">
            <h3 style={{ marginBottom: '1rem' }}>Order summary</h3>
            {promo ? <p className="msg ok">Promo VELOURINE10 applied: 10% off.</p> : <PromoForm idSuffix="2" />}
            <Summary />
            <Link className="btn" style={{ width: '100%' }} to="/checkout">Proceed to checkout</Link>
            <p className="hint" style={{ color: 'var(--muted)', fontSize: '.86rem', textAlign: 'center' }}>
              Demo checkout. No real payment is taken.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CheckoutPage() {
  const {
    cart, promo, totals, checkoutMethod, setCheckoutMethod, applyPromo,
    setOrders, setLastOrder, user, setUser, setCart, setPromo,
  } = useStore();
  const navigate = useNavigate();
  const [vals, setVals] = useState({
    fName: 'Amara', lName: 'Okafor', email: 'amara@example.co.uk',
    addr: 'Flat 4, 22 Canonbury Lane', city: 'London', postcode: 'N1 2AS',
    cardNum: '', cardExp: '', cardCvc: '', gift: '',
  });
  const [bad, setBad] = useState({});
  const [msg, setMsg] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [promoErr, setPromoErr] = useState('');

  if (!cart.length)
    return (
      <div className="wrap">
        <div className="pagehead"><h1>Checkout</h1></div>
        <section>
          <div className="empty">
            <h3>Your basket is empty</h3>
            <p>Add something beautiful first.</p>
            <Link className="btn" to="/shop">Shop the collection</Link>
          </div>
        </section>
      </div>
    );

  const t0 = totals();
  const methods = {
    standard: {
      label: 'Standard delivery',
      desc: '2–4 working days · Royal Mail tracked',
      fee: t0.sub - (promo ? t0.sub * 0.1 : 0) >= 150 ? 0 : 4.95,
    },
    nextday: { label: 'Next-day delivery', desc: 'Order by 2pm · DPD, signature on arrival', fee: 7.95 },
    collect: { label: 'Click & collect · Marylebone', desc: '14 Chiltern Street · ready in ~4 hours', fee: 0 },
  };
  const fee = methods[checkoutMethod].fee;

  const set = (k, v) => setVals((prev) => ({ ...prev, [k]: v }));
  const field = (id, label, props, errText) => (
    <div className={`field ${props.full ? 'full' : ''} ${bad[id] ? 'bad' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <input id={id} value={vals[id]} onChange={(e) => set(id, e.target.value)} {...props.attrs} />
      <span className="ferr">{errText}</span>
    </div>
  );

  const submit = (e) => {
    e.preventDefault();
    const pc = vals.postcode.trim().toUpperCase();
    const [mm, yy] = vals.cardExp.split('/').map(Number);
    const now = new Date();
    const expOK = mm >= 1 && mm <= 12 && yy >= 0 && (2000 + yy > now.getFullYear() || (2000 + yy === now.getFullYear() && mm >= now.getMonth() + 1));
    const b = {
      fName: !vals.fName.trim(),
      lName: !vals.lName.trim(),
      email: !emailOK(vals.email),
      addr: vals.addr.trim().length < 5,
      city: !vals.city.trim(),
      postcode: !/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/.test(pc),
      cardNum: vals.cardNum.replace(/\D/g, '').length !== 16,
      cardExp: !expOK,
      cardCvc: vals.cardCvc.length < 3,
    };
    setBad(b);
    if (Object.values(b).some(Boolean)) {
      setMsg('Please fix the highlighted fields and try again.');
      const firstBad = Object.keys(b).find((k) => b[k]);
      const el = document.getElementById(firstBad);
      if (el) el.focus();
      return;
    }
    const t = totals(fee);
    const order = {
      id: 'VL-' + Math.floor(10000 + Math.random() * 89999),
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'Confirmed',
      stage: 0,
      total: t.total,
      sub: t.sub,
      disc: t.disc,
      fee,
      method: methods[checkoutMethod].label,
      eta:
        checkoutMethod === 'nextday'
          ? 'Arriving tomorrow'
          : checkoutMethod === 'collect'
            ? 'Ready to collect in ~4 hours'
            : 'Arriving in 2–4 working days',
      name: vals.fName.trim() + ' ' + vals.lName.trim(),
      email: vals.email.trim(),
      giftNote: vals.gift.trim(),
      address: vals.addr.trim() + ', ' + vals.city.trim() + ' ' + pc,
      items: cart.map((i) => [
        byId(i.id).name,
        i.variant + (i.colour && i.colour !== i.variant ? ' · ' + i.colour : '') + (i.gift ? ' · Gift wrapped' : ''),
        i.qty,
        i.id,
        byId(i.id).price,
      ]),
    };
    setOrders((prev) => [order, ...prev]);
    setLastOrder(order);
    if (!user) setUser({ name: order.name, email: order.email });
    setCart([]);
    setPromo(null);
    navigate('/confirmation');
  };

  return (
    <div className="wrap">
      <div className="pagehead">
        <div className="crumbs"><Link to="/cart">Basket</Link> / Checkout</div>
        <h1>Checkout</h1>
        <Steps current={1} />
        <p style={{ marginTop: '1.2rem' }}>
          Demo checkout for portfolio purposes. Card details are validated in your browser only and{' '}
          <b>no payment is taken</b>. Use test card <b>4242 4242 4242 4242</b>.
        </p>
      </div>
      <form noValidate onSubmit={submit}>
        <div className="checkout">
          <div>
            <div className="panel" style={{ marginBottom: '1.4rem' }}>
              <h3 style={{ marginBottom: '1.2rem' }}>Details &amp; delivery</h3>
              <div className="formgrid">
                {field('fName', 'First name', { attrs: { autoComplete: 'given-name' } }, 'Please enter your first name.')}
                {field('lName', 'Last name', { attrs: { autoComplete: 'family-name' } }, 'Please enter your last name.')}
                {field('email', 'Email', { full: true, attrs: { type: 'email', autoComplete: 'email' } }, 'Enter a valid email for your confirmation.')}
                {field('addr', 'Address', { full: true, attrs: { autoComplete: 'street-address' } }, 'Please enter your address.')}
                {field('city', 'Town / city', { attrs: { autoComplete: 'address-level2' } }, 'Please enter your town or city.')}
                <div className={`field ${bad.postcode ? 'bad' : ''}`}>
                  <label htmlFor="postcode">Postcode</label>
                  <input
                    id="postcode"
                    autoComplete="postal-code"
                    value={vals.postcode}
                    style={{ textTransform: 'uppercase' }}
                    onChange={(e) => set('postcode', e.target.value)}
                  />
                  <span className="ferr">Enter a valid UK postcode, e.g. N1 2AS.</span>
                </div>
              </div>
            </div>
            <div className="panel" style={{ marginBottom: '1.4rem' }}>
              <h3 style={{ marginBottom: '1.2rem' }}>Delivery method</h3>
              {Object.entries(methods).map(([k, m]) => (
                <label className="radio-card" key={k}>
                  <input
                    type="radio"
                    name="method"
                    value={k}
                    aria-label={m.label}
                    checked={checkoutMethod === k}
                    onChange={() => setCheckoutMethod(k)}
                  />
                  <span>
                    <b>{m.label}</b>
                    <small>{m.desc}</small>
                  </span>
                  <span className="r">{m.fee === 0 ? 'Free' : money(m.fee)}</span>
                </label>
              ))}
            </div>
            <div className="panel">
              <h3 style={{ marginBottom: '1.2rem' }}>2 · Payment <span className="status">Demo</span></h3>
              <div className="formgrid">
                <div className={`field full ${bad.cardNum ? 'bad' : ''}`}>
                  <label htmlFor="cardNum">Card number</label>
                  <input
                    id="cardNum"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="4242 4242 4242 4242"
                    maxLength="19"
                    value={vals.cardNum}
                    onChange={(e) =>
                      set('cardNum', e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim())
                    }
                  />
                  <span className="ferr">Enter a 16-digit card number (test card: 4242 4242 4242 4242).</span>
                </div>
                <div className={`field ${bad.cardExp ? 'bad' : ''}`}>
                  <label htmlFor="cardExp">Expiry (MM/YY)</label>
                  <input
                    id="cardExp"
                    inputMode="numeric"
                    placeholder="12/28"
                    maxLength="5"
                    value={vals.cardExp}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, '').slice(0, 4);
                      set('cardExp', v.length > 2 ? v.slice(0, 2) + '/' + v.slice(2) : v);
                    }}
                  />
                  <span className="ferr">Enter a future expiry date.</span>
                </div>
                <div className={`field ${bad.cardCvc ? 'bad' : ''}`}>
                  <label htmlFor="cardCvc">CVC</label>
                  <input
                    id="cardCvc"
                    inputMode="numeric"
                    placeholder="123"
                    maxLength="4"
                    value={vals.cardCvc}
                    onChange={(e) => set('cardCvc', e.target.value.replace(/\D/g, '').slice(0, 4))}
                  />
                  <span className="ferr">Enter the 3-digit CVC.</span>
                </div>
                <div className="field full">
                  <label htmlFor="gift">Gift note (optional)</label>
                  <input
                    id="gift"
                    placeholder="Handwritten on our signature card"
                    value={vals.gift}
                    onChange={(e) => set('gift', e.target.value)}
                  />
                </div>
              </div>
              <p className="hint" style={{ color: 'var(--muted)' }}>
                This is a demonstration checkout. Nothing is charged and no card data leaves your browser.
              </p>
            </div>
          </div>
          <div className="panel">
            <h3 style={{ marginBottom: '1rem' }}>Order summary</h3>
            {cart.map((i) => (
              <LineItem key={i.id + i.variant + (i.colour || '') + i.gift} i={i} editable={false} />
            ))}
            {promo ? (
              <p className="msg ok">VELOURINE10 applied: 10% off.</p>
            ) : (
              <>
                <div className="promo">
                  <input
                    id="promoInput3"
                    placeholder="Promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  <button
                    className="btn ghost"
                    type="button"
                    onClick={() => {
                      if (!applyPromo(promoCode))
                        setPromoErr('That code is not valid. Check the spelling and try again.');
                    }}
                  >
                    Apply
                  </button>
                </div>
                <p className="msg err">{promoErr}</p>
              </>
            )}
            <Summary deliveryFee={fee} />
            <button className="btn" style={{ width: '100%' }} type="submit">
              Place order · {money(totals(fee).total)}
            </button>
            <p className="msg err">{msg}</p>
          </div>
        </div>
      </form>
    </div>
  );
}

export function ConfirmationPage() {
  const { lastOrder: o } = useStore();
  if (!o)
    return (
      <div className="wrap">
        <section>
          <div className="empty">
            <h3>No recent order</h3>
            <p>When you place an order, your confirmation will appear here.</p>
            <Link className="btn" to="/shop">Shop the collection</Link>
          </div>
        </section>
      </div>
    );
  return (
    <div className="wrap">
      <Steps current={3} />
      <section style={{ textAlign: 'center', paddingBottom: '1rem' }}>
        <span className="eyebrow">Order confirmed</span>
        <h1 style={{ fontSize: 'clamp(2.6rem,6vw,4rem)', margin: '.7rem 0', textTransform: 'uppercase' }}>
          Thank you, {o.name.split(' ')[0]}.
        </h1>
        <p style={{ maxWidth: 560, margin: '0 auto' }}>
          Order <b>{o.id}</b> is confirmed. A confirmation email is on its way to <b>{o.email}</b> (demo: nothing was actually sent or charged).
        </p>
        {o.address ? (
          <p style={{ color: 'var(--muted)' }}>
            {o.method.includes('collect') ? 'Collect from' : 'Deliver to'}:{' '}
            {o.method.includes('collect') ? '14 Chiltern Street, London W1U 7PY' : o.address}
            {o.giftNote ? ' · Gift note: “' + o.giftNote + '”' : ''}
          </p>
        ) : null}
      </section>
      <div className="checkout" style={{ paddingTop: '1rem' }}>
        <div className="panel">
          <h3>What happens next</h3>
          <Timeline o={o} />
          <p><b>{o.method}</b> · {o.eta}</p>
          <p style={{ color: 'var(--muted)' }}>
            Track this order any time in your account. Changed your mind? You have 60 days, free returns.
          </p>
          <div style={{ display: 'flex', gap: '.7rem', flexWrap: 'wrap' }}>
            <Link className="btn" to="/account">Track in my account</Link>
            <Link className="btn ghost" to="/shop">Continue shopping</Link>
          </div>
        </div>
        <div className="panel">
          <h3 style={{ marginBottom: '1rem' }}>Your order</h3>
          {o.items.map((i, idx) => (
            <div className="line-item" key={idx}>
              <img src={byId(i[3]).img} alt="" />
              <div>
                <h4>{i[0]}</h4>
                <div className="sub">{i[1]} · Qty {i[2]}</div>
              </div>
              <div className="price">{money(i[4] * i[2])}</div>
            </div>
          ))}
          <div className="totrow"><span>Subtotal</span><span>{money(o.sub)}</span></div>
          {o.disc ? (
            <div className="totrow" style={{ color: 'var(--ok)' }}>
              <span>VELOURINE10</span><span>−{money(o.disc)}</span>
            </div>
          ) : null}
          <div className="totrow"><span>Delivery</span><span>{o.fee === 0 ? 'Free' : money(o.fee)}</span></div>
          <div className="totrow grand"><span>Paid (demo)</span><span>{money(o.total)}</span></div>
        </div>
      </div>
    </div>
  );
}

export function AccountPage() {
  const {
    user, setUser, orders, wishlist, addresses, setAddresses,
    accountTab, setAccountTab, addToCart, setDrawerOpen, toast,
  } = useStore();
  const [si, setSi] = useState({ email: 'amara@example.co.uk', pass: 'velourine' });
  const [siBad, setSiBad] = useState({});
  const [addr, setAddr] = useState({ label: '', line: '' });
  const [addrBad, setAddrBad] = useState({});

  if (!user)
    return (
      <div className="wrap">
        <div className="pagehead">
          <div className="crumbs"><Link to="/">Home</Link> / Account</div>
          <h1>My account</h1>
          <p>Orders, tracking, wishlist and addresses in one place.</p>
        </div>
        <section>
          <div className="grid g2">
            <form
              className="panel"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                const b = { email: !emailOK(si.email), pass: si.pass.length < 4 };
                setSiBad(b);
                if (b.email || b.pass) return;
                setUser({ name: 'Amara Okafor', email: si.email.trim() });
                toast('Welcome back, Amara.');
              }}
            >
              <h3 style={{ marginBottom: '1rem' }}>Sign in</h3>
              <p style={{ color: 'var(--muted)' }}>
                Demo account prefilled. Just press sign in. Any password of 4+ characters works; nothing is stored.
              </p>
              <div className={`field ${siBad.email ? 'bad' : ''}`} style={{ marginBottom: '1rem' }}>
                <label htmlFor="siEmail">Email</label>
                <input id="siEmail" type="email" value={si.email} onChange={(e) => setSi({ ...si, email: e.target.value })} />
                <span className="ferr">Enter a valid email.</span>
              </div>
              <div className={`field ${siBad.pass ? 'bad' : ''}`}>
                <label htmlFor="siPass">Password</label>
                <input id="siPass" type="password" value={si.pass} onChange={(e) => setSi({ ...si, pass: e.target.value })} />
                <span className="ferr">Password needs at least 4 characters.</span>
              </div>
              <button className="btn" style={{ width: '100%', marginTop: '1.3rem' }} type="submit">Sign in</button>
              <p className="msg"></p>
            </form>
            <div className="panel">
              <h3>Why join?</h3>
              <ul style={{ color: 'var(--muted)', fontSize: '1.02rem' }}>
                <li>Order tracking from studio to doorstep</li>
                <li>Wishlist that follows you across the store</li>
                <li>Early access to limited pieces and the sample sale</li>
                <li>10% off your first order with VELOURINE10</li>
              </ul>
              <Link className="btn ghost" to="/shop">Browse as a guest</Link>
            </div>
          </div>
        </section>
      </div>
    );

  const tabs = [['orders', 'Orders'], ['wishlist', 'Wishlist'], ['addresses', 'Addresses']];
  let body = null;
  if (accountTab === 'orders')
    body = orders.map((o) => (
      <div className="panel" style={{ marginBottom: '1.3rem' }} key={o.id}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '.6rem' }}>
          <div>
            <b style={{ fontSize: '1.1rem' }}>Order {o.id}</b> · {o.date} · {o.method}
          </div>
          <span className={`status ${o.stage >= 2 ? 'ship' : ''}`}>{o.status}</span>
        </div>
        <Timeline o={o} />
        {o.items.map((i, idx) => (
          <div className="totrow" key={idx}>
            <span>{i[0]} <span style={{ color: 'var(--muted)' }}>({i[1]}) × {i[2]}</span></span>
            <span>{money(i[4] ? i[4] * i[2] : i[3] * i[2])}</span>
          </div>
        ))}
        <div className="totrow grand"><span>Total</span><span>{money(o.total)}</span></div>
        {o.stage === 3 ? (
          <button
            className="btn ghost"
            style={{ marginTop: '.8rem' }}
            onClick={() => {
              o.items.forEach((i) => {
                const p = PRODUCTS.find((x) => x.name === i[0]);
                if (p) addToCart(p.id, i[1], i[2], false);
              });
              setDrawerOpen(true);
            }}
          >
            Buy again
          </button>
        ) : null}
      </div>
    ));
  if (accountTab === 'wishlist') {
    const list = [...wishlist].map(byId).filter(Boolean);
    body = list.length ? (
      <Grid list={list} cls="g3" />
    ) : (
      <div className="empty">
        <h3>Your wishlist is empty</h3>
        <p>Tap the heart on any piece to save it here.</p>
        <Link className="btn" to="/shop">Discover pieces</Link>
      </div>
    );
  }
  if (accountTab === 'addresses')
    body = (
      <>
        <div className="grid g2">
          {addresses.map((a, i) => (
            <div className="panel" key={i}>
              <span className="eyebrow">{a.label}</span>
              <p style={{ fontSize: '1.05rem' }}>{a.line}</p>
              <button
                className="link-u"
                onClick={() => {
                  setAddresses(addresses.filter((_, x) => x !== i));
                  toast('Address removed.');
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <form
          className="panel"
          style={{ marginTop: '1.4rem' }}
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const b = { label: !addr.label.trim(), line: addr.line.trim().length < 10 };
            setAddrBad(b);
            if (b.label || b.line) return;
            setAddresses([...addresses, { label: addr.label.trim(), line: addr.line.trim() }]);
            setAddr({ label: '', line: '' });
            toast('Address saved.');
          }}
        >
          <h3 style={{ marginBottom: '1rem' }}>Add an address</h3>
          <div className="formgrid">
            <div className={`field ${addrBad.label ? 'bad' : ''}`}>
              <label htmlFor="aLabel">Label</label>
              <input id="aLabel" placeholder="Home, Work…" value={addr.label} onChange={(e) => setAddr({ ...addr, label: e.target.value })} />
              <span className="ferr">Give it a label.</span>
            </div>
            <div className={`field ${addrBad.line ? 'bad' : ''}`}>
              <label htmlFor="aLine">Address &amp; postcode</label>
              <input id="aLine" placeholder="1 Example Street, London W1U 7PY" value={addr.line} onChange={(e) => setAddr({ ...addr, line: e.target.value })} />
              <span className="ferr">Enter the full address.</span>
            </div>
          </div>
          <button className="btn" style={{ marginTop: '1rem' }} type="submit">Save address</button>
          <p className="msg"></p>
        </form>
      </>
    );

  return (
    <div className="wrap">
      <div className="pagehead">
        <div className="crumbs"><Link to="/">Home</Link> / Account</div>
        <h1>Welcome back, {user.name.split(' ')[0]}</h1>
        <p>
          {user.email} · Velourine Circle member since 2024 ·{' '}
          <button
            className="link-u"
            onClick={() => {
              setUser(null);
              setAccountTab('orders');
              toast('Signed out. See you soon.');
            }}
          >
            Sign out
          </button>
        </p>
      </div>
      <div className="tabs">
        {tabs.map((t) => (
          <button
            key={t[0]}
            className={`chip ${accountTab === t[0] ? 'on' : ''}`}
            onClick={() => setAccountTab(t[0])}
          >
            {t[1]}
            {t[0] === 'orders' ? ` (${orders.length})` : ''}
            {t[0] === 'wishlist' ? ` (${wishlist.size})` : ''}
          </button>
        ))}
      </div>
      <div style={{ paddingBottom: '4.5rem' }}>{body}</div>
    </div>
  );
}

export function WishlistPage() {
  const { wishlist } = useStore();
  const list = [...wishlist].map(byId).filter(Boolean);
  return (
    <>
      <div className="wrap">
        <div className="pagehead">
          <div className="crumbs"><Link to="/">Home</Link> / Wishlist</div>
          <h1>Wishlist</h1>
          <p>{list.length} saved piece{list.length === 1 ? '' : 's'}. Hearts follow you around the store this session.</p>
        </div>
        <section>
          {list.length ? (
            <Grid list={list} />
          ) : (
            <div className="empty">
              <h3>Nothing saved yet</h3>
              <p>Tap the heart on any product to keep it here.</p>
              <Link className="btn" to="/shop">Start discovering</Link>
            </div>
          )}
        </section>
      </div>
      <Newsletter />
    </>
  );
}

export function AdminPage() {
  const { orders, setOrders, toast } = useStore();
  const revenue = orders.reduce((a, o) => a + o.total, 0);
  const stages = ['Confirmed', 'Preparing', 'Dispatched', 'Delivered'];
  return (
    <div className="wrap">
      <div className="pagehead">
        <span className="eyebrow">Studio demo</span>
        <h1>Orders admin</h1>
        <p>A glimpse of the merchant side: every order placed in this demo appears here, and status changes update the customer's tracking timeline instantly.</p>
      </div>
      <div className="stats" style={{ margin: '2rem 0' }}>
        <div><b>{orders.length}</b><span>Orders</span></div>
        <div><b>{money(revenue)}</b><span>Revenue (demo)</span></div>
        <div><b>{orders.filter((o) => o.stage < 3).length}</b><span>In fulfilment</span></div>
        <div><b>{PRODUCTS.filter((p) => p.stock === 0).length}</b><span>Sold-out lines</span></div>
      </div>
      <section style={{ paddingTop: 0 }}>
        <div>
          <table className="admin-table">
            <tbody>
              <tr><th>Order</th><th>Date</th><th>Items</th><th>Method</th><th>Total</th><th>Status</th></tr>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td><b>{o.id}</b></td>
                  <td>{o.date}</td>
                  <td>
                    {o.items.map((i, idx) => (
                      <span key={idx}>{i[0]} × {i[2]}{idx < o.items.length - 1 ? <br /> : null}</span>
                    ))}
                  </td>
                  <td>{o.method}</td>
                  <td>{money(o.total)}</td>
                  <td>
                    <select
                      aria-label={`Status for ${o.id}`}
                      style={{ border: '1px solid var(--sand)', background: '#fff', padding: '.6rem', minHeight: 44 }}
                      value={o.stage}
                      onChange={(e) => {
                        const stage = +e.target.value;
                        setOrders(orders.map((x) => (x.id === o.id ? { ...x, stage, status: stages[stage] } : x)));
                        toast(`${o.id} is now “${stages[stage]}”. Customer tracking updated.`);
                      }}
                    >
                      {stages.map((s, i) => (
                        <option key={s} value={i}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ color: 'var(--muted)' }}>
          Try it: place an order, then move it to “Dispatched” here and check the tracking timeline in{' '}
          <Link className="link-u" to="/account">My account</Link>.
        </p>
      </section>
    </div>
  );
}
