// components/Navbar.js

import Link from 'next/link';
import React from 'react';

export default function Navbar() {
  return (
    // Uses the 'main-nav' class for styling
    <nav className="main-nav">
      <div className="container nav-content">
        
        {/* Brand Name / Logo */}
        <Link href="/" className="nav-brand">
          ProfileHub
        </Link>

        {/* Navigation Links */}
        <div className="nav-links">
          <Link href="/profiles" className="nav-link">
            Profiles
          </Link>
          <Link href="/about" className="nav-link">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}






