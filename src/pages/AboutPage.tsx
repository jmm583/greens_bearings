import Button from '../components/Button';
import { openProductPage } from '../config/store';
export default function AboutPage() {
  return <main className="about-page">
    <p className="eyebrow">ABOUT 2ND NATURE</p>
    <h1>SKATEBOARDING IS<br/>A PART OF <em>OUR NATURE.</em></h1>
    <p className="about-page__intro">From the first push to the last try, it’s about showing up, finding your line, and enjoying the ride. 2nd Nature is rooted in everyday skateboarding and the community around it.</p>
    <div className="about-callout"><span>2N</span><div><p className="eyebrow">KEEP IT ROLLING</p><h2>GOOD THINGS<br/>COME NATURALLY.</h2><Button onClick={openProductPage}>SHOP GREENS</Button></div></div>
  </main>;
}