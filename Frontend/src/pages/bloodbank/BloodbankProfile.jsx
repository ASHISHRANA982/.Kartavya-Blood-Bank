import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getBloodBankProfile } from "../../api-redux/bloodbankRedux/bloodBankProfileSlice";
import LogoutBloodbank from "./LogoutBloodbank";
import BloodbankStatus from "./BloodbankStatus";
import Stock from "./Stock";
import Facility from "./Facility";

import { FiUser } from "react-icons/fi";
import { TbReportAnalytics } from "react-icons/tb";
import { GiTestTubes } from "react-icons/gi";
import { MdMedicalServices } from "react-icons/md";

const sidebarLink =
  "mb-3 ml-[30px] flex cursor-pointer items-center rounded-lg px-3.5 py-3 text-base font-medium transition duration-[250ms] hover:translate-x-[5px] max-[480px]:px-3 max-[480px]:py-2.5 max-[480px]:text-[15px]";
const linkIdle = `${sidebarLink} text-[#333] hover:bg-[#f3abab]`;
const linkActive = `${sidebarLink} bg-[#080808] text-white`;
const iconCls = "mr-3 flex items-center text-xl max-[480px]:text-lg";
const card =
  "mb-[25px] rounded-[10px] bg-white p-[25px] shadow-[0_2px_8px_rgba(0,0,0,0.1)] max-[480px]:p-[15px]";
const cardTitle = "mb-[18px] border-b border-[#eee] pb-2 text-[#fa0202]";

const BloodBankProfile = () => {
  const dispatch = useDispatch();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentSection, setCurrentSection] = useState("profile");

  const { profileLoading, profileData, profileError } = useSelector(
    (state) => state.bloodBankProfile
  );

  useEffect(() => {
    dispatch(getBloodBankProfile());
  }, [dispatch]);

  const links = [
    { key: "profile", label: "Profile", icon: <FiUser /> },
    { key: "status", label: "Status", icon: <TbReportAnalytics /> },
    { key: "stock", label: "Stock", icon: <GiTestTubes /> },
    { key: "facilities", label: "Facilities", icon: <MdMedicalServices /> },
  ];

  return (
    <div>

      {/* === FIXED SIDEBAR TOGGLE BUTTON (NO RED BOX ISSUE) === */}
      <div
        className="fixed left-0 top-1/2 z-[1500] flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-r-lg bg-transparent text-xl font-bold text-black transition duration-300 hover:scale-110 hover:bg-[#d40d0d] max-md:top-[45%]"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? "⮜" : "⮞"}
      </div>

      {/* =========== SIDEBAR =========== */}
      <div
        className={`fixed left-0 top-[70px] z-[1000] ml-2.5 h-[80%] w-[230px] rounded-[10px] border-r border-[#e0e0e0] bg-white px-[15px] py-5 shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-all duration-[350ms] ease-in-out max-[1024px]:w-[200px] max-md:top-0 max-md:ml-0 max-md:h-screen max-md:w-[70%] max-md:max-w-[260px] max-md:rounded-none max-md:pt-20 max-[480px]:w-[80%] ${
          sidebarOpen ? "translate-x-0" : "-translate-x-[250px] max-md:-translate-x-full"
        }`}
      >

        <div className="mb-5 flex items-center border-b border-[#eee] pb-[15px]">
          <span className="ml-10 text-xl font-bold text-[#fa0202]">Blood Bank</span>
        </div>

        {links.map((l) => (
          <div
            key={l.key}
            className={currentSection === l.key ? linkActive : linkIdle}
            onClick={() => setCurrentSection(l.key)}
          >
            <span className={`${iconCls} ${currentSection === l.key ? "text-[rgb(231,131,131)]" : ""}`}>{l.icon}</span> {l.label}
          </div>
        ))}

        {/* === Logout Button === */}
        <div className="absolute bottom-10 left-5 ml-[30px] flex w-full items-center gap-2.5 border-none bg-transparent shadow-none">
          <LogoutBloodbank />
        </div>

      </div>

      {/* =========== MAIN CONTENT =========== */}
      <div
        className={`mt-[90px] p-[30px] transition-[margin-left] duration-[400ms] ease-in-out max-[1024px]:p-5 max-md:mt-[120px] max-md:ml-0! max-md:p-[15px] ${
          sidebarOpen ? "ml-[260px] max-[1024px]:ml-[200px]" : "ml-10"
        }`}
      >
        <h1 className="mb-4 text-2xl font-bold max-[480px]:text-xl">Blood Bank Profile</h1>

        {profileLoading && <p className="text-[blue]">Loading...</p>}
        {profileError && <p className="text-[red]">{profileError}</p>}

        {/* ===== PROFILE SECTION ===== */}
        {currentSection === "profile" && (
          <div className={card}>
            <h2 className={cardTitle}>Profile Details</h2>

            {!profileData ? (
              <p>No profile data found</p>
            ) : (
              <>
                <p><strong>Name:</strong> {profileData.bloodBankName}</p>
                <p><strong>Email:</strong> {profileData.email}</p>
                <p><strong>Phone:</strong> {profileData.phoneNo}</p>
                <p><strong>Licence No:</strong> {profileData.licenceNo}</p>
                <p><strong>Address:</strong> {profileData.address}</p>
              </>
            )}
          </div>
        )}

        {/* ===== STATUS SECTION ===== */}
        {currentSection === "status" && (
          <div className={card}>
            <h2 className={cardTitle}>Status</h2>
            <BloodbankStatus />
          </div>
        )}

        {/* ===== STOCK SECTION ===== */}
        {currentSection === "stock" && (
          <div className={card}>
            <h2 className={cardTitle}>Blood Stock</h2>
            <Stock bloodbankId={profileData?.id} />
          </div>
        )}

        {/* ===== FACILITIES SECTION ===== */}
        {currentSection === "facilities" && (
          <div className={`${card} mb-10`}>
            <h2 className={cardTitle}>Facilities</h2>
            <Facility />
          </div>
        )}

      </div>
    </div>
  );
};

export default BloodBankProfile;
