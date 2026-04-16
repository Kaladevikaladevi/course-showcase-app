"use client";

import { useState } from "react";
import "../app/globals.css";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">

        <div className="logo">🎓CourseFlow</div>

        {/* ✅ Hamburger Button */}
        <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "✖" : "☰"}
        </div>

        {/* ✅ Links */}
        <div className={`nav-links ${isOpen ? "active" : ""}`}>
          <Link href="#">Home</Link>
          <Link href="#">Courses</Link>
          <Link href="#">About</Link>
          <Link href="#">Contact</Link>
        </div>

      </div>
    </nav>
  );
}