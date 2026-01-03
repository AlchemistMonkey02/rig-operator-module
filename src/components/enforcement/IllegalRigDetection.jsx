import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Camera,
    MapPin,
    ChevronLeft,
    AlertTriangle,
    Upload,
    Send
} from 'lucide-react';

const IllegalRigDetection = () => {
    const navigate = useNavigate();
    const [photos, setPhotos] = useState([]);

    const handlePhotoUpload = (e) => {
        if (e.target.files[0]) {
            setPhotos([...photos, URL.createObjectURL(e.target.files[0])]);
        }
    };

    return (
        <div className="max-w-3xl mx-auto pb-10">
            <div className="flex items-center mb-6">
                <button onClick={() => navigate('/enforcement/dashboard')} className="mr-3 p-2 hover:bg-slate-200 rounded-full">
                    <ChevronLeft className="w-5 h-5 text-slate-600" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-red-700">Report Illegal Rig</h1>
                    <p className="text-slate-600">Submit evidence of unauthorized drilling activity</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">

                <div className="bg-red-50 p-4 rounded-lg flex items-start mb-6">
                    <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
                    <p className="text-sm text-red-800">
                        Ensure safety first. Capture evidence from a safe distance. Geo-location will be automatically stamped on submission.
                    </p>
                </div>

                <div className="space-y-6">
                    {/* Location */}
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex items-center justify-between">
                        <div>
                            <label className="text-xs text-slate-500 uppercase font-bold">Current Location</label>
                            <p className="font-mono font-medium text-slate-800">26.9124° N, 75.7873° E</p>
                            <p className="text-xs text-slate-500">Accuracy: ±5m</p>
                        </div>
                        <button className="bg-white p-2 rounded-full shadow-sm text-primary-600 hover:text-primary-800 hover:bg-primary-50">
                            <MapPin className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Evidence Upload */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Visual Evidence (Photos/Videos)</label>
                        <div className="grid grid-cols-3 gap-4">
                            {photos.map((src, idx) => (
                                <div key={idx} className="aspect-square rounded-lg bg-slate-100 overflow-hidden border border-slate-200 relative">
                                    <img src={src} className="w-full h-full object-cover" />
                                </div>
                            ))}

                            <label className="aspect-square rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 hover:border-primary-400 transition-colors">
                                <Camera className="w-6 h-6 text-slate-400 mb-2" />
                                <span className="text-xs text-slate-500">Add Photo</span>
                                <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                            </label>
                        </div>
                    </div>

                    {/* Details Form */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="label-text">Vehicle Number (if visible)</label>
                            <input type="text" className="input-field" placeholder="RJ XX XX XXXX" />
                        </div>
                        <div>
                            <label className="label-text">Owner Name (if known)</label>
                            <input type="text" className="input-field" placeholder="Owner / Operator Name" />
                        </div>
                    </div>

                    <div>
                        <label className="label-text">Remarks / Incident Description</label>
                        <textarea rows="4" className="input-field" placeholder="Describe the activity, type of rig, and any other observations..."></textarea>
                    </div>

                    <div className="pt-4">
                        <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg shadow-lg shadow-red-200 transition-all flex items-center justify-center">
                            <Send className="w-5 h-5 mr-2" /> Submit Violation Report
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IllegalRigDetection;
