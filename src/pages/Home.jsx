import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Heart, Star, PackageCheck } from 'lucide-react';
import { categories } from '../data/products';
import girlModel from '../assets/products/hero-model-girl.jpeg';
import boyModel from '../assets/products/hero-model-boy.jpeg';

export default function Home() {
  return <main>
    <section className="hero hero-text-only">
      <div className="hero-copy">
        <p className="hero-overline">FOR ALL THEIR LITTLE ADVENTURES</p>
        <h1>Little looks.<br /><em>Big personalities.</em></h1>
        <p className="hero-description">Discover thoughtful pieces for their special days and little moments in between.</p>
        <div className="hero-actions">
          <Link className="primary-button" to="/shop">Shop the collection <ArrowRight size={16} /></Link>
          <Link className="text-button" to="/shop?category=New%20Arrivals">Explore new arrivals <ChevronRight size={16} /></Link>
        </div>
        <div className="hero-signoff"><span>Thoughtfully picked, endlessly loved.</span></div>
      </div>
      <div className="hero-models" aria-label="Ari & Jess child models">
        <div className="hero-model-portrait"><img src={girlModel} alt="Ari & Jess girl model" /></div>
        <div className="hero-model-portrait"><img src={boyModel} alt="Ari & Jess boy model" /></div>
      </div>
    </section>

    <section className="promise-strip"><div><Heart /><span>Thoughtfully chosen</span></div><i /><div><Heart /><span>Made for little people</span></div><i /><div><Star /><span>Ready for every adventure</span></div><i /><div><PackageCheck /><span>A lovely little unboxing</span></div></section>

    <section className="home-categories">
      <div className="section-intro"><div><p className="eyebrow">THE FOUNDER’S COLLECTION</p><h2>Find their <em>little favourite.</em></h2></div><Link to="/shop">Shop everything <ChevronRight size={15} /></Link></div>
      <div className="category-grid">{categories.map((category, index) => <Link key={category.name} to={`/shop?category=${encodeURIComponent(category.name)}`} className={`category-card category-${index}`} style={{ '--tint': category.tint }}>
        <div className="category-type-tile"><span>ARI & JESS</span><b>{String(index + 1).padStart(2, '0')}</b><ArrowRight /></div>
        <div className="category-copy"><div><h3>{category.name}</h3><p>{category.detail}</p></div></div>
      </Link>)}</div>
    </section>

    <section className="brand-story brand-story-text"><div className="brand-story-copy"><p className="eyebrow">A LITTLE NOTE FROM US</p><h2>Childhood is made<br />of <em>little things.</em></h2><p>Meet the little hearts who inspired Ari & Jess. Our children are the models behind the brand and the reason we began.</p><p>Our Founder’s Collection brings together the real outfits made for their little celebrations and lasting family memories.</p><Link className="text-button" to="/about">A little more about us <ArrowRight size={16} /></Link><div className="handwritten">Little stars. Big adventures.</div></div></section>

    <section className="home-collection-link"><p className="eyebrow">THE FOUNDER’S COLLECTION</p><h2>Every piece, <em>in its place.</em></h2><p>Browse the full collection and find each item with its details, colours, and available sizes.</p><Link className="primary-button" to="/shop">Browse the collection <ArrowRight size={16} /></Link></section>

    <section className="newsletter"><div><p className="eyebrow">LITTLE NOTES, OCCASIONALLY</p><h2>A little joy in your <em>inbox.</em></h2><p>New things, thoughtful ideas and a little something special. Only when we have something lovely to share.</p></div><NewsletterForm /></section>
  </main>;
}

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  return <form className="newsletter-form" onSubmit={event => { event.preventDefault(); if (email.includes('@')) setSent(true); }}>
    <label htmlFor="newsletter-email">Your email address</label>
    <div><input id="newsletter-email" type="email" required placeholder="you@example.com" value={email} onChange={event => setEmail(event.target.value)} /><button aria-label="Subscribe"><ArrowRight /></button></div>
    <small>{sent ? 'You’re on the list — thank you for being here.' : 'By signing up, you agree to receive the occasional little note from us.'}</small>
  </form>;
}
