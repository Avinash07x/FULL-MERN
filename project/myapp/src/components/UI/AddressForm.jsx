// import React from "react";
// import Input from "../UI/Input";

// const AddressForm = ({ form, setForm }) => {

//   const update = (field, value) => {
//     setForm({ ...form, [field]: value });
//   };

//   const copyFromBilling = () => {
//     setForm({
//       ...form,
//       shippingAddress: { ...form.billingAddress }
//     });
//   };

//   return (
//     <div className="grid grid-cols-2 gap-6 p-4">

//       {/* Billing */}
//       <div className="border rounded p-4">
//         <h2 className="font-semibold mb-3">Billing Address</h2>

//         <Input label="Name" value={form.billingAddress.name}
//                onChange={e => update("billingAddress", {...form.billingAddress, name: e.target.value})}
//         />

//         <Input label="Address" value={form.billingAddress.address}
//                onChange={e => update("billingAddress", {...form.billingAddress, address: e.target.value})}
//         />

//         <Input label="Station" value={form.billingAddress.station}
//                onChange={e => update("billingAddress", {...form.billingAddress, station: e.target.value})}
//         />

//         <Input label="District" value={form.billingAddress.district}
//                onChange={e => update("billingAddress", {...form.billingAddress, district: e.target.value})}
//         />

//         <Input label="Pincode" value={form.billingAddress.pincode}
//                onChange={e => update("billingAddress", {...form.billingAddress, pincode: e.target.value})}
//         />
//       </div>

//       {/* Shipping */}
//       <div className="border rounded p-4">
//         <div className="flex justify-between mb-2">
//           <h2 className="font-semibold">Shipping Address</h2>
//           <button onClick={copyFromBilling}
//                   className="px-3 py-1 bg-blue-500 text-white rounded text-sm">
//             From Billing Address
//           </button>
//         </div>

//         <Input label="Name" value={form.shippingAddress.name}
//                onChange={e => update("shippingAddress", {...form.shippingAddress, name: e.target.value})}
//         />

//         <Input label="Address" value={form.shippingAddress.address}
//                onChange={e => update("shippingAddress", {...form.shippingAddress, address: e.target.value})}
//         />

//         <Input label="Station" value={form.shippingAddress.station}
//                onChange={e => update("shippingAddress", {...form.shippingAddress, station: e.target.value})}
//         />
//       </div>

//     </div>
//   );
// };

// export default AddressForm;


