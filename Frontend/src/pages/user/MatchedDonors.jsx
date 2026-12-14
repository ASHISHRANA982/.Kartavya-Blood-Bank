import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMatched } from "../../api-redux/userRedux/matchedSlice";
import { useNavigate } from "react-router-dom";

const pillColor = {
  accepted: "bg-[#28a745]",
  pending: "bg-[#f0ad4e]",
  rejected: "bg-[#dc3545]",
};

const tableBox =
  "mx-auto h-[260px] max-h-[260px] w-4/5 overflow-y-auto overflow-x-hidden rounded-lg border border-[#c1c1c1] bg-white " +
  "[backface-visibility:hidden] [transform:translateZ(0)] will-change-transform " +
  "[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-md [&::-webkit-scrollbar-thumb]:bg-black/25 " +
  "max-[900px]:w-[90%] max-md:w-[95%]";
const th =
  "sticky top-0 z-[3] border-b-2 border-[#d90429] bg-[#efefef] p-3 text-left font-semibold text-[#222] max-[576px]:p-2 max-[576px]:text-xs";
const td =
  "border-b border-r border-b-[#e2e2e2] border-r-[#ececec] p-3 last:border-r-0 max-[576px]:p-2 max-[576px]:text-xs max-[400px]:text-[11px]";
const tdHighlight = `${td} bg-[#fff6f6] font-semibold`;
const pill =
  "rounded-md px-3 py-1.5 text-[13px] font-semibold capitalize text-white max-[576px]:px-[9px] max-[576px]:py-[5px] max-[576px]:text-[11px]";
const title =
  "mb-2.5 text-left text-[#070707] max-[900px]:text-center max-md:text-2xl max-[576px]:text-[22px] max-[400px]:text-xl max-[330px]:text-lg";
const subtitle =
  "mb-[25px] text-left text-black max-[900px]:text-center max-md:text-xl max-[576px]:text-lg max-[400px]:text-base max-[330px]:text-[15px]";

export default function MatchedDonors() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, data, error } = useSelector((state) => state.matched);

  useEffect(() => {
    dispatch(fetchMatched());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="relative z-[999] flex h-screen w-full flex-col items-center justify-center bg-white">
        <div className="size-[50px] animate-spin rounded-full border-[5px] border-[#ffd4d4] border-t-[#d90429] [animation-duration:0.8s]"></div>
        <p className="mt-3 text-base font-semibold text-[#d90429]">Loading...</p>
      </div>
    );
  }

  if (error) return <p>{error}</p>;
  if (!data) return <p>No data found.</p>;

  const goBack = () => navigate(-1);
  const handleCheckStatus = () => navigate("/check-status", { state: data });

  return (
    <div className="m-auto min-h-[200vh] w-[95%] pt-[100px] max-[1100px]:pt-[120px]">
      {/* BACK BUTTON */}
      <button
        className="mb-[15px] cursor-pointer rounded-md border-none bg-[#d90429] px-4 py-2 text-[15px] text-white transition duration-200 ease-in-out hover:bg-[#b20322] max-[400px]:px-3 max-[400px]:py-1.5 max-[400px]:text-[13px]"
        onClick={goBack}
      >
        ← Back
      </button>

      <h2 className={title}>Matched Results</h2>

      {/* ================= DONORS TABLE ================= */}
      <section>
        <h3 className={subtitle}>Matched Donors</h3>

        {data.donorStatuses?.length > 0 ? (
          <div className={tableBox}>
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th className={th}>Name</th>
                  <th className={th}>Blood Group</th>
                  <th className={th}>Availability</th>
                  <th className={th}>Distance</th>
                  <th className={th}>Phone</th>
                </tr>
              </thead>

              <tbody>
                {data.donorStatuses.map((d, i) => (
                  <tr key={i} className="hover:bg-[#f7f7f7]">
                    <td className={td}>{d?.donorRegistration?.name || "Unknown"}</td>
                    <td className={td}>{d?.bloodGroup || "N/A"}</td>
                    <td className={tdHighlight}>
                      <span className={`${pill} ${pillColor[String(d.availability).toLowerCase()] || ""}`}>
                        {d.availability}
                      </span>
                    </td>
                    <td className={td}>{d?.distance ?? "N/A"} km</td>
                    <td className={td}>{d?.donorRegistration?.phone_no ?? "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No Donors Found</p>
        )}
      </section>

      {/* ================= BLOOD BANKS TABLE ================= */}
      <section>
        <h3 className={subtitle}>Nearby Blood Banks</h3>

        {data.bloodbankStatuses?.length > 0 ? (
          <div className={tableBox}>
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  <th className={th}>Blood Bank</th>
                  <th className={th}>Blood Group</th>
                  <th className={th}>Availability</th>
                  <th className={th}>Distance</th>
                  <th className={th}>Phone</th>
                </tr>
              </thead>

              <tbody>
                {data.bloodbankStatuses.map((b, i) => (
                  <tr key={i} className="hover:bg-[#f7f7f7]">
                    <td className={td}>{b?.bloodBankRegistration?.bloodBankName || "N/A"}</td>
                    <td className={td}>{b?.bloodGroup || "N/A"}</td>
                    <td className={tdHighlight}>
                      <span className={`${pill} ${pillColor[String(b.availability).toLowerCase()] || ""}`}>
                        {b.availability}
                      </span>
                    </td>
                    <td className={td}>{b?.distance ?? "N/A"} km</td>
                    <td className={td}>{b?.bloodBankRegistration?.phoneNo ?? "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No Blood Banks Found</p>
        )}
      </section>

      {/* CHECK STATUS BUTTON */}
      <button
        className="mx-auto mt-[25px] block cursor-pointer rounded-md border-none bg-[#d90429] px-5 py-2.5 text-base text-white hover:bg-[#b20322] max-md:text-[15px] max-[576px]:w-[90%] max-[330px]:px-3.5 max-[330px]:py-2 max-[330px]:text-sm"
        onClick={handleCheckStatus}
      >
        Check Status
      </button>
    </div>
  );
}
