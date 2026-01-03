import { BarChart, PieChart, Activity, TrendingUp, Download, Filter } from 'lucide-react';

const AnalyticsDashboard = () => {
    // Mock Data
    const districtStats = [
        { name: 'Jaipur', active: 120, suspended: 5 },
        { name: 'Sikar', active: 85, suspended: 2 },
        { name: 'Jodhpur', active: 95, suspended: 8 },
        { name: 'Alwar', active: 60, suspended: 1 },
        { name: 'Udaipur', active: 45, suspended: 0 },
    ];

    const vehicleTypes = [
        { name: 'DTH', value: 65, color: 'bg-blue-500' },
        { name: 'Rotary', value: 25, color: 'bg-green-500' },
        { name: 'Combined', value: 10, color: 'bg-purple-500' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Analytics & Reports</h1>
                    <p className="text-slate-600">Real-time insights into Rig Operations and Revenue</p>
                </div>
                <div className="flex space-x-3">
                    <button className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg bg-white text-slate-700 hover:bg-slate-50">
                        <Filter className="w-4 h-4" />
                        <span>Filter</span>
                    </button>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 shadow-sm">
                        <Download className="w-4 h-4" />
                        <span>Export Report</span>
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Total Rigs', value: '1,248', trend: '+12%', color: 'blue' },
                    { label: 'Active Licenses', value: '1,180', trend: '+8%', color: 'green' },
                    { label: 'Revenue (YTD)', value: '₹ 2.4Cr', trend: '+15%', color: 'indigo' },
                    { label: 'Enforcement Cases', value: '85', trend: '-5%', color: 'red' },
                ].map((kpi, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{kpi.label}</p>
                        <div className="flex items-end justify-between mt-2">
                            <h3 className="text-3xl font-bold text-slate-800">{kpi.value}</h3>
                            <span className={`text-sm font-bold ${kpi.trend.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>
                                {kpi.trend}
                            </span>
                        </div>
                        <div className={`w-full h-1.5 mt-4 rounded-full bg-${kpi.color}-100`}>
                            <div className={`h-1.5 rounded-full bg-${kpi.color}-500`} style={{ width: '70%' }}></div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* District Wise Inventory Chart (Mock using CSS) */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-6 flex items-center">
                        <BarChart className="w-5 h-5 mr-2 text-primary-600" /> District-wise Rig Inventory
                    </h3>
                    <div className="space-y-4">
                        {districtStats.map((d) => (
                            <div key={d.name}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-medium text-slate-700">{d.name}</span>
                                    <span className="text-slate-500">{d.active + d.suspended} Rigs</span>
                                </div>
                                <div className="flex h-3 rounded-full overflow-hidden bg-slate-100">
                                    <div className="bg-primary-500 h-full" style={{ width: `${(d.active / 150) * 100}%` }} title="Active"></div>
                                    <div className="bg-red-400 h-full" style={{ width: `${(d.suspended / 150) * 100}%` }} title="Suspended"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Rig Types Pie Chart (Mock) */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-6 flex items-center">
                        <PieChart className="w-5 h-5 mr-2 text-primary-600" /> Rig Type Distribution
                    </h3>
                    <div className="flex items-center justify-around">
                        <div className="relative w-48 h-48 rounded-full border-[16px] border-blue-500 flex items-center justify-center">
                            <div className="text-center">
                                <span className="block text-3xl font-bold text-slate-800">65%</span>
                                <span className="text-xs text-slate-500">DTH Rigs</span>
                            </div>
                            {/* CSS only pie chart requires complex gradients or conic paths. 
                    Simulating visual with border for simplicity/mock. 
                    Real chart needs 'recharts' or 'chart.js' */}
                        </div>
                        <div className="space-y-3">
                            {vehicleTypes.map((type) => (
                                <div key={type.name} className="flex items-center">
                                    <span className={`w-3 h-3 rounded-full ${type.color} mr-2`}></span>
                                    <span className="text-sm text-slate-600">{type.name} ({type.value}%)</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Revenue Trend Area */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-slate-800 flex items-center">
                        <TrendingUp className="w-5 h-5 mr-2 text-green-600" /> Revenue Collection Trend
                    </h3>
                    <select className="border border-slate-300 rounded text-sm p-1">
                        <option>Last 6 Months</option>
                        <option>This Year</option>
                    </select>
                </div>
                <div className="h-64 flex items-end space-x-8 px-4 border-b border-l border-slate-200">
                    {[45, 52, 48, 70, 65, 85].map((h, i) => (
                        <div key={i} className="flex-1 flex flex-col justify-end group cursor-pointer">
                            <div
                                className="bg-green-100 border-t-4 border-green-500 hover:bg-green-200 transition-all relative rounded-t-sm"
                                style={{ height: `${h}%` }}
                            >
                                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-bold text-slate-600 opacity-0 group-hover:opacity-100">
                                    ₹{h}L
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between px-4 mt-2 text-xs text-slate-500">
                    <span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span>
                </div>
            </div>

        </div>
    );
};

export default AnalyticsDashboard;
