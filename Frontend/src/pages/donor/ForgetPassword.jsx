// src/components/ForgotPassword.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { requestOtp, updateLogin, resetForgotPassword } from "../../api-redux/donorRedux/forgotPasswordSlice";

const input =
  "mb-4 box-border w-full rounded-lg border-[1.5px] border-[#ccc] p-3 text-[15px] outline-none focus:border-[#d7263d] max-[480px]:p-2.5 max-[480px]:text-sm";
const btn =
  "mt-[5px] box-border w-full cursor-pointer rounded-lg border-none p-[11px] text-[15px] font-semibold transition duration-150 ease-in-out max-[480px]:p-2.5 max-[480px]:text-sm";
const submitBtn = `${btn} bg-[#d7263d] text-white hover:bg-[#b81f30]`;
const resetBtn = `${btn} bg-[#f2f2f2] text-[#444] hover:bg-[#e0e0e0]`;
const formBox =
  "box-border flex w-[380px] max-w-full flex-col rounded-xl bg-white px-[30px] py-[25px] shadow-[0_8px_30px_rgba(0,0,0,0.1)] max-md:p-[22px]";

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const { loading, error, message, otpSent } = useSelector((state) => state.forgotPassword);

  const [aadhar, setAadhar] = useState("");
  const [otp, setOtp] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRequestOtp = (e) => {
    e.preventDefault();
    dispatch(requestOtp(aadhar));
  };

  const handleUpdateLogin = (e) => {
    e.preventDefault();
    dispatch(updateLogin({ aadhar, username, password, otp }));
  };

  const handleReset = () => {
    dispatch(resetForgotPassword());
    setAadhar(""); setOtp(""); setUsername(""); setPassword("");
  }

  return (
    <div className="box-border flex min-h-screen w-full flex-col items-center justify-center bg-[#f8fafd] p-5">
      <h2 className="mb-5 text-center text-[28px] font-bold text-[#d7263d] max-md:text-2xl max-[480px]:text-[22px] max-[360px]:text-xl">Forgot Password</h2>

      {!otpSent ? (
        <form onSubmit={handleRequestOtp} className={formBox}>
          <input
            type="text"
            placeholder="Enter Aadhar Number"
            value={aadhar}
            onChange={(e) => setAadhar(e.target.value)}
            required
            className={input}
          />
          <button type="submit" disabled={loading} className={submitBtn}>
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleUpdateLogin} className={formBox}>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            className={input}
          />
          <input
            type="text"
            placeholder="New Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className={input}
          />
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={input}
          />
          <button type="submit" disabled={loading} className={submitBtn}>
            {loading ? "Updating..." : "Update Login"}
          </button>
          <button type="button" onClick={handleReset} disabled={loading} className={resetBtn}>
            Reset
          </button>
        </form>
      )}

      {message && <p className="mt-3 text-center text-sm text-[green]">{message}</p>}
      {error && <p className="mt-3 text-center text-sm text-[red]">{error}</p>}
    </div>
  );
};

export default ForgotPassword;
