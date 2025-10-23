import React from "react";
import "../About/About.css";
// import img1 from "../../assets/about/layer_1.png"
import { FaAddressCard } from "react-icons/fa";
import { FaNfcDirectional } from "react-icons/fa6";
import { FaTruckFast } from "react-icons/fa6";

const About = () => {
  return (
    <div id="About" className="flex flex-col items-center justify-center gap-28 About">
      <div className="flex flex-col items-center justify-center c1 gap-7">
        <div className="flex flex-col items-center justify-center gap-3 c1a">
          <div className="text-4xl font-bold text-white capitalize mainh ">
            We provide shortage remarkable
          </div>
          <div className="text-4xl font-bold text-white capitalize mainh">
            ideas!
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 text-xl c2a">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea impedit
            quam aliquam saepe omnis nam.
          </p>
          <p>Lorem ipsum dolor sit </p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3 c2">
        <div className="flex flex-col items-center justify-center gap-3 px-3 text-center c2a">
          <FaAddressCard 
          className="w-32 mb-3 text-5xl text-red-600 img"
          />
          <h1>Development</h1>
          <p >Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, incidunt rem a ab voluptatum velit assumenda </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-3 text-center c2a">
          <FaNfcDirectional 
          className="w-32 mb-3 text-5xl text-green-500 img"
          />
          <h1>Branding</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, incidunt rem a ab voluptatum velit assumenda </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-3 text-center c2a">
          <FaTruckFast  
          className="w-32 mb-3 text-5xl text-blue-500 img"
          />
          <h1>Delivery</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, incidunt rem a ab voluptatum velit assumenda </p>
        </div>
        
      </div>
    </div>
  );
};

export default About;
