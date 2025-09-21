import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const Page6 = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .send(
        "service_f2aues5", // Service ID
        "template_4bcy335", // Template ID
        formData,
        "-4IIW9priuyU6ZGLC" // Public Key
      )
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          setStatus("Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        },
        (err) => {
          console.log("FAILED...", err);
          setStatus("Failed to send message. Please try again.");
        }
      );
  };

  return (
    <div id="contact" className="bg-gray-900 text-white py-20 px-6">
      <h2 className="text-4xl text-center font-bold mb-10">Contact Me</h2>

      <form className="max-w-xl mx-auto space-y-6" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full p-3 rounded bg-gray-800 border border-gray-700"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full p-3 rounded bg-gray-800 border border-gray-700"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
          className="w-full p-3 rounded bg-gray-800 border border-gray-700"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded text-white font-semibold"
        >
          Send Message
        </button>
        {status && <p className="mt-4 text-center text-green-400">{status}</p>}
      </form>
    </div>
  );
};

export default Page6;
