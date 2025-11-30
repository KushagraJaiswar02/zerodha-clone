import React from "react";


export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg border-bottom p-3 bg-white">
      <div className="container">
        {/* brand / logo (left) */}
        <a className="navbar-brand d-flex align-items-center mx-5" href="/">
          <img src="/media/images/logo.svg" alt="Zerodha" className="brand-logo" style={{height:'20%', width:'20%'}} />
        </a>

        {/* toggler (mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* nav links (right) */}
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <a className="nav-link nav-link-muted" href="/signup">Signup</a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-link-muted" href="/about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-link-muted" href="/products">Products</a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-link-muted" href="/pricing">Pricing</a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-link-muted" href="/support">Support</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
