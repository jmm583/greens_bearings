import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { openProductPage } from '../config/store';
export default function Footer() {
  return (
    <footer className="site-footer">
      <Link className="footer-brand" to="/"><span>2nd Nature</span><small>SKATEBOARDING</small></Link>
      <span>PEEKSKILL, NY</span>
      <button onClick={openProductPage}>SHOP GREENS <ArrowUpRight size={15}/></button>
      <span>© 2ND NATURE</span>
    </footer>
  );
}