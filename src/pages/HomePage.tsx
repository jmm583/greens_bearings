import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ProductImage from '../components/ProductImage';
import SectionHeading from '../components/SectionHeading';
import { PRODUCT_URL } from '../config/store';
import { product } from '../data/product';
export default function HomePage() {
  return <>
    <section className="home-hero">
      <div className="home-hero__copy">
        <p className="eyebrow">PRECISION SKATEBOARD BEARINGS</p>
        <h1>MEET THE<br/><span>GREENS.</span></h1>
        <p className="home-lead">A fresh set of precision skateboard bearings from 2nd Nature. Made for the push, the session, and everything in between.</p>
        <Button href={PRODUCT_URL} target="_blank" rel="noopener noreferrer">SHOP GREENS — {product.price}</Button>
        <p className="micro-copy">8 BEARINGS · READY TO ROLL</p>
      </div>
      <div className="home-hero__image"><ProductImage /><span className="image-label">2ND NATURE<br/>GREENS SERIES</span></div>
    </section>
    <div className="green-ticker" aria-hidden="true" />
    <section className="home-media">
      <SectionHeading left="01 / MEDIA" right="2ND NATURE ON THE MOVE" />
      <div className="media-grid">
        <article className="media-card media-card--video">
          <div className="media-card__visual"><span className="media-play" aria-hidden="true">▶</span><span className="media-placeholder">VIDEO</span></div>
          <p className="eyebrow">WATCH</p><h2>VIDEOS</h2><p>Skate clips and stories from 2nd Nature.</p><span className="media-status">COMING SOON</span>
        </article>
        <article className="media-card media-card--gallery">
          <div className="media-card__visual"><span className="media-placeholder">PHOTO GALLERY</span></div>
          <p className="eyebrow">SEE</p><h2>GALLERY</h2><p>Photos from sessions, spots, and the road.</p><span className="media-status">COMING SOON</span>
        </article>
        <article className="media-card media-card--team">
          <div className="media-card__visual"><span className="media-placeholder">TEAM</span></div>
          <p className="eyebrow">MEET</p><h2>SKATE TEAM</h2><p>Meet the skaters rolling with 2nd Nature.</p><span className="media-status">COMING SOON</span>
        </article>
      </div>
    </section>
  </>;
}