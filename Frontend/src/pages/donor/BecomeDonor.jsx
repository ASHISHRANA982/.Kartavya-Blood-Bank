// src/pages/BecomeDonor.jsx
import React, { useState } from "react";
import api from "../../services/api";

const label = "mb-1.5 text-[13px] text-black";
const input =
  "w-full border-0 border-b-2 border-[#ccc] bg-transparent py-2 text-[15px] outline-none focus:border-[#d7263d]";
const row = "mb-[18px] flex flex-col";
const rowTwo = "mb-[18px] grid grid-cols-2 gap-[18px] max-[520px]:grid-cols-1";

export default function BecomeDonor() {
  const [form, setForm] = useState({
    name: "",
    phone_no: "",
    aadharNo: "",
    bloodGroup: "",
    address: "",
    dateOfBirth: "",
    gender: "",
    email: "",
    lastDonateDate: "",
  });

  const [loading, setLoading] = useState(false);
  const [serverMessage, setServerMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setServerMessage(null);
  };

  const validateForm = () => {
    if (!form.name.trim()) return "Name is required";
    if (!/^[6-9]\d{9}$/.test(form.phone_no))
      return "Phone number must be a valid 10-digit Indian number (starts 6-9)";
    if (!/^[2-9][0-9]{11}$/.test(form.aadharNo))
      return "Aadhar number must be a valid 12-digit number (no leading 0/1)";
    if (!/^(A|B|AB|O)[+-]$/.test(form.bloodGroup))
      return "Invalid blood group (use A+, A-, B+, B-, AB+, AB-, O+, O-)";
    if (!form.address.trim()) return "Address is required";
    if (!form.dateOfBirth) return "Date of birth is required";
    if (!/^(Male|Female|Other)$/.test(form.gender))
      return "Select valid gender";
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      return "Valid email is required";
    if (!form.lastDonateDate) return "Last donate date is required";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerMessage(null);

    const err = validateForm();
    if (err) {
      setServerMessage(err);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const payload = {
      name: form.name.trim(),
      phone_no: form.phone_no.trim(),
      aadharNo: form.aadharNo.trim(),
      bloodGroup: form.bloodGroup.trim(),
      address: form.address.trim(),
      dateOfBirth: form.dateOfBirth,
      gender: form.gender,
      email: form.email.trim(),
      lastDonateDate: form.lastDonateDate,
    };

    try {
      setLoading(true);
      const res = await api.post("/donor/register", payload);
      setServerMessage("Registration Successful!");
      setForm({
        name: "",
        phone_no: "",
        aadharNo: "",
        bloodGroup: "",
        address: "",
        dateOfBirth: "",
        gender: "",
        email: "",
        lastDonateDate: "",
      });
    } catch (error) {
      if (error.response && error.response.data) {
        const data = error.response.data;
        const msg =
          typeof data === "string"
            ? data
            : data.message || JSON.stringify(data);
        setServerMessage("Registration Failed: " + msg);
      } else {
        setServerMessage("Registration Failed! Server not reachable.");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex justify-center bg-[#d7eeff] py-10">
      <div className="mt-[100px] box-border w-[95%] max-w-[1100px] rounded-[10px] bg-white p-[30px] shadow-[0_8px_28px_rgba(0,0,0,0.07)]">
        <div className="flex items-start gap-9 max-[980px]:flex-col max-[980px]:items-center max-[980px]:text-center">

          {/* LEFT SIDE PROFESSIONAL DONOR RESPONSIBILITY TEXT */}
          <aside className="mt-10 box-border w-[260px] rounded-[10px] bg-[#b83338] px-5 py-[25px] text-center text-white max-[980px]:mt-5">
            <h2 className="mb-3.5 text-[22px] font-bold">Why Becoming a Donor Matters</h2>

            <p className="mb-4 text-sm leading-normal opacity-95">
              “Your one donation can save up to three lives.
              Becoming a donor is not just an act of giving —
              it is a commitment to humanity.”
            </p>

            <div>
              <p className="my-1.5 text-left text-sm">✔ A single healthy donor can save <strong>3 lives</strong></p>
              <p className="my-1.5 text-left text-sm">✔ You help accident & emergency patients</p>
              <p className="my-1.5 text-left text-sm">✔ Supports surgeries & cancer treatments</p>
              <p className="my-1.5 text-left text-sm">✔ Builds a safer community for everyone</p>
              <p className="my-1.5 text-left text-sm">✔ Inspires others to save lives too</p>
            </div>

            <p className="mt-4 text-sm font-semibold opacity-95">— Donate with kindness and pride.</p>
          </aside>

          {/* RIGHT SIDE FORM */}
          <section className="flex min-h-0 flex-1 flex-col items-center">

            {/* FIXED HEADER */}
            <div className="sticky top-0 z-10 mx-auto w-full max-w-[500px] border-b border-[#fdfcfc] bg-white p-5 text-center">
              <h2 className="m-0 text-[28px] font-bold text-[#d7263d] max-[520px]:text-2xl">Donor Registration</h2>
            </div>

            {/* SCROLLABLE FORM */}
            <div className="mx-auto min-h-0 w-full max-w-[500px] flex-[1_1_auto] overflow-y-auto px-[22px] py-5 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-md [&::-webkit-scrollbar-thumb]:bg-[rgba(253,5,5,0.932)]">
              {serverMessage && (
                <div
                  className={`mb-3 rounded-lg p-3 text-center font-semibold ${
                    serverMessage.startsWith("Registration Successful")
                      ? "bg-[rgba(0,140,40,0.12)] text-[#064d1c]"
                      : "bg-[rgba(255,0,0,0.12)] text-[#900]"
                  }`}
                >
                  {serverMessage}
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="mx-auto w-full max-w-[500px] rounded-[5px] border border-[#e2e2e2] bg-white p-5 text-[#111] shadow-[0_12px_30px_rgba(8,10,20,0.08)]"
              >

                <div className={row}>
                  <label className={label}>Name :</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full name..."
                    className={input}
                  />
                </div>

                <div className={rowTwo}>
                  <div>
                    <label className={label}>DOB :</label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={form.dateOfBirth}
                      onChange={handleChange}
                      className={input}
                    />
                  </div>

                  <div>
                    <label className={label}>Gender :</label>
                    <select
                      name="gender"
                      value={form.gender}
                      onChange={handleChange}
                      className={input}
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className={row}>
                  <label className={label}>Address :</label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="area,dist,state"
                    className={input}
                  />
                </div>

                <div className={rowTwo}>
                  <div>
                    <label className={label}>Phone :</label>
                    <input
                      type="text"
                      name="phone_no"
                      value={form.phone_no}
                      onChange={handleChange}
                      placeholder="+91 xxxxx-xxxxx"
                      className={input}
                    />
                  </div>

                  <div>
                    <label className={label}>Email :</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="example@gmail.com"
                      className={input}
                    />
                  </div>
                </div>

                <div className={row}>
                  <label className={label}>Aadhar Number :</label>
                  <input
                    type="text"
                    name="aadharNo"
                    value={form.aadharNo}
                    onChange={handleChange}
                    placeholder="xxxx-xxxx-xxxx"
                    className={input}
                  />
                </div>

                <div className={rowTwo}>
                  <div>
                    <label className={label}>Blood Group :</label>
                    <input
                      type="text"
                      name="bloodGroup"
                      value={form.bloodGroup}
                      onChange={handleChange}
                      placeholder="ex: A+"
                      className={input}
                    />
                  </div>

                  <div>
                    <label className={label}>Last Donate Date :</label>
                    <input
                      type="date"
                      name="lastDonateDate"
                      value={form.lastDonateDate}
                      onChange={handleChange}
                      className={input}
                    />
                  </div>
                </div>

                <button
                  className="mx-auto mt-5 block w-[180px] cursor-pointer rounded-[25px] border-none bg-[#db262c] px-[30px] py-3 text-center text-base font-semibold text-white transition duration-200 ease-in-out hover:-translate-y-[3px] hover:shadow-[0_10px_25px_rgba(220,20,60,0.25)]"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Registering..." : "Register"}
                </button>

                <div className="mt-4 text-center text-sm">
                  <span>Already have an account? </span>
                  <a href="/donor-login" className="font-semibold text-[#d7263d]">Login here</a>
                </div>

              </form>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
