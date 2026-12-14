import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searchBlood } from "../../api-redux/homeRedux/searchBloodSlice";

const field =
  "mb-2.5 w-full rounded-md border border-[#ccc] bg-[#fafafa] p-2 outline-none transition duration-200 focus:border-[#fa0202] focus:shadow-[0_0_5px_rgba(250,2,2,0.3)]";

export default function SearchBlood() {
  const dispatch = useDispatch();
  const { loading, searchResult, error } = useSelector(
    (state) => state.searchBlood
  );

  const [form, setForm] = useState({
    bloodGroup: "",
    address: "",
    bloodType: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    dispatch(searchBlood(form));
  };

  return (
    <div className="w-full p-3">
      <div>
        <h2 className="mb-2.5 text-xl font-bold text-[#fa0202]">🔍 Search Blood</h2>
      </div>

      <div>
        <input
          name="bloodGroup"
          placeholder="Enter Blood Group (ex: AB+)"
          value={form.bloodGroup}
          onChange={handleChange}
          className={field}
        />

        <input
          name="address"
          placeholder="Enter Location"
          value={form.address}
          onChange={handleChange}
          className={field}
        />

        <select
          name="bloodType"
          value={form.bloodType}
          onChange={handleChange}
          className={field}
        >
          <option value="">Select Blood Type</option>
          <option value="Whole Blood">Whole Blood</option>
          <option value="Plasma">Plasma</option>
          <option value="Power Red">Power Red</option>
          <option value="Platelets">Platelets</option>
        </select>

        <button
          onClick={handleSearch}
          disabled={loading}
          className="mt-[5px] w-full cursor-pointer rounded-md border-none bg-[#d7263d] p-2.5 font-bold text-white hover:bg-[#d40d0d]"
        >
          {loading ? "Searching..." : "Search"}
        </button>

        {error && <p className="mt-[5px] text-sm text-[red]">{error}</p>}
      </div>

      {searchResult && (
        <div className="mt-[15px] rounded-lg bg-white p-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.15)]">
          <h3 className="mb-2.5 text-base font-bold">Search Results</h3>

          {searchResult.map((item, index) => (
            <div className="mb-2 rounded-lg border border-[#eee] bg-white p-2.5" key={index}>
              <p><strong>Blood Group:</strong> {item.bloodGroup}</p>
              <p><strong>Quantity:</strong> {item.quantity}</p>
              <p><strong>Status:</strong> {item.status}</p>
              <p><strong>Collection Date:</strong> {item.collectionDate}</p>

              <p><strong>Bank Name:</strong> {item.bloodBankName}</p>
              <p><strong>Address:</strong> {item.bloodBankAddress}</p>
              <p><strong>Email:</strong> {item.bloodBankEmail}</p>
              <p><strong>Phone:</strong> {item.bloodBankPhoneNo}</p>

              <hr className="border-[#ccc]" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
