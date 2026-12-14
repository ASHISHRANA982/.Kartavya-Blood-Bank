const link =
  "mb-1.5 block text-[15px] leading-normal text-[#555] transition duration-200 max-[480px]:text-sm";
const linkHover = "hover:pl-1 hover:text-[#ef233c]";
const heading = "mb-2.5 text-lg text-[#111] max-[480px]:text-base";

export default function Footer() {
  return (
    <footer className="mt-20 box-border w-full border-t border-[#e6e6e6] bg-[#f8f8f8] pt-10">
      <div className="mx-auto box-border flex max-w-[1200px] flex-wrap justify-between gap-10 px-5 pb-10 max-[992px]:justify-center max-[992px]:gap-[30px] max-[992px]:text-center max-md:flex-col">
        <div className="min-w-[220px] flex-[1_1_220px] max-md:flex-[1_1_100%]">
          <h3 className="mb-2.5 font-serif text-[28px] text-[#ef233c] max-[480px]:text-2xl">Kartavya</h3>
          <p className={link}>Your contribution can save a life. Join our mission today.</p>
        </div>

        <div className="min-w-[220px] flex-[1_1_220px] max-md:flex-[1_1_100%]">
          <h4 className={heading}>Quick Links</h4>
          <a href="/" className={`${link} ${linkHover}`}>Home</a>
          <a href="/about" className={`${link} ${linkHover}`}>About Us</a>
          <a href="/contact" className={`${link} ${linkHover}`}>Contact</a>
          <a href="/community" className={`${link} ${linkHover}`}>Community</a>
        </div>

        <div className="min-w-[220px] flex-[1_1_220px] max-md:flex-[1_1_100%]">
          <h4 className={heading}>Support</h4>
          <a href="/request-blood" className={`${link} ${linkHover}`}>Request Blood</a>
          <a href="/become-donor" className={`${link} ${linkHover}`}>Become Donor</a>
          <a href="/blood-banks" className={`${link} ${linkHover}`}>Blood Banks</a>
        </div>

        <div className="min-w-[220px] flex-[1_1_220px] max-md:flex-[1_1_100%]">
          <h4 className={heading}>Contact</h4>
          <p className={link}>Email: support@kartavya.com</p>
          <p className={link}>Phone: +91 98765 43210</p>
        </div>
      </div>

      <div className="border-t border-[#ddd] bg-[#f1f1f1] p-[15px] text-center text-sm text-[#777]">
        <p>© {new Date().getFullYear()} Kartavya — All Rights Reserved.</p>
      </div>
    </footer>
  );
}
