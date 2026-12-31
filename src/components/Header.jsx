import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Search, ShoppingBag, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { navCategories } from '../data/products';
import logo from '../assets/logos/ari-jess-horizontal.png';
import { useShop } from '../context/ShopContext';

const primaryLinks = [
  ['New arrivals', 'New Arrivals'], ['Baby', 'Baby'], ['Girls', 'Girls'],
  ['Boys', 'Boys'], ['Toddler', 'Toddler'], ['Dresses', 'Dresses']
];

export default function Header({ onCart }) {
  const [menu, setMenu] = useState(false);
  const [hover, setHover] = useState('');
  const { count, wishlist } = useShop();
  const nav = useNavigate();
  const shop = term => {
    setMenu(false);
    setHover('');
    nav(`/shop?category=${encodeURIComponent(term)}`);
  };

  useEffect(() => {
    if (!menu) return undefined;
    const closeOnEscape = event => event.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menu]);

  return <>
    <div className="announcement">A little something for your next adventure <span className="announce-dot">·</span> <b>Complimentary gift wrap on every order</b></div>
    <header className="site-header">
      <button className="icon-btn mobile-menu" aria-label="Open shopping categories" aria-expanded={menu} onClick={() => setMenu(true)}><Menu size={21} /></button>
      <Link to="/" className="brand"><img src={logo} alt="Ari 'n' Jess — Little stars. Big adventures." /></Link>
      <nav className="desktop-nav" onMouseLeave={() => setHover('')}>
        {primaryLinks.map(([label, category]) => <button key={label} onMouseEnter={() => setHover(label)} onClick={() => shop(category)}>{label}<ChevronDown size={12} /></button>)}
        {hover && <div className="mega" onMouseEnter={() => setHover(hover)}>
          <div className="mega-intro"><small>THE ARI 'N' JESS EDIT</small><h3>Little things,<br />big adventures.</h3><button onClick={() => shop(hover)}>Shop {hover}<ArrowRight size={15} /></button></div>
          <div className="mega-links"><small>SHOP BY STYLE</small>{navCategories.map(category => <button key={category} onClick={() => shop(category)}>{category}</button>)}</div>
          <div className="mega-links"><small>SHOP BY AGE</small>{['Baby', 'Toddler', 'Kids'].map(age => <button key={age} onClick={() => shop(age)}>{age}</button>)}</div>
        </div>}
      </nav>
      <div className="header-actions">
        <button className="icon-btn search-trigger" aria-label="Search" onClick={() => nav('/shop?search=')}><Search size={19} /></button>
        <Link to="/wishlist" className="icon-btn wish-head" aria-label="Wishlist"><Heart size={19} />{wishlist.length > 0 && <span className="count">{wishlist.length}</span>}</Link>
        <button className="bag-action" onClick={onCart}><ShoppingBag size={19} /><span>Bag</span><i>{count}</i></button>
      </div>
    </header>
    {menu && <div className="mobile-menu-overlay" onClick={() => setMenu(false)}>
      <div className="mobile-menu-panel" role="dialog" aria-modal="true" aria-label="Shopping categories" onClick={event => event.stopPropagation()}>
        <div className="drawer-top"><span>Shop the collection</span><button className="icon-btn" onClick={() => setMenu(false)} aria-label="Close menu"><X /></button></div>
        <button className="mobile-nav-item" onClick={() => { setMenu(false); nav('/shop'); }}>Shop everything<ArrowRight size={17} /></button>
        <section className="mobile-menu-section"><h2>Shop by age</h2><div className="mobile-shop-types">{['Baby', 'Toddler', 'Kids'].map(age => <button key={age} onClick={() => shop(age)}>{age}</button>)}</div></section>
        <section className="mobile-menu-section"><h2>Shop by style</h2><div className="mobile-shop-types">{navCategories.map(category => <button key={category} onClick={() => shop(category)}>{category}</button>)}</div></section>
        <section className="mobile-menu-section"><h2>Shop by</h2><div className="mobile-shop-types">{['Girls', 'Boys'].map(gender => <button key={gender} onClick={() => shop(gender)}>{gender}</button>)}</div></section>
        <Link className="mobile-wishlist" to="/wishlist" onClick={() => setMenu(false)}><Heart size={17} /> Your wishlist</Link>
      </div>
    </div>}
  </>;
}
