import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    QrCode,
    Search,
    CheckCircle,
    XCircle,
    AlertOctagon,
    ChevronLeft,
    Camera,
    MapPin,
    FileWarning
} from 'lucide-react';

const FieldVerification = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [scanMode, setScanMode] = useState(false);
    const [result, setResult] = useState(null);

    // Mock Consolidated Database
    const rigDatabase = {
        'RJ-RIG-JA-2025-001': {
            id: 'RJ-RIG-JA-2025-001',
            owner: 'M/S Sharma Drilling Agency',
            status: 'ACTIVE',
            validUntil: '19 Jan 2028',
            vehicle: 'RJ 14 GC 1234',
            district: 'Jaipur'
        },
        'RJ-RIG-SI-2025-045': {
            id: 'RJ-RIG-SI-2025-045',
            owner: 'Hanuman Drillers',
            status: 'SUSPENDED',
            reason: 'Illegal drilling in dark zone',
            vehicle: 'RJ 23 QA 9988',
            district: 'Sikar'
        }
    };

    const handleSearch = () => {
        const data = rigDatabase[searchQuery];
        if (data) {
            setResult(data);
        } else {
            setResult({ status: 'NOT_FOUND' });
        }
        setScanMode(false);
    };

    const simulateScan = () => {
        setScanMode(true);
        setTimeout(() => {
            setSearchQuery('RJ-RIG-JA-2025-001');
            setResult(rigDatabase['RJ-RIG-JA-2025-001']);
            setScanMode(false);
        }, 2000);
    };

    return (
        <div className="max-w-2xl mx-auto pb-10">
            <div className="flex items-center mb-6">
                <button onClick={() => navigate('/enforcement/dashboard')} className="mr-3 p-2 hover:bg-slate-200 rounded-full">
                    <ChevronLeft className="w-5 h-5 text-slate-600" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Field Verification</h1>
                    <p className="text-slate-600">Scan QR or enter Rig ID to verify status</p>
                </div>
            </div>

            {/* Search & Scan Area */}
            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 mb-8">
                <div className="flex flex-col md:flex-row gap-4 mb-4">
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            placeholder="Enter Rig ID (e.g. RJ-RIG-JA...)"
                            className="w-full pl-10 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:border-primary-500 focus:outline-none font-mono uppercase"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <Search className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
                    </div>
                    <button
                        onClick={handleSearch}
                        className="btn-primary"
                    >
                        Verify ID
                    </button>
                </div>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-slate-500">OR</span>
                    </div>
                </div>

                <button
                    onClick={simulateScan}
                    className="w-full mt-4 py-8 border-2 border-dashed border-slate-300 rounded-xl hover:bg-slate-50 hover:border-primary-400 transition-colors flex flex-col items-center justify-center group"
                >
                    {scanMode ? (
                        <div className="flex flex-col items-center animate-pulse">
                            <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                            <span className="font-bold text-primary-600">Scanning Code...</span>
                        </div>
                    ) : (
                        <>
                            <QrCode className="w-12 h-12 text-slate-400 mb-2 group-hover:text-primary-500 transition-colors" />
                            <span className="font-bold text-slate-600 group-hover:text-primary-700">Tap to Scan QR Code</span>
                        </>
                    )}
                </button>
            </div>

            {/* Result Display */}
            {result && (
                <div className="animate-fade-in-up">
                    {result.status === 'NOT_FOUND' ? (
                        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl shadow-sm">
                            <div className="flex items-center mb-2">
                                <XCircle className="w-6 h-6 text-red-600 mr-2" />
                                <h3 className="text-lg font-bold text-red-800">Invalid / Unregistered Rig</h3>
                            </div>
                            <p className="text-red-700">
                                The ID <strong>{searchQuery}</strong> does not exist in the RSGWA database.
                                This rig may be illegal.
                            </p>
                            <button
                                onClick={() => navigate('/enforcement/report-illegal')}
                                className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-red-700 flex items-center"
                            >
                                <AlertOctagon className="w-4 h-4 mr-2" /> Initiate Seizure Report
                            </button>
                        </div>
                    ) : result.status === 'SUSPENDED' ? (
                        <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-xl shadow-sm">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center mb-2">
                                    <AlertOctagon className="w-6 h-6 text-orange-600 mr-2" />
                                    <h3 className="text-lg font-bold text-orange-800">Rig Suspended</h3>
                                </div>
                                <span className="bg-orange-200 text-orange-800 text-xs font-bold px-2 py-1 rounded">
                                    {result.id}
                                </span>
                            </div>
                            <div className="mt-2 space-y-1 text-orange-900 text-sm">
                                <p><strong>Owner:</strong> {result.owner}</p>
                                <p><strong>Reason:</strong> {result.reason}</p>
                                <p><strong>Vehicle:</strong> {result.vehicle}</p>
                            </div>
                            <div className="mt-4 bg-white/50 p-3 rounded text-xs text-orange-800 border border-orange-200">
                                ⚠️ Operation of this rig is strictly prohibited. Impound immediately if found drilling.
                            </div>
                        </div>
                    ) : (
                        <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-xl shadow-sm">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center mb-2">
                                    <CheckCircle className="w-6 h-6 text-green-600 mr-2" />
                                    <h3 className="text-lg font-bold text-green-800">Active & Valid</h3>
                                </div>
                                <span className="bg-green-200 text-green-800 text-xs font-bold px-2 py-1 rounded">
                                    {result.id}
                                </span>
                            </div>
                            <div className="mt-2 grid grid-cols-2 gap-4 text-green-900 text-sm">
                                <div>
                                    <p className="text-xs text-green-700 uppercase">Owner</p>
                                    <p className="font-semibold">{result.owner}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-green-700 uppercase">Valid Until</p>
                                    <p className="font-semibold">{result.validUntil}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-green-700 uppercase">Vehicle</p>
                                    <p className="font-mono">{result.vehicle}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-green-700 uppercase">Registered District</p>
                                    <p className="font-semibold">{result.district}</p>
                                </div>
                            </div>

                            <div className="mt-6 flex space-x-3">
                                <button className="flex-1 bg-white border border-green-200 text-green-700 font-semibold py-2 rounded hover:bg-green-100 flex items-center justify-center text-sm">
                                    <MapPin className="w-4 h-4 mr-2" /> Log Location
                                </button>
                                <button className="flex-1 bg-white border border-green-200 text-green-700 font-semibold py-2 rounded hover:bg-green-100 flex items-center justify-center text-sm">
                                    <Camera className="w-4 h-4 mr-2" /> Add Photo
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default FieldVerification;
