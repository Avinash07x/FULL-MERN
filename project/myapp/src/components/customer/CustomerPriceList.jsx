import { useState } from "react";
import { Plus, Save, X } from "lucide-react";

export default function CustomerPriceList() {
  const [rows, setRows] = useState([
    { product: "", batch: "", color: "", mrp: "", rate: "", fromDate: "", toDate: "", rateUnit: "" }
  ]);

  const addRow = () => {
    setRows([
      ...rows,
      { product: "", batch: "", color: "", mrp: "", rate: "", fromDate: "", toDate: "", rateUnit: "" }
    ]);
  };

  const updateRow = (index, field, value) => {
    const newRows = [...rows];
    newRows[index][field] = value;
    setRows(newRows);
  };

  const deleteRow = (index) => {
    setRows(rows.filter((_, i) => i !== index));
  };

  return (
    <div className="flex bg-[#f5f8ff] min-h-screen">
      
      {/* Left Sidebar */}
      <div className="w-16 bg-white border-r flex flex-col items-center py-4 gap-6">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="w-8 h-8 bg-gray-200 rounded-full" />
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        
        {/* Tabs */}
        <div className="flex gap-4 border-b pb-2">
          <button className="text-gray-600">Basic Information</button>
          <button className="text-gray-600">Additional Information</button>
          <button className="border-b-2 border-blue-500 pb-1 font-semibold text-blue-600">
            Price List
          </button>
        </div>

        {/* Top Filters */}
        <div className="mt-6 grid grid-cols-3 gap-4 bg-white p-4 rounded-lg shadow">
          <div>
            <label className="text-sm text-gray-500">Copy From</label>
            <select className="w-full p-2 border rounded">
              <option>Customer</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-500">Select Customer</label>
            <select className="w-full p-2 border rounded">
              <option>Select Customer</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="mt-6 bg-white p-4 rounded-lg shadow">
          <table className="w-full text-sm">
            <thead className="text-left text-gray-600">
              <tr>
                <th>Product</th>
                <th>Batch</th>
                <th>Color</th>
                <th>MRP</th>
                <th>Rate</th>
                <th>From Date</th>
                <th>To Date</th>
                <th>Rate Unit</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index} className="border-t">
                  {Object.keys(row).map((field) => (
                    <td key={field} className="p-2">
                      <input
                        type={field.includes("Date") ? "date" : "text"}
                        value={row[field]}
                        onChange={(e) => updateRow(index, field, e.target.value)}
                        className="border p-2 rounded w-full"
                      />
                    </td>
                  ))}
                  <td className="p-2">
                    <button onClick={() => deleteRow(index)} className="text-red-500">
                      <X size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Add Row Button */}
          <button
            onClick={addRow}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded flex items-center gap-2"
          >
            <Plus size={18} /> Add Row
          </button>
        </div>

        {/* Save / Cancel Buttons */}
        <div className="flex justify-end mt-6 gap-3">
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded flex items-center gap-2">
            <X size={18} /> Cancel
          </button>

          <button className="px-4 py-2 bg-blue-600 text-white rounded flex items-center gap-2">
            <Save size={18} /> Save
          </button>
        </div>
      </div>
    </div>
  );
}
