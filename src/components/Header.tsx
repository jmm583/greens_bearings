import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from './Button';
import { PRODUCT_URL } from '../config/store';
import logo from '../assets/2nd-nature-logo.webp';
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" onClick={close}><img src={logo} alt="2nd Nature" /></Link>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}>
          <NavLink to="/" onClick={close}>HOME</NavLink>
          <NavLink to="/product" onClick={close}>THE BEARINGS</NavLink>
          <Button href={PRODUCT_URL} target="_blank" rel="noopener noreferrer">SHOP NOW</Button>
        </nav>
      </header>
    </>
  );
}