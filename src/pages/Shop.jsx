import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { COLOURS, MATERIALS, PRODUCTS } from '../data.js';
import { money, useStore } from '../store.jsx';
import { Grid, Newsletter } from '../components/ui.jsx';

export function catMatch(p, cat) {
  if (cat === 'All') return true;
  if (cat === 'Sale') return !!p.was;
  if (cat === 'New') return p.isNew;
  if (cat === 'Accessories') return ['Bags', 'Jewellery', 'Accessories'].includes(p.sub);
  return p.cat === cat || p.sub === cat;
}

export function ShopPage() {
  const { shopState, setShopState, setFilterOpen, setFilterDraft, lastShopKey } = useStore();
  const [params] = useSearchParams();
  const key = params.toString();

  useEffect(() => {
    if (key !== lastShopKey.current) {
      lastShopKey.current = key;
      setShopState({
        cat: params.get('cat') || 'All',
        q: params.get('q') || '',
        sort: params.get('sort') || 'featured',
        size: '',
        colour: '',
        material: '',
        max: 400,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const list = (() => {
    let l = PRODUCTS.filter(
      (p) =>
        catMatch(p, shopState.cat) &&
        p.price <= shopState.max &&
        (p.name + ' ' + p.cat + ' ' + p.sub).toLowerCase().includes(shopState.q.toLowerCase()) &&
        (!shopState.size || p.variants.includes(shopState.size)) &&
        (!shopState.colour ||
          (COLOURS[p.id] || []).some((c) => c[0].toLowerCase().includes(shopState.colour.toLowerCase()))) &&
        (!shopState.material || MATERIALS[p.id] === shopState.material),
    );
    if (shopState.sort === 'price-asc') l = [...l].sort((a, b) => a.price - b.price);
    if (shopState.sort === 'price-desc') l = [...l].sort((a, b) => b.price - a.price);
    if (shopState.sort === 'rating') l = [...l].sort((a, b) => b.rating - a.rating);
    if (shopState.sort === 'newest') l = [...l].sort((a, b) => b.isNew - a.isNew || b.reviews - a.reviews);
    return l;
  })();

  const cats = [
    ['All', 'View all'], ['Tailoring', 'Blazers'], ['Outerwear', 'Outerwear'], ['Dresses', 'Dresses'],
    ['Knitwear', 'Knitwear'], ['Bags', 'Bags'], ['Jewellery', 'Jewellery'], ['Skincare', 'Skincare'],
    ['Make-up', 'Make-up'], ['Fragrance', 'Fragrance'], ['Sale', 'Sale'],
  ];
  const activeFilters = [
    shopState.size,
    shopState.colour,
    shopState.material,
    shopState.max < 400 ? 'Under ' + money(shopState.max) : '',
    shopState.q ? '“' + shopState.q + '”' : '',
  ].filter(Boolean);

  const clearFilters = () => {
    const cleared = { cat: 'All', q: '', sort: 'featured', max: 400, size: '', colour: '', material: '' };
    setShopState(cleared);
    setFilterDraft({ ...cleared });
    setFilterOpen(false);
  };

  return (
    <>
      <div className="wrap">
        <div className="pagehead" style={{ paddingBottom: '.6rem' }}>
          <div className="crumbs"><Link to="/">Home</Link> / Catalogue</div>
          <h1>Catalogue</h1>
          <p className="mono" style={{ color: 'var(--slate)' }}>
            {list.length} item{list.length === 1 ? '' : 's'}
            {shopState.cat !== 'All' ? ' · ' + shopState.cat : ''} · Free UK delivery over £150
          </p>
        </div>
        <div className="toolbar" style={{ justifyContent: 'space-between' }}>
          <div className="chips">
            {cats.map((c) => (
              <button
                key={c[0]}
                className={`chip ${shopState.cat === c[0] ? 'on' : ''}`}
                onClick={() => setShopState((s) => ({ ...s, cat: c[0] }))}
              >
                {c[1]}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <select
              aria-label="Sort products"
              style={{ marginLeft: 0 }}
              value={shopState.sort}
              onChange={(e) => setShopState((s) => ({ ...s, sort: e.target.value }))}
            >
              <option value="featured">Popular</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
            <button
              className="chip"
              onClick={() => {
                setFilterDraft({ ...shopState });
                setFilterOpen(true);
              }}
            >
              Filters{activeFilters.length ? ' (' + activeFilters.length + ')' : ''}
            </button>
          </div>
        </div>
        {activeFilters.length ? (
          <p className="mono" style={{ color: 'var(--slate)' }}>
            Active: {activeFilters.join(' · ')}{' '}
            <button className="link-u mono" style={{ minHeight: 32 }} onClick={clearFilters}>
              Clear all
            </button>
          </p>
        ) : null}
        <div style={{ paddingBottom: '4.5rem' }}>
          <Grid list={list} />
        </div>
      </div>
      <Newsletter />
    </>
  );
}

export function FiltersDrawer() {
  const { filterOpen, setFilterOpen, filterDraft, setFilterDraft, setShopState } = useStore();
  const d = filterDraft;
  const sizes = ['UK 6', 'UK 8', 'UK 10', 'UK 12', 'UK 14', 'UK 16', 'XS', 'S', 'M', 'L', 'XL'];
  const colourNames = ['Black', 'Camel', 'Cream', 'Charcoal', 'Espresso', 'Gold', 'Copper', 'Oxblood'];
  const mats = [...new Set(Object.values(MATERIALS))];
  const close = () => setFilterOpen(false);
  const clear = () => {
    const cleared = { cat: 'All', q: '', sort: 'featured', max: 400, size: '', colour: '', material: '' };
    setShopState(cleared);
    setFilterDraft({ ...cleared });
    setFilterOpen(false);
  };
  const toggle = (field, value) =>
    setFilterDraft((prev) => ({ ...prev, [field]: prev[field] === value ? '' : value }));

  return (
    <div className={`drawerwrap ${filterOpen ? 'open' : ''}`} aria-hidden={!filterOpen}>
      <div className="scrim" onClick={close}></div>
      <aside className="drawer" role="dialog" aria-label="Catalogue filters">
        <header>
          <h3>Filters</h3>
          <button className="iconbtn" onClick={close} aria-label="Close filters">
            <svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
        </header>
        <div className="items">
          {d ? (
            <>
              <div className="filter-group">
                <h4>Search</h4>
                <input
                  type="search"
                  placeholder="Search products…"
                  value={d.q}
                  aria-label="Search products"
                  style={{ width: '100%', border: '1px solid var(--stone)', padding: '.75rem .9rem', minHeight: 48 }}
                  onChange={(e) => setFilterDraft({ ...d, q: e.target.value })}
                />
              </div>
              <div className="filter-group">
                <h4>Sort by</h4>
                <select
                  aria-label="Sort products"
                  value={d.sort}
                  onChange={(e) => setFilterDraft({ ...d, sort: e.target.value })}
                >
                  <option value="featured">Recommended</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="rating">Top rated</option>
                </select>
              </div>
              <div className="filter-group">
                <h4>Size</h4>
                <div className="chips">
                  {sizes.map((s) => (
                    <button key={s} className={`chip ${d.size === s ? 'on' : ''}`} onClick={() => toggle('size', s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <h4>Colour</h4>
                <div className="chips">
                  {colourNames.map((c) => (
                    <button key={c} className={`chip ${d.colour === c ? 'on' : ''}`} onClick={() => toggle('colour', c)}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <h4>Material</h4>
                <div className="chips">
                  {mats.map((m) => (
                    <button key={m} className={`chip ${d.material === m ? 'on' : ''}`} onClick={() => toggle('material', m)}>
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <h4>Price</h4>
                <label className="range">
                  Up to{' '}
                  <input
                    type="range"
                    min="30"
                    max="400"
                    step="10"
                    value={d.max}
                    onChange={(e) => setFilterDraft({ ...d, max: +e.target.value })}
                  />{' '}
                  <b>{money(d.max)}</b>
                </label>
              </div>
            </>
          ) : null}
        </div>
        <footer>
          <button
            className="btn"
            style={{ width: '100%' }}
            onClick={() => {
              if (filterDraft) setShopState({ ...filterDraft });
              close();
            }}
          >
            Apply filters
          </button>
          <button className="btn ghost" style={{ width: '100%', marginTop: '.6rem' }} onClick={clear}>
            Clear all
          </button>
        </footer>
      </aside>
    </div>
  );
}
