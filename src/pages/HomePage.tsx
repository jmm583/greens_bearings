import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ProductImage from '../components/ProductImage';
import SectionHeading from '../components/SectionHeading';
import { openProductPage } from '../config/store';
import { product } from '../data/product';
export default function HomePage() {
  return <>
    <section className="home-hero">
      <div className="home-hero__copy">
        <p className="eyebrow">PRECISION SKATEBOARD BEARINGS</p>
        <h1>MEET THE<br/><span>GREENS.</span></h1>
        <p className="home-lead">A fresh set of precision skateboard bearings from 2nd Nature. Made for the push, the session, and everything in between.</p>
        <Button onClick={openProductPage}>SHOP GREENS — {product.price}</Button>
        <p className="micro-copy">8 BEARINGS · READY TO ROLL</p>
      </div>
      <div className="home-hero__image"><ProductImage /><span className="image-label">2ND NATURE<br/>GREENS SERIES</span></div>
    </section>
    <div className="green-ticker"><span>KEEP IT ROLLING</span><b>✳</b><span>2ND NATURE</span><b>✳</b><span>BUILT FOR SKATEBOARDING</span><b>✳</b><span>KEEP IT ROLLING</span></div>
    <section className="home-feature">
      <SectionHeading left="01 / THE PRODUCT" right="2N — GREENS" />
      <div className="home-feature__grid">
        <ProductImage />
        <div><p className="eyebrow">2ND NATURE ORIGINAL</p><h2>{product.name.toUpperCase()}</h2><p className="price">{product.price}</p><p className="feature-copy">{product.description}</p><Button onClick={openProductPage}>BUY NOW</Button><p className="micro-copy">PURCHASE SECURELY THROUGH OUR SQUARE STORE</p></div>
      </div>
      <Link className="text-link" to="/product">VIEW PRODUCT DETAILS ↗</Link>
    </section>
    <section className="home-story"><p className="eyebrow">02 / THE 2ND NATURE APPROACH</p><h2>SKATEBOARDING IS<br/>A PART OF <em>OUR NATURE.</em></h2><p>From the first push to the last try, it’s about showing up, finding your line, and enjoying the ride.</p><Link to="/about" className="story-link">GET TO KNOW 2ND NATURE ↗</Link></section>
  </>;
}