import React, { useState } from "react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "AI Student Dashboard",
    description: "Predict academic risk with smart analytics.",
    link: "/projects/student-dashboard",
  },
  {
    title: "Swipe & Slide",
    description: "A fun swiping puzzle game built with React Native.",
    link: "/projects/swipe-slide",
  },
  {
    title: "Hydrobot",
    description: "Detects cracks, blocks, and water mix in pipelines.",
    link: "/projects/hydrobot",
  },
];

const Page4 = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleCard = (index) => {
    // if clicking the same card → collapse, else open new one
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div
      id="projects"
      className="bg-gradient-to-br from-gray-50 to-gray-100 py-20 px-6"
    >
      <h2 className="text-4xl text-center font-bold mb-4 text-gray-800">
        Projects
      </h2>
      <p className="text-center text-gray-600 mb-12">
        A showcase of my best work in AI, Games, and IoT.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden cursor-pointer transform transition duration-500 hover:shadow-2xl ${
              expandedIndex === index ? "scale-105" : "hover:scale-105"
            }`}
            onClick={() => toggleCard(index)}
          >
            {/* Yellow Top Bar */}
            <div className="h-2 bg-yellow-500"></div>

            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2 text-gray-800">
                {project.title}
              </h3>
              <p className="text-gray-600">{project.description}</p>

              {/* Expanded Section */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedIndex === index
                    ? "max-h-40 mt-4 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-sm text-gray-500 mb-3 text-center">
                  Click below to explore the project in detail.
                </p>
                <div className="flex justify-center">
                  <Link
                    to={project.link}
                    onClick={(e) => e.stopPropagation()}
                    className="px-5 py-2 rounded-lg bg-yellow-500 text-white font-medium shadow hover:bg-yellow-600 transition"
                  >
                    View More →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page4;
