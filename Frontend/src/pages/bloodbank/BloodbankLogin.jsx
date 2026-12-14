import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginBloodbank } from "../../api-redux/bloodbankRedux/bloodBankLogin";
import { useNavigate, Link } from "react-router-dom";

const input =
  "w-full rounded-lg border border-[#bbb] px-3.5 py-3 text-base outline-none transition duration-300 focus:border-[#b71c1c] focus:shadow-[0_0_5px_rgba(183,28,28,0.3)] max-[480px]:p-2.5 max-[480px]:text-sm";

const BloodBankLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((state) => state.bloodBankLogin);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const resultAction = await dispatch(loginBloodbank(formData));

    if (loginBloodbank.fulfilled.match(resultAction)) {
      navigate("/bloodbank-profile");
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#d7eeff] p-5">

      <form onSubmit={handleSubmit} className="w-full max-w-[380px] rounded-xl bg-white px-[30px] py-[35px] text-center shadow-[0_4px_25px_rgba(0,0,0,0.12)] max-md:px-[25px] max-md:py-[30px] max-[480px]:rounded-[10px] max-[480px]:px-5 max-[480px]:py-[25px]">

        <h2 className="mb-[25px] text-[28px] font-bold text-[#b71c1c] max-md:text-2xl max-[480px]:text-[22px]">Blood Bank Login</h2>

        <div className="mb-[15px] text-left">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
            className={input}
          />
        </div>

        <div className="mb-[15px] text-left">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className={input}
          />
        </div>

        {error && (
          <p className="mb-2.5 text-sm text-[red]">
            {typeof error === "string" ? error : JSON.stringify(error)}
          </p>
        )}

        <button type="submit" disabled={loading} className="mt-[5px] w-full cursor-pointer rounded-lg border-none bg-[#b71c1c] p-3.5 text-[17px] font-semibold text-white transition duration-300 hover:bg-[#8a1313] max-md:p-[13px] max-md:text-base max-[480px]:p-3 max-[480px]:text-[15px]">
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-[15px]">
  <a href="/bloodbank-forget-password" className="font-semibold text-[#b71c1c] hover:underline max-[480px]:text-sm">Forgot Password?</a>
</p>

      </form>
    </div>
  );
};

export default BloodBankLogin;
