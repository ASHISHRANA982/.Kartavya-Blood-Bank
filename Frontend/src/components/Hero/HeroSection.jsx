import React from "react";
import { Link, useNavigate } from "react-router-dom";

const cta =
  "relative z-20 inline-block cursor-pointer rounded-[30px] border-none px-[26px] py-3 text-base font-medium transition duration-300 max-[600px]:px-5 max-[600px]:py-2.5 max-[600px]:text-[15px]";

export default function HeroSection() {
  const navigate = useNavigate();

  const handleRequestBlood = () => {
    const requestId = document.cookie
      .split("; ")
      .find((row) => row.startsWith("requestId="))
      ?.split("=")[1];

    if (requestId) {
      navigate("/matched-donors"); // redirect to matched donors page
    } else {
      navigate("/request-blood"); // go to request blood form page
    }
  };

  return (
    <section className="min-h-screen w-full bg-[#c3ebff] pb-[120px] pt-[150px]">
      <div className="mx-auto flex w-[92%] max-w-[1250px] items-center justify-between gap-10 max-[900px]:flex-col max-[900px]:text-center">
        {/* LEFT SIDE */}
        <div className="w-1/2 max-[900px]:w-full">
          {/* IMAGE */}
          <div className="w-full max-w-[550px]">
            <img
              src="/src/assets/hero-image.png"
              alt="Blood Donation"
              className="block w-full max-w-[600px] object-contain"
            />
          </div>

          <div className="mt-2.5 text-center text-[#555]">
            <p>Your one act of kindness can rewrite someone’s tomorrow.</p>
            <h3 className="mt-[5px] font-semibold">“Save A Life Today”</h3>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative z-20 w-1/2 max-[900px]:w-full">
          <h1 className="text-[64px] font-bold leading-[1.1] text-[#1a1a1a] max-[900px]:text-[48px] max-[600px]:text-[40px]">
            Blood Donation
          </h1>

          <p className="mt-5 max-w-[90%] text-lg leading-[1.6] text-[#585858] max-[900px]:m-auto max-[900px]:max-w-full max-[900px]:text-base">
            <span className="mb-1.5 block text-[22px] font-semibold text-[#333]">At kartavya</span>
            we believe every donor is a hero in someone’s story.
            <br />
            One unit of blood can give strength, comfort, and life to those fighting to survive.
            <br />
            Your decision to donate can rewrite a family’s tomorrow.
          </p>

          <div>
            <div className="relative z-20 ml-[50px] flex gap-[50px] max-[900px]:ml-0 max-[900px]:gap-5">
              <button onClick={handleRequestBlood} className={`${cta} bg-[#ef233c] text-white`}>
                Request Blood
              </button>
              <Link to="/become-donor" className={`${cta} bg-[#ffb703] text-white hover:bg-[#f89f00]`}>
                Become Donor
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
