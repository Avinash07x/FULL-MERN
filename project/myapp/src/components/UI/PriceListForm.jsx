// import React from "react";
// import Input from "../UI/Input";

// const PriceListForm = ({ priceList, setPriceList }) => {

//   const addNew = () => {
//     setPriceList([
//       ...priceList,
//       { product: "", batch: "", color: "", mrp: "", rate: "" }
//     ]);
//   };

//   return (
//     <div className="p-4">

//       <button onClick={addNew}
//               className="px-3 py-2 bg-green-600 text-white rounded mb-3">
//         + Add
//       </button>

//       {priceList.map((row, i) => (
//         <div key={i} className="grid grid-cols-5 gap-4 mb-3 border p-3 rounded">

//           <Input label="Product" value={row.product}
//                  onChange={e => {
//                    const copy = [...priceList];
//                    copy[i].product = e.target.value;
//                    setPriceList(copy);
//                  }}
//           />

//           <Input label="Batch" value={row.batch}
//                  onChange={e => {
//                    const copy = [...priceList];
//                    copy[i].batch = e.target.value;
//                    setPriceList(copy);
//                  }}
//           />

//           <Input label="Color" value={row.color}
//                  onChange={e => {
//                    const copy = [...priceList];
//                    copy[i].color = e.target.value;
//                    setPriceList(copy);
//                  }}
//           />

//           <Input label="MRP" value={row.mrp}
//                  onChange={e => {
//                    const copy = [...priceList];
//                    copy[i].mrp = e.target.value;
//                    setPriceList(copy);
//                  }}
//           />

//           <Input label="Rate" value={row.rate}
//                  onChange={e => {
//                    const copy = [...priceList];
//                    copy[i].rate = e.target.value;
//                    setPriceList(copy);
//                  }}
//           />

//         </div>
//       ))}

//     </div>
//   );
// };

// export default PriceListForm;
