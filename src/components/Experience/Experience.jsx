import React from "react";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-orange-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          I am currently a fresher and actively working on building my skills
          through real-world projects and hands-on learning.
        </p>
      </div>

      {/* No Experience Message */}
      <div className="text-center text-gray-300 text-lg font-medium py-20">
        🚀 No professional work experience yet —  
        <br />
        but I am continuously learning and building exciting projects.
      </div>
    </section>
  );
};

export default Experience;
