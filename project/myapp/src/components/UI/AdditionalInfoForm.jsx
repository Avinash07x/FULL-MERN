// import React from "react";
// import Input from "../UI/Input";

// const AdditionalInfoForm = ({ form, setForm }) => {

//   const update = (field, value) => setForm({ ...form, [field]: value });

//   return (
//     <div className="grid grid-cols-3 gap-6 p-4">

//       <Input label="Payment Mode" value={form.paymentMode}
//              onChange={e => update("paymentMode", e.target.value)}
//       />

//       <Input label="Credit Days" value={form.creditDays}
//              onChange={e => update("creditDays", e.target.value)}
//       />

//       <Input label="Credit Limit" value={form.creditLimit}
//              onChange={e => update("creditLimit", e.target.value)}
//       />

//       <Input label="Posting A/C" value={form.postingAC}
//              onChange={e => update("postingAC", e.target.value)}
//       />

//       <Input label="Account Group" value={form.accountGroup}
//              onChange={e => update("accountGroup", e.target.value)}
//       />

//       <Input label="Refer By" value={form.referBy}
//              onChange={e => update("referBy", e.target.value)}
//       />

//     </div>
//   );
// };

// export default AdditionalInfoForm;
