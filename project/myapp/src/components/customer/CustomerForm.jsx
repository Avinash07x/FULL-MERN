// import React, { useState } from "react";

// import BasicInfoForm from "./BasicInfoForm";
// import AdditionalInfoForm from "./AdditionalInfoForm";
// import PriceListForm from "./PriceListForm";
// import AddressForm from "./AddressForm";

// const CustomerForm = () => {
//   const [tab, setTab] = useState("basic");

//   const [form, setForm] = useState({
//     name: "",
//     alias: "",
//     phone: "",
//     email: "",
//     emailCC: "",
//     contactPerson: "",
//     billingAddress: {},
//     shippingAddress: {},
//     paymentMode: "",
//     creditDays: "",
//     creditLimit: "",
//   });

//   const [priceList, setPriceList] = useState([]);

//   return (
//     <div className="p-4">

//       {/* Tabs */}
//       <div className="flex gap-4 border-b mb-4">
//         <button onClick={() => setTab("basic")}
//           className={tab === "basic" ? "font-bold" : ""}>Basic Information</button>

//         <button onClick={() => setTab("additional")}
//           className={tab === "additional" ? "font-bold" : ""}>Additional Information</button>

//         <button onClick={() => setTab("price")}
//           className={tab === "price" ? "font-bold" : ""}>Price List</button>
//       </div>

//       {tab === "basic" && <><BasicInfoForm form={form} setForm={setForm} /><AddressForm form={form} setForm={setForm} /></>}
//       {tab === "additional" && <AdditionalInfoForm form={form} setForm={setForm} />}
//       {tab === "price" && <PriceListForm priceList={priceList} setPriceList={setPriceList} />}

//     </div>
//   );
// };

// export default CustomerForm;


import React, { useState } from 'react';
import { Search, HelpCircle, Printer, Mail } from 'lucide-react';

export default function CustomerForm() {
  const [activeTab, setActiveTab] = useState('additional');
  const [formData, setFormData] = useState({
    paymentMode: '',
    creditDays: '0',
    overDueDays: '0',
    seriesPrefix: '',
    creditLimit: '0.00',
    oldCustomer: '',
    isDefaulter: false,
    carrier: '',
    distance: '0.00',
    statementPeriod: '',
    postingAC: '',
    acGroup: 'Sundry Debtors',
    priceDiscRef: '',
    referBy: '',
    opPoints: '0',
    expDate: '',
    dob: '',
    aadharNumber: '',
    aadharAddress: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold">
            ijj
          </div>
          <h1 className="text-lg font-semibold text-gray-800">Customer</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded">
            <HelpCircle className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded">
            <Printer className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded">
            <Mail className="w-5 h-5 text-gray-600" />
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Save
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">
            Cancel
          </button>
          <button className="p-2 hover:bg-gray-100 rounded">
            <Search className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div className="flex">
        <div className="w-12 bg-white border-r flex flex-col items-center py-4 gap-4">
          {[Search, '📊', '🏪', '⚙️', '💳', '📝', '🔔', '📞', '⚡', '🔧', '🎨'].map((Icon, i) => (
            <div key={i} className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded cursor-pointer">
              {typeof Icon === 'string' ? Icon : <Icon className="w-5 h-5" />}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Tabs */}
          <div className="flex gap-6 border-b mb-6">
            <button
              onClick={() => setActiveTab('basic')}
              className={`pb-2 px-1 ${activeTab === 'basic' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
            >
              Basic Information
            </button>
            <button
              onClick={() => setActiveTab('additional')}
              className={`pb-2 px-1 ${activeTab === 'additional' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
            >
              Additional Information
            </button>
            <button
              onClick={() => setActiveTab('price')}
              className={`pb-2 px-1 ${activeTab === 'price' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
            >
              Price List
            </button>
          </div>

          {/* Form Content */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Payment & Credit Section */}
              <div>
                <h3 className="text-blue-600 text-sm font-semibold mb-4">Payment & Credit</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Payment Mode</label>
                    <select
                      value={formData.paymentMode}
                      onChange={(e) => handleInputChange('paymentMode', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="">Select</option>
                      <option value="cash">Cash</option>
                      <option value="credit">Credit</option>
                    </select>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="block text-sm text-gray-700 mb-1">Credit / Over Due Days</label>
                      <input
                        type="number"
                        value={formData.creditDays}
                        onChange={(e) => handleInputChange('creditDays', e.target.value)}
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm text-gray-700 mb-1">&nbsp;</label>
                      <input
                        type="number"
                        value={formData.overDueDays}
                        onChange={(e) => handleInputChange('overDueDays', e.target.value)}
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Series Prefix</label>
                    <input
                      type="text"
                      placeholder="Enter Series Prefix"
                      value={formData.seriesPrefix}
                      onChange={(e) => handleInputChange('seriesPrefix', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Credit Limit</label>
                    <input
                      type="text"
                      value={formData.creditLimit}
                      onChange={(e) => handleInputChange('creditLimit', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Customer Status Section */}
              <div>
                <h3 className="text-blue-600 text-sm font-semibold mb-4">Customer Status</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Old Customer</label>
                    <select
                      value={formData.oldCustomer}
                      onChange={(e) => handleInputChange('oldCustomer', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="">Select Old Customer</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="defaulter"
                      checked={formData.isDefaulter}
                      onChange={(e) => handleInputChange('isDefaulter', e.target.checked)}
                      className="w-4 h-4"
                    />
                    <label htmlFor="defaulter" className="text-sm text-gray-700">Is Defaulter</label>
                    <input
                      type="text"
                      placeholder="dd/mm/yyyy"
                      className="ml-auto flex-1 border border-gray-300 rounded px-3 py-2 text-sm bg-gray-100"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Details Section */}
              <div>
                <h3 className="text-blue-600 text-sm font-semibold mb-4">Shipping Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Carrier</label>
                    <select
                      value={formData.carrier}
                      onChange={(e) => handleInputChange('carrier', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="">Select Carrier</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Distance</label>
                    <input
                      type="text"
                      value={formData.distance}
                      onChange={(e) => handleInputChange('distance', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Statement Period</label>
                    <select
                      value={formData.statementPeriod}
                      onChange={(e) => handleInputChange('statementPeriod', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="">Select</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Accounting & Refer By Section */}
              <div>
                <h3 className="text-blue-600 text-sm font-semibold mb-4">Accounting & Refer By</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Posting A/C</label>
                    <select
                      value={formData.postingAC}
                      onChange={(e) => handleInputChange('postingAC', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="">Select Posting A/C</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-1">A/C Group</label>
                    <select
                      value={formData.acGroup}
                      onChange={(e) => handleInputChange('acGroup', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="Sundry Debtors">Sundry Debtors</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Price/Disc/Ref</label>
                    <select
                      value={formData.priceDiscRef}
                      onChange={(e) => handleInputChange('priceDiscRef', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="">Select Price/Disc/Ref</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Refer By</label>
                    <select
                      value={formData.referBy}
                      onChange={(e) => handleInputChange('referBy', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                      <option value="">Select Refer By</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Customer Points Section */}
              <div>
                <h3 className="text-blue-600 text-sm font-semibold mb-4">Customer Points</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Op. Points / Exp Date</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={formData.opPoints}
                        onChange={(e) => handleInputChange('opPoints', e.target.value)}
                        className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="dd/mm/yyyy"
                        value={formData.expDate}
                        onChange={(e) => handleInputChange('expDate', e.target.value)}
                        className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-1">DOB / DOW</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="dd/mm/yyyy"
                        value={formData.dob}
                        onChange={(e) => handleInputChange('dob', e.target.value)}
                        className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="dd/mm/yyyy"
                        className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* AADHA Details Section */}
              <div>
                <h3 className="text-blue-600 text-sm font-semibold mb-4">AADHA Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Number</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter Number"
                        value={formData.aadharNumber}
                        onChange={(e) => handleInputChange('aadharNumber', e.target.value)}
                        className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
                      />
                      <button className="px-4 py-2 bg-yellow-400 text-gray-900 rounded font-medium hover:bg-yellow-500">
                        Verify
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Address</label>
                    <input
                      type="text"
                      placeholder="Enter Address"
                      value={formData.aadharAddress}
                      onChange={(e) => handleInputChange('aadharAddress', e.target.value)}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-gray-100"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t px-4 py-2 flex justify-between text-xs text-gray-600">
        <span>Softvault (India) Pvt. Ltd. ALL © 2018</span>
        <span>Design by <span className="font-semibold">ANSH</span></span>
      </div>
    </div>
  );
}
