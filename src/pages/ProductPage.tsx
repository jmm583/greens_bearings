import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import { PRODUCT_URL } from '../config/store';
import { product } from '../data/product';
import MediaCarousel from '../components/MediaCarousel';
export default function ProductPage() {
  return <main className="content-page product-page">
    <SectionHeading left="PRODUCT / BEARINGS" right="2ND NATURE ORIGINAL" />
    <div className="product-page__grid">
      <div className="product-page__visual">
        <MediaCarousel />
      </div>
      <div className="product-page__copy">
        <p className="eyebrow">PRECISION SKATEBOARD BEARINGS</p>
        <h1>{product.name.toUpperCase()}</h1><p className="price">{product.price}</p>
        <div className="product-description">{product.description.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div><h2 className="product-features-heading">Features</h2><ul>{product.features.map(item=><li key={item}>{item}</li>)}</ul>
        <Button href={PRODUCT_URL} target="_blank" rel="noopener noreferrer">BUY NOW — {product.price}</Button>
        <p className="micro-copy">CHECK CURRENT AVAILABILITY AND SHIPPING AT CHECKOUT.</p>
      </div>
    </div>
  </main>;
}