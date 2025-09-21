import React, { useRef, useState } from "react";
import Page1Bottom from "../Components/Page1Bottom";
import backgroundImage from "../assets/Picsart_25-07-06_17-27-04-506.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import TiltText from "../Components/TiltText";

const Page1 = ({ contactRef }) => {
  const logoRef = useRef(null);
  const tiltRef = useRef(null);

  const [xVal, setXVal] = useState(0);
  const [yVal, setYVal] = useState(0);

  const mouseMoving = (e) => {
    const rect = tiltRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 15;
    const y = (e.clientY - rect.top - rect.height / 2) / 10;

    setXVal(Math.max(-15, Math.min(15, x)));
    setYVal(Math.max(-15, Math.min(15, y)));
  };

  const resetTilt = () => {
    setXVal(0);
    setYVal(0);
  };

  // Tilt animation
  useGSAP(() => {
    gsap.to(tiltRef.current, {
      rotateX: yVal,
      rotateY: xVal,
      duration: 0.2,
      ease: "power3.out",
    });
  }, [xVal, yVal]);

  // Logo rotation
  useGSAP(() => {
    gsap.to(logoRef.current, {
      rotation: 360,
      duration: 6,
      ease: "none",
      repeat: -1,
    });
  }, []);

  // Smooth scroll to contact page
  const scrollToContact = () => {
    if (contactRef && contactRef.current) {
      contactRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      id="page1"
      onMouseMove={mouseMoving}
      onMouseLeave={resetTilt}
      className="h-screen w-screen relative"
    >
      {/* Contact Button + 3 Dots */}
      <div className="absolute top-6 right-16 z-50 flex items-center gap-3">
        <button
          onClick={scrollToContact}
          className="bg-black text-white border border-white px-5 py-2 rounded-full font-semibold transition duration-300 transform hover:bg-white hover:text-black hover:scale-105"
        >
          Contact Me
        </button>

        <i className="ri-more-2-fill text-white text-2xl hover:text-gray-300 hover:scale-125 transition-transform duration-300 cursor-pointer"></i>
      </div>

      {/* Page content */}
      <div
        id="page1-in"
        className="relative shadow-lg p-20 h-full w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* Rotating Logo */}
        <a
          href="https://github.com/subhash2803"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            ref={logoRef}
            className="h-16 w-auto ml-1 cursor-pointer"
            src="https://static.wixstatic.com/media/f1c650_e7181873180d410ba6848efd4e8cc5ef~mv2.png/v1/fill/w_66,h_53,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/LOGO%20WHITE_edited.png"
            alt="Logo"
          />
        </a>

        {/* Tilted Text */}
        <div ref={tiltRef}>
          <TiltText />
        </div>

        <Page1Bottom />
      </div>
    </div>
  );
};

export default Page1;
