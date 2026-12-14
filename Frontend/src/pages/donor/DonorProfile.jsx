import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile } from "../../api-redux/donorRedux/profileSlice";
import { useLogout } from "../donor/useLogout";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import DonorStatus from "./DonorStatus";


const infoItem = "my-3 flex items-start gap-5 py-2 max-[600px]:gap-3";
const icon = "mt-0.5 text-lg text-[#d7263d]";
const infoText = "text-sm leading-[1.3] text-[#111] max-[600px]:text-[13px] max-[400px]:text-xs";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { logout } = useLogout();

  const { data, loading, error } = useSelector((state) => state.profile);

  useEffect(() => {
    const token = Cookies.get("donorToken");
    if (!token) navigate("/donor-login");
  }, [navigate]);

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  useEffect(() => {
    if (error && error.status === 401) {
      navigate("/donor-login");
    }
  }, [error, navigate]);

  const handleLogout = async () => {
    await logout();
    navigate("/donor-login");
  };

  if (loading)
    return (
      <div className="pointer-events-none fixed left-0 top-0 z-[2000] flex h-screen w-full items-center justify-center bg-white">
        <div className="size-[50px] animate-spin rounded-full border-[5px] border-[#e0e0e0] border-t-[#e53935] [animation-duration:0.8s]"></div>
      </div>
    );

  if (error) return <p className="text-[red]">Error: {error.message}</p>;
  if (!data) return <p>No profile found</p>;

  return (
    <div className="box-border flex min-h-[180vh] gap-5 bg-[#d7eeff] p-5 max-[1100px]:flex-col max-[1100px]:items-center">

      {/* LEFT SIDEBAR */}
      <aside className="mt-36 box-border flex h-[40rem] max-h-full w-[300px] max-w-full flex-col justify-start rounded-[10px] border border-[rgb(187,186,186)] bg-white px-5 py-[25px] text-black max-[1100px]:mt-[30px] max-[1100px]:h-auto max-[1100px]:w-[90%] max-[900px]:w-full max-[900px]:max-w-[480px] max-md:p-5">
        <h2 className="mb-5 text-left text-[22px] font-bold text-[#f10505] max-[900px]:mb-[15px] max-[900px]:text-center max-[600px]:text-xl max-[400px]:text-lg">
          Donor Profile
        </h2>

        <div className="mt-5">

          <div className={infoItem}>
            <i className={`${icon} fas fa-user`}></i>
            <span className={infoText}><strong className="font-semibold">Name:</strong> {data.name}</span>
          </div>

          <div className={infoItem}>
            <i className={`${icon} fas fa-envelope`}></i>
            <span className={infoText}><strong className="font-semibold">Email:</strong> {data.email}</span>
          </div>

          <div className={infoItem}>
            <i className={`${icon} fas fa-phone`}></i>
            <span className={infoText}><strong className="font-semibold">Phone:</strong> {data.phone_no}</span>
          </div>

          <div className={infoItem}>
            <i className={`${icon} fas fa-tint`}></i>
            <span className={infoText}><strong className="font-semibold">Blood Group:</strong> {data.bloodGroup}</span>
          </div>

          <div className={infoItem}>
            <i className={`${icon} fas fa-map-marker-alt`}></i>
            <span className={infoText}><strong className="font-semibold">Address:</strong> {data.address}</span>
          </div>

          <div className={infoItem}>
            <i className={`${icon} fas fa-clock`}></i>
            <span className={infoText}><strong className="font-semibold">Last Donate Date:</strong> {data.lastDonateDate}</span>
          </div>

        </div>

        <button
          className="mt-auto w-full cursor-pointer rounded-lg border-none bg-[#f10505] p-3 font-semibold text-white transition duration-200 hover:bg-[#c30404]"
          onClick={handleLogout}
        >
          Logout
        </button>
      </aside>

      {/* RIGHT CONTENT AREA */}
      <main className="box-border flex-1 bg-transparent p-5 max-[900px]:w-full max-md:p-2.5">
        <div className="mt-5">
          <DonorStatus />
        </div>
      </main>
    </div>
  );
};

export default Profile;
