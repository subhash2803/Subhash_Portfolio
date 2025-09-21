import React from "react";
import {
  DiJava,
  DiPython,
  DiHtml5,
  DiMysql,
  DiReact,
  DiNodejs,
  DiMongodb,
} from "react-icons/di";
import {
  SiExpress,
  SiGithub,
  SiAdobe,
  SiFigma,
  SiCss3,
  SiJavascript,
} from "react-icons/si";

const skills = {
  Languages: [
    { name: "Java", icon: <DiJava /> },
    { name: "Python", icon: <DiPython /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "MySQL", icon: <DiMysql /> },
  ],
  Stack: [
    { name: "MongoDB", icon: <DiMongodb /> },
    { name: "Express", icon: <SiExpress /> },
    { name: "React", icon: <DiReact /> },
    { name: "Node.js", icon: <DiNodejs /> },
  ],
  Other: [
    { name: "HTML", icon: <DiHtml5 /> },
    { name: "CSS", icon: <SiCss3 /> },
    { name: "GitHub", icon: <SiGithub /> },
    { name: "Adobe", icon: <SiAdobe /> },
    { name: "Figma", icon: <SiFigma /> },
  ],
};

const Page3 = () => {
  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Main Section Title */}
      <div className="flex justify-center mt-8">
        <h2 className="text-5xl font-bold text-white text-center mb-8 relative group inline-block">
          Skills and Tools Used
          <span className="block h-1 bg-white w-0 transition-all duration-500 group-hover:w-full mx-auto"></span>
        </h2>
      </div>

      {Object.entries(skills).map(([category, items]) => (
        <div key={category} className="mb-6">
          {/* Section Title */}
          <div className="flex justify-center">
            <h3 className="text-xl font-semibold text-white mb-2 relative group inline-block text-center">
              {category}
              <span className="block h-0.5 bg-white w-0 transition-all duration-500 group-hover:w-full mx-auto"></span>
            </h3>
          </div>

          {/* Icons Grid */}
          <div className="flex flex-wrap justify-center gap-6 mt-4">
            {items.map((skill, index) => (
              <div key={index} className="flex flex-col items-center group">
                <div className="text-5xl text-white transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_white]">
                  {skill.icon}
                </div>
                <span className="mt-1 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Page3;
