function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="navbar-logo">Bows by Mary</h1>

      <div className="navbar-links">
        <a href="#">Home</a>
        <a href="#">Categories</a>
        <a href="#">Contact</a>
      </div>

      <div className="navbar-icons">
        <span>🤍</span>
        <span>🛒</span>
      </div>
    </nav>
  );
}

export default Navbar;
