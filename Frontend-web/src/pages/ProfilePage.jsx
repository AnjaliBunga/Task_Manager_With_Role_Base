export default function ProfilePage({ user }) {
  if (!user) return null;
  const memberSince = user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A";
  const isAdmin = String(user.role || "").toLowerCase() === "admin";

  return (
    <section>
      <div className="page-header">
        <h2>My Profile</h2>
        <p>Your account details and team role information.</p>
      </div>
      <div className="card profile-card">
        <div className="profile-row">
          <span className="profile-key">Name</span>
          <span className="profile-value">{user.name}</span>
        </div>
        <div className="profile-row">
          <span className="profile-key">Email</span>
          <span className="profile-value">{user.email}</span>
        </div>
        <div className="profile-row">
          <span className="profile-key">Role</span>
          <span className="profile-value">{user.role}</span>
        </div>
        {!isAdmin && (
          <div className="profile-row">
            <span className="profile-key">Track</span>
            <span className="profile-value">{user.track || "N/A"}</span>
          </div>
        )}
        <div className="profile-row">
          <span className="profile-key">Member Since</span>
          <span className="profile-value">{memberSince}</span>
        </div>
      </div>
    </section>
  );
}
