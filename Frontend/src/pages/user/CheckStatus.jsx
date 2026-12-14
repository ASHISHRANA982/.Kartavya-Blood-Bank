import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkStatus, chooseDelivery } from "../../api-redux/userRedux/matchedSlice";
import { useLocation } from "react-router-dom";

const statusColor = {
  accepted: "text-[green]",
  pending: "text-[orange]",
  rejected: "text-[red]",
};

const subtitle =
  "mb-3 text-center text-[22px] font-semibold max-md:text-lg max-[480px]:text-base";
const tableBox =
  "mx-auto max-h-[220px] w-4/5 overflow-y-auto rounded-lg border border-[#ddd] bg-white " +
  "[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-md [&::-webkit-scrollbar-thumb]:bg-black/[0.22] " +
  "max-[1400px]:w-[85%] max-[1200px]:w-[88%] max-[992px]:max-h-[240px] max-[992px]:w-[90%] " +
  "max-md:max-h-[250px] max-md:w-[95%] max-[600px]:max-h-[260px] max-[600px]:w-full";
const table = "w-full border-collapse max-[600px]:text-xs";
const th =
  "sticky top-0 z-[5] border-b-2 border-[#d90429] bg-white p-3 text-left text-[15px] " +
  "max-md:p-2 max-md:text-[13px] max-[480px]:p-1.5 max-[480px]:text-[11px] max-[360px]:p-[5px] max-[360px]:text-[10px]";
const td =
  "border-b border-[#eaeaea] p-2.5 text-sm " +
  "max-md:p-2 max-md:text-[13px] max-[480px]:p-1.5 max-[480px]:text-[11px] max-[360px]:p-[5px] max-[360px]:text-[10px]";
const cancelBtn =
  "cursor-pointer rounded-md border-none bg-[#d90429] px-3.5 py-1.5 text-white hover:bg-[#b20322] " +
  "max-md:px-2.5 max-md:py-[5px] max-md:text-[13px] max-[480px]:px-2 max-[480px]:text-xs max-[360px]:py-1 max-[360px]:text-[11px]";

export default function CheckStatus() {
  const location = useLocation();
  const Ids = location.state;
  const dispatch = useDispatch();

  const { checkStatusResponse } = useSelector((state) => state.matched);

  const intervalRef = useRef(null);

  const donorArr = Ids?.donorStatuses?.map((d) => d.id) || [];
  const bloodbankArr = Ids?.bloodbankStatuses?.map((b) => b.id) || [];

  const allStatusIds = {
    donorStatusIds: donorArr,
    bloodbankStatusIds: bloodbankArr,
  };

  useEffect(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }, [Ids]);

  useEffect(() => {
    if (!Ids) return;

    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        dispatch(checkStatus(allStatusIds));
      }, 60 * 100);
    }

    return () => clearInterval(intervalRef.current);
  }, [dispatch, Ids]);

  useEffect(() => {
    if (!checkStatusResponse) return;

    const donorAccepted = checkStatusResponse.donorStatuses?.some(
      (d) => d.availability === "ACCEPTED"
    );
    const bankAccepted = checkStatusResponse.bloodbankStatuses?.some(
      (b) => b.availability === "ACCEPTED"
    );

    if (donorAccepted || bankAccepted) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [checkStatusResponse]);

  if (!checkStatusResponse) {
    return (
      <div className="fixed left-0 top-0 z-[9999] flex h-screen w-full flex-col items-center justify-center bg-white">
        <div className="size-[50px] animate-spin rounded-full border-[5px] border-[#ffd5d5] border-t-[#d90429] [animation-duration:0.8s]"></div>
        <p className="mt-3 text-base font-semibold text-[#d90429]">Checking status...</p>
      </div>
    );
  }

  const handleChooseDonor = (id) => {
    dispatch(chooseDelivery({ donorStatusIds: [id], bloodbankStatusIds: [] }))
      .unwrap()
      .then(() => {
        dispatch(checkStatus(allStatusIds));
      });
  };

  const handleChooseBloodbank = (id) => {
    dispatch(chooseDelivery({ donorStatusIds: [], bloodbankStatusIds: [id] }))
      .unwrap()
      .then(() => {
        dispatch(checkStatus(allStatusIds));
      });
  };

  return (
    <main className="m-auto min-h-[150vh] w-[95%] pb-5 pt-[100px] max-[600px]:pt-[90px]">
      <h2 className="mb-5 text-center text-[28px] font-bold text-[#d90429] max-md:text-2xl max-[600px]:text-[22px] max-[480px]:text-xl max-[360px]:text-lg">
        Matched Donors & Blood Banks
      </h2>
      <button
        className="mb-[15px] inline-block cursor-pointer rounded-md border-none bg-[#d90429] px-4 py-2 text-[15px] text-white transition duration-200 ease-in-out hover:bg-[#b20322] max-[600px]:px-3 max-[600px]:py-1.5 max-[600px]:text-sm"
        onClick={() => window.history.back()}
      >
        ← Back
      </button>

      {/* ===================== DONORS TABLE ===================== */}
      <section className="mb-10">
        <h3 className={subtitle}>Donors</h3>

        <div className={tableBox}>
          <table className={table}>
            <thead>
              <tr>
                <th className={th}>Name</th>
                <th className={th}>Blood Group</th>
                <th className={th}>Distance</th>
                <th className={th}>Phone</th>
                <th className={th}>Status</th>
                <th className={th}>Address</th>
                <th className={th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {checkStatusResponse.donorStatuses?.map((d, i) => (
                <tr key={i} className="hover:bg-[#f7f7f7]">
                  <td className={td}>{d.donorRegistration?.name}</td>
                  <td className={td}>{d.bloodGroup}</td>
                  <td className={td}>{d.distance}</td>
                  <td className={td}>{d.donorRegistration?.phone_no}</td>
                  <td className={`${td} font-bold ${statusColor[d.availability.toLowerCase()] || ""}`}>
                    {d.availability}
                  </td>
                  <td className={td}>{d.donorRegistration?.address}</td>
                  <td className={td}>
                    <button className={cancelBtn} onClick={() => handleChooseDonor(d.id)}>
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ===================== BLOOD BANKS TABLE ===================== */}
      <section className="mb-10">
        <h3 className={subtitle}>Blood Banks</h3>

        <div className={tableBox}>
          <table className={table}>
            <thead>
              <tr>
                <th className={th}>Name</th>
                <th className={th}>Address</th>
                <th className={th}>Distance</th>
                <th className={th}>Status</th>
                <th className={th}>Phone</th>
                <th className={th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {checkStatusResponse.bloodbankStatuses?.map((b, i) => (
                <tr key={i} className="hover:bg-[#f7f7f7]">
                  <td className={td}>{b.bloodBankRegistration?.bloodBankName}</td>
                  <td className={td}>{b.bloodBankRegistration?.address}</td>
                  <td className={td}>{b.distance}</td>
                  <td className={`${td} font-bold ${statusColor[b.availability.toLowerCase()] || ""}`}>
                    {b.availability}
                  </td>
                  <td className={td}>{b.bloodBankRegistration?.phoneNo}</td>
                  <td className={td}>
                    <button className={cancelBtn} onClick={() => handleChooseBloodbank(b.id)}>
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
