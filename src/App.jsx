import { useEffect, useRef, useState } from 'react';
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { IMG, PRODUCTS } from './data.js';
import { money, useStore } from './store.jsx';
import { CloseSVG, HeartSVG, LegalModal, LineItem, MAX_OFF, Summary, Upsell } from './components/ui.jsx';
import { ClubPage, HomePage, LooksPage } from './pages/Home.jsx';
import { FiltersDrawer, ShopPage } from './pages/Shop.jsx';
import { ProductPage } from './pages/Product.jsx';
import {
  AboutPage, ArticlePage, CollectionPage, CollectionsPage, ContactPage, FaqPage,
  JournalPage, NotFound, ShippingPage, SizePage,
} from './pages/Misc.jsx';
import {
  AccountPage, AdminPage, CartPage, CheckoutPage, ConfirmationPage, WishlistPage,
} from './pages/Commerce.jsx';

const ANNOUNCE = [
  'Free UK delivery over £150',
  'Pay in instalments · 4 interest-free payments',
  'Personal stylist · free consultation',
  'Winter sale · up to ' + MAX_OFF + '% off selected styles',
];

function useNavKey() {
  const { pathname, search } = useLocation();
  const seg = pathname.split('/').filter(Boolean);
  if (seg[0] === 'looks') return 'looks';
  if (seg[0] === 'club') return 'club';
  if (seg[0] === 'shop') {
    const c = new URLSearchParams(search).get('cat') || 'All';
    if (c === 'New') return 'new';
    if (c === 'Sale') return 'sale';
    if (c === 'Beauty' || ['Skincare', 'Make-up', 'Fragrance'].includes(c)) return 'beauty';
    if (['Accessories', 'Bags', 'Jewellery'].includes(c)) return 'accessories';
    return 'clothing';
  }
  if (seg[0] === 'product') {
    const pr = PRODUCTS.find((p) => p.id === seg[1]);
    if (pr) {
      if (pr.cat === 'Beauty') return 'beauty';
      if (['Bags', 'Jewellery', 'Accessories'].includes(pr.sub)) return 'accessories';
      return 'clothing';
    }
  }
  return '';
}

function Shell() {
  const store = useStore();
  const {
    cart, wishlist, promo, toast, toastMsg, toastShow, drawerOpen, setDrawerOpen,
    searchOpen, setSearchOpen, filterOpen, modal, setModal, cookie, setCookie, totals, applyPromo,
  } = store;
  const location = useLocation();
  const nav = useNavKey();
  const [announceIdx, setAnnounceIdx] = useState(0);
  const [announceFade, setAnnounceFade] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOff, setMegaOff] = useState(true);
  const [searchQ, setSearchQ] = useState('');
  const [cookieVisible, setCookieVisible] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoErr, setPromoErr] = useState('');
  const searchInputRef = useRef(null);
  const firstRender = useRef(true);

  // Announce rotation (live: 4.2s, fade out 260ms before swapping)
  useEffect(() => {
    const id = setInterval(() => {
      setAnnounceFade(true);
      setTimeout(() => {
        setAnnounceIdx((i) => (i + 1) % ANNOUNCE.length);
        setAnnounceFade(false);
      }, 260);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  // Cookie notice after 900ms, once per session choice
  useEffect(() => {
    const id = setTimeout(() => {
      if (!cookie) setCookieVisible(true);
    }, 900);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Route change: scroll top, close mobile menu, mega off, blur header focus
  useEffect(() => {
    setMobileOpen(false);
    setMegaOff(true);
    if (document.activeElement && document.activeElement.closest && document.activeElement.closest('header.site')) {
      document.activeElement.blur();
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    firstRender.current = false;
  }, [location.pathname, location.search]);

  // Body classes: lock behind overlays, has-sticky on product
  useEffect(() => {
    document.body.classList.toggle('lock', !!(drawerOpen || filterOpen || modal || searchOpen));
  }, [drawerOpen, filterOpen, modal, searchOpen]);
  useEffect(() => {
    document.body.classList.toggle('has-sticky', location.pathname.startsWith('/product/'));
  }, [location.pathname]);

  // Escape closes overlays
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setModal(null);
        store.setFilterOpen(false);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchInputRef.current && searchInputRef.current.focus(), 50);
  }, [searchOpen]);

  const cartCount = cart.reduce((a, i) => a + i.qty, 0);
  const t = totals();
  const toFree = Math.max(0, 150 - (t.sub - t.disc));
  const searchList = searchQ.trim()
    ? PRODUCTS.filter((p) =>
        (p.name + ' ' + p.cat + ' ' + p.sub + ' ' + p.desc).toLowerCase().includes(searchQ.trim().toLowerCase()),
      ).slice(0, 8)
    : [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 4);

  const navLink = (to, key, label, extraClass = '') => (
    <Link to={to} className={`${extraClass} ${nav === key ? 'on' : ''}`.trim()} onClick={() => setMegaOff(true)}>
      {label}
    </Link>
  );

  return (
    <>
      <div className="announce">
        <span className={announceFade ? 'fade' : ''}>{ANNOUNCE[announceIdx]}</span>
      </div>
      <header className={`site ${megaOff ? 'mega-off' : ''}`}>
        <div className="wrap nav">
          <button className="iconbtn burger" aria-label="Open menu" onClick={() => setMobileOpen(!mobileOpen)}>
            <svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
          </button>
          <nav id="mainnav" aria-label="Main">
            {navLink('/shop?cat=New', 'new', 'New')}
            <span
              className="has-mega"
              onMouseEnter={() => setMegaOff(false)}
              onFocus={() => setMegaOff(false)}
            >
              {navLink('/shop?cat=Fashion', 'clothing', 'Clothing')}
              <span className="mega">
                <span>
                  <h4>Clothing</h4>
                  <Link to="/shop?cat=Outerwear">Outerwear</Link>
                  <Link to="/shop?cat=Tailoring">Tailoring</Link>
                  <Link to="/shop?cat=Dresses">Dresses</Link>
                  <Link to="/shop?cat=Knitwear">Knitwear</Link>
                  <Link to="/shop?cat=Fashion">View all clothing</Link>
                </span>
                <span>
                  <h4>Beauty</h4>
                  <Link to="/shop?cat=Skincare">Skincare</Link>
                  <Link to="/shop?cat=Make-up">Make-up</Link>
                  <Link to="/shop?cat=Fragrance">Fragrance</Link>
                  <Link to="/shop?cat=Beauty">View all beauty</Link>
                </span>
                <span>
                  <h4>Accessories</h4>
                  <Link to="/shop?cat=Bags">Bags</Link>
                  <Link to="/shop?cat=Jewellery">Jewellery</Link>
                  <Link to="/shop?cat=Accessories">Scarves &amp; more</Link>
                  <Link to="/collections">Collections</Link>
                </span>
                <Link className="mega-img" to="/collections/london-edit">
                  <img src={IMG.trench} alt="The London Edit collection" />
                  <span className="mono">View the collection: The London Edit</span>
                </Link>
              </span>
            </span>
            {navLink('/shop?cat=Beauty', 'beauty', 'Beauty')}
            {navLink('/shop?cat=Accessories', 'accessories', 'Accessories')}
            {navLink('/looks', 'looks', 'Looks')}
            {navLink('/shop?cat=Sale', 'sale', 'Sale', 'sale-link')}
            {navLink('/club', 'club', 'Club')}
          </nav>
          <Link className="logo" to="/" aria-label="Velourine London home">
            VELOURINE<small>LONDON</small>
          </Link>
          <div className="icons">
            <button className="iconbtn" aria-label="Search" onClick={() => setSearchOpen(true)}>
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </button>
            <Link className="iconbtn" to="/account" aria-label="Account">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
            </Link>
            <Link className="iconbtn" to="/wishlist" aria-label="Wishlist">
              <HeartSVG />
              <span className="badge" hidden={!wishlist.size}>{wishlist.size}</span>
            </Link>
            <button className="iconbtn" aria-label="Open basket" onClick={() => setDrawerOpen(true)}>
              <svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2L5 8Z" /><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" /></svg>
              <span className="badge" hidden={!cartCount}>{cartCount}</span>
            </button>
          </div>
        </div>
        <div className="mobilemenu" style={{ display: mobileOpen ? 'block' : 'none' }}>
          <Link to="/shop?cat=New">New</Link>
          <Link to="/shop?cat=Fashion">Clothing</Link>
          <Link to="/shop?cat=Beauty">Beauty</Link>
          <Link to="/shop?cat=Accessories">Accessories</Link>
          <Link to="/looks">Looks</Link>
          <Link to="/shop?cat=Sale">Sale</Link>
          <Link to="/club">Club</Link>
          <Link to="/collections">Collections</Link>
          <Link to="/journal">Journal</Link>
          <Link to="/about">Our story</Link>
          <Link to="/account">Account</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </header>

      <main id="app" tabIndex="-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/:id" element={<CollectionPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:id" element={<ArticlePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/shipping" element={<ShippingPage />} />
          <Route path="/size-guide" element={<SizePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/looks" element={<LooksPage />} />
          <Route path="/club" element={<ClubPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer>
        <div className="wrap">
          <div className="cols">
            <div>
              <div className="flogo">VELOURINE</div>
              <p className="fblurb">Considered fashion and beauty, designed in Marylebone and made to be kept.</p>
              <p style={{ color: 'var(--stone)' }}>
                14 Chiltern Street, London W1U 7PY
                <br />
                hello@velourine.example · 020 7946 0814
              </p>
            </div>
            <div>
              <h4>Customers</h4>
              <Link to="/shop">Catalogue</Link>
              <Link to="/size-guide">Size guide</Link>
              <Link to="/shipping">Delivery &amp; payment</Link>
              <Link to="/shipping">Returns</Link>
              <Link to="/wishlist">Wishlist</Link>
            </div>
            <div>
              <h4>Company</h4>
              <Link to="/about">About the brand</Link>
              <Link to="/contact">Contacts</Link>
              <Link to="/journal">Journal</Link>
              <Link to="/club">Velourine Club</Link>
              <Link to="/collections">Collections</Link>
            </div>
            <div>
              <h4>Support</h4>
              <Link to="/contact">Chat with a consultant</Link>
              <Link to="/size-guide">Size finder</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/account">Track an order</Link>
              <Link to="/admin">Studio orders (demo)</Link>
            </div>
            <div>
              <h4>Social</h4>
              {['Instagram', 'Telegram', 'TikTok', 'Pinterest'].map((s) => (
                <button
                  key={s}
                  className="flink"
                  onClick={() => toast(s + ': this is a demo store, so this link is illustrative only.')}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="legal">
            <span>© 2026 Velourine London. Concept store for portfolio demonstration, with sample products, prices and orders. No real payment is taken.</span>
            <span>
              Prices in GBP, VAT included ·{' '}
              <button className="flink" onClick={() => setModal(<LegalModal kind="privacy" />)}>Privacy</button> ·{' '}
              <button className="flink" onClick={() => setModal(<LegalModal kind="terms" />)}>Terms</button>
            </span>
          </div>
        </div>
        <div className="giant" aria-hidden="true">VELOURINE</div>
      </footer>

      <div className={`drawerwrap ${drawerOpen ? 'open' : ''}`} aria-hidden={!drawerOpen}>
        <div className="scrim" onClick={() => setDrawerOpen(false)}></div>
        <aside className="drawer" role="dialog" aria-label="Shopping basket">
          <header>
            <h3>Basket <span>{cartCount ? `(${cartCount})` : ''}</span></h3>
            <button className="iconbtn" aria-label="Close basket" onClick={() => setDrawerOpen(false)}>
              <CloseSVG />
            </button>
          </header>
          <div className="items">
            {!cart.length ? (
              <div className="empty">
                <h3>Your basket is empty</h3>
                <p>Beautiful things await.</p>
                <Link className="btn" to="/shop" onClick={() => setDrawerOpen(false)}>Start shopping</Link>
              </div>
            ) : (
              <>
                <p style={{ marginTop: 0 }}>
                  {toFree > 0 ? (
                    <>You are <b>{money(toFree)}</b> away from free standard delivery.</>
                  ) : (
                    <b style={{ color: 'var(--ok)' }}>Free standard delivery unlocked.</b>
                  )}
                </p>
                <div className="progress">
                  <i style={{ width: `${Math.min(100, ((t.sub - t.disc) / 150) * 100)}%` }}></i>
                </div>
                {cart.map((i) => (
                  <LineItem
                    key={i.id + i.variant + (i.colour || '') + i.gift}
                    i={i}
                    onNavigate={() => setDrawerOpen(false)}
                  />
                ))}
                <Upsell />
              </>
            )}
          </div>
          <footer>
            {cart.length ? (
              <>
                {promo ? (
                  <p className="msg ok">Promo VELOURINE10 applied: 10% off.</p>
                ) : (
                  <>
                    <form
                      className="promo"
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!applyPromo(promoCode))
                          setPromoErr('That code is not valid. Check the spelling and try again.');
                      }}
                    >
                      <input
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Promo code (try VELOURINE10)"
                        aria-label="Promo code"
                      />
                      <button className="btn ghost" type="submit">Apply</button>
                    </form>
                    <p className="msg err">{promoErr}</p>
                  </>
                )}
                <Summary />
                <Link className="btn" style={{ width: '100%' }} to="/checkout" onClick={() => setDrawerOpen(false)}>
                  Checkout
                </Link>
                <Link
                  className="btn ghost"
                  style={{ width: '100%', marginTop: '.6rem' }}
                  to="/cart"
                  onClick={() => setDrawerOpen(false)}
                >
                  View basket
                </Link>
              </>
            ) : null}
          </footer>
        </aside>
      </div>

      <div className={`searchov ${searchOpen ? 'open' : ''}`} role="dialog" aria-label="Search">
        <div className="box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="eyebrow">Search the catalogue</span>
            <button className="iconbtn" aria-label="Close search" onClick={() => setSearchOpen(false)}>
              <CloseSVG />
            </button>
          </div>
          <input
            className="big"
            type="search"
            placeholder="Search"
            autoComplete="off"
            ref={searchInputRef}
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
          />
          <div>
            <p className="eyebrow" style={{ margin: '1.6rem 0 .4rem' }}>
              {searchQ.trim()
                ? `${searchList.length} result${searchList.length === 1 ? '' : 's'}`
                : 'Popular right now'}
            </p>
            {searchList.length ? (
              searchList.map((p) => (
                <Link className="sresult" to={`/product/${p.id}`} key={p.id} onClick={() => setSearchOpen(false)}>
                  <img src={p.img} alt="" />
                  <span>
                    <b style={{ textTransform: 'uppercase', fontSize: '.95rem' }}>{p.name}</b>
                    <br />
                    <span style={{ color: 'var(--muted)' }}>{p.cat} · {p.sub}</span>
                  </span>
                  <span className="price">{money(p.price)}</span>
                </Link>
              ))
            ) : (
              <p>No matches for “{searchQ.trim()}”. Try “silk”, “serum” or “leather”.</p>
            )}
          </div>
        </div>
      </div>

      <FiltersDrawer />

      <div className={`modalwrap ${modal ? 'open' : ''}`} aria-hidden={!modal}>
        <div className="scrim" onClick={() => setModal(null)}></div>
        <div className="modal" role="dialog" aria-modal="true">
          {modal}
        </div>
      </div>

      <div className={`toast ${toastShow ? 'show' : ''}`} role="status">{toastMsg}</div>

      {cookieVisible && !cookie ? (
        <div className="cookie" role="dialog" aria-label="Cookie notice">
          <h3>Your privacy, plainly</h3>
          <p style={{ margin: 0, color: 'var(--muted)' }}>
            We use essential cookies to run the basket, and, only with your consent, analytics to understand
            which pieces you love. No advertising trackers, ever. (Demo: your choice is kept for this session only.)
          </p>
          <div className="row">
            <button
              className="btn"
              onClick={() => {
                setCookie('all');
                setCookieVisible(false);
                toast('Thank you. Preferences saved for this session.');
              }}
            >
              Accept all
            </button>
            <button
              className="btn ghost"
              onClick={() => {
                setCookie('essential');
                setCookieVisible(false);
                toast('Essential cookies only. Noted.');
              }}
            >
              Essential only
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}
