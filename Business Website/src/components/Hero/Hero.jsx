import React from "react";
import "../Hero/Hero.css";
import heroImg from "../../assets/banner/banner-img.jpg"; // your image path
import { BsGraphUpArrow } from "react-icons/bs";
import { SiMicrostrategy } from "react-icons/si";
import { CiBrightnessUp } from "react-icons/ci";

const Hero = () => {
  return (
    <section id="Home" className="hero">
      <div className="hero-content">
        {/* Left: Text */}
        <div className="hero-text">
          <h1>We Promote your </h1>
          <p className="bold">business</p>
          <p className="para">
            Crafting modern digital experiences with creativity, technology, and
            passion. Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Unde neque vero corporis?
          </p>
          <div className="btn_wrapper">
            <div className="btn">Get Started</div>
          </div>
        </div>

        {/* Right: Image with banners */}
        <div className="hero-image">
          <img src={heroImg} alt="Hero" />
          <div className="banner banner-left">
            <div className="icons">
              <SiMicrostrategy  />
            </div>
            <div className="text">Strategy</div>
          </div>
          <div className="banner banner-bottom">
            <div className="icons">
              <BsGraphUpArrow />
            </div>
            <div className="text">Business Analysis</div>
          </div>
          <div className="banner banner-under">
            <div className="icons">
              <CiBrightnessUp />{" "}
            </div>
            <div className="text">99.99% Success </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
