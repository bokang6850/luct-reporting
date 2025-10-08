import React, { useState } from "react";
import { mockUsers } from "./mockUsers";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // new password state
  const [role, setRole] = useState("lecturer"); // default role
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Find user in mockUsers
    const user = mockUsers.find(
      (u) => u.email === email && u.role === role && u.password === password
    );

    if (user) {
      // Save user to localStorage
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", user.role);
      onLogin(user);
    } else {
      setError("❌ Invalid email, password, or role. Try again.");
    }
  };

  return (
    <div className="vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow-lg p-4" style={{ width: "380px" }}>
        <h3 className="text-center mb-4 text-primary">LUCT Reporting Login</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          <div className="mb-3">
            <label>Role</label>
            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="lecturer">Lecturer</option>
              <option value="student">Student</option>
              <option value="PRL">PRL</option>
              <option value="PL">PL</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
