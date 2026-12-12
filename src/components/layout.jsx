import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Layout({ children, home = false }) {
  return (
    <div className={home ? "site-shell home-shell" : "site-shell"}>
      <header className="site-header">
        <div className="site-header-inner">
          <Link
            to="/"
            className="brand"
            aria-label="Lilly Majors home"
          >
            <span className="brand-mark brand-logo-mark">
              <img
                className="brand-logo-image"
                src="/images/LDM_logo.png"
                alt=""
                aria-hidden="true"
              />
            </span>
          </Link>

          <nav
            className="main-nav"
            aria-label="Primary navigation"
          >
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              work
            </NavLink>

            <NavLink
              to="/writing"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              writing
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              about
            </NavLink>

            <a
              href="/lillymajorscv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              CV
            </a>

            <NavLink
              to="/contact"
              className="nav-contact"
            >
              let&apos;s talk
            </NavLink>
          </nav>
        </div>
      </header>

      <main className={home ? "site-main home-main" : "site-main"}>
        {children}
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-brand">
            <Link to="/">
              Lilly Majors
            </Link>

            <p>
              Design · communication · interactive media
            </p>
          </div>

          <div className="footer-nav">
            <Link to="/projects">
              work
            </Link>

            <Link to="/writing">
              writing
            </Link>

            <Link to="/about">
              about
            </Link>

            <Link to="/contact">
              contact
            </Link>
          </div>

          <div className="footer-social">
            <a
              href="mailto:lilly.majors@gmail.com"
            >
              email ↗
            </a>

            <a
              href="https://www.linkedin.com/in/lilly-majors-0a1413186"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin ↗
            </a>

            <a
              href="https://github.com/reddevii"
              target="_blank"
              rel="noopener noreferrer"
            >
              github ↗
            </a>

            <a
              href="/lillymajorscv.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              cv ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}