import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStatus, updateDonorStatus, cancelRequest } from "../../api-redux/donorRedux/profileSlice";

const tabBase =
  "cursor-pointer border-0 border-b-2 bg-transparent px-[18px] py-2.5 text-[15px] transition duration-[250ms] " +
  "max-[480px]:px-2.5 max-[480px]:py-1.5 max-[480px]:text-[13px] max-[360px]:px-2 max-[360px]:py-[5px] max-[360px]:text-xs";
const tabIdle = `${tabBase} border-transparent text-[#555] hover:text-[#e53935]`;
const tabActive = `${tabBase} border-[#e53935] font-semibold text-[#e53935]`;
const th = "border-b-2 border-[#e0e0e0] px-3.5 py-3 text-left font-semibold text-[#444] max-[480px]:p-2.5";
const td = "border-b border-[#eee] px-3.5 py-3 text-[#555] max-[480px]:p-2.5";
const pill = "rounded-[20px] px-3 py-1.5 text-[13px] font-semibold text-white";
const pillColor = { pending: "bg-[#fb8c00]", accepted: "bg-[#43a047]" };
const btn =
  "cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-medium transition duration-200 " +
  "max-[480px]:w-full max-[480px]:text-center max-[360px]:px-2 max-[360px]:py-[5px] max-[360px]:text-xs";

const DonorStatus = () => {
  const dispatch = useDispatch();

  const { statusList = [], loadingStatus, errorStatus } = useSelector(
    (state) => state.profile
  );

  const [statusType, setStatusType] = useState("PENDING");

  useEffect(() => {
    dispatch(fetchStatus());
  }, [dispatch]);

  const pendingIds = statusList.filter((s) => s.availability === "PENDING");
  const acceptedIds = statusList.filter((s) => s.availability === "ACCEPTED");

  if (loadingStatus)
    return (
      <div className="pointer-events-none fixed left-0 top-0 z-[2000] flex h-screen w-full items-center justify-center bg-white">
        <div className="size-[50px] animate-spin rounded-full border-[5px] border-[#e0e0e0] border-t-[#e53935] [animation-duration:0.8s]"></div>
      </div>
    );

  if (errorStatus) return <p className="text-[red]">Error: {errorStatus}</p>;

  const filteredList = statusList.filter(
    (s) => s.availability.toUpperCase() === statusType.toUpperCase()
  );

  const handleCancel = async (id) => {
    await dispatch(cancelRequest(id));
    dispatch(fetchStatus());
  };

  const handleUpdateStatus = async (id) => {
    await dispatch(updateDonorStatus(id));
    dispatch(fetchStatus());
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="box-border flex min-h-[50vh] w-full gap-5 p-5 max-md:p-2.5">
      <div className="ml-[-15rem] box-border h-auto w-full max-w-full flex-1 rounded-[10px] bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.05)] min-[1200px]:ml-[-5rem] max-[1100px]:ml-0 max-[1100px]:mt-5 max-[1100px]:w-[95%] max-md:p-4 max-md:shadow-none max-[480px]:p-2.5">

        {/* Tabs */}
        <div className="mb-[15px] flex flex-wrap gap-2.5 border-b-2 border-[#e0e0e0] max-[480px]:gap-1.5">
          <button
            onClick={() => setStatusType("PENDING")}
            className={statusType === "PENDING" ? tabActive : tabIdle}
          >
            Pending ({pendingIds.length})
          </button>

          <button
            onClick={() => setStatusType("ACCEPTED")}
            className={statusType === "ACCEPTED" ? tabActive : tabIdle}
          >
            Accepted ({acceptedIds.length})
          </button>
        </div>

        {/* Empty */}
        {filteredList.length === 0 && (
          <p className="mt-5 text-[15px] text-[#888]">No {statusType} records found.</p>
        )}

        {/* TABLE */}
        {filteredList.length > 0 && (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse bg-white text-[15px] max-[480px]:min-w-[480px] max-[480px]:text-[13px] max-[360px]:min-w-[450px]">
              <thead className="bg-[#fafafa]">
                <tr>
                  <th className={th}>Date</th>
                  <th className={th}>Recipient</th>
                  <th className={th}>Blood Group</th>
                  <th className={th}>Distance</th>
                  <th className={th}>Location</th>
                  <th className={th}>Phone</th>
                  <th className={th}>Status</th>
                  {statusType === "PENDING" && <th className={th}>Actions</th>}
                </tr>
              </thead>

              <tbody>
                {filteredList.map((s) => (
                  <tr key={s.id} className="hover:bg-[#f9f9f9]">
                    <td className={td}>{formatDate(s.donationDate)}</td>
                    <td className={td}>{s.recipientName}</td>
                    <td className={td}>{s.bloodGroup}</td>

                    <td className={td}>
                      {s.distance === "0" || s.distance === 0 || !s.distance
                        ? "N/A"
                        : `${s.distance} km`}
                    </td>

                    <td className={td}>{s.location}</td>
                    <td className={td}>{s.phoneNo}</td>

                    <td className={td}>
                      <span className={`${pill} ${pillColor[s.availability.toLowerCase()] || ""}`}>
                        {s.availability}
                      </span>
                    </td>


                    {statusType === "PENDING" && (
                      <td className={`${td} flex flex-wrap gap-2 max-md:justify-start max-[480px]:w-full max-[480px]:flex-col max-[480px]:gap-[5px]`}>
                        <button className={`${btn} border border-[#e53935] bg-transparent text-[#e53935] hover:bg-[#ffe5e5]`} onClick={() => handleCancel(s.id)}>
                          Cancel
                        </button>
                        <button className={`${btn} border-none bg-[#7bb156] text-white hover:opacity-85`} onClick={() => handleUpdateStatus(s.id)}>
                          Update
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};

export default DonorStatus;
