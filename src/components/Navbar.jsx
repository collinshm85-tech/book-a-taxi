import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="container header-content">
        <Link className="brand" to="/">
          <span className="brand-icon" aria-hidden="true"><span /></span>
          Book_A_Taxi
        </Link>
        <nav className="navigation" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink className="button button-primary nav-book" to="/book">
            Book a Ride <span aria-hidden="true">↗</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
