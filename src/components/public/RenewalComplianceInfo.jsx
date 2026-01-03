import React from 'react';
import { ShieldAlert, Search, RefreshCw } from 'lucide-react';

const RenewalComplianceInfo = () => {
    return (
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
            <div className="inline-flex items-center justify-center p-3 bg-orange-100 rounded-full mb-6">
                <RefreshCw className="w-8 h-8 text-orange-600" />
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Renewal & Compliance</h2>
            <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
                Check the validity of your rig permit or verify compliance status. Timely renewal is mandatory to avoid seizing of machinery.
            </p>

            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 max-w-2xl mx-auto relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-primary-600"></div>
                <label className="block text-left text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Enter Rig Registration Number</label>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="EG. RJ-14-RIG-2025-001"
                        className="flex-1 px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:outline-none uppercase font-bold text-slate-900"
                    />
                    <button className="bg-slate-900 text-white px-6 py-3 rounded-lg font-bold uppercase tracking-wide hover:bg-slate-800 transition-colors flex items-center">
                        <Search className="w-4 h-4 mr-2" /> Check Status
                    </button>
                </div>
                <div className="mt-6 flex items-start p-4 bg-blue-50 rounded-lg text-left text-blue-900 text-sm">
                    <ShieldAlert className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                    <p>
                        <strong>Note:</strong> Permits must be renewed 30 days prior to expiry. Failure to do so may result in a penalty of ₹50,000.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RenewalComplianceInfo;
