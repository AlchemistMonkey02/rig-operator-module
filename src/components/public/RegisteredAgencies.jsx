import React from 'react';
import { Search, MapPin, Phone, ShieldCheck } from 'lucide-react';

const RegisteredAgencies = () => {
    // Mock Data
    const agencies = [
        { id: 1, name: 'Ganga Borewells Pvt Ltd', district: 'Jaipur', rigs: 3, type: 'DTH/Rotary', status: 'Active' },
        { id: 2, name: 'Marwar Drilling Services', district: 'Jodhpur', rigs: 5, type: 'DTH', status: 'Active' },
        { id: 3, name: 'Rajasthan Water Sol.', district: 'Alwar', rigs: 2, type: 'Rotary', status: 'Active' },
        { id: 4, name: 'Balaji Earth Movers', district: 'Sikar', rigs: 4, type: 'DTH', status: 'Active' },
        { id: 5, name: 'Mewar Rig Operators', district: 'Udaipur', rigs: 1, type: 'DTH', status: 'Suspended' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="mb-8">
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Registered Drilling Agencies</h2>
                <div className="w-24 h-1.5 bg-primary-500 mt-2 mb-4"></div>
                <p className="text-slate-600 max-w-2xl">
                    Below is the official list of drilling agencies registered with the Ground Water Department.
                    Citizens are advised to engage only verified agencies for drilling works.
                </p>
            </div>

            {/* Search Filter */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <input
                        type="text"
                        placeholder="SEARCH AGENCY NAME OR DISTRICT..."
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm font-bold uppercase transition-shadow shadow-inner"
                    />
                    <Search className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
                </div>
                <button className="bg-slate-900 text-white px-8 py-3 rounded-lg font-bold uppercase tracking-wide hover:bg-slate-800 transition-colors shadow-lg w-full md:w-auto">
                    Search Records
                </button>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-100">
                            <tr>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Agency Name</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">District</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Registered Rigs</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Type</th>
                                <th className="px-8 py-5 text-xs font-bold text-slate-500 uppercase tracking-widest">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {agencies.map((agency) => (
                                <tr key={agency.id} className="hover:bg-slate-50 group transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center">
                                            <div className="p-2 bg-primary-50 rounded-lg mr-4 text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                                                <ShieldCheck className="w-5 h-5" />
                                            </div>
                                            <span className="font-bold text-slate-800">{agency.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center text-slate-600">
                                            <MapPin className="w-4 h-4 mr-2 text-slate-400" />
                                            <span className="text-sm font-medium uppercase">{agency.district}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="font-mono font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-md">{agency.rigs}</span>
                                    </td>
                                    <td className="px-8 py-5 text-sm font-medium text-slate-600">{agency.type}</td>
                                    <td className="px-8 py-5">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${agency.status === 'Active'
                                                ? 'bg-green-50 text-green-700 border-green-200'
                                                : 'bg-red-50 text-red-700 border-red-200'
                                            }`}>
                                            {agency.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-8 text-center">
                <p className="text-sm text-slate-500">Showing 5 of 145 verified agencies</p>
                <button className="mt-4 text-primary-700 font-bold uppercase text-xs tracking-widest hover:text-primary-900 border-b-2 border-primary-200 pb-0.5 hover:border-primary-900 transition-all">Load More Records</button>
            </div>
        </div>
    );
};

export default RegisteredAgencies;
