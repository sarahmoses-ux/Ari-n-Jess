import { Link } from 'react-router-dom';
import { Instagram, ArrowRight, Heart } from 'lucide-react';
import logo from '../assets/logos/ari-jess-horizontal.png';

const emailLink = subject => `mailto:ariandjesskids@gmail.com?subject=${encodeURIComponent(subject)}`;

export default function Footer() {
  return <footer className="footer">
    <div className="footer-top">
      <div className="footer-brand"><img src={logo} alt="Ari ’n’ Jess" /><p>Little stars.<br />Big adventures.</p><a href="https://www.instagram.com/ariandjesskids/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a></div>
      <div className="footer-col"><h3>Explore our world</h3><Link to="/shop">Shop clothing</Link><Link to="/shop?category=New%20Arrivals">New arrivals</Link><Link to="/shop?category=Dresses">Dresses</Link><Link to="/shop?category=Rompers">Rompers</Link><Link to="/shop?category=Shorts">Shorts</Link></div>
      <div className="footer-col"><h3>Need a hand?</h3><a href={emailLink('Contact Ari and Jess')}>Contact us</a><a href={emailLink('Shipping information')}>Shipping information</a><a href={emailLink('Returns and exchanges')}>Returns &amp; exchanges</a><Link to="/size-guide">Size guide</Link><Link to="/wishlist"><Heart size={14} /> Your wishlist</Link></div>
      <div className="footer-note"><h3>Here’s to the<br /><em>little things.</em></h3><p>From timeless little outfits to joyful stories, meaningful learning and unforgettable adventures.</p><Link to="/shop">Explore the collection <ArrowRight size={15} /></Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Ari ’n’ Jess · Little stars. Big adventures.</span><div><a href={emailLink('Privacy information')}>Privacy</a><a href={emailLink('Terms information')}>Terms</a></div><a href="mailto:ariandjesskids@gmail.com">ariandjesskids@gmail.com</a></div>
  </footer>;
}
