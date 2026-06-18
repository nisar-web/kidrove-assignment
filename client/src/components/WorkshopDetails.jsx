import {
  FaUsers,
  FaCalendarAlt,
  FaLaptop,
  FaRupeeSign,
  FaPlayCircle,
} from "react-icons/fa";

function WorkshopDetails() {
  const details = [
    {
      icon: <FaUsers size={28} />,
      title: "Age Group",
      value: "8–14 Years",
    },
    {
      icon: <FaCalendarAlt size={28} />,
      title: "Duration",
      value: "4 Weeks",
    },
    {
      icon: <FaLaptop size={28} />,
      title: "Mode",
      value: "Online",
    },
    {
      icon: <FaRupeeSign size={28} />,
      title: "Fee",
      value: "₹2,999",
    },
    {
      icon: <FaPlayCircle size={28} />,
      title: "Start Date",
      value: "15 July 2026",
    },
  ];

  return (
    <section
      id="details"
      className="py-20 bg-slate-50"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-slate-800 mb-4">
          Workshop Details
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Everything you need to know before enrolling.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {details.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-1 transition"
            >

              <div className="text-indigo-600 mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.value}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WorkshopDetails;