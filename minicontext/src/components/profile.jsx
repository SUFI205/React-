import { useUser } from "../context/usecontext";

const Profile = () => {
  const { user } = useUser();

  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <p>Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "400px", margin: "80px auto", padding: "2rem",
      border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>Profile</h2>
      <p><strong>Username:</strong> {user.username}</p>
    </div>
  );
};

export default Profile;