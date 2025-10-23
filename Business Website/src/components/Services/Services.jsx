import React from "react";
import "../Services/Services.css";
import { FaComputer } from "react-icons/fa6";
import { BsGraphUpArrow } from "react-icons/bs";
import { FaRegCopy } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import { BsDatabaseFillAdd } from "react-icons/bs";
import { IoMdContacts } from "react-icons/io";


const Services = () => {
  return (
    <div id="Services" className="services-section">
      <div className="upperchild">
        <div className="mainh">
          <h1>What Services We Are Offering To </h1>
          <h1>Our Customers</h1>
        </div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam
          deserunt sit animi corporis? Lorem ipsum dolor sit amet.
        </p>
      </div>

      <div className="flex gap-4 lowerchild">
        <div className="lc1">
          <div className="flex items-center justify-between lc1a">
            <div className="lc1aa">
              <FaComputer className="w-10 h-32 text-purple-500" />
            </div>
            <div className="lc1ab">01</div>
          </div>
          <div className="lc1b">
            <h1>Cloud Computing</h1>
          </div>
          <div className="lc1c">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Temporibus, odit! Voluptate, fugit totam?
            </p>
          </div>
          <div className="lc1d">
            <p>Read More</p>
          </div>
        </div>
        <div className="lc1">
          <div className="flex items-center justify-between lc1a">
            <div className="lc1aa">
              <BsGraphUpArrow className="w-10 h-32 text-red-900" />
            </div>
            <div className="lc1ab">02</div>
          </div>
          <div className="lc1b">
            <h1>Business Strategy</h1>
          </div>
          <div className="lc1c">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Temporibus, odit! Voluptate, fugit totam?
            </p>
          </div>
          <div className="lc1d">
            <p>Read More</p>
          </div>
        </div>
        <div className="lc1">
          <div className="flex items-center justify-between lc1a">
            <div className="lc1aa">
              <FaRegCopy
er className="w-10 h-32 text-green-500" />
            </div>
            <div className="lc1ab">03</div>
          </div>
          <div className="lc1b">
            <h1>Report Analysis</h1>
          </div>
          <div className="lc1c">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Temporibus, odit! Voluptate, fugit totam?
            </p>
          </div>
          <div className="lc1d">
            <p>Read More</p>
          </div>
        </div>
        <div className="lc1">
          <div className="flex items-center justify-between lc1a">
            <div className="lc1aa">
              <FaPen className="w-10 h-32 text-red-900" />
            </div>
            <div className="lc1ab">04</div>
          </div>
          <div className="lc1b">
            <h1>Decision Maker</h1>
          </div>
          <div className="lc1c">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Temporibus, odit! Voluptate, fugit totam?
            </p>
          </div>
          <div className="lc1d">
            <p>Read More</p>
          </div>
        </div>
        <div className="lc1">
          <div className="flex items-center justify-between lc1a">
            <div className="lc1aa">
              <IoMdContacts  className="w-10 h-32 text-green-500" />
            </div>
            <div className="lc1ab">05</div>
          </div>
          <div className="lc1b">
            <h1>Customer Oriented</h1>
          </div>
          <div className="lc1c">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Temporibus, odit! Voluptate, fugit totam?
            </p>
          </div>
          <div className="lc1d">
            <p>Read More</p>
          </div>
        </div>
        <div className="lc1">
          <div className="flex items-center justify-between lc1a">
            <div className="lc1aa">
              <BsDatabaseFillAdd className="w-10 h-32 text-purple-500" />
            </div>
            <div className="lc1ab">06</div>
          </div>
          <div className="lc1b">
            <h1>Solution Focused</h1>
          </div>
          <div className="lc1c">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Temporibus, odit! Voluptate, fugit totam?
            </p>
          </div>
          <div className="lc1d">
            <p>Read More</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
