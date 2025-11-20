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
          Hands-on virtual job simulations and real-world project experience.
        </p>
      </div>

      {/* Experience Cards */}
      <div className="grid md:grid-cols-2 gap-10">
        
        {/* Deloitte Data Analytics */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-lg hover:scale-[1.02] transition-all">
          <h3 className="text-xl font-bold text-white">
            Deloitte · Data Analytics Virtual Job Simulation
          </h3>
          <p className="text-orange-400 font-semibold mt-1">Nov 2025</p>
          <ul className="text-gray-300 mt-4 space-y-2 text-sm">
            <li>• Completed hands-on tasks in data analysis and forensic technology.</li>
            <li>• Worked on real Deloitte-style analytical problem statements.</li>
            <li>
              • Certificate:{" "}
              <a
                href="https://drive.google.com/file/d/18M8eCwZcSXfcQdsKVTkjuskKwkuoPRKE/view?usp=share_link"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-300 underline"
              >
                View Certificate
              </a>
            </li>
          </ul>
        </div>

        {/* Deloitte Cybersecurity */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-lg hover:scale-[1.02] transition-all">
          <h3 className="text-xl font-bold text-white">
            Deloitte · Cybersecurity Virtual Job Simulation
          </h3>
          <p className="text-orange-400 font-semibold mt-1">Sep 2025 – Nov 2025</p>
          <ul className="text-gray-300 mt-4 space-y-2 text-sm">
            <li>• Completed practical tasks covering core cybersecurity skills.</li>
            <li>• Analyzed threat scenarios and proposed mitigation steps.</li>
            <li>
              • Certificate:{" "}
              <a
                href="https://drive.google.com/file/d/14I0VKlOHBZdd-_KsiIUq9GYb5B2rEQwB/view?usp=share_link"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-300 underline"
              >
                View Certificate
              </a>
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default Experience;
