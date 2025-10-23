import React, { useState, useEffect, useRef } from "react";
import "../Navbar/Navbar.css";
import Logo from "../../assets/logo/logo.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Smooth scroll handler
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id); // set active when clicked
      setMenuOpen(false);
    }
  };

  // Detect current section while scrolling
  useEffect(() => {
    const sections = ["Home", "About", "Services", "Blog", "Contact"];

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const offset = 150; // adjust for navbar height

      for (let id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop - offset;
          const height = el.offsetHeight;

          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="header">
      <div className="navbar" id="Navbar">
        {/* Logo */}
        <div
          className="nav-logo"
          onClick={() => scrollToSection("Home")}
          style={{ cursor: "pointer" }}
        >
          <img src={Logo} alt="Logo" />
        </div>

        {/* Menu Links */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`} ref={menuRef}>
          {["Home", "About", "Services", "Blog", "Contact"].map((item) => (
            <li
              key={item}
              onClick={() => scrollToSection(item)}
              className={activeSection === item ? "active" : ""}
            >
              {item === "About"
                ? "About Us"
                : item === "Contact"
                ? "Contact Us"
                : item}
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <GiHamburgerMenu />}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
