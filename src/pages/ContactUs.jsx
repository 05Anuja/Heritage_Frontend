import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Flower2,
  MessageCircle,
} from "lucide-react";
import { createEnquiry } from "../../src/services/enquiryServices.js";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNo: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await createEnquiry(formData);

      setStatus({
        type: "success",
        message:
          response.message || "Your enquiry has been submitted successfully!",
      });

      setFormData({
        name: "",
        email: "",
        phoneNo: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.response?.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#FDF7ED] py-8">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Page Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="text-sm tracking-[0.3em] uppercase font-semibold text-[#B87918]">
            Get In Touch
          </span>

          <h1 className="font-serif text-4xl sm:text-3xl md:text-4xl font-bold text-[#54230E] mt-4">
            We'd Love to Hear
            <span className="block italic text-[#B87918] mt-2">From You.</span>
          </h1>

          <div className="flex items-center justify-center gap-3 my-6">
            <span className="w-12 h-px bg-[#B87918]" />
            <Flower2 size={23} className="text-[#B87918]" />
            <span className="w-12 h-px bg-[#B87918]" />
          </div>

          <p className="text-[#79513B] font-serif text-base sm:text-lg leading-relaxed">
            Have a question about our collections or need assistance? Send us
            your enquiry and we'll be happy to help you.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 bg-white rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(84,35,14,0.08)] border border-[#EBD0A9]">
          {/* Contact Information */}
          <div className="lg:col-span-2 bg-[#54230E] text-[#FFF0D9] p-7 sm:p-10 md:p-12 flex flex-col justify-between">
            <div>
              <span className="text-[#D9A64B] text-sm tracking-[0.25em] uppercase font-semibold">
                Contact Information
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-5 leading-snug">
                Let's Make Your
                <span className="block italic text-[#D9A64B]">
                  Experience Special.
                </span>
              </h2>

              <p className="text-[#EBD0A9] mt-5 leading-relaxed">
                We're here to assist you with product enquiries, collection
                details, and any questions you may have.
              </p>

              <div className="space-y-7 mt-12">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-full bg-[#FFF0D9]/10 flex items-center justify-center">
                    <Mail size={20} className="text-[#D9A64B]" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email Us</h3>
                    <p className="text-sm text-[#EBD0A9] mt-1">
                      Reach out to us for any enquiries.
                    </p>
                    <a
                      href="mailto:your-email@example.com"
                      className="text-sm text-[#D9A64B] hover:text-white transition mt-2 inline-block"
                    >
                      your-email@example.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-full bg-[#FFF0D9]/10 flex items-center justify-center">
                    <Phone size={20} className="text-[#D9A64B]" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Call Us</h3>
                    <p className="text-sm text-[#EBD0A9] mt-1">
                      Have a conversation with our team.
                    </p>
                    <p className="text-sm text-[#D9A64B] mt-2">
                      Add your contact number
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-full bg-[#FFF0D9]/10 flex items-center justify-center">
                    <MapPin size={20} className="text-[#D9A64B]" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Our Location</h3>
                    <p className="text-sm text-[#EBD0A9] mt-1">
                      Add your business address here.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-7 border-t border-[#FFF0D9]/20">
              <p className="font-serif italic text-lg text-[#D9A64B]">
                Wear Tradition. Embrace Elegance.
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-3 p-7 sm:p-10 md:p-12">
            <div className="mb-8">
              <div className="flex items-center gap-3">
                <MessageCircle size={23} className="text-[#B87918]" />
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#54230E]">
                  Send Us an Enquiry
                </h2>
              </div>
              <p className="text-[#79513B] text-sm sm:text-base mt-3">
                Fill in the details below and we'll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[#54230E] mb-2">
                  Your Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full px-4 py-3.5 rounded-xl border border-[#EBD0A9] bg-[#FDF7ED] text-[#54230E] placeholder:text-[#A78A76] outline-none focus:border-[#B87918] focus:ring-2 focus:ring-[#B87918]/15 transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-[#54230E] mb-2">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-[#EBD0A9] bg-[#FDF7ED] text-[#54230E] placeholder:text-[#A78A76] outline-none focus:border-[#B87918] focus:ring-2 focus:ring-[#B87918]/15 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#54230E] mb-2">
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="phoneNo"
                    value={formData.phoneNo}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                    maxLength={10}
                    className="w-full px-4 py-3.5 rounded-xl border border-[#EBD0A9] bg-[#FDF7ED] text-[#54230E] placeholder:text-[#A78A76] outline-none focus:border-[#B87918] focus:ring-2 focus:ring-[#B87918]/15 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#54230E] mb-2">
                  Your Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  rows={5}
                  required
                  className="w-full px-4 py-3.5 rounded-xl border border-[#EBD0A9] bg-[#FDF7ED] text-[#54230E] placeholder:text-[#A78A76] outline-none focus:border-[#B87918] focus:ring-2 focus:ring-[#B87918]/15 transition resize-none"
                />
              </div>

              {status.message && (
                <div
                  role="status"
                  className={`p-4 rounded-xl text-sm ${
                    status.type === "success"
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#64260E] text-[#FFF0D9] font-semibold hover:bg-[#B87918] hover:text-white transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Submitting..." : "Submit Enquiry"}
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
