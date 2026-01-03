import { useNavigate } from 'react-router-dom';
import {
    FileText,
    CheckSquare,
    MapPin,
    AlertTriangle,
    Search,
    Users,
    Clock,
    Filter,
    ArrowUpRight
} from 'lucide-react';

const DGODashboard = () => {
    const navigate = useNavigate();

    const stats = [
        { label: 'Pending Scrutiny', value: '12', icon: FileText, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
        { label: 'Pending Inspections', value: '5', icon: MapPin, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
        { label: 'Approved Today', value: '3', icon: CheckSquare, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
        { label: 'Total Rigs (District)', value: '145', icon: Users, color: 'text-primary-600', bg: 'bg-primary-50', border: 'border-primary-200' },
    ];

    const pendingApplications = [
        { id: 'APP-2025-042', applicant: 'Sharma Drilling Agency', rigType: 'DTH', date: '12 Jan 2025', status: 'Pending Scrutiny', action: 'Scrutinize' },
        { id: 'APP-2025-038', applicant: 'Global Water Sol.', rigType: 'Rotary', date: '10 Jan 2025', status: 'Inspec. Pending', action: 'Inspect' },
        { id: 'APP-2025-045', applicant: 'Jai Bajrang Borewells', rigType: 'DTH', date: '14 Jan 2025', status: 'Pending Scrutiny', action: 'Scrutinize' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500 font-sans">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight uppercase">District Officer Dashboard</h2>
                    <p className="text-sm text-slate-500 font-medium mt-1">Manage rig applications and inspections</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white text-slate-600 text-xs font-bold uppercase rounded border border-slate-200 hover:bg-slate-50 hover:text-slate-900 transition-all flex items-center shadow-sm">
                        <Filter className="w-4 h-4 mr-2" /> Filter View
                    </button>
                    <button className="px-4 py-2 bg-slate-800 text-white text-xs font-bold uppercase rounded shadow-lg shadow-slate-900/10 hover:bg-slate-900 hover:-translate-y-0.5 transition-all flex items-center tracking-wide">
                        <FileText className="w-4 h-4 mr-2" /> Generate Report
                    </button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className={`bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex items-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group`}>
                            <div className={`p-3.5 rounded-xl ${stat.bg} mr-5 group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                                <Icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div>
                                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{stat.label}</p>
                                <h3 className="text-3xl font-black text-slate-800 tracking-tight mt-0.5">{stat.value}</h3>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Task List */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                    <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/80 backdrop-blur-sm">
                        <h3 className="font-bold text-slate-800 flex items-center uppercase text-sm tracking-wide">
                            <Clock className="w-4 h-4 mr-2 text-slate-500" />
                            Tasks Requiring Action
                        </h3>
                        <div className="relative group">
                            <input
                                type="text"
                                placeholder="SEARCH APP ID..."
                                className="pl-8 pr-3 py-1.5 text-[10px] font-bold border border-slate-200 rounded-md focus:ring-1 focus:ring-slate-500 focus:outline-none uppercase w-48 transition-all group-hover:w-56"
                            />
                            <Search className="w-3 h-3 text-slate-400 absolute left-2.5 top-2.5" />
                        </div>
                    </div>

                    <div className="overflow-x-auto flex-1">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Application ID</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Applicant Name</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Rig Type</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Date</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest">Status</th>
                                    <th className="px-6 py-4 text-[10px] uppercase font-bold text-slate-500 tracking-widest text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {pendingApplications.map((app) => (
                                    <tr key={app.id} className="hover:bg-slate-50/80 group transition-colors">
                                        <td className="px-6 py-4 font-mono text-xs font-bold text-primary-700">{app.id}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-slate-700">{app.applicant}</td>
                                        <td className="px-6 py-4 text-xs font-medium text-slate-500 uppercase">{app.rigType}</td>
                                        <td className="px-6 py-4 text-xs font-medium text-slate-400">{app.date}</td>
                                        <td className="px-6 py-4">
                                            <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold border uppercase tracking-wide ${app.status === 'Pending Scrutiny'
                                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                                : 'bg-blue-50 text-blue-700 border-blue-200'
                                                }`}>
                                                {app.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => navigate(`/dgo/scrutiny/${app.id}`)}
                                                className="text-[10px] font-bold bg-slate-900 text-white px-3 py-1.5 rounded hover:bg-primary-600 transition-colors shadow-sm uppercase tracking-wider"
                                            >
                                                {app.action}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Alerts & Notifications */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden group hover:shadow-md transition-shadow">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                        <h3 className="font-bold text-red-700 mb-5 flex items-center relative z-10 text-xs uppercase tracking-widest">
                            <AlertTriangle className="w-4 h-4 mr-2" />
                            Critical Alerts
                        </h3>
                        <ul className="space-y-5 relative z-10">
                            <li className="flex items-start text-sm group/item cursor-pointer">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 mr-3 flex-shrink-0 group-hover/item:scale-125 transition-transform ring-2 ring-red-100" />
                                <span className="text-slate-500 leading-relaxed group-hover/item:text-slate-800 transition-colors text-xs font-medium">
                                    <strong className="text-slate-900 block mb-0.5">Rig RJ-14-1122</strong> flagged for illegal drilling in Phagi Tehsil.
                                </span>
                            </li>
                            <li className="flex items-start text-sm group/item cursor-pointer">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 mr-3 flex-shrink-0 group-hover/item:scale-125 transition-transform ring-2 ring-orange-100" />
                                <span className="text-slate-500 leading-relaxed group-hover/item:text-slate-800 transition-colors text-xs font-medium">
                                    <strong className="text-slate-900 block mb-0.5">5 Licenses</strong> expiring next week in Jaipur District.
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl shadow-xl p-6 text-white relative overflow-hidden group hover:bg-slate-800 transition-colors">
                        <div className="absolute -right-6 -bottom-6 bg-white/5 w-32 h-32 rounded-full group-hover:scale-110 transition-transform"></div>
                        <div className="absolute -left-6 -top-6 bg-primary-500/10 w-32 h-32 rounded-full group-hover:scale-110 transition-transform"></div>

                        <h3 className="font-black mb-2 text-lg tracking-tight">Inspection Drive</h3>
                        <p className="text-xs text-slate-300 mb-6 leading-relaxed font-medium">
                            Special validation drive scheduled for <br /> <strong className="text-white">20th Jan - 25th Jan</strong>
                        </p>
                        <button className="w-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[10px] font-bold uppercase py-3 rounded hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center tracking-widest">
                            View Schedule <ArrowUpRight className="w-3 h-3 ml-2" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DGODashboard;
