import React, { useState } from "react";

const field =
  "w-full rounded-xl border-2 border-black/15 bg-white px-4 py-3.5 text-[15px] outline-none focus:border-[#ff3b3b] focus:shadow-[0_0_10px_rgba(255,59,59,0.3)]";
const label = "mb-1.5 block text-sm font-semibold";
const social = "mx-2 inline-block text-[28px] transition duration-300 hover:scale-120 hover:text-black";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();

    if (form.name.trim() === "" || form.email.trim() === "" || form.message.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });

    setTimeout(() => setSubmitted(false), 1600);
  };

  return (
    <main className="w-full bg-[#d7eeff] pb-[120px] pt-[90px]">
      <h2 className="mb-10 text-center text-[34px] font-black text-[#252525]">Get in Touch</h2>

      <div className="mt-5 flex w-full justify-center">
        {/* Contact Form */}
        <form
          className="w-full max-w-[500px] rounded-[25px] border border-white/40 bg-white/35 p-[35px] shadow-[0_15px_35px_rgba(0,0,0,0.15)] backdrop-blur-[20px]"
          onSubmit={submit}
        >
          <h3 className="mb-5 text-2xl">Contact Us</h3>

          <div className="mb-[18px]">
            <label className={label}>Your Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handle}
              placeholder="Enter your name"
              className={field}
            />
          </div>

          <div className="mb-[18px]">
            <label className={label}>Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handle}
              placeholder="example@gmail.com"
              className={field}
            />
          </div>

          <div className="mb-[18px]">
            <label className={label}>Your Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handle}
              placeholder="Type your message..."
              rows="4"
              className={field}
            ></textarea>
          </div>

          <button
            type="submit"
            className="mt-2.5 w-full cursor-pointer rounded-xl border-none bg-linear-to-r from-[#ff3b3b] to-[#ff6b60] p-3.5 text-[17px] font-bold text-white transition hover:-translate-y-[3px]"
          >
            Send Message
          </button>

          {submitted && (
            <p className="mt-2.5 font-bold text-[rgb(0,165,0)]">✔ Message Sent Successfully!</p>
          )}
        </form>
      </div>

      {/* Social Icons */}
      <div className="mt-10 text-center">
        <a href="#" className={social}><i className="ri-facebook-circle-fill text-[#1877F2]"></i></a>
        <a href="#" className={social}><i className="ri-instagram-fill"></i></a>
        <a href="#" className={social}><i className="ri-twitter-x-fill"></i></a>
        <a href="#" className={social}><i className="ri-mail-fill text-[red]"></i></a>
      </div>
    </main>
  );
}
