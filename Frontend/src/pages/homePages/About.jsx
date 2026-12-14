import React from "react";

export default function About() {
  return (
    <main className="w-full overflow-x-hidden bg-white pt-20">
      {/* HERO SECTION */}
      <section className="min-h-[60vh] w-full bg-[linear-gradient(135deg,#ff3b3b_0%,#ff6969_40%,#ffd4d4_100%)] px-5 pb-[120px] pt-[180px] text-center text-white">
        <h1 className="mb-[15px] text-[52px] font-black text-white [text-shadow:0_3px_10px_rgba(0,0,0,0.25)] max-md:text-4xl max-[480px]:text-[30px]">
          About Kartavya
        </h1>
        <p className="mx-auto max-w-[600px] text-lg leading-normal max-md:text-base">
          A small act of kindness today can save a precious life tomorrow.
        </p>
      </section>

      {/* MISSION SECTION */}
      <section className="mx-auto max-w-[1100px] px-5 py-[70px]">
        <h2 className="mb-[15px] text-center text-[32px] font-extrabold text-[#222]">Our Mission</h2>
        <p className="mx-auto max-w-[800px] text-center text-lg leading-[1.7] text-[#444]">
          Kartavya is built with a powerful purpose — to create a seamless bridge
          between those in urgent need of blood and the heroes willing to donate.
          We aim to save lives by providing fast, reliable, and transparent blood
          support across communities.
        </p>
      </section>

      {/* WHY DONATE SECTION */}
      <section className="mx-auto max-w-[1100px] bg-[#fafafa] px-5 py-[70px]">
        <h2 className="mb-[15px] text-center text-[32px] font-extrabold text-[#222]">Why Donate Blood?</h2>
        <p className="text-center">Donating blood is one of the simplest and most powerful ways to save a life.
Every drop you give becomes hope for someone fighting an illness, recovering from an accident, or waiting for a lifesaving surgery. Many people will never meet the person who saved them — but your single act of kindness can be the reason someone gets a second chance. Blood cannot be made in laboratories; it can only come from generous donors. When you donate, you do not just give blood — you give strength, time, and love to someone’s family. Your small step today can create a lifetime of happiness for someone else.
</p>
        <div className="mt-[30px] grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[25px]">
          <div className="rounded-[18px] bg-white/80 p-[25px] text-center shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-[10px] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_15px_40px_rgba(0,0,0,0.2)]">
            <h3 className="mb-2.5 text-[22px] text-[#ff3b3b]">Save Lives</h3>
            <p>Your one donation can help up to **three** people in need.</p>
          </div>

          <div className="rounded-[18px] bg-white/80 p-[25px] text-center shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-[10px] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_15px_40px_rgba(0,0,0,0.2)]">
            <h3 className="mb-2.5 text-[22px] text-[#ff3b3b]">Be Someone’s Hero</h3>
            <p>A simple act can bring hope to families during tough times.</p>
          </div>

          <div className="rounded-[18px] bg-white/80 p-[25px] text-center shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-[10px] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_15px_40px_rgba(0,0,0,0.2)]">
            <h3 className="mb-2.5 text-[22px] text-[#ff3b3b]">Improve Community</h3>
            <p>Strong blood support builds a healthier and safer society.</p>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="flex flex-wrap justify-center gap-[30px] bg-[linear-gradient(135deg,#fff0f0,#ffe1e1)] px-5 py-[70px]">
        <div className="min-w-[180px] text-center">
          <h2 className="text-[42px] font-black text-[#ff2e2e]">1000+</h2>
          <p className="mt-1.5 text-lg">Lives Impacted</p>
        </div>

        <div className="min-w-[180px] text-center">
          <h2 className="text-[42px] font-black text-[#ff2e2e]">500+</h2>
          <p className="mt-1.5 text-lg">Active Donors</p>
        </div>

        <div className="min-w-[180px] text-center">
          <h2 className="text-[42px] font-black text-[#ff2e2e]">200+</h2>
          <p className="mt-1.5 text-lg">Blood Banks Connected</p>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-5 py-[70px] text-center">
        <h2 className="mb-2.5 text-[32px]">Join the Mission</h2>
        <p className="mx-auto mb-[25px] max-w-[650px] text-[17px] text-[#444]">
          You can save lives today—donate blood or help someone in need.
          Be a part of Kartavya’s life-changing movement.
        </p>

        <a
          href="/become-donor"
          className="inline-block rounded-[14px] bg-[#ff3b3b] px-7 py-3.5 text-lg font-bold text-white shadow-[0_8px_22px_rgba(255,0,0,0.25)] transition duration-200 hover:-translate-y-1 hover:bg-[#ff1d1d]"
        >
          Become a Donor
        </a>
      </section>
    </main>
  );
}
