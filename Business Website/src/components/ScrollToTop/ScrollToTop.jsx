import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";
import "./ScrollToTop.css";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // show button when scrollY > hero section height (e.g., 600px)
  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById("Hero");
      const heroHeight = heroSection ? heroSection.offsetHeight : 600;
      setIsVisible(window.scrollY > heroHeight - 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // scroll smoothly to hero
  const scrollToHero = () => {
    const heroSection = document.getElementById("Hero");
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {isVisible && (
        <button className="scroll-to-top" onClick={scrollToHero}>
          <FaArrowUp />
        </button>
      )}
    </>
  );
};

export default ScrollToTop;
