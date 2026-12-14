import React from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

export default function NavBar({ user, onLogout }) {
  const navigate = useNavigate();

  const navClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <aside className="nav">
      <Link className="brand" to="/" aria-label="F1 Pad home">
        F1<span>PAD</span>
      </Link>

      <div className="nav-section-label">WORKSPACE</div>
      <nav aria-label="Main navigation">
        <NavLink end to="/" className={navClass}>
          <span className="nav-icon" aria-hidden="true">
            ⌂
          </span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/quiz" className={navClass}>
          <span className="nav-icon" aria-hidden="true">
            ▣
          </span>
          <span>Quiz Arena</span>
          <span className="nav-link-mark" aria-hidden="true">
            ›
          </span>
        </NavLink>

        <NavLink to="/drivers" className={navClass}>
          <span className="nav-icon" aria-hidden="true">
            ♙
          </span>
          <span>Drivers</span>
        </NavLink>

        <NavLink to="/teams" className={navClass}>
          <span className="nav-icon" aria-hidden="true">
            ▤
          </span>
          <span>Teams & Cars</span>
        </NavLink>

        <NavLink to="/tracks" className={navClass}>
          <span className="nav-icon" aria-hidden="true">
            ◎
          </span>
          <span>Circuits</span>
        </NavLink>

        <NavLink to="/fia-car" className={navClass}>
          <span className="nav-icon" aria-hidden="true">
            🏎
          </span>
          <span>2026 FIA Car</span>
        </NavLink>
      </nav>

      <div className="nav-section-label nav-section-secondary">PERSONAL</div>

      <nav aria-label="Personal navigation">
        <NavLink to="/profile" className={navClass}>
          <span className="nav-icon" aria-hidden="true">
            ◉
          </span>
          <span>My Profile</span>
        </NavLink>

        {user?.role === "admin" && (
          <NavLink to="/admin" className={navClass}>
            <span className="nav-icon" aria-hidden="true">
              ⚙
            </span>
            <span>Manage DB</span>
          </NavLink>
        )}
      </nav>

      <div className="nav-spacer" />

      <div className="nav-account">
        {user ? (
          <>
            <div className="nav-account-user">
              <span className="nav-avatar" aria-hidden="true">
                {user.username?.charAt(0)?.toUpperCase() || "F"}
              </span>

              <span className="nav-user-details">
                <strong className="nav-user">{user.username}</strong>

                <small>
                  {user.role === "admin" ? "Administrator" : "F1 Pad member"}
                </small>
              </span>
            </div>

            <button
              className="btn small nav-logout"
              onClick={() => {
                onLogout();
                navigate("/login");
              }}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-login">
              Log in
            </Link>

            <Link to="/signup" className="btn small red nav-join">
              Join F1 Pad
            </Link>
          </>
        )}
      </div>
    </aside>
  );
}
