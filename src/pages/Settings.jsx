import { useState } from "react";

function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState(14);

  return (
    <div className={`settings-container ${darkMode ? "dark" : ""}`}>
      <h2>Settings</h2>
      <p>Manage your preferences</p>

      {/* Notifications */}
      <div className="setting-item">
        <span>Enable Notifications</span>
        <input
          type="checkbox"
          checked={notifications}
          onChange={() => setNotifications(!notifications)}
        />
      </div>

      {/* Dark Mode */}
      <div className="setting-item">
        <span>Dark Mode</span>
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
      </div>

      {/* Font Size Counter */}
      <div className="setting-item">
        <span>Font Size</span>
        <div className="counter">
          <button onClick={() => setFontSize(fontSize - 1)}>-</button>
          <span>{fontSize}px</span>
          <button onClick={() => setFontSize(fontSize + 1)}>+</button>
        </div>
      </div>

      {/* Preview */}
      <p style={{ fontSize }} className="preview-text">
        Live preview text
      </p>
    </div>
  );
}

export default Settings;
