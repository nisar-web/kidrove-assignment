import {
  FaBrain,
  FaRobot,
  FaCode,
  FaLightbulb,
  FaCogs,
  FaLaptopCode,
} from "react-icons/fa";

function LearningOutcomes() {
  const outcomes = [
    {
      icon: <FaBrain />,
      title: "AI Fundamentals",
      description:
        "Understand the basics of Artificial Intelligence and how it works.",
    },
    {
      icon: <FaRobot />,
      title: "Robotics Concepts",
      description:
        "Learn how robots function and interact with the real world.",
    },
    {
      icon: <FaCode />,
      title: "Build Mini Projects",
      description:
        "Create exciting beginner-friendly AI and robotics projects.",
    },
    {
      icon: <FaLightbulb />,
      title: "Problem Solving",
      description:
        "Develop logical thinking and analytical skills.",
    },
    {
      icon: <FaCogs />,
      title: "Automation Skills",
      description:
        "Explore how technology can automate everyday tasks.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Technology Confidence",
      description:
        "Gain confidence using modern tools and technologies.",
    },
  ];

  return (
    <section
      id="outcomes"
      className="py-20 bg-slate-50"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-slate-800 mb-4">
          Learning Outcomes
        </h2>

        <p className="text-center text-gray-600 mb-12">
          What students will gain after completing the workshop.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {outcomes.map((item) => (
            <div
              key={item.title}
              className="bg-white p-8 rounded-3xl shadow-md hover:-translate-y-1 transition"
            >
              <div className="text-indigo-600 text-3xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default LearningOutcomes;