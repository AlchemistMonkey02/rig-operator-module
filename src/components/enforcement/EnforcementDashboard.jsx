import { useNavigate } from 'react-router-dom';
import {
    ShieldAlert,
    MapPin,
    Search,
    AlertTriangle,
    FileWarning,
    Gavel,
    ChevronRight
} from 'lucide-react';

const EnforcementDashboard = () => {
    const navigate = useNavigate();

    const stats = [
        { label: 'Illegal Rigs Detected', value: '8', icon: ShieldAlert, color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
        { label: 'Field Verifications', value: '45', icon: MapPin, color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200' },
        { label: 'Penalties Initiated', value: '12', icon: Gavel, color: 'text-orange-700', bg: 'bg-orange-50', border: 'border-orange-200' },
    ];

    const recentCases = [
        { id: 'CASE-2025-001', location: 'Sanganer, Jaipur', violation: 'Drilling without NOC', date: '2 hrs ago', status: 'Open' },
        { id: 'CASE-2025-002', location: 'Amer, Jaipur', violation: 'Unregistered Rig', date: '5 hrs ago', status: 'Notice Sent' },
        { id: 'CASE-2025-003', location: 'Chomu, Jaipur', violation: 'Modifying Rig Specs', date: '1 day ago', status: 'Seized' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
                <div>
                    <h2 className="text-2xl font-bold text-primary-900 tracking-tight">Enforcement Wing</h2>
                    <p className="text-slate-500 mt-1">Field operations, illegal rig detection and penalty management.</p>
                </div>
                <div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-live-red text-red-700 bg-red-100 border border-red-200 animate-pulse">
                        <span className="w-2 h-2 rounded-full bg-red-600 mr-2"></span>
                        LIVE MONITORING ACTIVE
                    </span>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                    onClick={() => navigate('/enforcement/verify')}
                    className="bg-gradient-to-br from-primary-900 to-primary-800 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-between group overflow-hidden relative"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
                        <Search className="w-32 h-32" />
                    </div>
                    <div className="relative z-10">
                        <h3 className="text-xl font-bold flex items-center mb-2">
                            Field Verification
                            <ChevronRight className="w-5 h-5 ml-2 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all" />
                        </h3>
                        <p className="text-blue-100 text-sm opacity-90">Verify Rig Registration via QR / ID</p>
                    </div>
                    <div className="bg-white/20 p-4 rounded-lg relative z-10 backdrop-blur-sm">
                        <Search className="w-8 h-8 text-white" />
                    </div>
                </button>

                <button
                    onClick={() => navigate('/enforcement/report-illegal')}
                    className="bg-gradient-to-br from-red-700 to-red-600 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-between group overflow-hidden relative"
                >
                    <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
                        <AlertTriangle className="w-32 h-32" />
                    </div>
                    <div className="relative z-10">
                        <h3 className="text-xl font-bold flex items-center mb-2">
                            Report Illegal Rig
                            <ChevronRight className="w-5 h-5 ml-2 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all" />
                        </h3>
                        <p className="text-red-100 text-sm opacity-90">Capture Evidence & Geo-tag Location</p>
                    </div>
                    <div className="bg-white/20 p-4 rounded-lg relative z-10 backdrop-blur-sm">
                        <AlertTriangle className="w-8 h-8 text-white" />
                    </div>
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className={`bg-white rounded-lg shadow-sm border ${stat.border} p-6 flex items-center`}>
                            <div className={`p-3 rounded-full ${stat.bg} mr-4`}>
                                <Icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div>
                                <h3 className="text-3xl font-extrabold text-slate-800">{stat.value}</h3>
                                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Map & Cases */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Placeholder Map */}
                <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-slate-200 p-6 min-h-[300px] flex flex-col">
                    <h3 className="font-bold text-primary-900 mb-4 flex items-center uppercase text-sm tracking-wide">
                        <MapPin className="w-4 h-4 mr-2 text-primary-600" /> Live Enforcement Heatmap
                    </h3>
                    <div className="bg-slate-50 rounded-lg flex-1 flex items-center justify-center border-2 border-dashed border-slate-200 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Rajasthan_districts_map.svg/1200px-Rajasthan_districts_map.svg.png')] bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity"></div>
                        <div className="text-center text-slate-400 relative z-10">
                            <MapPin className="w-12 h-12 mx-auto mb-2 text-slate-300" />
                            <p className="font-medium">Interactive Map Integration</p>
                            <p className="text-xs">(Shows hotspots of illegal drilling)</p>
                        </div>
                    </div>
                </div>

                {/* Recent Cases */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                    <h3 className="font-bold text-primary-900 mb-4 flex items-center uppercase text-sm tracking-wide">
                        <FileWarning className="w-4 h-4 mr-2 text-primary-600" /> Recent Cases
                    </h3>
                    <div className="space-y-4">
                        {recentCases.map((item) => (
                            <div key={item.id} className="border-b border-slate-50 last:border-0 pb-4 last:pb-0 hover:bg-slate-50 p-2 -mx-2 rounded transition-colors cursor-pointer">
                                <div className="flex justify-between items-start mb-1">
                                    <span className="font-bold text-slate-800 text-xs font-mono">{item.id}</span>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${item.status === 'Seized' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                                        }`}>
                                        {item.status}
                                    </span>
                                </div>
                                <p className="text-sm text-red-700 font-bold mt-1">{item.violation}</p>
                                <p className="text-xs text-slate-500 mt-1 flex justify-between font-medium">
                                    <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> {item.location}</span>
                                    <span>{item.date}</span>
                                </p>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 text-xs bg-slate-50 hover:bg-slate-100 text-primary-700 font-bold uppercase py-2 rounded transition-colors border border-slate-200">
                        View All Cases
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EnforcementDashboard;
