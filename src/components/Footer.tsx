import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCT_URL } from '../config/store';
import logo from '../assets/2nd-nature-logo.webp';
export default function Footer() {
  return (
    <footer className="site-footer">
      <Link className="footer-brand" to="/"><img src={logo} alt="2nd Nature" /></Link>
      <span>PEEKSKILL, NY</span>
      <a className="footer-shop-link" href={PRODUCT_URL} target="_blank" rel="noopener noreferrer">SHOP GREENS <ArrowUpRight size={15}/></a>
      <span>© 2ND NATURE</span>
    </footer>
  );
}