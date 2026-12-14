const card =
  "rounded-[18px] bg-white p-[18px] text-center shadow-[0_8px_25px_rgba(0,0,0,0.1)] transition duration-[250ms] ease-in-out hover:-translate-y-1.5 hover:shadow-[0_14px_30px_rgba(255,60,60,0.35)]";
const subtitle = "mb-5 flex items-center gap-2 text-[22px] font-extrabold text-[#333]";
const grid = "grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[25px] p-2.5";

export default function Community() {
  const donors = [
    { name: "Rahul Verma", img: "/donors/d1.jpg", role: "Blood Donor" },
    { name: "Pooja Sharma", img: "/donors/d2.jpg", role: "Plasma Donor" },
    { name: "Ankit Singh", img: "/donors/d3.jpg", role: "Regular Donor" },
  ];

  const receivers = [
    { name: "Vikas Rao", img: "/receivers/r1.jpg", role: "Recovered" },
    { name: "Sneha Patil", img: "/receivers/r2.jpg", role: "Recovered" },
  ];

  return (
    <main className="min-h-screen overflow-y-auto bg-[#d7eeff] px-10 pb-20 pt-[120px]">
      <h1 className="mb-[45px] text-center text-4xl font-black text-[#222] max-md:text-[28px]">
        Kartavya Community
      </h1>

      {/* Donors Section */}
      <h3 className={subtitle}>❤️ Our Proud Donors</h3>
      <div className={grid}>
        {donors.map((d, i) => (
          <div className={card} key={i}>
            <img src={d.img} alt={d.name} className="mb-2.5 h-[220px] w-full rounded-[14px] object-cover" />
            <p className="text-lg font-bold">{d.name}</p>
            <p className="text-sm text-[#777]">{d.role}</p>
          </div>
        ))}
      </div>

      {/* Receivers Section */}
      <h3 className={`${subtitle} mt-[50px]`}>🩸 Lives Saved</h3>
      <div className={grid}>
        {receivers.map((r, i) => (
          <div className={card} key={i}>
            <img src={r.img} alt={r.name} className="mb-2.5 h-[220px] w-full rounded-[14px] object-cover" />
            <p className="text-lg font-bold">{r.name}</p>
            <p className="text-sm text-[#777]">{r.role}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
