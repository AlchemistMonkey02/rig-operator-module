import { Download, Share2, Shield, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { generateLicensePDF } from '../../utils/pdfGenerator';

const LicenseDownload = () => {
    // Mock Data
    const licenseData = {
        licenseNo: 'RJ-RIG-JA-2025-001',
        ownerName: 'M/S SHARMA DRILLING AGENCY',
        ownerProp: 'Prop. Rajesh Sharma',
        address: 'Plot No. 45, Industrial Area, Phase-III, Jaipur, Rajasthan - 302022',
        rigType: 'DTH & Rotary Combo',
        manuYear: '2023',
        chassisNo: 'ABC-99887766',
        engineNo: 'ENG-2023-101',
        vehicleNo: 'RJ 14 GC 1234',
        validFrom: '20 Jan 2025',
        validUntil: '19 Jan 2028',
        jurisdiction: 'Jaipur, Sikar, Alwar, Dausa',
        capacity: '300'
    };

    const handleDownload = () => {
        generateLicensePDF(licenseData);
    };

    return (
        <div className="max-w-3xl mx-auto pb-10">
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">My Digital License</h1>
                    <p className="text-slate-600">Official Drilling Permit issued by RSGWA</p>
                </div>
                <div className="flex space-x-3">
                    <button className="btn-secondary flex items-center text-sm">
                        <Share2 className="w-4 h-4 mr-2" /> Share
                    </button>
                    <button
                        onClick={handleDownload}
                        className="btn-primary flex items-center text-sm shadow-indigo-200"
                    >
                        <Download className="w-4 h-4 mr-2" /> Download PDF
                    </button>
                </div>
            </div>

            {/* Digital License Card */}
            <div className="bg-white rounded-lg shadow-xl border-2 border-slate-800 overflow-hidden relative print:border-none">
                {/* Header */}
                <div className="bg-slate-800 text-white p-6 flex items-center justify-between">
                    <div className="flex items-center">
                        <div className="h-12 w-12 bg-white rounded-full p-1 mr-4 flex items-center justify-center">
                            <Shield className="w-8 h-8 text-slate-800" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold">RAJASTHAN STATE GROUND WATER AUTHORITY</h2>
                            <p className="text-xs text-indigo-200 tracking-wider uppercase">Government of Rajasthan</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-indigo-300">License Number</p>
                        <p className="font-mono text-xl font-bold tracking-widest">{licenseData.licenseNo}</p>
                    </div>
                </div>

                {/* Body */}
                <div className="p-8 relative">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide mb-1">Issued To</h3>
                            <p className="text-xl font-bold text-slate-900">{licenseData.ownerName}</p>
                            <p className="text-slate-600">{licenseData.ownerProp}</p>
                            <p className="text-slate-600 text-sm mt-1 w-64">{licenseData.address}</p>
                        </div>
                        <div className="border-2 border-slate-900 p-1 bg-white">
                            <QRCodeSVG
                                value={`https://rsgwa.rajasthan.gov.in/verify/${licenseData.licenseNo}`}
                                size={96}
                                fgColor="#1e293b"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 mb-8">
                        <div>
                            <table className="w-full text-sm">
                                <tbody>
                                    <tr className="border-b border-slate-100">
                                        <td className="py-2 text-slate-500">Rig Type</td>
                                        <td className="py-2 font-semibold text-slate-800 text-right">{licenseData.rigType}</td>
                                    </tr>
                                    <tr className="border-b border-slate-100">
                                        <td className="py-2 text-slate-500">Manu. Year</td>
                                        <td className="py-2 font-semibold text-slate-800 text-right">{licenseData.manuYear}</td>
                                    </tr>
                                    <tr className="border-b border-slate-100">
                                        <td className="py-2 text-slate-500">Chassis No.</td>
                                        <td className="py-2 font-semibold text-slate-800 text-right">{licenseData.chassisNo}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div>
                            <table className="w-full text-sm">
                                <tbody>
                                    <tr className="border-b border-slate-100">
                                        <td className="py-2 text-slate-500">Issue Date</td>
                                        <td className="py-2 font-semibold text-slate-800 text-right">{licenseData.validFrom}</td>
                                    </tr>
                                    <tr className="border-b border-slate-100">
                                        <td className="py-2 text-slate-500">Valid Until</td>
                                        <td className="py-2 font-semibold text-slate-800 text-right">{licenseData.validUntil}</td>
                                    </tr>
                                    <tr className="border-b border-slate-100">
                                        <td className="py-2 text-slate-500">Vehicle No.</td>
                                        <td className="py-2 font-semibold text-slate-800 text-right">{licenseData.vehicleNo}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-8">
                        <h4 className="font-bold text-slate-800 text-sm mb-2">Authorized Jurisdiction</h4>
                        <div className="flex flex-wrap gap-2 text-sm text-slate-700">
                            {licenseData.jurisdiction.split(', ').map(d => (
                                <span key={d} className="bg-white px-3 py-1 rounded border border-slate-300 font-semibold">
                                    {d}
                                </span>
                            ))}
                            <span className="px-3 py-1 text-xs text-slate-500 italic flex items-center">
                                + State-wide permits subject to NOC
                            </span>
                        </div>
                    </div>

                    <div className="flex justify-between items-end mt-12 border-t border-slate-200 pt-6">
                        <div className="text-xs text-slate-400">
                            Digitally Signed by<br />
                            <strong>Member Secretary</strong><br />
                            Rajasthan State Ground Water Authority
                        </div>
                        <div className="flex items-center text-green-600 font-bold border-2 border-green-600 px-3 py-1 rounded uppercase text-xs -rotate-6">
                            <CheckCircle className="w-4 h-4 mr-1" /> Active License
                        </div>
                    </div>
                </div>

                <div className="bg-slate-100 px-8 py-3 text-center border-t border-slate-200">
                    <p className="text-xs text-slate-500">Verify this license by scanning the QR code or visiting rsgwa.rajasthan.gov.in/verify</p>
                </div>
            </div>

            <div className="mt-8 text-center">
                <Link to="/applicant/dashboard" className="text-primary-600 hover:text-primary-800 font-medium">Return to Dashboard</Link>
            </div>
        </div>
    );
};

export default LicenseDownload;
