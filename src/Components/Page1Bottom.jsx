import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import hyp1 from "../assets/hyp1.png";
import hyp2 from "../assets/hyp1.png"; // Replace with different image if needed
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";

const Page1Bottom = () => {
  const bannerRef = useRef(null);

  useEffect(() => {
    const imgs = bannerRef.current.querySelectorAll("img");

    imgs.forEach((img, index) => {
      const direction = index % 2 === 0 ? 360 : -360;

      gsap.to(img, {
        rotation: direction,
        duration: 3,
        ease: "none",
        repeat: -1,
      });
    });
  }, []);

  return (
    <div
      ref={bannerRef}
      className="absolute bottom-0 left-0 w-full px-20 py-20 flex flex-col md:flex-row items-center justify-between text-white"
    >
      {/* Left Section */}
      <div className="mb-6 md:mb-0 max-w-xl text-center md:text-left">
        {/* Social Icons */}
        <div className="flex gap-4 justify-center md:justify-start mb-6">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/subhash-subramanian-0560b7386/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-black hover:shadow-[0_0_15px_rgba(255,255,255,0.6)] transition duration-300"
          >
            <FaLinkedin className="text-xl" />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/subhash2803"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-black hover:shadow-[0_0_15px_rgba(255,255,255,0.6)] transition duration-300"
          >
            <FaGithub className="text-xl" />
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/subhash_arts/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-black hover:shadow-[0_0_15px_rgba(255,255,255,0.6)] transition duration-300"
          >
            <FaInstagram className="text-xl" />
          </a>

          {/* Twitter / X */}
          <a
            href="https://x.com/Subhash280305"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-black hover:shadow-[0_0_15px_rgba(255,255,255,0.6)] transition duration-300"
          >
            <FaTwitter className="text-xl" />
          </a>
        </div>

        {/* Heading with underline hover */}
        <h2 className="text-2xl font-extrabold tracking-wide mb-4 flex flex-wrap gap-2">
          {["WEBSITE |", "PORTFOLIO |", "SOFTWARE"].map((word, index) => (
            <span
              key={index}
              className="relative cursor-pointer group text-white transition-colors duration-300"
            >
              {word}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
            </span>
          ))}
        </h2>

        {/* Paragraph */}
        <p className="text-gray-400 hover:text-gray-300 transition-colors duration-300">
          Welcome to my portfolio — a curated collection of my work, skills, and
          passion for modern web and mobile development. I specialize in
          building impactful digital experiences.
        </p>
      </div>

      {/* Right Section - Rotating images */}
      <div id="banner" className="flex flex-col gap-4 items-center">
        <img src={hyp1} alt="Award 1" className="w-12 h-12 object-contain" />
        <img src={hyp2} alt="Award 2" className="w-12 h-12 object-contain" />
      </div>
    </div>
  );
};

export default Page1Bottom;
