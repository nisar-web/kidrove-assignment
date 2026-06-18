import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

function FAQ() {
  const faqs = [
    {
      question: "What is the age requirement for this workshop?",
      answer:
        "The workshop is designed for children aged 8–14 years.",
    },
    {
      question: "Do students need prior coding knowledge?",
      answer:
        "No. The workshop starts from the basics and is beginner-friendly.",
    },
    {
      question: "Will recordings of live sessions be available?",
      answer:
        "Yes. All live sessions will be recorded and shared with participants.",
    },
    {
      question: "Will students receive a certificate?",
      answer:
        "Yes. Every student who completes the workshop will receive a certificate of completion.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-20 bg-white"
    >
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-slate-800 mb-4">
          Frequently Asked Questions
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Answers to the most common questions about the workshop.
        </p>

        <div className="space-y-4">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 text-left bg-white hover:bg-slate-50"
              >
                <span className="font-semibold text-slate-800">
                  {faq.question}
                </span>

                {activeIndex === index ? (
                  <FaMinus />
                ) : (
                  <FaPlus />
                )}
              </button>

              {activeIndex === index && (
                <div className="px-5 pb-5 text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FAQ;