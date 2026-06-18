function Stats() {
  const stats = [
    {
      number: "500+",
      label: "Students Trained",
    },
    {
      number: "4 Weeks",
      label: "Workshop Duration",
    },
    {
      number: "100%",
      label: "Online Learning",
    },
    {
      number: "₹2,999",
      label: "Affordable Fee",
    },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-1 transition"
            >
              <h2 className="text-3xl font-bold text-indigo-600">
                {item.number}
              </h2>

              <p className="text-gray-600 mt-2">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;