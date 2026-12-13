import {NavLink} from 'react-router-dom'
import './Header.css';
const Header = () => {
  return (
    <header className="header">
      <nav className="header-nav">
        <ul className="header-list">
          <li className="brand">
            <img src="./imgs/logo.png" alt="لوگو"  />
            <img src="./imgs/jito.png" alt="جیتو"  />
          </li>
          <li>
            <div className="header-menu">
              <NavLink to="/dashboard"   className="nav-link">داشبورد</NavLink>
              <NavLink  to="/expenses"    className="nav-link">لیست هزینه‌ها</NavLink>
            </div>
          </li>
        </ul>
      </nav>
    </header>
  );
};
export default Header;
