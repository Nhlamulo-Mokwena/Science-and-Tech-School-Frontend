import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="bg-gray-900 text-white p-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="text-center">
          <h1 className="pt-3 mb-4 text-[19px]">Elegant Primary School</h1>
          <p className="">
            we ignite young minds through hands-on science exploration and
            innovative technology learning. Our students discover the wonders of
            the natural world while building essential digital skills for
            tomorrow's challenges. From coding adventures to exciting
            experiments, we create a foundation where curiosity meets
            creativity, preparing confident problem-solvers and future
            innovators. Learning today, leading tomorrow.
          </p>
        </div>
        <div className="flex justify-center items-center flex-col">
          <h1 className="pt-3 mb-4 text-[19px] text-center block">Follow Us</h1>
          <div className="text-green-400 flex space-x-4 justify-center items-center">
            <Link to={"/"} className="hover:transform">
              <FaFacebook size={30} />
            </Link>
            <Link to={"/"}>
              <FaInstagram size={30} />
            </Link>
            <Link to={"/"}>
              <FaWhatsapp size={30} />
            </Link>
            <Link to={"/"}>
              <FaLinkedin size={30} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
