import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from './Button';
import { openProductPage } from '../config/store';
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  return (
    <>
      <div className="announcement">2ND NATURE SKATEBOARDING&nbsp; · &nbsp;PEEKSKILL, NEW YORK</div>
      <header className="site-header">
        <Link className="brand" to="/" onClick={close}><span>2nd Nature</span><small>SKATEBOARDING</small></Link>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}>
          <NavLink to="/" onClick={close}>HOME</NavLink>
          <NavLink to="/product" onClick={close}>THE BEARINGS</NavLink>
          <NavLink to="/about" onClick={close}>OUR STORY</NavLink>
          <Button onClick={openProductPage}>SHOP NOW</Button>
        </nav>
      </header>
    </>
  );
}