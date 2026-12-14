import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Cookies from "js-cookie";
import { FiSearch } from "react-icons/fi";
import SearchBlood from "../../pages/homePages/SearchBlood.jsx";

const navItem =
  "relative inline-block py-1.5 text-lg font-normal text-[#1a1a1a] transition-colors duration-200 " +
  "after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0 after:bg-[#ff3b3b] " +
  "after:transition-[width] after:duration-[250ms] after:content-[''] hover:after:w-full " +
  "max-[1024px]:text-[17px] max-[860px]:text-base";

const navBtn =
  "absolute right-0 top-1/2 inline-flex -translate-y-1/2 cursor-pointer items-center gap-2 rounded-xl " +
  "bg-[#d40d0d] px-4 py-2 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(255,59,59,0.12)] " +
  "max-[860px]:px-3.5 max-[860px]:py-[7px] max-[860px]:text-[13px] max-md:hidden";

const mobileItem =
  "mb-1.5 block px-2.5 py-3 text-[#1a1a1a] max-md:text-[17px] max-[480px]:p-2.5 max-[480px]:text-base max-[360px]:text-[15px]";

const mobileBtn =
  "mb-1.5 block rounded-[10px] bg-linear-to-r from-[#ff3b3b] to-[#ff6b6b] px-2.5 py-3 text-center font-bold text-white " +
  "max-[480px]:p-2.5 max-[480px]:text-base max-[360px]:text-[15px]";

export default function NavbarSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userType, setUserType] = useState(null);
  const [showSearchBox, setShowSearchBox] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    const donorToken = Cookies.get("donorToken");
    const bloodbankToken = Cookies.get("bloodbankToken");

    if (donorToken) setUserType("donor");
    else if (bloodbankToken) setUserType("bloodbank");
    else setUserType(null);
  }, [location.pathname]);

  const profilePath =
    userType === "donor"
      ? "/donor-profile"
      : userType === "bloodbank"
      ? "/bloodbank-profile"
      : "/blood-banks";

  return (
    <nav className="fixed inset-x-0 top-0 z-[2000] flex justify-center bg-transparent backdrop-blur-xs">
      <div className="relative flex h-[60px] w-[min(1200px,96%)] items-center justify-center max-[480px]:h-[54px] max-[360px]:w-[98%]">
        <Link
          to="/"
          className="absolute -left-[30px] top-1/2 -translate-y-1/2 font-serif text-[35px] font-medium tracking-[0.5px] text-[#1a1a1a] max-[1024px]:left-[-10px] max-[1024px]:text-[32px] max-md:left-2.5 max-md:text-[30px] max-[480px]:left-1.5 max-[480px]:text-[26px] max-[360px]:left-1 max-[360px]:text-2xl"
        >
          .kartavya
        </Link>

        <div className="flex items-center justify-center gap-[65px] max-[1024px]:gap-10 max-[860px]:gap-7 max-md:hidden">
          <Link to="/" className={navItem}>Home</Link>
          <Link to="/community" className={navItem}>Community</Link>
          <Link to="/contact" className={navItem}>Contact</Link>
          <Link to="/about" className={navItem}>About us</Link>

          {userType === "donor" && (
            <>
              <Link to={profilePath} className={navItem}>Profile</Link>
              <Link to="/blood-banks" className={navBtn}>Blood Bank</Link>
            </>
          )}

          {userType === "bloodbank" && (
            <Link to={profilePath} className={navItem}>Profile</Link>
          )}

          {!userType && (
            <Link to="/blood-banks" className={navBtn}>Blood Bank</Link>
          )}
        </div>

        {/* SEARCH ICON */}
        <div className="absolute right-[120px] top-1/2 z-[1500] flex -translate-y-1/2 items-center max-md:hidden">
          <FiSearch
            className="h-[35px] w-[35px] cursor-pointer text-[22px] text-[#222] transition duration-200 hover:scale-110 hover:text-[#d7263d]"
            onClick={() => setShowSearchBox(!showSearchBox)}
          />

          {showSearchBox && (
            <div className="absolute right-0 top-[35px] z-[1] h-[800px] max-h-[90vh] w-[600px] overflow-y-auto overflow-x-hidden rounded-lg border border-[#ccc] bg-white p-[15px] shadow-[0_5px_18px_rgba(0,0,0,0.15)]">
              <SearchBlood />
            </div>
          )}
        </div>

        {/* HAMBURGER */}
        <div
          className="absolute right-2.5 z-[9999] hidden h-9 w-9 cursor-pointer flex-col items-center justify-center gap-[5px] max-md:flex max-[480px]:right-[5px] max-[480px]:h-8 max-[480px]:w-8 max-[360px]:right-0.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="block h-[3px] w-6 rounded-[5px] bg-black"></span>
          <span className="block h-[3px] w-6 rounded-[5px] bg-black"></span>
          <span className="block h-[3px] w-6 rounded-[5px] bg-black"></span>
        </div>
      </div>

      {menuOpen && (
        <div className="absolute left-0 top-[60px] z-[9998] block w-full bg-white p-4 shadow-[0_5px_28px_rgba(0,0,0,0.12)] max-[480px]:top-[54px]">
          <Link to="/" onClick={() => setMenuOpen(false)} className={mobileItem}>Home</Link>
          <Link to="/community" className={mobileItem}>Community</Link>
          <Link to="/contact" className={mobileItem}>Contact</Link>
          <Link to="/about" className={mobileItem}>About us</Link>

          {userType === "donor" && (
            <>
              <Link to={profilePath} className={mobileItem}>Profile</Link>
              <Link to="/blood-banks" className={mobileBtn}>Blood Bank</Link>
            </>
          )}

          {userType === "bloodbank" && (
            <Link to={profilePath} className={mobileItem}>Profile</Link>
          )}

          {!userType && (
            <Link to="/blood-banks" className={mobileBtn}>Blood Bank</Link>
          )}
        </div>
      )}
    </nav>
  );
}
