import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    MapPin,
    Camera,
    CheckCircle,
    XCircle,
    ChevronLeft,
    Save,
    Navigation,
    AlertTriangle
} from 'lucide-react';

const InspectionModule = () => {
    const { applicationId } = useParams();
    const navigate = useNavigate();
    const [location, setLocation] = useState(null);
    const [loadingLocation, setLoadingLocation] = useState(false);

    const [checklist, setChecklist] = useState({
        serialMatch: null, // true/false
        engineMatch: null,
        gpsInstalled: null,
        safetyGear: null,
        pollutionControl: null
    });

    const [photos, setPhotos] = useState({
        front: null,
        side: null,
        serialPlate: null,
        gpsDevice: null
    });

    const [remarks, setRemarks] = useState('');

    // Mock Application Data
    const appData = {
        id: applicationId || "APP-2025-038",
        applicant: "Global Water Solutions",
        siteAddress: "Plot 12, Ind. Area, Sanganer, Jaipur",
        rigModel: "Atlas Copco DTH",
        expectedSerial: "AC-2023-9988",
        expectedEngine: "Cummins 350HP"
    };

    const captureLocation = () => {
        setLoadingLocation(true);
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                setLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                    accuracy: position.coords.accuracy
                });
                setLoadingLocation(false);
            }, (error) => {
                console.error("Error getting location", error);
                // Fallback for demo/dev if geolocation fails or denied
                setTimeout(() => {
                    setLocation({ lat: 26.9124, lng: 75.7873, accuracy: 15 });
                    setLoadingLocation(false);
                }, 1000);
            });
        } else {
            setLoadingLocation(false);
            alert("Geolocation not supported");
        }
    };

    const handleChecklist = (key, value) => {
        setChecklist(prev => ({ ...prev, [key]: value }));
    };

    const handlePhotoUpload = (key) => {
        // Simulate photo capture/upload
        const timestamp = new Date().toLocaleString();
        setPhotos(prev => ({
            ...prev,
            [key]: {
                url: 'placeholder_url',
                timestamp,
                lat: location?.lat || '26.9124',
                lng: location?.lng || '75.7873'
            }
        }));
    };

    const isFormComplete = location &&
        Object.values(checklist).every(v => v !== null) &&
        Object.values(photos).every(v => v !== null);

    return (
        <div className="max-w-4xl mx-auto pb-10">
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center">
                    <button onClick={() => navigate('/dgo/dashboard')} className="mr-3 p-2 hover:bg-slate-200 rounded-full">
                        <ChevronLeft className="w-5 h-5 text-slate-600" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Physical Inspection Report</h1>
                        <p className="text-slate-600">Verification for App ID: <span className="font-mono font-bold">{appData.id}</span></p>
                    </div>
                </div>
                <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-lg border border-blue-100">
                    <Navigation className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">Field Mode Active</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column: Details & GPS */}
                <div className="space-y-6">
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 border-b pb-2">Rig Details to Verify</h3>
                        <div className="space-y-3 text-sm">
                            <div>
                                <label className="text-slate-500 block text-xs uppercase">Applicant</label>
                                <span className="font-medium">{appData.applicant}</span>
                            </div>
                            <div>
                                <label className="text-slate-500 block text-xs uppercase">Inspection Site</label>
                                <span className="font-medium">{appData.siteAddress}</span>
                            </div>
                            <div>
                                <label className="text-slate-500 block text-xs uppercase">Rig Model</label>
                                <span className="font-medium">{appData.rigModel}</span>
                            </div>
                            <div className="bg-slate-50 p-2 rounded border border-slate-200">
                                <label className="text-slate-500 block text-xs uppercase">Expected Serial No.</label>
                                <span className="font-mono font-bold text-slate-800">{appData.expectedSerial}</span>
                            </div>
                            <div className="bg-slate-50 p-2 rounded border border-slate-200">
                                <label className="text-slate-500 block text-xs uppercase">Expected Engine No.</label>
                                <span className="font-mono font-bold text-slate-800">{appData.expectedEngine}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                            <MapPin className="w-4 h-4 mr-2 text-primary-600" /> Geo-Tagging
                        </h3>

                        {!location ? (
                            <div className="text-center py-6">
                                <button
                                    onClick={captureLocation}
                                    disabled={loadingLocation}
                                    className="btn-primary w-full flex justify-center items-center"
                                >
                                    {loadingLocation ? 'Acquiring Satellite Fix...' : 'Capture Current Location'}
                                </button>
                                <p className="text-xs text-slate-400 mt-2">Stand near the rig for accuracy</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <div className="bg-green-50 border border-green-200 p-3 rounded-lg flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-bold text-green-800">Location Locked</p>
                                        <p className="text-xs text-green-700 font-mono mt-1">
                                            Lat: {location.lat.toFixed(6)}<br />
                                            Lng: {location.lng.toFixed(6)}<br />
                                            Acc: ±{location.accuracy.toFixed(1)}m
                                        </p>
                                    </div>
                                </div>
                                <button onClick={captureLocation} className="text-xs text-primary-600 hover:text-primary-800 underline w-full text-center">
                                    Update Location
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Middle: Checklist */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-2">
                    <h3 className="font-bold text-slate-800 mb-6 border-b pb-2">Inspection Checklist</h3>

                    <div className="space-y-6">
                        {[
                            { id: 'serialMatch', label: 'Does the Chassis/Serial Number match?', critical: true },
                            { id: 'engineMatch', label: 'Does the Engine Number match?', critical: true },
                            { id: 'gpsInstalled', label: 'Is a functional GPS/Telemetry device installed?', critical: true },
                            { id: 'safetyGear', label: 'Are basic safety gears (Helmet, Boots) available?', critical: false },
                            { id: 'pollutionControl', label: 'Is the vehicle satisfying pollution norms (PUC)?', critical: false }
                        ].map((item) => (
                            <div key={item.id} className="flex items-center justify-between border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                                <div className="flex-1 pr-4">
                                    <p className="font-medium text-slate-800 text-sm">{item.label}</p>
                                    {item.critical && <span className="text-[10px] text-red-500 font-bold uppercase tracking-wider">Critical Compliance</span>}
                                </div>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => handleChecklist(item.id, true)}
                                        className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${checklist[item.id] === true
                                                ? 'bg-green-600 text-white shadow-lg shadow-green-200'
                                                : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                                            }`}
                                    >
                                        Yes
                                    </button>
                                    <button
                                        onClick={() => handleChecklist(item.id, false)}
                                        className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${checklist[item.id] === false
                                                ? 'bg-red-600 text-white shadow-lg shadow-red-200'
                                                : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                                            }`}
                                    >
                                        No
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Photo Evidence */}
                    <div className="mt-8">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                            <Camera className="w-4 h-4 mr-2 text-primary-600" /> Photo Evidence (Geo-tagged)
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { id: 'front', label: 'Front View' },
                                { id: 'side', label: 'Side View' },
                                { id: 'serialPlate', label: 'Serial Plate' },
                                { id: 'gpsDevice', label: 'GPS Device' }
                            ].map((photo) => (
                                <div key={photo.id}
                                    onClick={() => handlePhotoUpload(photo.id)}
                                    className={`aspect-square rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors relative overflow-hidden group ${photos[photo.id]
                                            ? 'border-green-500 bg-green-50'
                                            : 'border-slate-300 hover:border-primary-400 hover:bg-slate-50'
                                        }`}
                                >
                                    {photos[photo.id] ? (
                                        <>
                                            <img src="/placeholder-rig.jpg" className="absolute inset-0 w-full h-full object-cover opacity-60" onError={(e) => e.target.style.display = 'none'} />
                                            <div className="z-10 bg-green-500 text-white rounded-full p-1 mb-1">
                                                <CheckCircle className="w-5 h-5" />
                                            </div>
                                            <span className="z-10 text-[10px] font-bold text-green-900 bg-white/80 px-2 rounded backdrop-blur-sm">Captured</span>
                                        </>
                                    ) : (
                                        <>
                                            <Camera className="w-6 h-6 text-slate-400 mb-2 group-hover:text-primary-500" />
                                            <span className="text-xs text-center text-slate-500 font-medium">{photo.label}</span>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Final Outcome */}
                    <div className="mt-8 pt-6 border-t border-slate-200">
                        <label className="block text-sm font-bold text-slate-700 mb-2">Final Inspection Remarks</label>
                        <textarea
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                            className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
                            rows="3"
                            placeholder="Enter detailed observations regarding the rig's condition and compliance..."
                        ></textarea>

                        <div className="mt-6 flex justify-end space-x-4">
                            <button className="px-6 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50">
                                Save Draft
                            </button>
                            <button
                                disabled={!isFormComplete}
                                className="px-6 py-2.5 rounded-lg bg-primary-600 text-white font-bold hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-900/20 flex items-center"
                            >
                                <Save className="w-4 h-4 mr-2" /> Submit Inspection Report
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default InspectionModule;
