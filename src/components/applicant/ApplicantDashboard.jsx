import { useNavigate } from 'react-router-dom';
import { FileText, Plus, Activity, Clock, AlertTriangle, ShieldCheck, MapPin, ChevronRight, Download } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ApplicantDashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    // Mock data for dashboard
    const stats = [
        { name: 'Active Licenses', value: '1', icon: ShieldCheck, color: 'border-green-500', bg: 'bg-green-50', text: 'text-green-700' },
        { name: 'Pending Approvals', value: '0', icon: Clock, color: 'border-amber-400', bg: 'bg-amber-50', text: 'text-amber-700' },
        { name: 'Total Registered Rigs', value: '1', icon: Activity, color: 'border-blue-500', bg: 'bg-blue-50', text: 'text-blue-700' },
    ];

    const recentApplications = [
        { id: 'APP-2025-001', rig: 'Atlas Copco DTH/120', date: '2025-01-10', status: 'Approved', location: 'Jaipur, Sikar' }
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500 font-sans">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-lg shadow-sm border border-slate-100">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight uppercase">Applicant Dashboard</h2>
                    <p className="text-sm text-slate-500 font-medium mt-1">Overview of your registered rigs and applications</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white text-slate-600 text-xs font-bold uppercase rounded border border-slate-200 hover:bg-slate-50 hover:text-slate-900 transition-all flex items-center shadow-sm">
                        <Download className="w-4 h-4 mr-2" /> Guidelines
                    </button>
                    <button
                        onClick={() => navigate('/applicant/apply')}
                        className="px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white text-xs font-bold uppercase rounded shadow-lg shadow-primary-500/30 hover:shadow-primary-600/40 hover:-translate-y-0.5 transition-all flex items-center tracking-wide"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Register New Rig
                    </button>
                </div>
            </div>

            {/* Notifications / Alerts - Enhanced Visual */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 p-5 rounded-r-md shadow-sm flex items-start">
                <div className="p-2 bg-amber-100 rounded-full mr-4 flex-shrink-0">
                    <AlertTriangle className="text-amber-600 w-5 h-5" />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-amber-900 uppercase tracking-wide">Compliance Action Required</h4>
                    <p className="text-sm text-amber-800 mt-1 leading-relaxed">
                        Please ensure all your registered rigs have functional GPS devices installed before <strong>30th Jan 2026</strong> as per new RSGWA guidelines to avoid penalty.
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.name} className={`bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden`}>
                            <div className={`absolute top-0 left-0 w-full h-1 ${stat.bg.replace('bg-', 'bg-gradient-to-r from-white via-').replace('50', '500').replace('via-', `via-${stat.color.split('-')[1]}-500 to-white`)} opacity-50`}></div>
                            <div className="flex justify-between items-start relative z-10">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{stat.name}</p>
                                    <h3 className="text-4xl font-black text-slate-800 tracking-tighter">{stat.value}</h3>
                                </div>
                                <div className={`p-3 rounded-xl ${stat.bg} ${stat.text} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner`}>
                                    <Icon className="w-6 h-6" />
                                </div>
                            </div>
                            {/* Decorative background blob */}
                            <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full ${stat.bg} opacity-50 blur-xl group-hover:opacity-70 transition-opacity`}></div>
                        </div>
                    );
                })}
            </div>

            {/* Recent Applications Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/80 backdrop-blur-sm">
                    <div className="flex items-center space-x-2">
                        <div className="p-1.5 bg-primary-100 rounded-md">
                            <FileText className="w-4 h-4 text-primary-600" />
                        </div>
                        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Recent Applications</h3>
                    </div>
                    <button className="text-xs font-bold text-primary-600 hover:text-primary-800 uppercase tracking-wide">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-100">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest">Application ID</th>
                                <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest">Rig Details</th>
                                <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest">Submitted On</th>
                                <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest">Jurisdiction</th>
                                <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
                                <th className="px-6 py-4 text-right text-[10px] font-bold text-slate-500 uppercase tracking-widest">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-50">
                            {recentApplications.map((app) => (
                                <tr key={app.id} className="hover:bg-slate-50/80 transition-colors group cursor-default">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-8 w-1 bg-primary-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                            <span className="text-sm font-mono font-bold text-slate-700">{app.id}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-bold">{app.rig}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-500 font-medium">{app.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-xs font-medium text-slate-600">
                                        <div className="flex items-center">
                                            <MapPin className="w-3 h-3 mr-1.5 text-slate-400" />
                                            {app.location}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-3 py-1 inline-flex text-[10px] leading-4 font-bold uppercase tracking-wider rounded-full bg-green-50 text-green-700 border border-green-200">
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button className="text-slate-400 hover:text-primary-600 font-bold inline-flex items-center transition-colors">
                                            Details <ChevronRight className="w-4 h-4 ml-1" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {recentApplications.length === 0 && (
                    <div className="p-12 text-center">
                        <div className="mx-auto h-12 w-12 text-slate-300 mb-3">
                            <FileText className="w-full h-full" />
                        </div>
                        <h3 className="text-sm font-bold text-slate-900">No applications found</h3>
                        <p className="text-sm text-slate-500 mt-1">Get started by registering a new rig.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ApplicantDashboard;
