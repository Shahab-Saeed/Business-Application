import React from "react";
import "../SectionOfAbout/SectionOfAbout.css";
import mainImg from "../../assets/about/about_img.jpg"; // big image
import smallImg from "../../assets/about/layer_1.png"; // small image
// import iconImg from "../../assets/about/icon.jpg"; // image in text section
import { FaPhone } from "react-icons/fa6";
import { IoIosContacts } from "react-icons/io";
import { FaLaptopHouse } from "react-icons/fa";



const SectionOfAbout = () => {
  return (
    <section className="section-about">
      {/* Left Side */}
      <div className="about-left">
        <div className="image-wrapper">
          <img src={mainImg} alt="Main" className="main-img" />
          <img src={smallImg} alt="Small" className="small-img" />
          <div className="banner ">
            <h3 className="text-xl font-bold uppercase">Get a price quote today!</h3>
            <p className="text-sm font-normal">Lorem ipsum dolor sit amet consectetur <br /> adipisicing elit. Vitae a aperiam .</p>
            <div className="flex items-center justify-start gap-3 text-2xl phone">
                <FaPhone />
                <p className="text-2xl font-normal">1-800-654-3210</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="about-right">
        <h1 className="main-heading">We have businessskills that </h1>
        <h1 className="main-heading">will increase your earnings</h1>
        <p className="description">
          We are a team of passionate designers and developers who craft modern,
          responsive, and engaging digital experiences. Our mission is to bring
          innovation and creativity to every project we handle.
        </p>

        <div className="info-box-main">
            <div className="info-box">
          
          <IoIosContacts
          className="w-40 h-auto text-red-500"
          />

          <p className="info-text">
            Our work combines strategy, creativity, and technology to deliver
            meaningful results for our clients.
          </p>
        </div>
        <div className="info-box">
          
          <FaLaptopHouse 

          className="w-40 text-green-500 h-60"
          />

          <p className="info-text">
            Our work combines strategy, creativity, and technology to deliver
            meaningful results for our clients.
          </p>
        </div>
        </div>
      </div>
    </section>
  );
};

export default SectionOfAbout;
