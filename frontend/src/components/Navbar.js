import React from "react";

function Navbar({ user, onLogout }) {
  const roleColors = {
    lecturer: "bg-primary",
    student: "bg-success",
    PRL: "bg-warning text-dark",
    PL: "bg-info text-dark",
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm" style={{ backgroundColor: "#0d6efd" }}>
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          LUCT Reporting
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center">
            {user ? (
              <>
                <li className="nav-item me-3">
                  <span className="nav-link text-white">
                    <strong>{user.name?.toUpperCase() || "GUEST"}</strong>
                  </span>
                </li>

                <li className="nav-item me-3">
                  <span
                    className={`nav-link badge ${roleColors[user.role] || "bg-secondary"}`}
                    style={{ fontSize: "0.9rem", padding: "0.4rem 0.7rem" }}
                  >
                    {user.role?.toUpperCase() || "ROLE"}
                  </span>
                </li>

                <li className="nav-item">
                  <button className="btn btn-outline-light btn-sm" onClick={onLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <span className="nav-link text-white">Not Logged In</span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
