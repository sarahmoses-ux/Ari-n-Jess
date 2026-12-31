import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,ChevronLeft,ChevronRight,Heart,Star,PackageCheck} from 'lucide-react';
import {categories,products} from '../data/products';
import ProductCard from '../components/ProductCard';
import bridgetPhoto from '../assets/products/bridget-coral-dress.jpeg';
import charlottePhoto from '../assets/products/charlotte-blue-dress.jpeg';
import modelPhoto from '../assets/products/founder-models-crop.jpeg';

const heroSlides=[
 {image:modelPhoto,alt:'Ari & Jess child models wearing their own special occasion outfits',label:'MEET OUR LITTLE MODELS · 01',title:'Made for their little moments.'},
 {image:charlottePhoto,alt:'The Charlotte blue gingham dress from the Founder’s Collection',label:'THE FOUNDER’S COLLECTION · 02',title:'Little details, lovely dresses.'},
 {image:bridgetPhoto,alt:'The Bridget coral dress from the Founder’s Collection',label:'A LITTLE OCCASION · 03',title:'A little something for the occasion.'}
];

export default function Home({onQuickAdd}){
 const [slide,setSlide]=useState(0);
 useEffect(()=>{const timer=window.setInterval(()=>setSlide(current=>(current+1)%heroSlides.length),5200);return()=>window.clearInterval(timer)},[]);
 const moveSlide=direction=>setSlide(current=>(current+direction+heroSlides.length)%heroSlides.length);
 const newArrivals=[...products].sort((a,b)=>b.newest-a.newest).slice(0,4);
 const bestsellers=[...products].sort((a,b)=>b.sales-a.sales).slice(0,4);
 return <main>
  <section className="hero">
   <div className="hero-copy"><p className="hero-overline">FOR ALL THEIR LITTLE ADVENTURES</p><h1>Little looks.<br/><em>Big personalities.</em></h1><p className="hero-description">Discover lovely dresses, special little outfits and everyday favourites for growing up.</p><div className="hero-actions"><Link className="primary-button" to="/shop">Shop the collection <ArrowRight size={16}/></Link><Link className="text-button" to="/shop?category=New%20Arrivals">Explore new arrivals <ChevronRight size={16}/></Link></div><div className="hero-signoff"><span>Thoughtfully picked, endlessly loved.</span></div></div>
   <div className="hero-image-wrap"><img key={heroSlides[slide].image} className="hero-image" src={heroSlides[slide].image} alt={heroSlides[slide].alt}/><div className="hero-caption"><span>{heroSlides[slide].label}</span><b>{heroSlides[slide].title}</b></div><div className="hero-carousel-controls"><button onClick={()=>moveSlide(-1)} aria-label="Previous children’s fashion photo"><ChevronLeft size={17}/></button><div className="hero-dots">{heroSlides.map((item,index)=><button key={item.label} className={index===slide?'active':''} onClick={()=>setSlide(index)} aria-label={`Show photo ${index+1}`}/>)}</div><button onClick={()=>moveSlide(1)} aria-label="Next children’s fashion photo"><ChevronRight size={17}/></button></div><div className="hero-sticker"><b>Little<br/>stars,<br/>big days</b></div></div><div className="hero-side-note">A LITTLE MORE ROOM TO BE THEMSELVES — A&J</div>
  </section>
  <section className="promise-strip"><div><Heart/><span>Thoughtfully chosen</span></div><i/><div><Heart/><span>Made for little people</span></div><i/><div><Star/><span>Ready for every adventure</span></div><i/><div><PackageCheck/><span>A lovely little unboxing</span></div></section>
  <section className="home-categories"><div className="section-intro"><div><p className="eyebrow">A LITTLE SOMETHING FOR EVERY DAY</p><h2>Lovely things for <em>little people.</em></h2></div><Link to="/shop">Shop everything <ChevronRight size={15}/></Link></div><div className="category-grid">{categories.map((c,i)=><Link key={c.name} to={`/shop?category=${encodeURIComponent(c.name)}`} className={`category-card category-${i}`} style={{'--tint':c.tint}}><div className="category-image"><img src={c.image} alt={`${c.name} for children`}/><span className="category-arrow"><ArrowRight/></span></div><div className="category-copy"><div><h3>{c.name}</h3><p>{c.detail}</p></div><span className="category-index">0{i+1}</span></div></Link>)}</div></section>
  <section className="featured-section"><div className="featured-banner"><img src={bridgetPhoto} alt="The Bridget coral dress from the Founder’s Collection"/><div className="featured-copy"><p className="eyebrow">THE FOUNDER’S COLLECTION</p><h2>For the everyday<br/><em>extraordinary.</em></h2><p>Real pieces from our first collection, chosen for little celebrations and lasting memories.</p><Link className="text-button" to="/shop">Meet the collection <ArrowRight size={16}/></Link></div></div></section>
  <section className="new-arrivals"><div className="section-intro"><div><p className="eyebrow">JUST LANDED, LITTLE LOVE</p><h2>Fresh from the <em>playroom.</em></h2></div><Link to="/shop">See all new arrivals <ChevronRight size={15}/></Link></div><div className="product-grid">{newArrivals.map(p=><ProductCard key={p.id} product={p} onQuickAdd={onQuickAdd}/>)}</div></section>
  <section className="brand-story"><div className="brand-story-image"><img src={modelPhoto} alt="The Ari & Jess child models in their own outfits"/><span className="story-doodle">made<br/>with<br/><i>love</i></span></div><div className="brand-story-copy"><p className="eyebrow">A LITTLE NOTE FROM US</p><h2>Childhood is made<br/>of <em>little things.</em></h2><p>Meet the little hearts who inspired Ari & Jess. These are our children, wearing the special pieces that started our story.</p><p>Our Founder’s Collection brings together the real outfits we made for little celebrations and lasting family memories.</p><Link className="text-button" to="/about">A little more about us <ArrowRight size={16}/></Link><div className="handwritten">Little stars. Big adventures.</div></div></section>
  <section className="bestsellers"><div className="section-intro"><div><p className="eyebrow">THE ONES THEY REACH FOR</p><h2>A few much <em>loved.</em></h2></div><Link to="/shop">Shop little favourites <ChevronRight size={15}/></Link></div><div className="product-grid">{bestsellers.map(p=><ProductCard key={p.id} product={p} onQuickAdd={onQuickAdd}/>)}</div></section>
  <section className="newsletter"><div><p className="eyebrow">LITTLE NOTES, OCCASIONALLY</p><h2>A little joy in your <em>inbox.</em></h2><p>New things, thoughtful ideas and a little something special. Only when we have something lovely to share.</p></div><NewsletterForm/></section>
 </main>
}
function NewsletterForm(){const [email,setEmail]=useState('');const [sent,setSent]=useState(false);return <form className="newsletter-form" onSubmit={e=>{e.preventDefault();if(email.includes('@'))setSent(true)}}><label htmlFor="newsletter-email">Your email address</label><div><input id="newsletter-email" type="email" required placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)}/><button aria-label="Subscribe"><ArrowRight/></button></div><small>{sent?'You’re on the list — thank you for being here.':'By signing up, you agree to receive the occasional little note from us.'}</small></form>}
