import React, { useState } from 'react';
import { Plus, Copy } from 'lucide-react';

export default function CustomerForm1() {
  const [activeTab, setActiveTab] = useState('basic');
  const [applyPromotion, setApplyPromotion] = useState(false);
  const [applyDiscount, setApplyDiscount] = useState(false);
  const [copyFromBilling, setCopyFromBilling] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    alias: '',
    phone: '',
    email: '',
    emailCC: '',
    contactPerson: '',
    billingAddress: {
      name: '',
      address: '',
      station: 'JAIPUR',
      district: 'Jaipur',
      locality: '',
      state: 'Rajasthan',
      pincode: '',
      fax: '',
      web: ''
    },
    shippingAddress: {
      name: '',
      address: '',
      station: '',
      district: '',
      locality: '',
      statePincode: '',
      phone: '',
      mobile: '',
      email: '',
      longLat: '',
      remarks: ''
    }
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddressChange = (type, field, value) => {
    setFormData(prev => ({
      ...prev,
      [type]: { ...prev[type], [field]: value }
    }));
  };

  const handleCopyFromBilling = () => {
    if (copyFromBilling) {
      setFormData(prev => ({
        ...prev,
        shippingAddress: {
          name: prev.billingAddress.name,
          address: prev.billingAddress.address,
          station: prev.billingAddress.station,
          district: prev.billingAddress.district,
          locality: prev.billingAddress.locality,
          statePincode: `${prev.billingAddress.state}, ${prev.billingAddress.pincode}`,
          phone: prev.phone || '',
          mobile: prev.phone || '',
          email: prev.email || '',
          longLat: '',
          remarks: ''
        }
      }));
    }
  };

  React.useEffect(() => {
    handleCopyFromBilling();
  }, [copyFromBilling]);

  const tabs = [
    { id: 'basic', label: 'Basic Information' },
    { id: 'additional', label: 'Additional Information' },
    { id: 'price', label: 'Price List' }
  ];

  const addressTabs = [
    'Address', 'GST Details', 'License Detail', 'Location', 'Bank Detail', 
    'Attribute', 'Contact Info', 'Opening Balance', 'Discount Information'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h1 className="text-lg font-semibold text-gray-800">Customer</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2">
            <span>💾</span>
            Save
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
            Cancel
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b px-6">
        <div className="flex gap-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-1 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600 font-medium'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="p-6 max-w-7xl mx-auto">
        {activeTab === 'basic' && (
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
            {/* Basic Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name*
                </label>
                <input
                  type="text"
                  placeholder="Enter Name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alias
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Enter Alias"
                    value={formData.alias}
                    onChange={(e) => handleInputChange('alias', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="absolute right-2 top-2 px-3 py-1 bg-yellow-400 text-xs text-black rounded font-medium">
                    Auto Generate
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone & Mobile
                </label>
                <input
                  type="text"
                  placeholder="Enter Phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter Email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email[CC]
                </label>
                <input
                  type="email"
                  placeholder="Enter Email[CC]"
                  value={formData.emailCC}
                  onChange={(e) => handleInputChange('emailCC', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Person
                </label>
                <input
                  type="text"
                  placeholder="Enter Contact Person"
                  value={formData.contactPerson}
                  onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Toggle Switches */}
            <div className="flex gap-8">
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={applyPromotion}
                    onChange={(e) => setApplyPromotion(e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`w-11 h-6 rounded-full transition-colors ${applyPromotion ? 'bg-blue-600' : 'bg-gray-300'}`}>
                    <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${applyPromotion ? 'translate-x-6' : 'translate-x-0.5'} mt-0.5`}></div>
                  </div>
                </div>
                <span className="text-sm text-gray-700">Apply Promotion</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={applyDiscount}
                    onChange={(e) => setApplyDiscount(e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`w-11 h-6 rounded-full transition-colors ${applyDiscount ? 'bg-blue-600' : 'bg-gray-300'}`}>
                    <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${applyDiscount ? 'translate-x-6' : 'translate-x-0.5'} mt-0.5`}></div>
                  </div>
                </div>
                <span className="text-sm text-gray-700">Apply Discount</span>
              </label>
            </div>

            {/* Address Tabs */}
            <div className="border-t pt-6">
              <div className="flex gap-4 mb-6 overflow-x-auto pb-2">
                {addressTabs.map((tab, idx) => (
                  <button
                    key={idx}
                    className={`px-4 py-2 text-sm whitespace-nowrap rounded transition-colors ${
                      idx === 0
                        ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Address Forms */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Billing Address */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-4">Billing Address</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Name</label>
                      <input
                        type="text"
                        placeholder="Enter Name"
                        value={formData.billingAddress.name}
                        onChange={(e) => handleAddressChange('billingAddress', 'name', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Address</label>
                      <input
                        type="text"
                        placeholder="Enter Address"
                        value={formData.billingAddress.address}
                        onChange={(e) => handleAddressChange('billingAddress', 'address', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Station</label>
                      <select
                        value={formData.billingAddress.station}
                        onChange={(e) => handleAddressChange('billingAddress', 'station', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option>JAIPUR</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">District</label>
                      <input
                        type="text"
                        value={formData.billingAddress.district}
                        onChange={(e) => handleAddressChange('billingAddress', 'district', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded text-sm"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Locality</label>
                      <select
                        value={formData.billingAddress.locality}
                        onChange={(e) => handleAddressChange('billingAddress', 'locality', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select Locality</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">State</label>
                      <input
                        type="text"
                        value={formData.billingAddress.state}
                        onChange={(e) => handleAddressChange('billingAddress', 'state', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded text-sm"
                        readOnly
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Pincode</label>
                        <input
                          type="text"
                          placeholder="Enter Pincode"
                          value={formData.billingAddress.pincode}
                          onChange={(e) => handleAddressChange('billingAddress', 'pincode', e.target.value)}
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Fax</label>
                        <input
                          type="text"
                          placeholder="Enter Fax"
                          value={formData.billingAddress.fax}
                          onChange={(e) => handleAddressChange('billingAddress', 'fax', e.target.value)}
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Web</label>
                      <input
                        type="text"
                        placeholder="Enter Web"
                        value={formData.billingAddress.web}
                        onChange={(e) => handleAddressChange('billingAddress', 'web', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Shipping Address */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-gray-700">Shipping Address</h3>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600">
                        <input
                          type="checkbox"
                          checked={copyFromBilling}
                          onChange={(e) => setCopyFromBilling(e.target.checked)}
                          className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                        />
                        From Billing Address
                      </label>
                      <button className="p-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-1">
                        <Plus className="w-4 h-4" />
                        Add
                      </button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Name*</label>
                      <input
                        type="text"
                        placeholder="Enter Name"
                        value={formData.shippingAddress.name}
                        onChange={(e) => handleAddressChange('shippingAddress', 'name', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Address</label>
                      <input
                        type="text"
                        placeholder="Enter Address"
                        value={formData.shippingAddress.address}
                        onChange={(e) => handleAddressChange('shippingAddress', 'address', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Station</label>
                      <select
                        value={formData.shippingAddress.station}
                        onChange={(e) => handleAddressChange('shippingAddress', 'station', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select Station</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Locality</label>
                      <select
                        value={formData.shippingAddress.locality}
                        onChange={(e) => handleAddressChange('shippingAddress', 'locality', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select Locality</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">State & Pincode</label>
                      <input
                        type="text"
                        placeholder="Enter Remarks"
                        value={formData.shippingAddress.statePincode}
                        onChange={(e) => handleAddressChange('shippingAddress', 'statePincode', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Phone & Mobile</label>
                        <input
                          type="text"
                          placeholder="Enter Phone"
                          value={formData.shippingAddress.phone}
                          onChange={(e) => handleAddressChange('shippingAddress', 'phone', e.target.value)}
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">&nbsp;</label>
                        <input
                          type="text"
                          placeholder="Enter Mobile"
                          value={formData.shippingAddress.mobile}
                          onChange={(e) => handleAddressChange('shippingAddress', 'mobile', e.target.value)}
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">E-Mail</label>
                      <input
                        type="email"
                        placeholder="Enter E-Mail"
                        value={formData.shippingAddress.email}
                        onChange={(e) => handleAddressChange('shippingAddress', 'email', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Long/Lat</label>
                      <input
                        type="text"
                        value={formData.shippingAddress.longLat}
                        onChange={(e) => handleAddressChange('shippingAddress', 'longLat', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Remarks</label>
                      <input
                        type="text"
                        placeholder="Enter Remarks"
                        value={formData.shippingAddress.remarks}
                        onChange={(e) => handleAddressChange('shippingAddress', 'remarks', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white border-t px-6 py-3 text-xs text-gray-500 flex justify-between items-center">
        <span>Softusvil Indai Pvt. Ltd. ALL © 2018</span>
        <span>Design By: <span className="font-semibold">Sofus</span></span>
      </div>
    </div>
  );
}