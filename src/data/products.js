import harriet from '../assets/products/harriet-beige-dress.jpeg';
import bridget from '../assets/products/bridget-coral-dress.jpeg';
import bridgetBack from '../assets/products/bridget-coral-dress-back.jpeg';
import charlotte from '../assets/products/charlotte-blue-dress.jpeg';
import audrey from '../assets/products/audrey-pink-dress-front.jpeg';
import audreyBack from '../assets/products/audrey-pink-dress-back.jpeg';
import theodoreEdward from '../assets/products/theodore-edward-set.jpeg';
import victoria from '../assets/products/victoria-blue-dress.jpeg';

// Founder’s Collection inventory and prices are taken from the supplied collection card.
export const products = [
  {
    id: 'theodore', name: 'The Theodore Gingham Romper', category: 'Rompers', gender: 'Boys', age: 'Toddler',
    price: 29, colors: ['Blue gingham'], swatches: ['#8daed5'], sizes: ['2Y', '3Y'], availability: true, newest: 7, sales: 7,
    image: theodoreEdward, images: [theodoreEdward], description: 'A blue gingham little outfit with a classic rounded collar. Part of the Ari & Jess Founder’s Collection.'
  },
  {
    id: 'edward', name: 'The Edward Shorts', category: 'Shorts', gender: 'Boys', age: 'Toddler',
    price: 35, colors: ['Ivory'], swatches: ['#f1eee6'], sizes: ['2Y', '4Y'], availability: true, newest: 6, sales: 6,
    image: theodoreEdward, images: [theodoreEdward], description: 'Classic ivory shorts from the Founder’s Collection, shown paired with The Theodore.'
  },
  {
    id: 'charlotte', name: 'The Charlotte Gingham Dress', category: 'Dresses', gender: 'Girls', age: 'Baby',
    price: 59, colors: ['Blue gingham'], swatches: ['#83a6d2'], sizes: ['9-12 months', '18 months'], availability: true, newest: 5, sales: 5,
    image: charlotte, images: [charlotte], description: 'Blue gingham, a floral bib and delicate lace details make The Charlotte a special little dress.'
  },
  {
    id: 'victoria', name: 'The Victoria Blue Dress', category: 'Dresses', gender: 'Girls', age: 'Kids',
    price: 109, colors: ['Blue'], swatches: ['#86a9d5'], sizes: ['2Y', '3Y'], availability: true, newest: 4, sales: 4,
    image: victoria, images: [victoria], description: 'The Victoria is a blue occasion dress finished with layered white lace details.'
  },
  {
    id: 'bridget', name: 'The Bridget Coral Dress', category: 'Dresses', gender: 'Girls', age: 'Kids',
    price: 119, colors: ['Coral'], swatches: ['#ef806f'], sizes: ['2Y', '3Y', '4Y', '5Y'], availability: true, newest: 3, sales: 3,
    image: bridget, images: [bridget, bridgetBack], description: 'A bright coral dress with a white collar, embroidered flowers and a softly gathered skirt.'
  },
  {
    id: 'audrey', name: 'The Audrey Pink Dress', category: 'Dresses', gender: 'Girls', age: 'Kids',
    price: 59, colors: ['Dusty pink'], swatches: ['#d7a5a7'], sizes: ['2Y'], availability: true, newest: 2, sales: 2,
    image: audrey, images: [audrey, audreyBack], description: 'The Audrey is a textured pink dress with puff sleeves and contrasting black trim.'
  },
  {
    id: 'harriet', name: 'The Harriet Lace Dress', category: 'Dresses', gender: 'Girls', age: 'Kids',
    price: 89, colors: ['Warm beige'], swatches: ['#c8a58f'], sizes: ['3Y', '4Y', '5Y'], availability: true, newest: 1, sales: 1,
    image: harriet, images: [harriet], description: 'A warm beige dress with a white embroidered collar, gathered skirt and lace hem.'
  }
];

export const categories = [
  { name: 'Dresses', detail: 'The Founder’s dress collection', image: charlotte, tint: '#f8f5f0' },
  { name: 'Rompers', detail: 'A little gingham classic', image: theodoreEdward, tint: '#f1f4f7' },
  { name: 'Shorts', detail: 'The Edward in ivory', image: theodoreEdward, tint: '#f7f5ef' }
];

export const navCategories = ['Dresses', 'Rompers', 'Shorts'];
