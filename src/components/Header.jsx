function Header({ setSidebarOpen }) {
  return (
    <header className="header">
      <h2 className="logo">My Responsive Task</h2>

      {/* Hamburger for mobile */}
      <button className="hamburger" onClick={() => setSidebarOpen(true)}>
        ☰
      </button>
    </header>
  );
}

export default Header;
