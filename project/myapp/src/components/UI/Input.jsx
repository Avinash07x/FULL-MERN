import React from "react";

const Input = ({ label, ...props }) => (
  <div className="mb-3">
    {label && <label className="block text-sm font-medium mb-1">{label}</label>}
    <input
      {...props}
      className="w-full border rounded px-3 py-2 text-sm"
    />
  </div>
);

export default Input;
