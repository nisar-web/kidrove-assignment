import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Name Validation
    if (formData.name.trim().length < 3) {
     // alert("Name must be at least 3 characters");
      toast.error("Name must be at least 3 characters");
     return;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
     // alert("Please enter a valid email address");
     toast.error("Please enter a valid email address");
     return;
    }

    // Phone Validation
    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(formData.phone)) {
     // alert("Phone number must be exactly 10 digits");
      toast.error("Phone number must be exactly 10 digits");
     return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://kidrove-api-hafe.onrender.com/api/enquiry",
        formData
      );

      //alert(response.data.message);
  toast.success(response.data.message);
      setFormData({
        name: "",
        email: "",
        phone: "",
      });
    } catch (error) {
     toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="register"
      className="py-20 bg-slate-50"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}

          <div>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Register Now
            </h2>

            <p className="text-gray-600 mb-8">
              Reserve your seat for the AI & Robotics Summer Workshop and
              begin your journey into the future of technology.
            </p>

            <div className="space-y-4">

              <div className="bg-white p-4 rounded-xl shadow">
                ✅ Live Interactive Sessions
              </div>

              <div className="bg-white p-4 rounded-xl shadow">
                ✅ Hands-On AI Projects
              </div>

              <div className="bg-white p-4 rounded-xl shadow">
                ✅ Certificate of Completion
              </div>

              <div className="bg-white p-4 rounded-xl shadow">
                ✅ Beginner Friendly
              </div>

            </div>
          </div>

          {/* Right Side */}

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-3xl shadow-lg"
          >
            <h3 className="text-2xl font-bold mb-6">
              Enroll Today
            </h3>

            <div className="mb-5">
              <label className="block mb-2 font-medium">
                Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2 font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 font-medium">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-indigo-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-semibold text-white transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {loading ? "Submitting..." : "Enroll Now"}
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}

export default RegistrationForm;