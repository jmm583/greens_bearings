import Button from '../components/Button';
import ProductImage from '../components/ProductImage';
import SectionHeading from '../components/SectionHeading';
import { openProductPage } from '../config/store';
import { product } from '../data/product';
export default function ProductPage() {
  return <main className="content-page product-page">
    <SectionHeading left="PRODUCT / BEARINGS" right="2ND NATURE ORIGINAL" />
    <div className="product-page__grid">
      <ProductImage alt="2nd Nature Greens bearings, product box, and packaging" />
      <div className="product-page__copy">
        <p className="eyebrow">PRECISION SKATEBOARD BEARINGS</p>
        <h1>{product.name.toUpperCase()}</h1><p className="price">{product.price}</p>
        <p>{product.description}</p><ul>{product.features.map(item=><li key={item}>{item}</li>)}</ul>
        <Button onClick={openProductPage}>BUY NOW — {product.price}</Button>
        <p className="micro-copy">CHECK CURRENT AVAILABILITY AND SHIPPING AT CHECKOUT.</p>
      </div>
    </div>
  </main>;
}