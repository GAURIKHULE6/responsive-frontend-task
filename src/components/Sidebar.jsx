import { useNavigate } from "react-router-dom";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();

  const goTo = (path) => {
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <>
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <h3>Menu</h3>
        <ul>
          <li onClick={() => goTo("/")}>Dashboard</li>
          <li onClick={() => goTo("/profile")}>Profile</li>
          <li onClick={() => goTo("/gallery")}>Gallery</li>
          <li onClick={() => goTo("/analytics")}>Analytics</li>
          <li onClick={() => goTo("/actions")}>Actions</li>
          <li onClick={() => goTo("/settings")}>Settings</li>
        </ul>
      </aside>

      {sidebarOpen && (
        <div className="overlay" onClick={() => setSidebarOpen(false)}></div>
      )}
    </>
  );
}

export default Sidebar;
