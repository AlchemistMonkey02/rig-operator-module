import { ArrowRight, CheckCircle, Clock, FileText, MapPin, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ApplicationStatus = () => {
    const navigate = useNavigate();

    // Mock status data
    const application = {
        id: "APP-2025-001",
        submittedOn: "10th Jan 2025",
        currentStage: 3, // 0-based index
        status: "Inspection Scheduled"
    };

    const timeline = [
        { title: "Application Submitted", date: "10 Jan 2025", status: "completed", desc: "Form and documents received" },
        { title: "Document Scrutiny", date: "12 Jan 2025", status: "completed", desc: "All documents verified by DGO" },
        { title: "Physical Inspection", date: "15 Jan 2025", status: "current", desc: "Officer visit scheduled for verification" },
        { title: "DGO Recommendation", date: "Pending", status: "pending", desc: "Report submission to RSGWA" },
        { title: "Final Approval", date: "Pending", status: "pending", desc: "License generation by State Authority" }
    ];

    return (
        <div className="max-w-4xl mx-auto pb-10">
            <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden mb-8">
                <div className="bg-slate-900 px-8 py-6 flex justify-between items-center text-white">
                    <div>
                        <h1 className="text-xl font-bold">Application Status</h1>
                        <p className="text-slate-400 text-sm mt-1">Ref ID: <span className="text-white font-mono">{application.id}</span></p>
                    </div>
                    <div className="bg-yellow-500/20 text-yellow-300 px-4 py-1.5 rounded-full text-sm font-semibold border border-yellow-500/50">
                        {application.status}
                    </div>
                </div>

                <div className="p-8">
                    <div className="relative">
                        {/* Vertical Line */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200" />

                        <div className="space-y-8">
                            {timeline.map((step, idx) => (
                                <div key={idx} className="relative flex items-start group">
                                    <div className={`absolute left-0 w-16 flex justify-center`}>
                                        <div className={`w-4 h-4 rounded-full border-4 z-10 transition-colors duration-300 ${step.status === 'completed' ? 'bg-green-500 border-green-100 scale-125' :
                                                step.status === 'current' ? 'bg-yellow-500 border-yellow-100 scale-125 animate-pulse' :
                                                    'bg-slate-300 border-slate-100'
                                            }`} />
                                    </div>

                                    <div className="ml-16 bg-slate-50 p-4 rounded-lg border border-slate-100 w-full hover:shadow-md transition-shadow">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className={`font-semibold ${step.status === 'pending' ? 'text-slate-500' : 'text-slate-800'}`}>
                                                    {step.title}
                                                </h3>
                                                <p className="text-sm text-slate-500 mt-1">{step.desc}</p>
                                            </div>
                                            <span className="text-xs font-medium bg-white px-2 py-1 rounded border border-slate-200 text-slate-600">
                                                {step.date}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
                    <h3 className="font-bold text-blue-900 flex items-center mb-3">
                        <Clock className="w-5 h-5 mr-2" /> Next Steps
                    </h3>
                    <p className="text-sm text-blue-800 mb-4">
                        A District Groundwater Officer (DGO) will visit your registered address on <strong>15th Jan 2025</strong> between 10 AM - 2 PM for physical verification of your rig engine and chassis number.
                    </p>
                    <p className="text-xs text-blue-600">
                        Please ensure the rig is available at the location.
                    </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-center items-center text-center">
                    <FileText className="w-10 h-10 text-slate-300 mb-3" />
                    <h3 className="font-medium text-slate-800">Need Guidance?</h3>
                    <p className="text-sm text-slate-500 mt-1 mb-4">View the SOP for Rig Inspection to be prepared.</p>
                    <button className="text-primary-600 hover:text-primary-800 text-sm font-semibold">Download SOP PDF</button>
                </div>
            </div>

            <div className="mt-8 flex justify-between">
                <button
                    onClick={() => navigate('/applicant/dashboard')}
                    className="text-slate-500 hover:text-slate-800 font-medium text-sm"
                >
                    &larr; Back to Dashboard
                </button>

                {/* Only show this for demo purposes */}
                <button
                    onClick={() => navigate('/applicant/license')}
                    className="text-slate-400 hover:text-primary-600 text-xs"
                >
                    (Demo: Skip to License)
                </button>
            </div>
        </div>
    );
};

export default ApplicationStatus;
