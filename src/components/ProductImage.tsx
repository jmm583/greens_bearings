import productImage from '../assets/greens-product.png';
type Props = { className?: string; alt?: string };
export default function ProductImage({ className = '', alt = '2nd Nature Greens skateboard bearings and packaging' }: Props) {
  return <div className={`product-image ${className}`}><img src={productImage} alt={alt} /></div>;
}