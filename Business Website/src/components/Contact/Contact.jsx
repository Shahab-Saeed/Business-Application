import React from "react";
import "../Contact/Contact.css";
import mainImg from "../../assets/contact/contact.jpg";
import smallImg from "../../assets/about/layer_2.png";
import { FaPhone } from "react-icons/fa6";
import { IoIosContacts } from "react-icons/io";
import { FaLaptopHouse } from "react-icons/fa";
const Contact = () => {
  return (
    <div id="Contact" className="contact">
              <h1 className="hidden main-heading2">Contact Us </h1>

      {/* Left Side */}
      <div className="about-left">
        <div className="image-wrapper">
          <img src={mainImg} alt="Main" className="main-img" />
          <img src={smallImg} alt="Small" className="small-img" />
        </div>
      </div>

      {/* Right Side */}
      <div className="about-right">
        <h1 className="main-heading">Contact Us </h1>
        <input type="text" className="imp" placeholder="Enter Name.." />
        <input type="number" className="imp" placeholder="Enter Phone.." />
        <input type="email" className="imp" placeholder="Enter Email.." />
        <textarea
          name="comment"
          id="textarea"
          rows={6}
          className="imp"
          placeholder="Enter Message .."
        ></textarea>
        <div className="btn_wrapper">
          <div className="btn">Get Started</div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
