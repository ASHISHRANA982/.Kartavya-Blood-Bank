import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  getBloodBankStatus,
  cancelRequest,
  acceptRequest,
} from "../../api-redux/bloodbankRedux/bloodBankProfileSlice";

const filterBase =
  "cursor-pointer rounded-[20px] border-none px-[18px] py-2 font-semibold transition duration-300 max-[480px]:px-3.5 max-[480px]:py-[7px] max-[480px]:text-sm";
const filterIdle = `${filterBase} bg-[#eee] hover:bg-[#ddd]`;
const filterActive = `${filterBase} bg-[#b71c1c] text-white`;
const cardBase =
  "w-full rounded-xl border-l-[6px] bg-white px-[18px] py-[15px] shadow-[0_3px_12px_rgba(0,0,0,0.1)] transition duration-200 hover:scale-[1.01] max-md:px-[15px] max-md:py-3 max-[480px]:rounded-[10px] max-[480px]:p-3";
const actionBtn =
  "cursor-pointer rounded-md border-none px-3.5 py-2 text-sm font-semibold text-white transition duration-300 max-md:w-[48%] max-md:text-center max-[480px]:w-full max-[480px]:p-2.5 max-[480px]:text-[15px]";
const row = "mb-1.5 break-words text-[15px] max-md:text-sm";
const info = "mt-2.5 text-[15px] text-[#555]";

const BloodBankStatusPage = () => {
  const dispatch = useDispatch();
  const {
    statusList = [],
    statusLoading,
    statusError,
    actionLoading,
    actionError,
    actionMessage
  } = useSelector((state) => state.bloodBankProfile);

  const [filter, setFilter] = useState("PENDING");

  useEffect(() => {
    dispatch(getBloodBankStatus());
  }, [dispatch]);

  const filteredList = statusList.filter(
    (s) => (s.availability || "").toUpperCase() === filter
  );

  const handleCancel = (id) => {
    if (!window.confirm("Are you sure you want to cancel this request?")) return;
    dispatch(cancelRequest(id));
  };

  const handleAccept = (s) => {
    const bloodId =
      s.bloodbankId ?? s.bloodInventoryId ?? s.orderBloodId;
    if (!bloodId) {
      alert("Cannot accept: missing bloodId in record.");
      return;
    }
    dispatch(acceptRequest({ bsId: s.id, bloodId }));
  };

  return (
    <div className="mx-auto w-full max-w-[1100px] p-5 max-[480px]:p-[15px]">
      <h2 className="mb-[15px] text-left text-[28px] font-bold text-[#b71c1c] max-md:text-2xl max-[480px]:text-center max-[480px]:text-[22px]">Blood Bank Status</h2>

      {/* Filter Buttons */}
      <div className="mb-5 flex flex-wrap gap-3">
        <button
          className={filter === "PENDING" ? filterActive : filterIdle}
          onClick={() => setFilter("PENDING")}
        >
          Pending ({statusList.filter((s) => (s.availability || "").toUpperCase() === "PENDING").length})
        </button>

        <button
          className={filter === "ACCEPTED" ? filterActive : filterIdle}
          onClick={() => setFilter("ACCEPTED")}
        >
          Accepted ({statusList.filter((s) => (s.availability || "").toUpperCase() === "ACCEPTED").length})
        </button>
      </div>

      {/* Loading / Error */}
      {statusLoading && <p className={info}>Loading status...</p>}
      {statusError && (
        <p className="font-bold text-[red]">
          {typeof statusError === "string" ? statusError : JSON.stringify(statusError)}
        </p>
      )}

      {/* No Data */}
      {!statusLoading && filteredList.length === 0 && (
        <p className={info}>No {filter.toLowerCase()} requests.</p>
      )}

      {/* Status Cards */}
      <div className="flex flex-col gap-[18px]">
        {filteredList.map((s) => (
          <div
            key={s.id}
            className={`${cardBase} ${
              s.availability === "PENDING" ? "border-l-[#ff9800]" : "border-l-[#4caf50]"
            }`}
          >
            <div className={row}><strong>Recipient:</strong> {s.recipientName}</div>
            <div className={row}><strong>Order Quantity:</strong> {s.orderQuantity}</div>
            <div className={row}><strong>Blood Type:</strong> {s.bloodType}</div>
            <div className={row}><strong>Blood Group:</strong> {s.bloodGroup}</div>
            <div className={row}><strong>Distance:</strong> {s.distance} km</div>
            <div className={row}><strong>Location:</strong> {s.location}</div>
            <div className={row}><strong>Donation Date:</strong> {s.donationDate}</div>
            <div className={row}><strong>Phone:</strong> {s.phoneNo}</div>
            <div className={row}><strong>Status:</strong> {s.availability}</div>

            {/* Buttons */}
            {s.availability === "PENDING" && (
              <div className="mt-3 flex flex-wrap gap-3 max-[480px]:flex-col max-[480px]:gap-2.5">
                <button className={`${actionBtn} bg-[#e53935] hover:bg-[#c62828]`} onClick={() => handleCancel(s.id)}>
                  Cancel
                </button>
                <button className={`${actionBtn} bg-[#4caf50] hover:bg-[#2e7d32]`} onClick={() => handleAccept(s)}>
                  Accept
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {actionLoading && <p className={info}>Processing...</p>}
      {actionError && <p className="font-bold text-[red]">{actionError}</p>}
      {actionMessage && <p className="font-bold text-[green]">{actionMessage}</p>}
    </div>
  );
};

export default BloodBankStatusPage;
