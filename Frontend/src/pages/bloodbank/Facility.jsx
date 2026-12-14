import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getFacilities, deleteFacility } from "../../api-redux/bloodbankRedux/stockFacilitySlice";

const FacilityComponent = () => {
  const dispatch = useDispatch();
  const { facilities, loading, message } = useSelector((state) => state.stockFacility);

  useEffect(() => {
    dispatch(getFacilities());
  }, [dispatch, message]);

  return (
    <div className="p-5 min-[1025px]:p-[22px] min-[1600px]:mx-auto min-[1600px]:max-w-[1300px] min-[1600px]:p-5 max-[1024px]:p-[18px] max-[599px]:p-[15px] max-[359px]:p-2.5">
      <h2 className="mb-[15px] text-[26px] font-bold text-[#b71c1c] max-[1024px]:text-2xl max-[767px]:text-center max-[767px]:text-[22px] max-[599px]:text-[21px] max-[479px]:text-xl max-[359px]:text-lg">Facilities Available</h2>

      {loading && <p className="mt-2.5 text-[#555]">Loading facilities...</p>}

      {/* Facilities List */}
      <div className="flex flex-col gap-[15px]">
        {facilities.map((f) => (
          <div key={f.id} className="flex items-center justify-between rounded-[10px] border-l-[6px] border-l-[#b71c1c] bg-white px-[18px] py-3.5 shadow-[0_3px_12px_rgba(0,0,0,0.1)] max-[1024px]:px-4 max-[1024px]:py-3 max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-3 max-[767px]:p-3.5 max-[599px]:p-[13px] max-[479px]:border-l-[5px] max-[479px]:p-3 max-[359px]:p-2.5">
            <div className="text-base font-semibold max-[1024px]:text-[15px] max-[599px]:text-[14.5px] max-[479px]:text-sm max-[359px]:text-[13.5px]">{f.facilityName}</div>

            <button
              className="cursor-pointer rounded-md border-none bg-[#d32f2f] px-3.5 py-2 font-semibold text-white hover:bg-[#b71c1c] max-[1024px]:px-3 max-[1024px]:text-sm max-[767px]:w-full max-[767px]:text-center max-[599px]:px-3 max-[599px]:py-2.5 max-[479px]:px-2.5 max-[479px]:py-[9px] max-[479px]:text-[13.5px] max-[359px]:py-2 max-[359px]:text-[13px]"
              onClick={() => dispatch(deleteFacility(f.id))}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {message && <p className="mt-2.5 font-bold text-[green]">{message}</p>}
    </div>
  );
};

export default FacilityComponent;
