import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getStocks,
  addStock,
  updateStock,
  deleteStock,
} from "../../api-redux/bloodbankRedux/stockFacilitySlice";

const stockInput =
  "min-w-[180px] flex-1 rounded-lg border border-[#bbb] p-3 text-[15px] max-md:flex-[1_1_45%] max-[480px]:w-full max-[480px]:min-w-full";
const actionBtn =
  "cursor-pointer rounded-md border-none px-4 py-2.5 font-semibold text-white transition duration-300 max-md:flex-[1_1_45%] max-md:text-center max-[480px]:w-full max-[480px]:p-3 max-[480px]:text-[15px]";

const BloodStockComponent = ({ bloodbankId }) => {
  const dispatch = useDispatch();
  const { stocks, loading, message } = useSelector(
    (state) => state.stockFacility
  );

  const [componentType, setComponentType] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [quantity, setQuantity] = useState("");
  const [collectionDate, setCollectionDate] = useState("");

  useEffect(() => {
    dispatch(getStocks());
  }, [dispatch, message]);

  const handleAdd = () => {
    if (!componentType || !bloodGroup || !quantity || !collectionDate) return;

    const payload = {
      componentType,
      bloodGroup,
      quantity: Number(quantity),
      collectionDate: collectionDate + ":00",
      bloodBank: { id: bloodbankId },
    };

    dispatch(addStock(payload));

    setComponentType("");
    setBloodGroup("");
    setQuantity("");
    setCollectionDate("");
  };

  const handleUpdate = (id) => {
    const newQty = prompt("Enter new quantity:");
    const numQty = Number(newQty);
    if (newQty && !isNaN(numQty) && numQty >= 0) {
      dispatch(updateStock({ id, quantity: numQty }));
    }
  };

  const formatDate = (arr) => {
    if (!arr) return "N/A";
    const [year, month, day, hour, minute] = arr;
    return new Date(year, month - 1, day, hour, minute).toLocaleString();
  };

  return (
    <div className="mx-auto max-w-[1200px] p-5 max-[480px]:p-[15px]">
      {/* <h2 className="stock-title">Blood Stock Management</h2> */}

      {/* Add New Stock Section */}
      <div className="mb-[25px] rounded-xl border-l-[6px] border-l-[#fa0202] bg-white p-5 shadow-[0_3px_12px_rgba(0,0,0,0.1)] max-md:p-[18px] max-[480px]:p-[15px]">
        <h3 className="mb-3 text-xl text-[#fa0202]">Add New Stock</h3>

        <div className="flex flex-wrap gap-3 max-[480px]:flex-col">
          <select
            value={componentType}
            onChange={(e) => setComponentType(e.target.value)}
            className={stockInput}
          >
            <option value="">Select Component</option>
            <option value="Whole Blood">Whole Blood</option>
            <option value="Plasma">Plasma</option>
            <option value="Platelets">Platelets</option>
          </select>

          <select
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
            className={stockInput}
          >
            <option value="">Select Blood Group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>

          <input
            type="number"
            placeholder="Quantity"
            className={stockInput}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />

          <input
            type="datetime-local"
            className={stockInput}
            value={collectionDate}
            onChange={(e) => setCollectionDate(e.target.value)}
          />

          <button className="cursor-pointer rounded-lg border-none bg-[#fa0202] px-[18px] py-3 font-bold text-white transition duration-300 hover:bg-[#c60000]" onClick={handleAdd}>
            + Add Stock
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && <p className="mt-2.5 text-[#555]">Loading stocks...</p>}

      {/* List of Stocks */}
      <div className="flex flex-col gap-[18px]">
        {stocks.map((s) => (
          <div key={s.id} className="rounded-[10px] border-l-[6px] border-l-[#2196f3] bg-white p-4 shadow-[0_3px_12px_rgba(0,0,0,0.1)] transition duration-200 hover:scale-[1.01] max-[480px]:p-3.5">
            <div className="mb-1.5 break-words text-[15px]"><strong>ID:</strong> {s.id}</div>
            <div className="mb-1.5 break-words text-[15px]"><strong>Component:</strong> {s.componentType}</div>
            <div className="mb-1.5 break-words text-[15px]"><strong>Blood Group:</strong> {s.bloodGroup}</div>
            <div className="mb-1.5 break-words text-[15px]"><strong>Quantity:</strong> {s.quantity}</div>
            <div className="mb-1.5 break-words text-[15px]"><strong>Collection Date:</strong> {formatDate(s.collectionDate)}</div>
            <div className="mb-1.5 break-words text-[15px]"><strong>Expiry Date:</strong> {formatDate(s.expiryDate)}</div>
            <div className="mb-1.5 break-words text-[15px]"><strong>Status:</strong> {s.status}</div>

            <div className="mt-3 flex flex-wrap gap-3 max-[480px]:flex-col">
              <button className={`${actionBtn} bg-[#ff9800] hover:bg-[#e68900]`} onClick={() => handleUpdate(s.id)}>
                Edit
              </button>
              <button
                className={`${actionBtn} bg-[#fa0202] hover:bg-[#c60000]`}
                onClick={() => dispatch(deleteStock(s.id))}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {message && <p className="mt-2.5 font-bold text-[green]">{message}</p>}
    </div>
  );
};

export default BloodStockComponent;
