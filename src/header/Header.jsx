import {Link} from 'react-router-dom'
const Header = () => {
  return (
    <header className="header">
      <nav className="header-nav">
        <ul className="header-list">
          <li className="brand">
            <img src="./imgs/logo.png" alt="لوگو" />
            <img src="./imgs/jito.png" alt="جیتو" />
          </li>
          <li>
            <div className="header-menu">
              <Link to=""   className="nav-link">داشبورد</Link>
              <Link  to=""    className="nav-link">لیست هزینه‌ها</Link>
            </div>
          </li>
        </ul>
      </nav>
    </header>
  );
};
export default Header;
