import React, { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import backgroundVideo from "../assets/0807.mp4";

gsap.registerPlugin(ScrollTrigger);

const Page2 = () => {
  const containerRef = useRef(null);
  const [repeatCount, setRepeatCount] = useState(1);

  useEffect(() => {
    const updateRepeats = () => {
      if (containerRef.current) {
        const contentHeight = containerRef.current.scrollHeight;
        const screenHeight = window.innerHeight;
        const neededRepeats = Math.ceil(contentHeight / screenHeight);
        setRepeatCount(neededRepeats);
      }
    };

    updateRepeats();
    window.addEventListener("resize", updateRepeats);
    return () => window.removeEventListener("resize", updateRepeats);
  }, []);

  useGSAP(() => {
    gsap.utils.toArray(".rotateText").forEach((el) => {
      gsap.fromTo(
        el,
        {
          rotateX: -90,
          opacity: 0,
          transformOrigin: "top center",
        },
        {
          rotateX: 0,
          opacity: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "top 40%",
            scrub: 1,
          },
        }
      );
    });
  });

  return (
    <div
      id="section2"
      ref={containerRef}
      className="relative text-white text-center overflow-hidden"
      style={{ perspective: "1000px" }}
    >
      {/* 🔼 White line at the top */}
      <div className="w-full h-[4px] bg-white z-10 relative" />

      {/* 🔁 Repeating background video */}
      <div className="absolute top-0 left-0 w-full z-[-1]">
        {Array.from({ length: repeatCount }).map((_, index) => (
          <video
            key={index}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-screen object-cover"
          >
            <source src={backgroundVideo} type="video/mp4" />
          </video>
        ))}
      </div>

      {/* 🔤 Animated Text */}
      <div className="py-10 px-4 relative z-10">
        {/* If you want the white bg title uncomment this:
        <h3 className="text-black text-3xl mb-20 inline-block bg-white px-6 py-3 rounded-md shadow-md">
          Subhash Portfolio 2025
        </h3> */}

        <div className="space-y-10">
          {["PRECISION", "IN", "CODE", "PURPOSE", "IN", "MIND"].map(
            (word, i) => (
              <h1
                key={i}
                className="rotateText text-[80vh] leading-[55vh] font-[subhash1]"
              >
                {word}
              </h1>
            )
          )}
        </div>
      </div>

      {/* 🔽 White line at the bottom */}
      <div className="w-full h-[4px] bg-white z-10 relative" />
    </div>
  );
};

export default Page2;
