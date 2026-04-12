import { useState } from "react";
import { useUser } from "../context/usecontext";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { user, setUser } = useUser();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
      setUser({ username });
    }
  };

  if (user) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Welcome, {user.username}! 🎉</h2>
        <button onClick={() => setUser(null)}>Logout</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "400px", margin: "80px auto", padding: "2rem",
      border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <label>Username</label><br />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label>Password</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
        </div>
        <button type="submit" style={{ width: "100%", padding: "10px",
          backgroundColor: "#646cff", color: "#fff", border: "none",
          borderRadius: "6px", cursor: "pointer" }}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;