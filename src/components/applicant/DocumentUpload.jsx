import { useState } from 'react';
import { Upload, X, FileText, CheckCircle, AlertCircle, ArrowRight, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DocumentUpload = () => {
    const navigate = useNavigate();
    const [files, setFiles] = useState({
        ownerId: null,
        vehicleRc: null,
        rigPhotoFront: null,
        rigPhotoSide: null,
        insurance: null
    });

    const documents = [
        { id: 'ownerId', label: 'Owner ID Proof (Aadhaar/PAN)', type: 'PDF/JPG' },
        { id: 'vehicleRc', label: 'Vehicle Registration Certificate (RC)', type: 'PDF/JPG' },
        { id: 'rigPhotoFront', label: 'Rig Photograph (Front View)', type: 'JPG/PNG' },
        { id: 'rigPhotoSide', label: 'Rig Photograph (Side View)', type: 'JPG/PNG' },
        { id: 'insurance', label: 'Valid Insurance Document', type: 'PDF' },
    ];

    const handleFileChange = (e, docId) => {
        const file = e.target.files[0];
        if (file) {
            // Simulate upload progress
            setFiles(prev => ({ ...prev, [docId]: { file, status: 'uploading', progress: 0 } }));

            let progress = 0;
            const interval = setInterval(() => {
                progress += 10;
                setFiles(prev => ({
                    ...prev,
                    [docId]: { ...prev[docId], progress, status: progress === 100 ? 'done' : 'uploading' }
                }));
                if (progress === 100) clearInterval(interval);
            }, 200);
        }
    };

    const removeFile = (docId) => {
        setFiles(prev => ({ ...prev, [docId]: null }));
    };

    const allUploaded = documents.every(doc => files[doc.id]?.status === 'done');

    return (
        <div className="max-w-4xl mx-auto pb-10">
            <div className="mb-8">
                <button onClick={() => navigate('/applicant/apply')} className="text-slate-500 hover:text-slate-700 flex items-center mb-4 text-sm">
                    <ChevronLeft className="w-4 h-4 mr-1" /> Back to Form
                </button>
                <h1 className="text-2xl font-bold text-slate-800">Upload Documents</h1>
                <p className="text-slate-600">Please upload clear copies of the following mandatory documents.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {documents.map((doc) => (
                    <div key={doc.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-semibold text-slate-800">{doc.label}</h3>
                                <p className="text-xs text-slate-500 uppercase mt-1">Format: {doc.type} • Max: 5MB</p>
                            </div>
                            {files[doc.id]?.status === 'done' ? (
                                <CheckCircle className="w-6 h-6 text-green-500" />
                            ) : (
                                <div className="w-6 h-6 rounded-full border-2 border-slate-200" />
                            )}
                        </div>

                        {!files[doc.id] ? (
                            <label className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 hover:border-primary-400 transition-colors group">
                                <Upload className="w-8 h-8 text-slate-400 group-hover:text-primary-500 mb-2" />
                                <span className="text-sm text-slate-600 font-medium group-hover:text-primary-600">Click to Upload</span>
                                <input
                                    type="file"
                                    className="hidden"
                                    onChange={(e) => handleFileChange(e, doc.id)}
                                    accept={doc.type === 'PDF' ? '.pdf' : '.jpg,.jpeg,.png,.pdf'}
                                />
                            </label>
                        ) : (
                            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center overflow-hidden">
                                        <FileText className="w-5 h-5 text-primary-500 mr-2 flex-shrink-0" />
                                        <span className="text-sm font-medium text-slate-700 truncate max-w-[150px]">
                                            {files[doc.id].file.name}
                                        </span>
                                    </div>
                                    <button onClick={() => removeFile(doc.id)} className="text-slate-400 hover:text-red-500">
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>

                                {files[doc.id].status === 'uploading' && (
                                    <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                                        <div
                                            className="bg-primary-600 h-1.5 rounded-full transition-all duration-300"
                                            style={{ width: `${files[doc.id].progress}%` }}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                <p className="text-sm text-blue-800">
                    Ensure all documents are clearly visible. Identification numbers on IDs and RCs must be legible to avoid rejection during scrutiny.
                </p>
            </div>

            <div className="mt-8 flex justify-end">
                <button
                    onClick={() => navigate('/applicant/payment')}
                    disabled={!allUploaded}
                    className="btn-primary flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Proceed to Payment <ArrowRight className="w-4 h-4 ml-2" />
                </button>
            </div>
        </div>
    );
};

export default DocumentUpload;
