import { useState } from "react";

function Actions() {
  const [message, setMessage] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const saveData = () => {
    setMessage("✅ Changes saved successfully");
  };

  const deleteData = () => {
    setMessage("🗑 Data deleted");
    setShowConfirm(false);
  };

  return (
    <div className={`actions-container ${darkMode ? "dark" : ""}`}>
      <h2>User Actions</h2>
      <p>Perform and manage user operations</p>

      {/* Buttons */}
      <div className="action-buttons">
        <button className="btn primary" onClick={saveData}>Save</button>
        <button className="btn danger" onClick={() => setShowConfirm(true)}>
          Delete
        </button>
      </div>

      {/* Toggle */}
      <div className="toggle">
        <label>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          Enable Dark Mode
        </label>
      </div>

      {/* Message */}
      {message && <div className="action-message">{message}</div>}

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="modal">
          <div className="modal-box">
            <h3>Confirm Delete</h3>
            <p>Are you sure?</p>
            <div className="modal-actions">
              <button className="btn danger" onClick={deleteData}>Yes</button>
              <button className="btn secondary" onClick={() => setShowConfirm(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Actions;
