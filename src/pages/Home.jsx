import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Heart, Star, PackageCheck } from 'lucide-react';
import { categories } from '../data/products';
import girlModel from '../assets/products/hero-model-girl.jpeg';
import boyModel from '../assets/products/hero-model-boy.jpeg';

const homeCategories = [...categories, { name: 'Shop All', detail: 'Discover the Founder’s Collection.', tint: '#f3f1ed', href: '/shop' }];

export default function Home() {
  return <main>
    <section className="hero hero-text-only">
      <div className="hero-copy">
        <p className="hero-overline">FOR ALL THEIR LITTLE ADVENTURES</p>
        <h1>Little looks.<br /><em>Big personalities.</em></h1>
        <p className="hero-description">From timeless clothing to joyful stories, playful learning and meaningful adventures — celebrating the magic of childhood.</p>
        <div className="hero-actions">
          <Link className="primary-button" to="/shop">Shop the collection <ArrowRight size={16} /></Link>
          <Link className="text-button" to="/shop?category=New%20Arrivals">Explore new arrivals <ChevronRight size={16} /></Link>
        </div>
        <div className="hero-signoff"><span>Thoughtfully picked, endlessly loved.</span></div>
      </div>
      <div className="hero-models" aria-label="Ari ’n’ Jess child models">
        <div className="hero-model-portrait"><img src={girlModel} alt="Ari ’n’ Jess girl model" /></div>
        <div className="hero-model-portrait"><img src={boyModel} alt="Ari ’n’ Jess boy model" /></div>
      </div>
    </section>

    <section className="promise-strip"><div><Heart /><span>Thoughtfully chosen</span></div><i /><div><Heart /><span>Made for little people</span></div><i /><div><Star /><span>Ready for every adventure</span></div><i /><div><PackageCheck /><span>A lovely little unboxing</span></div></section>

    <section className="home-categories">
      <div className="section-intro"><div><p className="eyebrow">THE FOUNDER’S COLLECTION</p><h2>Find their <em>little favourite.</em></h2></div><Link to="/shop">Shop everything <ChevronRight size={15} /></Link></div>
      <div className="category-grid">{homeCategories.map((category, index) => <Link key={category.name} to={category.href || `/shop?category=${encodeURIComponent(category.name)}`} className={`category-card category-${index}`} style={{ '--tint': category.tint }}>
        <div className="category-type-tile"><span>THE FOUNDER’S COLLECTION</span><h3>{category.name}</h3><p>{category.detail}</p><ArrowRight /></div>
      </Link>)}</div>
    </section>

    <section className="brand-story brand-story-text"><div className="brand-story-copy"><p className="eyebrow">A LITTLE NOTE FROM US</p><h2>Childhood is made<br />of <em>little things.</em></h2><p>Meet Ari and Jesse, the little hearts who inspired our world.</p><p>Born from a love for childhood and its precious moments, Ari ’n’ Jess celebrates growing up through timeless clothing, joyful stories, playful learning and meaningful adventures.</p><p>Our journey begins with the Founder’s Collection — thoughtfully selected pieces for little celebrations and lasting family memories.</p><Link className="text-button" to="/about">A little more about us <ArrowRight size={16} /></Link><div className="handwritten">Little stars. Big adventures.</div></div></section>

    <section className="home-collection-link"><p className="eyebrow">THE FOUNDER’S COLLECTION</p><h2>Little treasures. <em>Lasting memories.</em></h2><p>Discover timeless styles, thoughtful details and beautiful little pieces for childhood’s most memorable moments.</p><Link className="primary-button" to="/shop">Explore the collection <ArrowRight size={16} /></Link></section>

    <section className="newsletter"><div><p className="eyebrow">LITTLE NOTES, OCCASIONALLY</p><h2>A little joy in your <em>inbox.</em></h2><p>New collections, little stories, playful discoveries and special surprises from the world of Ari ’n’ Jess.</p></div><NewsletterForm /></section>
  </main>;
}

function NewsletterForm() {
  return <div className="newsletter-form newsletter-contact"><a className="primary-button" href="mailto:ariandjesskids@gmail.com?subject=Newsletter%20sign-up">Email to join the list <ArrowRight /></a><small>A little childhood magic, delivered with love.</small></div>;
}
