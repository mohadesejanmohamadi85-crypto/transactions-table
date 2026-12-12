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
              <span className="nav-link">داشبورد</span>
              <span className="nav-link">لیست هزینه‌ها</span>
            </div>
          </li>
        </ul>
      </nav>
    </header>
  );
};
export default Header;
