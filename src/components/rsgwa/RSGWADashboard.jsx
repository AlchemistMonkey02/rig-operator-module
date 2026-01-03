import { useNavigate } from 'react-router-dom';
import {
    BarChart,
    Activity,
    Users,
    AlertOctagon,
    FileCheck,
    TrendingUp,
    Map,
    Settings,
    ChevronRight,
    Search
} from 'lucide-react';

const RSGWADashboard = () => {
    const navigate = useNavigate();

    const stats = [
        { label: 'Total Registered Rigs', value: '1,248', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
        { label: 'Pending Final Approvals', value: '15', icon: FileCheck, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
        { label: 'Revenue (This Month)', value: '₹ 25.4L', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
        { label: 'Active Suspensions', value: '8', icon: AlertOctagon, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
    ];

    const pendingApprovals = [
        { id: 'APP-2025-012', applicant: 'Ganga Borewells', district: 'Jaipur', type: 'DTH', recommendedBy: 'DGO Jaipur', date: '21 Jan 2025' },
        { id: 'APP-2025-015', applicant: 'Hanuman Drillers', district: 'Sikar', type: 'Rotary', recommendedBy: 'DGO Sikar', date: '22 Jan 2025' },
        { id: 'APP-2025-018', applicant: 'Marwar Rig Services', district: 'Jodhpur', type: 'DTH', recommendedBy: 'DGO Jodhpur', date: '23 Jan 2025' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500 font-sans">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight uppercase">RSGWA Overview</h2>
                    <p className="text-sm text-slate-500 font-medium mt-1">State-level monitoring and administration</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative group">
                        <input
                            type="text"
                            placeholder="GLOBAL SEARCH..."
                            className="pl-10 pr-4 py-2.5 text-xs font-bold border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:outline-none w-72 uppercase transition-all shadow-sm group-hover:shadow-md"
                        />
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    </div>
                </div>
            </div>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className={`bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex items-center justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group`}>
                            <div>
                                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{stat.label}</p>
                                <h3 className="text-3xl font-black text-slate-800 mt-1 tracking-tight">{stat.value}</h3>
                            </div>
                            <div className={`p-3.5 rounded-xl ${stat.bg} group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                                <Icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Pending Approvals List */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                    <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/80 backdrop-blur-sm">
                        <div className="flex items-center space-x-2">
                            <div className="p-1.5 bg-primary-100 rounded-md">
                                <FileCheck className="w-4 h-4 text-primary-600" />
                            </div>
                            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
                                Pending Final Approvals
                            </h3>
                        </div>
                        <button className="text-xs font-bold text-primary-600 hover:text-primary-800 uppercase tracking-wide">
                            View All
                        </button>
                    </div>

                    <div className="overflow-x-auto flex-1">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">App ID</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Applicant / District</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Rig Type</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Recommendation</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {pendingApprovals.map((app) => (
                                    <tr key={app.id} className="hover:bg-slate-50/80 transition-colors group">
                                        <td className="px-6 py-4">
                                            <span className="font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded">{app.id}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-bold text-slate-800">{app.applicant}</p>
                                            <div className="flex items-center mt-1">
                                                <Map className="w-3 h-3 text-slate-400 mr-1" />
                                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">{app.district}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-xs text-slate-600 font-bold bg-slate-50/50 rounded-sm">{app.type}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-[10px] font-bold bg-green-50 text-green-700 px-2 py-0.5 rounded border border-green-200 w-fit mb-1">
                                                    {app.recommendedBy}
                                                </span>
                                                <span className="text-[10px] text-slate-400 font-medium">{app.date}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => navigate(`/rsgwa/approval/${app.id}`)}
                                                className="text-white bg-slate-900 hover:bg-primary-600 text-xs font-bold px-4 py-2 rounded shadow-sm transition-all hover:shadow-md uppercase tracking-wide"
                                            >
                                                Review
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Actions & Analytics Preview */}
                <div className="space-y-6">

                    {/* Quick Actions */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h3 className="font-bold text-slate-800 mb-4 uppercase text-xs tracking-widest">Administration</h3>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-between p-3.5 rounded-lg border border-slate-100 hover:border-primary-200 hover:bg-primary-50/50 transition-all group shadow-sm bg-white hover:shadow-md">
                                <div className="flex items-center">
                                    <div className="p-2 rounded-md bg-slate-50 group-hover:bg-white transition-colors">
                                        <Settings className="w-4 h-4 text-slate-400 group-hover:text-primary-600 transition-colors" />
                                    </div>
                                    <span className="text-sm font-bold text-slate-600 group-hover:text-primary-800 ml-3">Manage Fees & Policy</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary-400" />
                            </button>
                            <button className="w-full flex items-center justify-between p-3.5 rounded-lg border border-slate-100 hover:border-primary-200 hover:bg-primary-50/50 transition-all group shadow-sm bg-white hover:shadow-md">
                                <div className="flex items-center">
                                    <div className="p-2 rounded-md bg-slate-50 group-hover:bg-white transition-colors">
                                        <Map className="w-4 h-4 text-slate-400 group-hover:text-primary-600 transition-colors" />
                                    </div>
                                    <span className="text-sm font-bold text-slate-600 group-hover:text-primary-800 ml-3">District Map View</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary-400" />
                            </button>
                            <button className="w-full flex items-center justify-between p-3.5 rounded-lg border border-slate-100 hover:border-primary-200 hover:bg-primary-50/50 transition-all group shadow-sm bg-white hover:shadow-md">
                                <div className="flex items-center">
                                    <div className="p-2 rounded-md bg-slate-50 group-hover:bg-white transition-colors">
                                        <BarChart className="w-4 h-4 text-slate-400 group-hover:text-primary-600 transition-colors" />
                                    </div>
                                    <span className="text-sm font-bold text-slate-600 group-hover:text-primary-800 ml-3">Download Reports</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-primary-400" />
                            </button>
                        </div>
                    </div>

                    {/* Activity Feed */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h3 className="font-bold text-slate-800 mb-5 flex items-center uppercase text-xs tracking-widest">
                            <Activity className="w-4 h-4 mr-2 text-primary-500" /> Live Feed
                        </h3>
                        <div className="space-y-6 pl-2">
                            <div className="flex items-start text-sm relative group">
                                <div className="absolute left-[5px] top-6 bottom-[-30px] w-0.5 bg-slate-100 last:hidden"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500 mt-1.5 mr-4 flex-shrink-0 ring-4 ring-green-50 group-hover:ring-green-100 transition-all" />
                                <div>
                                    <p className="text-slate-800 font-bold group-hover:text-green-700 transition-colors">New License Issued</p>
                                    <p className="text-slate-400 text-xs mt-0.5">To Sai Drillers, Alwar (3 mins ago)</p>
                                </div>
                            </div>
                            <div className="flex items-start text-sm relative group">
                                <div className="absolute left-[5px] top-6 bottom-[-30px] w-0.5 bg-slate-100"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500 mt-1.5 mr-4 flex-shrink-0 ring-4 ring-red-50 group-hover:ring-red-100 transition-all" />
                                <div>
                                    <p className="text-slate-800 font-bold group-hover:text-red-700 transition-colors">Rig Seized</p>
                                    <p className="text-slate-400 text-xs mt-0.5">RJ-02-QA-1199 in Bhilwara (1 hr ago)</p>
                                </div>
                            </div>
                            <div className="flex items-start text-sm group">
                                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-1.5 mr-4 flex-shrink-0 ring-4 ring-blue-50 group-hover:ring-blue-100 transition-all" />
                                <div>
                                    <p className="text-slate-800 font-bold group-hover:text-blue-700 transition-colors">15 New Applications</p>
                                    <p className="text-slate-400 text-xs mt-0.5">Received from Jodhpur District (2 hrs ago)</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default RSGWADashboard;
