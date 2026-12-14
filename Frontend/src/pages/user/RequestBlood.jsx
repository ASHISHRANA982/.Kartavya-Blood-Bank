import React, { useState, useRef } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import Lottie from "lottie-react";
import successAnim from "../../animations/success.json";
import errorAnim from "../../animations/error.json";

export default function RequestBlood() {
  const cardRef = useRef(null);
  const navigate = useNavigate();
  const [responseData, setResponseData] = useState(null);

  // FORM STATE
  const [form, setForm] = useState({
    name: "",
    phone_no: "",
    blood_group: "",
    address: "",
    age: "",
    email: "",
    gender: "",
    current_location: "",
    blood_unit: 1,
    bloodType: "Whole Blood",
    date: "",
  });

  // UI STATES
  const [popupSuccess, setPopupSuccess] = useState(false);
  const [popupError, setPopupError] = useState("");
  const [loading, setLoading] = useState(false);

  // INPUT HANDLER
  const handle = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setPopupError("");
  };

  // VALIDATION
  const validate = () => {
    if (!form.name.trim()) return "Name required";
    if (!/^[6-9]\d{9}$/.test(String(form.phone_no || "")))
      return "Valid phone required";
    if (!form.gender) return "Gender required";
    if (!form.blood_group) return "Blood group required";
    if (!form.address.trim()) return "Address required";
    if (!form.current_location.trim()) return "Current location required";
    if (!form.email.trim()) return "Email required";
    if (!form.date) return "Date required";

    // const ageNum = Number(form.age);
    // if (isNaN(ageNum) || ageNum > 1 || ageNum < 90) return "Age must be 1–90";
    const ageNum = Number(form.age);

    if (!ageNum || ageNum < 1 || ageNum > 90) {
      return "Age must be between 1 and 90";
    }



    return null;
  };

  // SUBMIT FORM
  const submit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (v) {
      setPopupError(v);
      return;
    }

    setLoading(true);
    setPopupError("");

    const payload = {
      ...form,
      date: form.date ? form.date + " 00:00:00" : null,
    };

    try {
      const res = await api.post("/user/register", {
        ...payload,
        age: Number(payload.age),
        blood_unit: Number(payload.blood_unit),
      });

      const saved = res?.data;
      setResponseData(saved);

      const requestId = saved?.requestId;
      if (!requestId) {
        throw new Error("Backend did not return requestId");
      }

      Cookies.set("requestId", requestId, { expires: 7 });

      try {
        await api.post("/userProfile/requestForBlood", saved);
      } catch (err) {
        console.error("requestForBlood API failed:", err);
      }

      setPopupSuccess(true);

      // RESET FORM
      setForm({
        name: "",
        phone_no: "",
        blood_group: "",
        address: "",
        age: "",
        email: "",
        gender: "",
        current_location: "",
        blood_unit: 1,
        bloodType: "Whole Blood",
        date: "",
      });
    } catch (err) {
      const serverMsg =
        err?.response?.data &&
        (typeof err.response.data === "string"
          ? err.response.data
          : err.response.data.message || JSON.stringify(err.response.data));

      setPopupError(serverMsg || "Submission failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // SUCCESS OK BUTTON → redirect
  const closeSuccess = () => {
    setPopupSuccess(false);
    navigate("/matched-donors");
  };

  // ERROR OK BUTTON
  const closeError = () => {
    setPopupError("");
    const el = cardRef.current?.querySelector('input[name="name"]');
    if (el) el.focus();
  };


  const label = "mb-1.5 text-[13px] text-black";
  const input =
    "w-full border-0 border-b-2 border-[#ccc] bg-transparent py-2 text-[15px] text-black outline-none placeholder:text-black/40 focus:border-[#d7263d]";
  const field = "mb-4 flex flex-col";
  const grid2 = "grid grid-cols-2 gap-[18px] max-[520px]:grid-cols-1";

  return (
    <main className="flex min-h-screen w-full justify-center bg-[#d7eeff] pb-10 pt-[90px]">
      {/* Outer white framed box */}
      <div className="mt-[50px] box-border w-[95%] max-w-[1100px] rounded-lg bg-white p-7 shadow-[0_8px_28px_rgba(14,20,40,0.06)] max-[650px]:p-[18px] max-[520px]:mt-[30px]">
        <div className="box-border flex w-full items-start gap-9 max-[1024px]:flex-col max-[1024px]:items-center max-[1024px]:gap-6">
          <div className="w-60 shrink-0 overflow-hidden rounded-lg bg-[#c6363c] p-0 text-center text-white max-[1024px]:w-full max-[1024px]:max-w-[520px] max-[520px]:rounded-md">
            <div className="h-[330px] w-full overflow-hidden max-[1024px]:h-[260px] max-[650px]:h-[220px] max-[520px]:h-auto max-[380px]:h-[130px]">
              <img
                src="/vivekananda.png"
                className="block h-full w-full object-cover object-[center_top] max-[520px]:h-auto"
              />
            </div>

            <div className="bg-[#c44545] p-5">
              <h2 className="text-[larger] font-medium">Swami Vivekananda</h2>
              <br></br>
              <blockquote>
                “Even in your weakest hour, know that strength surrounds you.
                Seeking help is not weakness — it is the first step toward
                rising again.” — Swami Vivekananda
              </blockquote>
            </div>
          </div>

          {/* RIGHT: smaller scrollable form container inside the framed white box */}
          <section className="box-border flex min-h-[560px] flex-1 flex-col items-center rounded-md bg-transparent p-[18px] text-[#111] max-[1024px]:w-full">
            <div className="box-border flex max-h-[520px] w-[500px] max-w-full flex-col overflow-hidden rounded-[5px] border border-[#e2e2e2] bg-white p-0 text-[#111] shadow-[0_12px_30px_rgba(8,10,20,0.08)] max-[1024px]:w-full max-[1024px]:max-w-[520px]">
              {/* FIXED HEADER */}
              <div className="sticky top-0 z-10 flex-none border-b border-black/[0.06] bg-white/[0.98] p-[22px]">
                <h1 className="m-0 text-center text-[32px] font-semibold text-[#d7263d] max-[650px]:text-[28px] max-[520px]:text-2xl max-[380px]:text-xl">
                  Request Blood
                </h1>
              </div>

              {/* SCROLLABLE AREA */}
              <div className="h-full max-h-full flex-1 overflow-y-auto px-[22px] pb-[22px] pt-5 [scrollbar-color:rgba(243,7,7,0.9)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb]:bg-black/20 [&::-webkit-scrollbar-track]:bg-transparent">
                <form ref={cardRef} onSubmit={submit}>

                  {/* INLINE ERROR */}
                  {popupError && (
                    <p className="mb-3 rounded-md border border-[rgba(255,50,80,0.12)] bg-[rgba(255,50,80,0.06)] p-2.5 text-[13px] text-[#dd0931]">
                      {popupError}
                    </p>
                  )}

                  {/* NAME */}
                  <div className={field}>
                    <label className={label}>Full Name</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handle}
                      placeholder="Enter full name"
                      className={input}
                    />
                  </div>

                  {/* AGE + GENDER */}
                  <div className={grid2}>
                    <div className={field}>
                      <label className={label}>Age</label>
                      <input
                        name="age"
                        type="number"
                        value={form.age}
                        onChange={handle}
                        placeholder="1 - 90"
                        className={input}
                      />
                    </div>

                    <div className={field}>
                      <label className={label}>Gender</label>
                      <select name="gender" value={form.gender} onChange={handle} className={input}>
                        <option value="">Select</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  {/* PHONE + EMAIL */}
                  <div className={grid2}>
                    <div className={field}>
                      <label className={label}>Phone No</label>
                      <input
                        name="phone_no"
                        value={form.phone_no}
                        onChange={handle}
                        placeholder="10 digit phone"
                        inputMode="numeric"
                        className={input}
                      />
                    </div>

                    <div className={field}>
                      <label className={label}>Email</label>
                      <input
                        name="email"
                        value={form.email}
                        onChange={handle}
                        placeholder="example@gmail.com"
                        className={input}
                      />
                    </div>
                  </div>

                  {/* ADDRESS */}
                  <div className={field}>
                    <label className={label}>Address</label>
                    <input
                      name="address"
                      value={form.address}
                      onChange={handle}
                      placeholder="area, dist, state"
                      className={input}
                    />
                  </div>

                  {/* CURRENT LOCATION */}
                  <div className={field}>
                    <label className={label}>Current Location / Hospital</label>
                    <input
                      name="current_location"
                      value={form.current_location}
                      onChange={handle}
                      placeholder="Pincode, Hospital or current location"
                      className={input}
                    />
                  </div>

                  {/* BLOOD GROUP + UNITS */}
                  <div className={grid2}>
                    <div className={field}>
                      <label className={label}>Blood Group</label>
                      <select
                        name="blood_group"
                        value={form.blood_group}
                        onChange={handle}
                        className={input}
                      >
                        <option value="">Select Blood Group</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                      </select>
                    </div>

                    <div className={field}>
                      <label className={label}>Units Needed</label>
                      <input
                        name="blood_unit"
                        type="number"
                        min="1"
                        value={form.blood_unit}
                        onChange={handle}
                        className={input}
                      />
                    </div>
                  </div>

                  {/* BLOOD TYPE */}
                  <div className={field}>
                    <label className={label}>Blood Type</label>
                    <select name="bloodType" value={form.bloodType} onChange={handle} className={input}>
                      <option>Whole Blood</option>
                      <option>Plasma</option>
                      <option>Platelets</option>
                    </select>
                  </div>

                  {/* DATE */}
                  <div className={field}>
                    <label className={label}>Date</label>
                    <input
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={handle}
                      className={input}
                    />
                  </div>

                  {/* SUBMIT */}
                  <div className="mt-2 flex justify-center overflow-visible">
                    <button
                      className="relative min-w-[160px] cursor-pointer overflow-visible rounded-[26px] border-none bg-[#db262c] px-[30px] py-3 text-base font-semibold text-white shadow-[0_6px_18px_rgba(255,45,120,0.12)] transition duration-100 enabled:hover:-translate-y-[3px] enabled:hover:shadow-[0_10px_28px_rgba(255,30,120,0.18)] max-[380px]:w-full"
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? (
                        <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 gap-1.5">
                          <span className="size-2 animate-pulse rounded-full bg-white" />
                          <span className="size-2 animate-pulse rounded-full bg-white [animation-delay:0.2s]" />
                          <span className="size-2 animate-pulse rounded-full bg-white [animation-delay:0.4s]" />
                        </span>
                      ) : (
                        "Submit Request"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <p>
              We work to connect you with help as quickly as possible.
            </p>
          </section>
        </div>
      </div>

      {/* SUCCESS POPUP */}
      {popupSuccess && (
        <div className="fixed inset-0 z-[3000] flex items-center justify-center bg-[rgba(12,18,30,0.45)]">
          <div className="w-[420px] max-w-[96%] rounded-xl bg-white p-[22px] text-center shadow-[0_18px_40px_rgba(5,10,25,0.25)]">
            <div>
              <Lottie animationData={successAnim} loop={false} />
            </div>

            <h2>✔ Request Submitted Successfully</h2>
            <p>Your blood request has been submitted.</p>

            <div>
              <button
                className="mx-auto mt-2.5 w-full max-w-[180px] cursor-pointer rounded-lg border-none bg-[#2ecc71] px-[26px] py-3 text-base font-semibold text-white"
                onClick={closeSuccess}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ERROR POPUP */}
      {popupError && (
        <div className="fixed inset-0 z-[3000] flex items-center justify-center bg-[rgba(12,18,30,0.45)]">
          <div className="w-[420px] max-w-[96%] rounded-xl bg-white p-[22px] text-center shadow-[0_18px_40px_rgba(5,10,25,0.25)]">
            <div>
              <Lottie animationData={errorAnim} loop={true} />
            </div>

            <h2>✖ Submission Error</h2>
            <p>{popupError}</p>

            <div>
              <button
                className="mx-auto mt-2.5 w-full max-w-[180px] cursor-pointer rounded-lg border-none bg-[#2ecc71] px-[26px] py-3 text-base font-semibold text-white"
                onClick={closeError}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
