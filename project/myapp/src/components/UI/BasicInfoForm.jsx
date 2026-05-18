// import React from "react";
// import Input from "../UI/Input";


// const BasicInfoForm = ({ form, setForm }) => {

//   const update = (field, value) => {
//     setForm({ ...form, [field]: value });
//   };

//   return (
//     <div className="grid grid-cols-3 gap-4 p-4">

//       <Input
//         label="Name*"
//         value={form.name}
//         onChange={e => update("name", e.target.value)}
//       />

//       <Input
//         label="Alias"
//         value={form.alias}
//         onChange={e => update("alias", e.target.value)}
//       />

//       <Input
//         label="Phone & Mobile"
//         value={form.phone}
//         onChange={e => update("phone", e.target.value)}
//       />

//       <Input
//         label="Email"
//         value={form.email}
//         onChange={e => update("email", e.target.value)}
//       />

//       <Input
//         label="Email (CC)"
//         value={form.emailCC}
//         onChange={e => update("emailCC", e.target.value)}
//       />

//       <Input
//         label="Contact Person"
//         value={form.contactPerson}
//         onChange={e => update("contactPerson", e.target.value)}
//       />

//     </div>
//   );
// };

// export default BasicInfoForm;

