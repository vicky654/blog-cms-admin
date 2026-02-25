"use client";

import { useState } from "react";
import axios from "axios";
import Container from "../layout/Container";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/contact", form);

    alert("Message sent successfully!");
    setForm({
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    });
  };

  return (
    <section className="py-24 bg-[#071B36]">
      <Container>

        <div className="grid md:grid-cols-2 gap-16">

          {/* LEFT SIDE INFO */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Contact Information
            </h2>

            <p className="text-gray-400 mb-8">
              Have questions? Reach out to our compliance experts.
              We typically respond within 24 hours.
            </p>

            <div className="space-y-6 text-gray-300">
              <div>
                <p className="font-semibold">📞 Phone</p>
                <p>+91 8005 771333</p>
              </div>

              <div>
                <p className="font-semibold">📧 Email</p>
                <p>info@dpdpconsultants.com</p>
              </div>

              <div>
                <p className="font-semibold">📍 Office</p>
                <p>Gurgaon, Haryana, India</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="bg-[#0B2344] p-10 rounded-2xl shadow-xl">

            <form onSubmit={handleSubmit} className="space-y-6">

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full p-4 bg-[#071B36] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-4 bg-[#071B36] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="w-full p-4 bg-[#071B36] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={form.company}
                onChange={handleChange}
                className="w-full p-4 bg-[#071B36] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                name="message"
                placeholder="How can we help you?"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full p-4 bg-[#071B36] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                className="w-full bg-blue-500 py-4 rounded-lg font-semibold hover:bg-blue-600 transition"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>

      </Container>
    </section>
  );
}
