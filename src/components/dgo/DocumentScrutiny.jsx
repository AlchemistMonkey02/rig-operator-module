import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    ExternalLink,
    CheckCircle,
    XCircle,
    MessageSquare,
    Eye,
    FileText
} from 'lucide-react';

const DocumentScrutiny = () => {
    const { applicationId } = useParams();
    const navigate = useNavigate();

    const [remarks, setRemarks] = useState('');

    // Mock Data
    const application = {
        id: applicationId || "APP-2025-042",
        applicant: "M/S Sharma Drilling Agency",
        rigType: "DTH (Dual System)",
        regDate: "12 Jan 2025",
        vehicleNo: "RJ 14 GC 1234",
        owner: "Rajesh Sharma",
        status: "Pending Scrutiny"
    };

    const documents = [
        { id: 1, name: "Owner Aadhaar Card", type: "Identity Proof", url: "#", status: "pending" },
        { id: 2, name: "Vehicle RC", type: "Vehicle Doc", url: "#", status: "pending", flag: "Expiring Soon" },
        { id: 3, name: "Rig Photo (Front)", type: "Photograph", url: "#", status: "approved" },
        { id: 4, name: "Insurance Policy", type: "Compliance", url: "#", status: "rejected" },
        { id: 5, name: "Rig Photo (Side)", type: "Photograph", url: "#", status: "pending" },
    ];

    const [docStatuses, setDocStatuses] = useState(
        documents.reduce((acc, doc) => ({ ...acc, [doc.id]: doc.status }), {})
    );

    const handleStatusChange = (id, status) => {
        setDocStatuses(prev => ({ ...prev, [id]: status }));
    };

    const allProcessed = Object.values(docStatuses).every(s => s === 'approved' || s === 'rejected');

    return (
        <div className="flex flex-col h-[calc(100vh-100px)]">
            {/* Header */}
            <div className="flex items-center justify-between mb-4 flex-shrink-0">
                <div className="flex items-center">
                    <button onClick={() => navigate('/dgo/dashboard')} className="mr-3 p-2 hover:bg-slate-200 rounded-full">
                        <ChevronLeft className="w-5 h-5 text-slate-600" />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-slate-800">Document Scrutiny</h1>
                        <p className="text-sm text-slate-500">Application ID: <span className="font-mono font-medium text-slate-700">{application.id}</span></p>
                    </div>
                </div>
                <div className="flex space-x-3">
                    <button className="px-4 py-2 bg-red-100 text-red-700 font-medium rounded-lg hover:bg-red-200 flex items-center">
                        <XCircle className="w-4 h-4 mr-2" /> Reject
                    </button>
                    <button className="px-4 py-2 bg-yellow-100 text-yellow-800 font-medium rounded-lg hover:bg-yellow-200 flex items-center">
                        <MessageSquare className="w-4 h-4 mr-2" /> Raise Query
                    </button>
                    <button className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 flex items-center shadow-lg shadow-green-500/20">
                        <CheckCircle className="w-4 h-4 mr-2" /> Approve & Next
                    </button>
                </div>
            </div>

            {/* Main Content - Split View */}
            <div className="flex flex-1 gap-6 overflow-hidden">

                {/* Left: Document List */}
                <div className="w-1/3 overflow-y-auto pr-2">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-4">
                        <h3 className="font-bold text-slate-800 mb-2 border-b pb-2">Applicant Details</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between"><span className="text-slate-500">Name</span> <span>{application.owner}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Firm</span> <span>{application.applicant}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Vehicle</span> <span>{application.vehicleNo}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Rig Type</span> <span>{application.rigType}</span></div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {documents.map((doc) => (
                            <div
                                key={doc.id}
                                className={`bg-white p-4 rounded-xl shadow-sm border-2 transition-all cursor-pointer ${docStatuses[doc.id] === 'approved' ? 'border-green-500 bg-green-50' :
                                        docStatuses[doc.id] === 'rejected' ? 'border-red-500 bg-red-50' :
                                            'border-transparent hover:border-primary-300'
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center">
                                        <FileText className="w-5 h-5 text-slate-400 mr-2" />
                                        <div>
                                            <p className="font-medium text-slate-800 text-sm">{doc.name}</p>
                                            <p className="text-xs text-slate-500">{doc.type}</p>
                                        </div>
                                    </div>
                                    {doc.flag && (
                                        <span className="text-[10px] font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded shadow-sm">
                                            {doc.flag}
                                        </span>
                                    )}
                                </div>

                                <div className="flex space-x-2 mt-3">
                                    <button
                                        onClick={() => handleStatusChange(doc.id, 'approved')}
                                        className={`flex-1 py-1 text-xs font-medium rounded border ${docStatuses[doc.id] === 'approved'
                                                ? 'bg-green-600 text-white border-green-600'
                                                : 'bg-white text-slate-600 hover:bg-green-50'
                                            }`}
                                    >
                                        Accept
                                    </button>
                                    <button
                                        onClick={() => handleStatusChange(doc.id, 'rejected')}
                                        className={`flex-1 py-1 text-xs font-medium rounded border ${docStatuses[doc.id] === 'rejected'
                                                ? 'bg-red-600 text-white border-red-600'
                                                : 'bg-white text-slate-600 hover:bg-red-50'
                                            }`}
                                    >
                                        Reject
                                    </button>
                                    <button className="p-1 text-slate-500 hover:bg-slate-100 rounded border border-slate-200">
                                        <Eye className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Document Viewer */}
                <div className="w-2/3 bg-slate-200 rounded-xl flex items-center justify-center border border-slate-300 overflow-hidden relative group">
                    <div className="absolute inset-0 flex items-center justify-center text-slate-500">
                        <div className="text-center">
                            <FileText className="w-20 h-20 mx-auto opacity-20 mb-4" />
                            <p>Select a document to view</p>
                            <p className="text-sm opacity-60">(PDF/Image Preview would appear here)</p>
                        </div>
                    </div>

                    {/* Simulate a viewed document */}
                    <div className="bg-white shadow-2xl w-[90%] h-[90%] absolute transition-transform transform scale-95 opacity-0 group-hover:opacity-100 group-hover:scale-100 flex flex-col">
                        <div className="bg-slate-800 text-white px-4 py-2 text-sm flex justify-between">
                            <span>Owner_Aadhaar.pdf</span>
                            <ExternalLink className="w-4 h-4 cursor-pointer" />
                        </div>
                        <div className="flex-1 bg-slate-50 p-8 flex items-center justify-center">
                            <div className="w-full h-40 bg-slate-200 rounded animate-pulse"></div>
                            {/* This would be an <iframe /> or <img /> in real app */}
                        </div>
                    </div>
                </div>

            </div>

            {/* Officer Remarks Footer */}
            <div className="mt-4 flex-shrink-0">
                <label className="text-sm font-medium text-slate-700 mb-1 block">Officer Remarks / Note</label>
                <textarea
                    className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
                    placeholder="Enter detailed validation remarks here..."
                    rows="2"
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                ></textarea>
            </div>
        </div>
    );
};

export default DocumentScrutiny;
