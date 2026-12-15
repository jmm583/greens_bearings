import { useState } from 'react';
import productImage from '../assets/greens-product.png';

const slides = [
  { src: productImage, alt: '2nd Nature Greens skateboard bearings and packaging', caption: 'GREENS — PRODUCT PHOTO' },
  { src: null, alt: '', caption: 'GALLERY IMAGE 02 — COMING SOON' },
  { src: null, alt: '', caption: 'GALLERY IMAGE 03 — COMING SOON' },
];

export default function MediaCarousel() {
  const [active, setActive] = useState(0);
  const slide = slides[active];

  return (
    <section className="media-carousel" aria-label="Product image gallery">
      <div className={`media-carousel__main ${slide.src ? '' : 'media-carousel__main--placeholder'}`}>
        {slide.src ? <img src={slide.src} alt={slide.alt} /> : <span>IMAGE COMING SOON</span>}
      </div>
      <div className="media-carousel__previews" aria-label="Choose an image">
        {slides.map((item, index) => (
          <button
            className={`media-carousel__preview ${active === index ? 'is-active' : ''}`}
            type="button"
            key={item.caption}
            onClick={() => setActive(index)}
            aria-label={`Show ${item.caption.toLowerCase()}`}
            aria-pressed={active === index}
          >
            {item.src ? <img src={item.src} alt="" /> : <span>IMAGE<br />COMING SOON</span>}
          </button>
        ))}
      </div>
      <p className="media-carousel__caption">{slide.caption}</p>
    </section>
  );
}
