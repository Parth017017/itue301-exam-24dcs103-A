import { NavLink } from 'react-router-dom';

export default function Navigation() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="brand" to="/">MedCare <span>Plus</span></NavLink>
        <nav aria-label="Main navigation">
          <NavLink className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} to="/">Home</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} to="/doctors">Doctors</NavLink>
          <NavLink className="nav-button" to="/booking">Book appointment</NavLink>
        </nav>
      </div>
    </header>
  );
}
