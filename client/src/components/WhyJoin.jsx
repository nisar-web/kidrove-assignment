import {
  FaChalkboardTeacher,
  FaRobot,
  FaCertificate,
  FaProjectDiagram,
} from "react-icons/fa";

function WhyJoin() {
  const benefits = [
    {
      icon: <FaChalkboardTeacher size={28} />,
      title: "Live Expert Sessions",
      description:
        "Learn directly from experienced AI and Robotics mentors.",
    },
    {
      icon: <FaRobot size={28} />,
      title: "Hands-On Projects",
      description:
        "Build exciting AI and Robotics projects during the workshop.",
    },
    {
      icon: <FaProjectDiagram size={28} />,
      title: "Interactive Learning",
      description:
        "Fun activities and practical learning instead of boring lectures.",
    },
    {
      icon: <FaCertificate size={28} />,
      title: "Certificate of Completion",
      description:
        "Receive a certificate after successfully completing the workshop.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-4 text-slate-800">
          Why Join This Workshop?
        </h2>

        <p className="text-center text-gray-600 mb-12">
          A fun and engaging way for kids to explore future technologies.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {benefits.map((item) => (
            <div
              key={item.title}
              className="bg-slate-50 rounded-3xl p-8 shadow-md hover:-translate-y-1 transition"
            >
              <div className="text-indigo-600 mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyJoin;