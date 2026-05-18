import React, { useState } from 'react';
import { Search, Plus, Download, Trash2, Edit, FileText, CreditCard, Package } from 'lucide-react';

export default function CustomerList() {
  const [customers] = useState([
    {
      id: 1,
      name: 'ABC Company',
      alias: 'ABC',
      address: '123 Street, Jaipur',
      station: 'JAIPUR',
      district: 'Jaipur',
      locality: 'Malviya Nagar',
      phone: '9988776655',
      email: 'abc@company.com',
      website: 'www.abc.com',
      gstType: 'Registered',
      gstin: '07AAAAA0000A1Z5',
      openingBalance: 5000,
      creditLimit: 50000,
      creditDays: 30
    },
    {
      id: 2,
      name: 'XYZ Traders',
      alias: 'XYZ',
      address: '456 Road, Jaipur',
      station: 'JAIPUR',
      district: 'Jaipur',
      locality: 'Vaishali Nagar',
      phone: '9876543210',
      email: 'xyz@traders.com',
      website: '',
      gstType: 'Unregistered',
      gstin: '',
      openingBalance: 0,
      creditLimit: 0,
      creditDays: 0
    },
    {
      id: 3,
      name: 'PQR Enterprises',
      alias: 'PQR',
      address: '789 Avenue, Jaipur',
      station: 'JAIPUR',
      district: 'Jaipur',
      locality: 'C-Scheme',
      phone: '9123456789',
      email: 'pqr@enterprise.com',
      website: 'www.pqr.in',
      gstType: 'Registered',
      gstin: '07BBBBB1111B2Z6',
      openingBalance: 15000,
      creditLimit: 100000,
      creditDays: 45
    },
    {
      id: 4,
      name: 'LMN Solutions',
      alias: 'LMN',
      address: 'Plot 12, Industrial Area',
      station: 'JAIPUR',
      district: 'Jaipur',
      locality: 'Mansarovar',
      phone: '9988112233',
      email: 'info@lmn.com',
      website: '',
      gstType: 'Composition',
      gstin: '07CCCCC2222C3Z7',
      openingBalance: 0,
      creditLimit: 25000,
      creditDays: 30
    },
    {
      id: 5,
      name: 'DEF Industries',
      alias: 'DEF',
      address: 'Sector 5, RIICO',
      station: 'JAIPUR',
      district: 'Jaipur',
      locality: 'Sitapura',
      phone: '9876512345',
      email: 'contact@def.com',
      website: 'www.defindustries.com',
      gstType: 'Registered',
      gstin: '07DDDDD3333D4Z8',
      openingBalance: 25000,
      creditLimit: 200000,
      creditDays: 60
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(customers.map(c => c.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter(rowId => rowId !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.alias.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h1 className="text-lg font-semibold text-gray-800">Customer</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2 text-sm">
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
        </div>

        {/* Sidebar with action buttons */}
        <div className="flex">
          {/* Main Content Area */}
          <div className="flex-1">
            {/* Search Bar */}
            <div className="px-4 py-3 bg-gray-50 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search customers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-1/3 pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-gray-100 border-b sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Customer</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Alias</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Address</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Station</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">District</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Locality</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Phone</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Mobile</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Fax</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Email</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Website</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Date of Birth</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Date of Wedding</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Credit Date</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Credit Limit</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Group Profile</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Company</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Contact</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Area</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Price-Discount</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Other-Discount</th>
                    <th className="px-3 py-2 text-left font-medium text-gray-700">Purchase-Fields</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {filteredCustomers.map((customer) => (
                    <tr 
                      key={customer.id} 
                      className="border-b hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-3 py-2 text-gray-800">{customer.name}</td>
                      <td className="px-3 py-2 text-gray-600">{customer.alias}</td>
                      <td className="px-3 py-2 text-gray-600">{customer.address}</td>
                      <td className="px-3 py-2 text-gray-600">{customer.station}</td>
                      <td className="px-3 py-2 text-gray-600">{customer.district}</td>
                      <td className="px-3 py-2 text-gray-600">{customer.locality}</td>
                      <td className="px-3 py-2 text-gray-600">{customer.phone}</td>
                      <td className="px-3 py-2 text-gray-600">-</td>
                      <td className="px-3 py-2 text-gray-600">-</td>
                      <td className="px-3 py-2 text-blue-600">{customer.email}</td>
                      <td className="px-3 py-2 text-blue-600">{customer.website || '-'}</td>
                      <td className="px-3 py-2 text-gray-600">-</td>
                      <td className="px-3 py-2 text-gray-600">-</td>
                      <td className="px-3 py-2 text-gray-600 text-right">{customer.creditDays || 0}</td>
                      <td className="px-3 py-2 text-gray-600 text-right">{customer.creditLimit.toLocaleString()}</td>
                      <td className="px-3 py-2 text-gray-600">-</td>
                      <td className="px-3 py-2 text-gray-600">-</td>
                      <td className="px-3 py-2 text-gray-600">-</td>
                      <td className="px-3 py-2 text-gray-600">-</td>
                      <td className="px-3 py-2 text-gray-600 text-right">0</td>
                      <td className="px-3 py-2 text-gray-600 text-right">0</td>
                      <td className="px-3 py-2 text-gray-600">-</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}