import { useState } from "react";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Gauri Khule",
    role: "Frontend Developer",
    about:
      "Passionate frontend developer skilled in building responsive and user-friendly web applications.",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        {/* Avatar */}
        <div className="profile-avatar">
          <img
            src="https://i.pravatar.cc/150?img=47"
            alt="Profile"
          />
        </div>

        {/* Profile Info */}
        <div className="profile-info">
          {!isEditing ? (
            <>
              <h2>{profile.name}</h2>
              <p className="role">{profile.role}</p>
              <p className="about">{profile.about}</p>

              <div className="profile-actions">
                <button
                  className="btn-primary"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </button>
              </div>
            </>
          ) : (
            <>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                placeholder="Name"
              />

              <input
                type="text"
                name="role"
                value={profile.role}
                onChange={handleChange}
                placeholder="Role"
              />

              <textarea
                name="about"
                value={profile.about}
                onChange={handleChange}
                placeholder="About you"
              />

              <div className="profile-actions">
                <button
                  className="btn-primary"
                  onClick={() => setIsEditing(false)}
                >
                  Save
                </button>

                <button
                  className="btn-secondary"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
