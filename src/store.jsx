import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { COLOURS, INITIAL_ADDRESSES, INITIAL_ORDERS, LOOKS, PRODUCTS } from './data.js';

const StoreContext = createContext(null);

export const money = (n) => '£' + n.toFixed(2).replace(/\.00$/, '');
export const byId = (id) => PRODUCTS.find((p) => p.id === id);
export const emailOK = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const lineKey = (i) => [i.id, i.variant, i.colour || '', i.gift ? 'gift' : ''].join('|');
export const lookTotal = (look) => look.items.reduce((a, it) => a + byId(it[0]).price, 0);
export const preferredVariant = (p) =>
  ['UK 10', 'M', 'Classic 22mm'].find((v) => p.variants.includes(v) && !p.out.includes(v)) ||
  p.variants.find((v) => !p.out.includes(v)) ||
  p.variants[0];

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState(() => new Set(['sloane-hoops']));
  const [promo, setPromo] = useState(null);
  const [user, setUser] = useState(null);
  const [recent, setRecent] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const toastTimer = useRef(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [cookie, setCookie] = useState(null);
  const [lookState, setLookState] = useState({ idx: 0, marker: null, sizes: {} });
  const [shopState, setShopState] = useState({ cat: 'All', q: '', sort: 'featured', max: 400, size: '', colour: '', material: '' });
  const [filterDraft, setFilterDraft] = useState(null);
  const [checkoutMethod, setCheckoutMethod] = useState('standard');
  const [accountTab, setAccountTab] = useState('orders');
  const lastShopKey = useRef(null);

  const toast = useCallback((m) => {
    setToastMsg(m);
    setToastShow(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 3200);
  }, []);

  const totals = useCallback(
    (deliveryFee) => {
      const sub = cart.reduce((a, i) => a + byId(i.id).price * i.qty, 0);
      const disc = promo ? sub * 0.1 : 0;
      const fee = deliveryFee !== undefined ? deliveryFee : sub - disc >= 150 || sub === 0 ? 0 : 4.95;
      return { sub, disc, fee, total: sub - disc + fee };
    },
    [cart, promo],
  );

  const addToCart = useCallback(
    (id, variant, qty = 1, open = true, opts = {}) => {
      const p = byId(id);
      if (!p || p.stock === 0) {
        toast('This piece is sold out. Join the waitlist on its page.');
        return;
      }
      const v = variant || p.variants.find((x) => !p.out.includes(x)) || p.variants[0];
      const colour =
        opts.colour ||
        (['Colour', 'Shade', 'Colourway'].includes(p.vlabel) ? v : (COLOURS[p.id] || [['']])[0][0]);
      const gift = !!opts.gift;
      setCart((prev) => {
        const line = prev.find((i) => i.id === id && i.variant === v && (i.colour || '') === colour && !!i.gift === gift);
        if (line) {
          if (line.qty + qty > 9) toast('Maximum 9 per line. For larger orders, write to the studio.');
          return prev.map((i) => (i === line ? { ...i, qty: Math.min(i.qty + qty, 9) } : i));
        }
        return [...prev, { id, variant: v, qty: Math.min(qty, 9), colour, gift }];
      });
      toast(`${p.name} (${v}${colour && colour !== v ? ', ' + colour : ''}${gift ? ', gift wrapped' : ''}) added to your basket.`);
      if (open) setDrawerOpen(true);
    },
    [toast],
  );

  const toggleWish = useCallback(
    (id) => {
      setWishlist((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
          toast('Removed from your wishlist.');
        } else {
          next.add(id);
          toast(byId(id).name + ' saved to your wishlist.');
        }
        return next;
      });
    },
    [toast],
  );

  const applyPromo = useCallback(
    (code) => {
      if (code.trim().toUpperCase() === 'VELOURINE10') {
        setPromo('VELOURINE10');
        toast('VELOURINE10 applied: 10% off your order.');
        return true;
      }
      return false;
    },
    [toast],
  );

  const changeQty = useCallback(
    (key, delta) => {
      setCart((prev) =>
        prev
          .map((i) => {
            if (lineKey(i) !== key) return i;
            if (delta > 0 && i.qty >= 9) toast('Maximum 9 per line.');
            return { ...i, qty: Math.min(9, i.qty + delta) };
          })
          .filter((i) => i.qty >= 1),
      );
    },
    [toast],
  );

  const removeLine = useCallback(
    (key) => {
      setCart((prev) => prev.filter((i) => lineKey(i) !== key));
      toast('Removed from your basket.');
    },
    [toast],
  );

  const lookSize = useCallback(
    (lookIdx, pid) => lookState.sizes[lookIdx + ':' + pid] || preferredVariant(byId(pid)),
    [lookState.sizes],
  );

  const addLook = useCallback(
    (li) => {
      const look = LOOKS[li];
      look.items.forEach((it) => addToCart(it[0], lookSize(li, it[0]), 1, false));
      toast(look.name + ' added to your basket: ' + money(lookTotal(look)) + '.');
      setDrawerOpen(true);
    },
    [addToCart, lookSize, toast],
  );

  const value = useMemo(
    () => ({
      cart, setCart, wishlist, promo, setPromo, user, setUser, recent, setRecent,
      lastOrder, setLastOrder, orders, setOrders, addresses, setAddresses,
      toast, toastMsg, toastShow, drawerOpen, setDrawerOpen, searchOpen, setSearchOpen,
      filterOpen, setFilterOpen, modal, setModal, cookie, setCookie,
      lookState, setLookState, shopState, setShopState, filterDraft, setFilterDraft,
      checkoutMethod, setCheckoutMethod, accountTab, setAccountTab, lastShopKey,
      totals, addToCart, toggleWish, applyPromo, changeQty, removeLine, lookSize, addLook,
    }),
    [cart, wishlist, promo, user, recent, lastOrder, orders, addresses, toast, toastMsg, toastShow,
      drawerOpen, searchOpen, filterOpen, modal, cookie, lookState, shopState, filterDraft,
      checkoutMethod, accountTab, totals, addToCart, toggleWish, applyPromo, changeQty, removeLine, lookSize, addLook],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
