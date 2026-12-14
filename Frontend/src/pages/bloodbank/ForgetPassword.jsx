import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  requestOtp,
  updateLogin,
  resetForgotPassword,
} from "../../api-redux/bloodbankRedux/forgetPasswordSlice";

const input =
  "w-full rounded-lg border border-[#bbb] p-3 text-base outline-none transition duration-300 focus:border-[#b71c1c] focus:shadow-[0_0_5px_rgba(183,28,28,0.3)] max-[480px]:p-2.5 max-[480px]:text-sm";
const label = "mb-1.5 block font-semibold";
const group = "mb-[15px] text-left";
const submitBtn =
  "mt-[5px] w-full cursor-pointer rounded-lg border-none bg-[#b71c1c] p-3.5 text-[17px] font-bold text-white transition duration-300 hover:bg-[#8a1313] max-md:text-base max-[480px]:p-3";

const BloodbankForgetPassword = () => {
  const dispatch = useDispatch();
  const { loading, error, message, otpSent } = useSelector(
    (state) => state.bloodBankForget
  );

  const [form, setForm] = useState({
    licenceNo: "",
    otp: "",
    newUsername: "",
    newPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    dispatch(requestOtp(form.licenceNo));
  };

  const handleUpdateLogin = (e) => {
    e.preventDefault();
    dispatch(updateLogin(form));
  };

  useEffect(() => {
    if (message && !loading && !error && !otpSent) {
      setForm({
        licenceNo: "",
        otp: "",
        newUsername: "",
        newPassword: "",
      });
    }
  }, [message, loading, error, otpSent]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#d7eeff] p-5">
      <div className="w-full max-w-[420px] rounded-[14px] bg-white px-[30px] py-[35px] text-center shadow-[0_4px_25px_rgba(0,0,0,0.15)] max-md:px-[25px] max-md:py-[30px] max-[480px]:rounded-[10px] max-[480px]:px-5 max-[480px]:py-[25px]">

        <h2 className="mb-5 text-[28px] font-bold text-[#b71c1c] max-md:text-2xl max-[480px]:text-[22px]">Reset Blood Bank Login</h2>

        {/* SUCCESS */}
        {message && (
          <p className="mb-2.5 font-semibold text-[green]">
            {typeof message === "string" ? message : message.message}
          </p>
        )}

        {/* ERROR */}
        {error && (
          <p className="mb-2.5 font-semibold text-[red]">
            {typeof error === "string" ? error : error.message}
          </p>
        )}

        {/* ======== STEP 1: ENTER LICENCE NO ======== */}
        {!otpSent && (
          <form onSubmit={handleSendOtp} className="mt-[15px]">
            <div className={group}>
              <label className={label}>Licence Number</label>
              <input
                type="text"
                name="licenceNo"
                value={form.licenceNo}
                onChange={handleChange}
                placeholder="Enter Licence Number"
                required
                className={input}
              />
            </div>

            <button type="submit" disabled={loading} className={submitBtn}>
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        )}

        {/* ======== STEP 2: ENTER OTP + NEW CREDENTIALS ======== */}
        {otpSent && (
          <form onSubmit={handleUpdateLogin} className="mt-[15px]">

            <div className={group}>
              <label className={label}>Enter OTP</label>
              <input
                type="text"
                name="otp"
                value={form.otp}
                onChange={handleChange}
                placeholder="Enter OTP"
                required
                className={input}
              />
            </div>

            <div className={group}>
              <label className={label}>New Username</label>
              <input
                type="text"
                name="newUsername"
                value={form.newUsername}
                onChange={handleChange}
                placeholder="New Username"
                required
                className={input}
              />
            </div>

            <div className={group}>
              <label className={label}>New Password</label>
              <input
                type="password"
                name="newPassword"
                value={form.newPassword}
                onChange={handleChange}
                placeholder="New Password"
                required
                className={input}
              />
            </div>

            <button type="submit" disabled={loading} className={submitBtn}>
              {loading ? "Updating..." : "Update Login"}
            </button>

            <button
              type="button"
              onClick={() => dispatch(resetForgotPassword())}
              className="mt-2.5 w-full cursor-pointer rounded-lg border-none bg-[#555] p-3 text-[15px] text-white transition duration-300 hover:bg-[#333] max-md:text-base max-[480px]:p-2.5 max-[480px]:text-sm"
            >
              Reset
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BloodbankForgetPassword;
