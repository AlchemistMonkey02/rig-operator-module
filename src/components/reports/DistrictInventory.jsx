import { useState } from 'react';
import { Search, Download, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

const DistrictInventory = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const inventory = [
        { id: 'RIG-001', owner: 'Sharma Drilling', type: 'DTH', district: 'Jaipur', status: 'Active', validity: '2028-01-19' },
        { id: 'RIG-002', owner: 'Apex Water Sol.', type: 'Rotary', district: 'Sikar', status: 'Active', validity: '2027-05-12' },
        { id: 'RIG-003', owner: 'Jai Hind Borewells', type: 'DTH', district: 'Alwar', status: 'Suspended', validity: '2026-11-30' },
        { id: 'RIG-004', owner: 'Global Earth Movers', type: 'Combined', district: 'Jaipur', status: 'Active', validity: '2025-08-22' },
        { id: 'RIG-005', owner: 'Marwar Rigs', type: 'DTH', district: 'Jodhpur', status: 'Active', validity: '2028-02-10' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Rig Inventory Report</h1>
                    <p className="text-slate-600">Detailed list of registered drilling rigs across districts</p>
                </div>
                <div className="flex space-x-2">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search Owner or Rig ID..."
                            className="pl-9 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:outline-none w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    </div>
                    <button className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50">
                        <Filter className="w-4 h-4 mr-2" /> Filter
                    </button>
                    <button className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                        <Download className="w-4 h-4 mr-2" /> Export
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Rig ID</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Owner / Firm</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">District</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Validity</th>
                            <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {inventory.map((item, idx) => (
                            <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-medium text-primary-700">{item.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 font-medium">{item.owner}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{item.type}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{item.district}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${item.status === 'Active' ? 'bg-green-100 text-green-800' :
                                            item.status === 'Suspended' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-800'
                                        }`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{item.validity}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button className="text-primary-600 hover:text-primary-900">View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-between items-center">
                    <span className="text-sm text-slate-500">Showing 1 to 5 of 145 entries</span>
                    <div className="flex space-x-2">
                        <button className="p-2 border border-slate-300 rounded-md bg-white hover:bg-slate-50 disabled:opacity-50"><ChevronLeft className="w-4 h-4" /></button>
                        <button className="p-2 border border-slate-300 rounded-md bg-white hover:bg-slate-50"><ChevronRight className="w-4 h-4" /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DistrictInventory;
