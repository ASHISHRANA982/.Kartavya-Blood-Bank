import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { logoutBloodbank } from "../../api-redux/bloodbankRedux/bloodBankLogin";

const LogoutBloodbank = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, message, error, isLoggedOut } = useSelector(
    (state) => state.bloodBankLogin
  );

  const handleLogout = () => {
    dispatch(logoutBloodbank());
  };

  // Redirect after success
  useEffect(() => {
    if (isLoggedOut) {
      navigate("/bloodbank-login");
    }
  }, [isLoggedOut, navigate]);

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={handleLogout}
        disabled={loading}
        className="flex w-[100px] cursor-pointer items-center justify-center gap-2 rounded-md border-none bg-[#fa0202] px-3.5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#d40a0a] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Logging out..." : "Logout"}
      </button>

      {message && <p className="text-sm font-semibold text-[#2e7d32]">{message}</p>}
      {error && <p className="text-sm font-semibold text-[#c62828]">{error}</p>}
    </div>
  );
};

export default LogoutBloodbank;
