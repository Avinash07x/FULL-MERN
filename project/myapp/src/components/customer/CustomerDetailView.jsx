import React, { useState } from 'react';
import { Search, Download, Plus, ChevronDown, ChevronRight, User, Mail, Phone, MapPin } from 'lucide-react';

export default function CustomerDetailView() {
  const [selectedCustomer, setSelectedCustomer] = useState('C-0001');
  const [activeTab, setActiveTab] = useState('basic');
  const [expandedSections, setExpandedSections] = useState({
    basic: true,
    payment: true,
    accounting: true,
    customer: true,
    aadha: true,
    points: true,
    shipping: true
  });

  const customers = [
    { id: 'C-0001', name: '[01]Ounter customer1', tag: 'C-0001' },
    { id: 'C-0002', name: '[02] Counter customer2', tag: 'C-0002' },
    { id: 'C-0003', name: '[03] Counter customer3', tag: 'C-0003' },
    { id: 'C-0004', name: '[04] Counter customer4', tag: 'C-0004', subtitle: '1 orders' },
    { id: 'C-0005', name: '[0] Arrav', subtitle: '~Abc-efGHi~' },
    { id: 'C-0006', name: '[1] head', subtitle: '1 orders' },
    { id: 'C-0007', name: '[1] head' },
    { id: 'C-0008', name: '[2] head' },
    { id: 'C-0009', name: '[3] head', subtitle: '1 orders' },
    { id: 'C-0010', name: '[3] test', subtitle: '1 orders' }
  ];

  const customerData = {
    basic: {
      Name: 'Gopal',
      Alias: '',
      'Responsible': 'Gopal@gmail.com',
      Email: 'working@gmail.com',
      'Company': '',
      'Current Status': ''
    },
    address: {
      Street: '12345',
      'Address': 'shop-no-shop-no-shop-no-shop-no-akhgar-akhgar-akhgar-akhgar-agama-road-jaipur, Rajasthan, 302020, BHARAT, https://www.enxre.com/m/salesanatrix',
      Street2: 'agama-road-jaipur',
      City: 'shop-no-akhgar',
      'Pincode/Zip/d': 'through check',
      State: 'Andesahar-Excel-Reliable-labonde',
      'RevealThin': '',
      Gstin: ''
    },
    payment: {
      'Payment Mode': '',
      'Credit / Over Due Days': '0 / 0',
      'Series Prefix': '',
      'Credit Limit': '0.00'
    },
    accounting: {
      'Posting A/C': '',
      'A/C Group': 'Sundry Debtors',
      'Price/Disc/Ref': '',
      'Refer By': ''
    },
    customer: {
      'Old Customer': '',
      'Is Defaulter': 'Invalid Date'
    },
    aadha: {
      Number: '',
      Address: ''
    },
    points: {
      'Opening Points': '0/an',
      'Expiry Date': '10/30/2025',
      'Delivery Details': ''
    },
    shipping: {
      Carrier: '',
      Distance: '0.00',
      'Statement Period': '0'
    }
  };

  const additionalInfoData = {
    payment: {
      'Payment Mode': '',
      'Credit / Over Due Days': '0 / 0',
      'Series Prefix': '',
      'Credit Limit': '0.00'
    },
    accounting: {
      'Posting A/C': '',
      'A/C Group': 'Sundry Debtors',
      'Price/Disc/Ref': '',
      'Refer By': ''
    },
    customer: {
      'Old Customer': '',
      'Is Defaulter': 'Invalid Date'
    },
    aadha: {
      Number: '',
      Address: ''
    },
    points: {
      'Opening Points': '0/an',
      'Expiry Date': '10/30/2025'
    },
    shipping: {
      Carrier: '',
      Distance: '0.00',
      'Statement Period': '0'
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r flex flex-col">
        {/* Header */}
        <div className="p-3 border-b">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center text-white text-xs font-bold">
              ijj
            </div>
            <span className="font-semibold">Customer</span>
            <div className="ml-auto flex gap-1">
              <button className="p-1 hover:bg-gray-100 rounded">
                <Download className="w-4 h-4" />
              </button>
              <button className="p-1 hover:bg-gray-100 rounded">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 text-sm outline-none"
            />
          </div>
        </div>

        {/* Customer List */}
        <div className="flex-1 overflow-y-auto">
          {customers.map((customer) => (
            <div
              key={customer.id}
              onClick={() => setSelectedCustomer(customer.id)}
              className={`p-3 border-b cursor-pointer hover:bg-gray-50 ${
                selectedCustomer === customer.id ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-start gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                  customer.id === 'C-0001' ? 'bg-yellow-400' :
                  customer.id === 'C-0002' ? 'bg-orange-400' :
                  customer.id === 'C-0003' ? 'bg-orange-500' :
                  customer.id === 'C-0004' ? 'bg-red-400' :
                  customer.id === 'C-0005' ? 'bg-green-400' :
                  customer.id === 'C-0006' ? 'bg-blue-400' :
                  customer.id === 'C-0007' ? 'bg-purple-400' :
                  customer.id === 'C-0008' ? 'bg-pink-400' :
                  customer.id === 'C-0009' ? 'bg-indigo-400' : 'bg-teal-400'
                }`}>
                  {customer.name[1]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">
                    {customer.name}
                  </div>
                  {customer.subtitle && (
                    <div className="text-xs text-gray-500">{customer.subtitle}</div>
                  )}
                  {customer.tag && (
                    <div className="text-xs text-blue-600 mt-1">{customer.tag}</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-3 border-t flex gap-2">
          <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
            <Plus className="w-4 h-4" />
            New
          </button>
          <button className="p-2 border rounded hover:bg-gray-50">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <div className="bg-white border-b p-3 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
              Edit
            </button>
            <button className="p-1 border rounded hover:bg-gray-50">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="3" width="18" height="18" rx="2" />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1 hover:bg-gray-100 rounded">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            </button>
            <button className="p-1 hover:bg-gray-100 rounded">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
            </button>
            <button className="p-1 hover:bg-gray-100 rounded">
              <Mail className="w-4 h-4" />
            </button>
            <button className="p-1 hover:bg-gray-100 rounded text-red-600">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border-b">
          <div className="flex gap-6 px-6">
            <button 
              onClick={() => setActiveTab('basic')}
              className={`py-3 text-sm font-medium ${
                activeTab === 'basic' 
                  ? 'border-b-2 border-blue-600 text-blue-600' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Basic Information
            </button>
            <button 
              onClick={() => setActiveTab('additional')}
              className={`py-3 text-sm font-medium ${
                activeTab === 'additional' 
                  ? 'border-b-2 border-blue-600 text-blue-600' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Additional Information
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {activeTab === 'basic' ? (
            <>
              {/* Basic Information Section */}
              <div className="bg-white rounded border">
                <button
                  onClick={() => toggleSection('basic')}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50"
                >
                  <span className="font-semibold text-blue-600">HOME</span>
                  {expandedSections.basic ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {expandedSections.basic && (
                  <div className="px-4 pb-4 space-y-2">
                    {Object.entries(customerData.basic).map(([key, value]) => (
                      <div key={key} className="flex py-1">
                        <div className="w-48 text-sm text-gray-600">{key}</div>
                        <div className="flex-1 text-sm text-gray-900">{value || '-'}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Address Section */}
              <div className="bg-white rounded border">
                <button
                  onClick={() => toggleSection('address')}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50"
                >
                  <span className="font-semibold text-blue-600">Address</span>
                  {expandedSections.address ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {expandedSections.address && (
                  <div className="px-4 pb-4 space-y-2">
                    {Object.entries(customerData.address).map(([key, value]) => (
                      <div key={key} className="flex py-1">
                        <div className="w-48 text-sm text-gray-600">{key}</div>
                        <div className="flex-1 text-sm text-gray-900 break-words">{value || '-'}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Additional Information Tab Content */}
              {/* Payment & Credit Section */}
              <div className="bg-white rounded border">
                <button
                  onClick={() => toggleSection('payment')}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50"
                >
                  <span className="font-semibold text-blue-600">Payment & Credit</span>
                  {expandedSections.payment ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {expandedSections.payment && (
                  <div className="px-4 pb-4 space-y-2">
                    {Object.entries(additionalInfoData.payment).map(([key, value]) => (
                      <div key={key} className="flex py-1">
                        <div className="w-48 text-sm text-gray-600">{key}</div>
                        <div className="flex-1 text-sm text-gray-900">{value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Accounting & Refer By Section */}
              <div className="bg-white rounded border">
                <button
                  onClick={() => toggleSection('accounting')}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50"
                >
                  <span className="font-semibold text-blue-600">Accounting & Refer By</span>
                  {expandedSections.accounting ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {expandedSections.accounting && (
                  <div className="px-4 pb-4 space-y-2">
                    {Object.entries(additionalInfoData.accounting).map(([key, value]) => (
                      <div key={key} className="flex py-1">
                        <div className="w-48 text-sm text-gray-600">{key}</div>
                        <div className="flex-1 text-sm text-gray-900">{value || '-'}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Customer Status Section */}
              <div className="bg-white rounded border">
                <button
                  onClick={() => toggleSection('customer')}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50"
                >
                  <span className="font-semibold text-blue-600">Customer Status</span>
                  {expandedSections.customer ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {expandedSections.customer && (
                  <div className="px-4 pb-4 space-y-2">
                    {Object.entries(additionalInfoData.customer).map(([key, value]) => (
                      <div key={key} className="flex py-1">
                        <div className="w-48 text-sm text-gray-600">{key}</div>
                        <div className="flex-1 text-sm text-gray-900">{value || '-'}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* AADHA Details Section */}
              <div className="bg-white rounded border">
                <button
                  onClick={() => toggleSection('aadha')}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50"
                >
                  <span className="font-semibold text-blue-600">AADHA Details</span>
                  {expandedSections.aadha ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {expandedSections.aadha && (
                  <div className="px-4 pb-4 space-y-2">
                    {Object.entries(additionalInfoData.aadha).map(([key, value]) => (
                      <div key={key} className="flex py-1">
                        <div className="w-48 text-sm text-gray-600">{key}</div>
                        <div className="flex-1 text-sm text-gray-900">{value || '-'}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Customer Points Section */}
              <div className="bg-white rounded border">
                <button
                  onClick={() => toggleSection('points')}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50"
                >
                  <span className="font-semibold text-blue-600">Customer Points</span>
                  {expandedSections.points ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {expandedSections.points && (
                  <div className="px-4 pb-4 space-y-2">
                    {Object.entries(additionalInfoData.points).map(([key, value]) => (
                      <div key={key} className="flex py-1">
                        <div className="w-48 text-sm text-gray-600">{key}</div>
                        <div className="flex-1 text-sm text-gray-900">{value || '-'}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Shipping Details Section */}
              <div className="bg-white rounded border">
                <button
                  onClick={() => toggleSection('shipping')}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50"
                >
                  <span className="font-semibold text-blue-600">Shipping Details</span>
                  {expandedSections.shipping ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {expandedSections.shipping && (
                  <div className="px-4 pb-4 space-y-2">
                    {Object.entries(additionalInfoData.shipping).map(([key, value]) => (
                      <div key={key} className="flex py-1">
                        <div className="w-48 text-sm text-gray-600">{key}</div>
                        <div className="flex-1 text-sm text-gray-900">{value}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}