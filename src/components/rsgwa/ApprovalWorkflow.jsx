import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Ban,
    ChevronLeft,
    Printer,
    FileCheck,
    ShieldCheck
} from 'lucide-react';

const ApprovalWorkflow = () => {
    const { applicationId } = useParams();
    const navigate = useNavigate();
    const [remarks, setRemarks] = useState('');

    // Mock Consolidated Data
    const appData = {
        id: applicationId || "APP-2025-012",
        applicant: "Ganga Borewells Pvt Ltd",
        district: "Jaipur",
        appliedDate: "10 Jan 2025",
        rigType: "DTH (Dual System)",
        vehicleNo: "RJ 14 GC 9988",
        scrutinyStatus: "Cleared",
        inspectionStatus: "Verified",
        dgoRecommendation: "Recommended for Approval",
        dgoRemarks: "Physical verification successful. Chassis and Engine numbers matched. GPS installed and active.",
        dgoOfficer: "R.K. Meena (DGO Jaipur)"
    };

    return (
        <div className="max-w-5xl mx-auto pb-10">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                    <button onClick={() => navigate('/rsgwa/dashboard')} className="mr-3 p-2 hover:bg-slate-200 rounded-full">
                        <ChevronLeft className="w-5 h-5 text-slate-600" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Final Approval</h1>
                        <p className="text-slate-600">Review DGO Recommendation for <span className="font-mono font-bold">{appData.id}</span></p>
                    </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                    <span>Scrutiny: <strong className="text-green-600">Passed</strong></span>
                    <span>•</span>
                    <span>Inspection: <strong className="text-green-600">Verified</strong></span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left: Summary Card */}
                <div className="space-y-6 lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h3 className="font-bold text-slate-800 mb-4 border-b pb-2 flex justify-between">
                            <span>Application Summary</span>
                            <span className="text-xs font-normal text-slate-500 bg-slate-100 px-2 py-1 rounded">Applied: {appData.appliedDate}</span>
                        </h3>

                        <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                            <div>
                                <label className="text-slate-500 block text-xs uppercase mb-1">Applicant Name</label>
                                <span className="font-medium text-slate-800 text-lg">{appData.applicant}</span>
                            </div>
                            <div>
                                <label className="text-slate-500 block text-xs uppercase mb-1">District</label>
                                <span className="font-medium text-slate-800">{appData.district}</span>
                            </div>
                            <div>
                                <label className="text-slate-500 block text-xs uppercase mb-1">Rig Type</label>
                                <span className="font-medium text-slate-800">{appData.rigType}</span>
                            </div>
                            <div>
                                <label className="text-slate-500 block text-xs uppercase mb-1">Vehicle Number</label>
                                <span className="font-mono font-bold text-slate-800 bg-slate-100 px-2 py-1 rounded inline-block">
                                    {appData.vehicleNo}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-indigo-50 rounded-xl shadow-sm border border-indigo-100 p-6">
                        <h3 className="font-bold text-indigo-900 mb-4 flex items-center">
                            <ShieldCheck className="w-5 h-5 mr-2" /> DGO Recommendation
                        </h3>
                        <div className="bg-white/60 rounded-lg p-4 border border-indigo-100 mb-4">
                            <p className="text-indigo-900 font-medium mb-1">Status: {appData.dgoRecommendation}</p>
                            <p className="text-indigo-700 text-sm italic">"{appData.dgoRemarks}"</p>
                            <div className="mt-3 flex items-center justify-end">
                                <span className="text-xs text-indigo-500 font-medium border-t border-indigo-200 pt-1">
                                    Signed by: {appData.dgoOfficer}
                                </span>
                            </div>
                        </div>

                        <div className="flex space-x-3">
                            <button className="flex items-center text-xs font-bold text-indigo-700 hover:bg-indigo-100 px-3 py-2 rounded transition-colors">
                                <FileCheck className="w-4 h-4 mr-1" /> View Scrutiny Report
                            </button>
                            <button className="flex items-center text-xs font-bold text-indigo-700 hover:bg-indigo-100 px-3 py-2 rounded transition-colors">
                                <Printer className="w-4 h-4 mr-1" /> View Inspection Report
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right: Decision Panel */}
                <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 h-fit">
                    <h3 className="font-bold text-slate-800 mb-4">Final Decision</h3>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Authority Remarks</label>
                        <textarea
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                            className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
                            rows="4"
                            placeholder="Enter final remarks for the license generation..."
                        ></textarea>
                    </div>

                    <div className="space-y-3">
                        <button
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg shadow-green-200 transition-all flex justify-center items-center"
                        >
                            <ShieldCheck className="w-5 h-5 mr-2" /> Approve & Issue License
                        </button>

                        <button
                            className="w-full bg-white border-2 border-red-100 hover:border-red-500 hover:bg-red-50 text-red-600 font-bold py-3 px-4 rounded-lg transition-all flex justify-center items-center"
                        >
                            <Ban className="w-5 h-5 mr-2" /> Reject Application
                        </button>

                        <button
                            className="w-full text-slate-500 hover:text-slate-800 text-sm font-medium py-2"
                        >
                            Return to DGO for Correction
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ApprovalWorkflow;
