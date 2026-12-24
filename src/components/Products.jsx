import { useState } from 'react';
import { Check, ArrowUpRight, Utensils, ShoppingBag, Scissors } from 'lucide-react';
import restrosyncImg from '../assets/restrosync.jpeg';
import billingImg from '../assets/billing.jpeg';
import ssmsImg from '../assets/ssms.jpeg';
import { Reveal, SectionHeading } from './UI';
const products = [
  { name: 'RestroSync', category: 'FOR RESTAURANTS', title: 'Every order. One connected operation.', text: 'Restaurant management that brings the dining room, kitchen and business together.', features: ['Dine-in, takeaway & delivery', 'Kitchen display & order management', 'Inventory, billing & branch analytics'], image: restrosyncImg, url: 'https://restrosync.prashanvitech.com/', icon: <Utensils size={19} />, accent: '#b95522' },
  { name: 'ShopBill', category: 'FOR RETAIL', title: 'Your shop keeps moving. Even offline.', text: 'Billing and shop management built for the everyday needs of Indian retailers.', features: ['Offline billing with cloud sync', 'GST reports, barcode & thermal printing', 'Customer ledger & stock management'], image: billingImg, url: 'https://billing.prashanvitech.com/', icon: <ShoppingBag size={19} />, accent: '#315dc2' },
  { name: 'Stylix', category: 'FOR SALONS & SPAS', title: 'A smoother experience. From queue to checkout.', text: 'Manage appointments, customers and billing in one salon management platform.', features: ['Real-time queue management', 'Customer profiles & loyalty points', 'GST billing & customer mobile app'], image: ssmsImg, url: 'https://stylix.prashanvitech.com/', icon: <Scissors size={19} />, accent: '#7854ab' },
];
export function Products() {
  const [active, setActive] = useState(0);
  const product = products[active];
  const handleKey = (event, index) => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % products.length;
    if (event.key === 'ArrowLeft') next = (index + products.length - 1) % products.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = products.length - 1;
    if (next !== undefined) { event.preventDefault(); setActive(next); document.getElementById(`product-tab-${next}`)?.focus(); }
  };
  return <section className="section products-section" id="products"><div className="shell">
    <SectionHeading number="03" label="OUR OWN PRODUCTS" title={<>We build for clients.<br /><span className="muted">And for possibilities.</span></>} text="Our in-house products bring the same engineering mindset to everyday business challenges." />
    <Reveal><div className="product-tabs" role="tablist" aria-label="Explore our products">{products.map((item, index) => <button key={item.name} role="tab" id={`product-tab-${index}`} aria-selected={active === index} aria-controls="product-panel" tabIndex={active === index ? 0 : -1} onKeyDown={(event) => handleKey(event, index)} onClick={() => setActive(index)}>{item.icon}{item.name}<span className="mono">0{index + 1}</span></button>)}</div>
    <div className="product-panel" id="product-panel" role="tabpanel" aria-labelledby={`product-tab-${active}`} tabIndex={0} style={{ '--product-accent': product.accent }}>
      <div className="product-copy" key={`text-${product.name}`}><p className="eyebrow">{product.category}</p><h3>{product.title}</h3><p>{product.text}</p><ul>{product.features.map(feature => <li key={feature}><Check size={15} />{feature}</li>)}</ul><a className="text-link" href={product.url} target="_blank" rel="noopener noreferrer">Explore {product.name} <ArrowUpRight size={17} /></a></div>
      <div className="product-preview" key={product.name}><div className="product-preview-glow" /><div className="product-screen"><div className="browser-chrome" aria-hidden="true"><span><i /><i /><i /></span><span>{product.name}</span><span>↗</span></div><img src={product.image} alt={`${product.name} software interface`} loading="lazy" /></div><span className="product-built mono">A PRASHANVI TECH PRODUCT</span></div>
    </div></Reveal>
  </div></section>;
}
