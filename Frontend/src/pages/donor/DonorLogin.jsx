import React, { useState } from "react";
import { useLogin } from "./useLogin";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const input =
  "mb-[15px] w-full rounded-md border border-[#ddd] px-2.5 py-3 text-[15px] outline-none focus:border-[#e53935] max-[480px]:text-sm max-[360px]:text-[13px]";

const DonorLogin = () => {
  const { login, loading, error } = useLogin();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login(username, password); // now this waits properly

      const token = Cookies.get("donorToken");
      if (token) {
        navigate("/donor-profile");
      }
    } catch (err) {
      console.log("Login failed:", err);
    }
  };

  return (
    <div className="box-border flex min-h-screen w-full items-center justify-center bg-[#f2f6ff] p-5">
      <form
        onSubmit={handleSubmit}
        className="box-border w-[380px] max-w-full rounded-xl bg-white px-7 py-[30px] shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      >
        <h2 className="mb-[15px] text-[28px] font-bold max-[480px]:text-2xl max-[360px]:text-[22px]">
          Welcome Back
        </h2>
        <p>Please enter your details</p>

        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
          className={input}
        />

        <div className="flex w-full justify-end">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className={input}
          />

          <a
            href="/donor-forget-password"
            className="text-sm text-[#1a73e8] max-[480px]:text-[13px]"
          >
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer rounded-md border-none bg-[#e53935] p-3 text-base text-white hover:bg-[#c62828] max-[360px]:text-sm"
        >
          {loading ? (
            <span className="flex w-full items-center justify-center">
              <span className="mx-auto size-5 animate-spin rounded-full border-[3px] border-white border-t-transparent [animation-duration:0.7s]"></span>
            </span>
          ) : (
            "Login"
          )}
        </button>

        {error && <p className="mb-2.5 text-sm text-[red]">{error}</p>}

        <p>
          Don’t have an account? <a href="/become-donor" className="text-[#e96b69]">Sign up</a>
        </p>
      </form>
    </div>
  );
};
export default DonorLogin;
