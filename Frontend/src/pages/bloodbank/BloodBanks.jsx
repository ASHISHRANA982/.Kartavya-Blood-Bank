import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerBloodBank } from "../../api-redux/bloodbankRedux/bloodBankSlice";

const field =
  "rounded-md border border-[#ccc] p-2.5 text-[15px] transition duration-300 ease-in-out outline-none focus:border-[#fd0606] focus:shadow-[0_0_5px_rgba(250,4,4,0.4)]";
const stockField = "mb-2 rounded-md border border-[#bbb] p-2";
const facilityField = "mb-1.5 w-full rounded-md border border-[#bbb] p-2";
const errCls = "-mt-[5px] text-[13px] text-[red]";
const addBtn = "mt-2.5 cursor-pointer rounded-md border-none bg-[#fa0303] p-2.5 font-bold text-white hover:bg-[#d50303]";
const removeBtn = "mt-[5px] cursor-pointer border-none bg-transparent font-bold text-[red]";

const BloodBankRegister = () => {
  const dispatch = useDispatch();
  const { loading, successMessage, error } = useSelector(
    (state) => state.bloodBank
  );

  const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
  const componentTypes = ["Whole Blood", "Plasma", "Red Cell"];
  const licenceTypes = ["Govt", "Private", "NGOs"];

  const [formData, setFormData] = useState({
    bloodBankName: "",
    address: "",
    phoneNo: "",
    email: "",
    licenceNo: "",
    licenceType: "",
    licenceValidityDate: "",
    issuingAuthority: "",
    workingHour: "",
    stockList: [
      { componentType: "", bloodGroup: "", quantity: "", collectionDate: "" },
    ],
    facilities: [{ facilityName: "" }],
    file: null,
  });

  const [errors, setErrors] = useState({});

  // Add new fields (stock + facility handlers)
  const addStockItem = () => {
    setFormData({
      ...formData,
      stockList: [
        ...formData.stockList,
        { componentType: "", bloodGroup: "", quantity: "", collectionDate: "" },
      ],
    });
  };

  const removeStockItem = (i) => {
    setFormData({
      ...formData,
      stockList: formData.stockList.filter((_, idx) => idx !== i),
    });
  };

  const handleStockChange = (index, field, value) => {
    const updated = [...formData.stockList];
    updated[index][field] = value;
    setFormData({ ...formData, stockList: updated });
  };

  const addFacility = () => {
    setFormData({
      ...formData,
      facilities: [...formData.facilities, { facilityName: "" }],
    });
  };

  const removeFacility = (i) => {
    setFormData({
      ...formData,
      facilities: formData.facilities.filter((_, idx) => idx !== i),
    });
  };

  const handleFacilityChange = (index, value) => {
    const updated = [...formData.facilities];
    updated[index].facilityName = value;
    setFormData({ ...formData, facilities: updated });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, file: e.target.files[0] });
  };

  // Full validation (untouched logic)
  const validateForm = () => {
    const newErrors = {};
    if (!formData.bloodBankName) newErrors.bloodBankName = "Blood bank name is required";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.phoneNo || !/^\d{10,15}$/.test(formData.phoneNo))
      newErrors.phoneNo = "Valid phone number is required";
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Valid email is required";
    if (!formData.licenceNo) newErrors.licenceNo = "Licence number is required";
    if (!formData.licenceType) newErrors.licenceType = "Licence type is required";
    if (!formData.licenceValidityDate) newErrors.licenceValidityDate = "Licence validity date is required";
    if (!formData.issuingAuthority) newErrors.issuingAuthority = "Issuing authority is required";
    if (!formData.workingHour) newErrors.workingHour = "Working hour is required";
    if (!formData.file) newErrors.file = "Licence copy file is required";

    formData.stockList.forEach((stock, index) => {
      if (!stock.componentType)
        newErrors[`stockComponentType${index}`] = "Component type required";
      if (!stock.bloodGroup)
        newErrors[`stockBloodGroup${index}`] = "Blood group required";
      if (!stock.quantity || Number(stock.quantity) <= 0)
        newErrors[`stockQuantity${index}`] = "Quantity must be > 0";
      if (!stock.collectionDate)
        newErrors[`stockCollectionDate${index}`] = "Collection date required";
    });

    formData.facilities.forEach((f, index) => {
      if (!f.facilityName)
        newErrors[`facilityName${index}`] = "Facility name required";
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit unchanged
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const formattedStockList = formData.stockList.map((item) => ({
      ...item,
      collectionDate: item.collectionDate + ":00",
    }));

    const data = new FormData();
    data.append("bloodBankName", formData.bloodBankName);
    data.append("address", formData.address);
    data.append("phoneNo", formData.phoneNo);
    data.append("email", formData.email);
    data.append("licenceNo", formData.licenceNo);
    data.append("licenceType", formData.licenceType);
    data.append("licenceValidityDate", formData.licenceValidityDate);
    data.append("issuingAuthority", formData.issuingAuthority);
    data.append("workingHour", formData.workingHour);
    data.append("stockList", JSON.stringify(formattedStockList));
    data.append("facilities", JSON.stringify(formData.facilities));
    if (formData.file) data.append("file", formData.file);

    dispatch(registerBloodBank(data));
  };

  return (
    <div className="mx-auto my-[60px] max-w-[1250px] rounded-xl bg-[#d7eeff] p-[30px] shadow-[0_4px_18px_rgba(0,0,0,0.12)] max-[992px]:mx-5 max-[992px]:my-10 max-[600px]:p-5">

      <h2 className="mb-2.5 text-center text-[30px] font-bold text-[#fc0707] max-[600px]:text-2xl">Blood Bank Registration</h2>

      {/* LOGIN LINK */}
      

      <form onSubmit={handleSubmit} className="flex flex-wrap gap-[30px] max-[600px]:flex-col">

        {/* ==== LEFT SIDE ==== */}
        <div className="min-w-[300px] flex-1 max-[600px]:w-full">

          <div className="mb-[18px] flex flex-col">
            <label className="mb-1.5 font-semibold">Blood Bank Name</label>
            <input className={field} type="text" name="bloodBankName" onChange={handleChange} />
            {errors.bloodBankName && <p className={errCls}>{errors.bloodBankName}</p>}
          </div>

          <div className="mb-[18px] flex flex-col">
            <label className="mb-1.5 font-semibold">Address</label>
            <input className={field} type="text" name="address" onChange={handleChange} />
            {errors.address && <p className={errCls}>{errors.address}</p>}
          </div>

          <div className="mb-[18px] flex flex-col">
            <label className="mb-1.5 font-semibold">Phone No</label>
            <input className={field} type="text" name="phoneNo" onChange={handleChange} />
            {errors.phoneNo && <p className={errCls}>{errors.phoneNo}</p>}
          </div>

          <div className="mb-[18px] flex flex-col">
            <label className="mb-1.5 font-semibold">Email</label>
            <input className={field} type="email" name="email" onChange={handleChange} />
            {errors.email && <p className={errCls}>{errors.email}</p>}
          </div>

          <div className="mb-[18px] flex flex-col">
            <label className="mb-1.5 font-semibold">Licence No</label>
            <input className={field} type="text" name="licenceNo" onChange={handleChange} />
            {errors.licenceNo && <p className={errCls}>{errors.licenceNo}</p>}
          </div>

          <div className="mb-[18px] flex flex-col">
            <label className="mb-1.5 font-semibold">Licence Type</label>
            <select className={field} name="licenceType" onChange={handleChange}>
              <option value="">Select Licence Type</option>
              {licenceTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {errors.licenceType && <p className={errCls}>{errors.licenceType}</p>}
          </div>

          <div className="mb-[18px] flex flex-col">
            <label className="mb-1.5 font-semibold">Licence Validity Date</label>
            <input className={field} type="date" name="licenceValidityDate" onChange={handleChange} />
            {errors.licenceValidityDate && <p className={errCls}>{errors.licenceValidityDate}</p>}
          </div>

          <div className="mb-[18px] flex flex-col">
            <label className="mb-1.5 font-semibold">Issuing Authority</label>
            <input className={field} type="text" name="issuingAuthority" onChange={handleChange} />
            {errors.issuingAuthority && <p className={errCls}>{errors.issuingAuthority}</p>}
          </div>

          <div className="mb-[18px] flex flex-col">
            <label className="mb-1.5 font-semibold">Working Hour</label>
            <input className={field}
              type="text"
              name="workingHour"
              placeholder="Ex: 9:00 AM - 5:00 PM"
              onChange={handleChange}
            />
            {errors.workingHour && <p className={errCls}>{errors.workingHour}</p>}
          </div>

          <div className="mb-[18px] flex flex-col">
            <label className="mb-1.5 font-semibold">Licence File Upload</label>
            <input className={field} type="file" onChange={handleFileChange} />
            {errors.file && <p className={errCls}>{errors.file}</p>}
          </div>
        </div>

        {/* ==== RIGHT SIDE (STOCK + FACILITY) ==== */}
        <div className="min-w-[300px] flex-1 max-[600px]:w-full">

          {/* STOCK LIST */}
          <div className="mb-5 max-h-[350px] overflow-y-auto rounded-[10px] border border-[#ddd] bg-[#fafafa] p-[15px]">
            <h3 className="mb-2.5 text-[#f80707]">Stock List</h3>

            {formData.stockList.map((item, i) => (
              <div key={i} className="mb-3 flex flex-col rounded-lg border border-[#ddd] bg-white p-3">
                <select className={stockField}
                  value={item.componentType}
                  onChange={(e) =>
                    handleStockChange(i, "componentType", e.target.value)
                  }
                >
                  <option value="">Component</option>
                  {componentTypes.map((ct) => (
                    <option key={ct}>{ct}</option>
                  ))}
                </select>

                <select className={stockField}
                  value={item.bloodGroup}
                  onChange={(e) =>
                    handleStockChange(i, "bloodGroup", e.target.value)
                  }
                >
                  <option value="">Blood Group</option>
                  {bloodGroups.map((bg) => (
                    <option key={bg}>{bg}</option>
                  ))}
                </select>

                <input className={stockField}
                  type="number"
                  placeholder="Qty"
                  value={item.quantity}
                  onChange={(e) =>
                    handleStockChange(i, "quantity", e.target.value)
                  }
                />

                <input className={stockField}
                  type="datetime-local"
                  value={item.collectionDate}
                  onChange={(e) =>
                    handleStockChange(i, "collectionDate", e.target.value)
                  }
                />

                {i > 0 && (
                  <button type="button" className={removeBtn} onClick={() => removeStockItem(i)}>
                    Remove
                  </button>
                )}

                {/* ERRORS */}
                {errors[`stockComponentType${i}`] && (
                  <p className={errCls}>{errors[`stockComponentType${i}`]}</p>
                )}
                {errors[`stockBloodGroup${i}`] && (
                  <p className={errCls}>{errors[`stockBloodGroup${i}`]}</p>
                )}
                {errors[`stockQuantity${i}`] && (
                  <p className={errCls}>{errors[`stockQuantity${i}`]}</p>
                )}
                {errors[`stockCollectionDate${i}`] && (
                  <p className={errCls}>{errors[`stockCollectionDate${i}`]}</p>
                )}
              </div>
            ))}

            <button type="button" onClick={addStockItem} className={addBtn}>
              + Add Stock
            </button>
          </div>

          {/* FACILITIES */}
          <div className="max-h-[300px] overflow-y-auto rounded-[10px] border border-[#ddd] bg-[#fafafa] p-[15px]">
            <h3 className="mb-2.5 text-[#fa0505]">Facilities</h3>

            {formData.facilities.map((item, i) => (
              <div key={i} className="mb-3 rounded-lg border border-[#ddd] bg-white p-3">
                <input className={facilityField}
                  type="text"
                  placeholder="Facility Name"
                  value={item.facilityName}
                  onChange={(e) => handleFacilityChange(i, e.target.value)}
                />

                {i > 0 && (
                  <button type="button" className={removeBtn} onClick={() => removeFacility(i)}>
                    Remove
                  </button>
                )}

                {errors[`facilityName${i}`] && (
                  <p className={errCls}>{errors[`facilityName${i}`]}</p>
                )}
              </div>
            ))}

            <button type="button" onClick={addFacility} className={addBtn}>
              + Add Facility
            </button>
          </div>
        </div>
      </form>

      <button type="submit" onClick={handleSubmit} className="mx-auto mt-5 block w-full max-w-[350px] cursor-pointer rounded-lg border-none bg-[#f30606] p-3.5 text-center text-lg font-bold text-white transition duration-300 hover:bg-[#c90505] max-[600px]:p-3 max-[600px]:text-base">
        {loading ? "Registering..." : "Register"}
      </button>
<p className="mt-[15px] text-center">
        Already registered?{" "}
        <a href="/bloodbank-login" className="font-bold text-[#f15252] hover:underline">Login here</a>
      </p>
      {successMessage && <p className="mt-2.5 text-center font-bold text-[green]">{successMessage}</p>}
      {error && <p className={errCls}>{typeof error === "string" ? error : JSON.stringify(error)}</p>}
    </div>
  );
};

export default BloodBankRegister;
