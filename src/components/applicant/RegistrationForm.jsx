import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Check, Upload, Save, AlertCircle, Truck, MapPin, FileCheck, Shield, Info, Calendar } from 'lucide-react';
import clsx from 'clsx';

const RegistrationForm = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        // Step 1: Owner Details
        ownerType: 'INDIVIDUAL',
        name: '',
        firmName: '',
        aadhaar: '',
        pan: '',
        gst: '',
        address: { district: '', tehsil: '', pin: '', addressLine: '' },

        // Step 2: Rig Details
        rigType: [],
        manufacturer: '',
        model: '',
        manufactureYear: '',
        engineHp: '',
        maxDepth: '',
        boreDiameter: '',

        // Step 3: Vehicle Details
        vehicleNo: '',
        chassisNo: '',
        engineNo: '',
        fitnessValidUpto: '',
        insuranceValidUpto: '',
        pollutionValidUpto: '',

        // Step 4: Jurisdiction
        operatingDistricts: [],
        stateAck: false,

        // Step 5: Declarations
        declarations: {
            noDrillingWithoutNoc: false,
            compliance: false,
            gpsConsent: false,
            inspectionConsent: false,
            liability: false
        }
    });

    const steps = [
        { id: 1, title: 'Owner Details', desc: 'Personal & Firm Info', icon: Info },
        { id: 2, title: 'Rig Details', desc: 'Technical Specifics', icon: Shield },
        { id: 3, title: 'Vehicle Info', desc: 'Transport Details', icon: Truck },
        { id: 4, title: 'Jurisdiction', desc: 'Operational Area', icon: MapPin },
        { id: 5, title: 'Declarations', desc: 'Legal Consent', icon: FileCheck }
    ];

    const districts = [
        "Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer", "Bhilwara", "Alwar", "Sikar", "Pali"
    ];

    const handleNext = () => setStep(prev => Math.min(prev + 1, 5));
    const handlePrev = () => setStep(prev => Math.max(prev - 1, 1));

    const handleCheckboxChange = (field, value) => {
        setFormData(prev => {
            const current = prev[field] || [];
            if (current.includes(value)) {
                return { ...prev, [field]: current.filter(item => item !== value) };
            } else {
                return { ...prev, [field]: [...current, value] };
            }
        });
    };

    const handleInputChange = (field, value, nested = null) => {
        if (nested) {
            setFormData(prev => ({
                ...prev,
                [nested]: { ...prev[nested], [field]: value }
            }));
        } else {
            setFormData(prev => ({ ...prev, [field]: value }));
        }
    };

    return (
        <div className="max-w-6xl mx-auto pb-12">

            {/* Header Section */}
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-extrabold text-primary-900 uppercase tracking-tight">New Rig Registration</h1>
                <p className="text-slate-500 mt-2 max-w-2xl mx-auto">
                    Register your drilling rig with the Rajasthan State Ground Water Authority (RSGWA) to operate legally within the state.
                </p>
            </div>

            {/* Progress Stepper - Enhanced */}
            <div className="mb-10">
                <div className="flex items-center justify-between relative px-4 md:px-12">
                    {/* Connecting Line */}
                    <div className="absolute left-10 top-1/2 transform -translate-y-1/2 w-[calc(100%-5rem)] h-1 bg-slate-200 -z-10 rounded-full" />

                    {steps.map((s) => {
                        const Icon = s.icon;
                        const isActive = step >= s.id;
                        const isCurrent = step === s.id;

                        return (
                            <div key={s.id} className="flex flex-col items-center group cursor-pointer" onClick={() => step > s.id && setStep(s.id)}>
                                <div
                                    className={clsx(
                                        "w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-300 shadow-sm z-10",
                                        isActive
                                            ? "bg-primary-600 border-primary-100 text-white"
                                            : "bg-white border-slate-200 text-slate-400 group-hover:border-slate-300"
                                    )}
                                >
                                    {isActive ? <Icon className="w-5 h-5" /> : <span className="font-bold text-lg">{s.id}</span>}
                                </div>
                                <div className="mt-3 text-center hidden md:block">
                                    <span className={clsx(
                                        "block text-sm font-bold uppercase tracking-wider",
                                        isCurrent ? "text-primary-800" : "text-slate-500"
                                    )}>{s.title}</span>
                                    <span className="text-[10px] font-medium text-slate-400">{s.desc}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Main Form Card */}
            <div className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden relative">
                {/* Decorative top bar */}
                <div className="h-1.5 w-full bg-gradient-to-r from-primary-700 via-primary-500 to-primary-700"></div>

                <div className="p-8 min-h-[500px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {/* Step 1: Owner Details */}
                            {step === 1 && (
                                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                                        <div className="bg-primary-50 p-2 rounded-lg text-primary-700">
                                            <Info className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-800">Owner & Firm Information</h3>
                                            <p className="text-sm text-slate-500">Provide details about the rig owner or the registered firm.</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                        <div className="md:col-span-2">
                                            <label className="label-text">Registration Type <span className="text-red-500">*</span></label>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                                                {['INDIVIDUAL', 'PROPRIETORSHIP', 'PARTNERSHIP', 'PVT_LTD'].map((type) => (
                                                    <label key={type} className={clsx(
                                                        "cursor-pointer border-2 rounded-lg p-3 text-center text-sm font-medium transition-all",
                                                        formData.ownerType === type
                                                            ? "border-primary-600 bg-primary-50 text-primary-800"
                                                            : "border-slate-200 hover:border-slate-300 text-slate-600"
                                                    )}>
                                                        <input
                                                            type="radio"
                                                            name="ownerType"
                                                            className="sr-only"
                                                            checked={formData.ownerType === type}
                                                            onChange={() => handleInputChange('ownerType', type)}
                                                        />
                                                        {type.replace('_', ' ')}
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="label-text">Name of Owner / Authorized Person <span className="text-red-500">*</span></label>
                                            <input
                                                type="text"
                                                className="input-field"
                                                placeholder="Enter full name"
                                                value={formData.name}
                                                onChange={(e) => handleInputChange('name', e.target.value)}
                                            />
                                        </div>

                                        <div>
                                            <label className="label-text">Firm / Company Name <span className="text-red-500">*</span></label>
                                            <input
                                                type="text"
                                                className="input-field"
                                                placeholder="Enter registered firm name"
                                                value={formData.firmName}
                                                onChange={(e) => handleInputChange('firmName', e.target.value)}
                                            />
                                        </div>

                                        <div>
                                            <label className="label-text">Aadhaar Number <span className="text-red-500">*</span></label>
                                            <input
                                                type="text"
                                                className="input-field"
                                                placeholder="0000 0000 0000"
                                                maxLength={12}
                                                value={formData.aadhaar}
                                                onChange={(e) => handleInputChange('aadhaar', e.target.value)}
                                            />
                                        </div>

                                        <div>
                                            <label className="label-text">PAN Number <span className="text-red-500">*</span></label>
                                            <input
                                                type="text"
                                                className="input-field uppercase"
                                                placeholder="ABCDE1234F"
                                                maxLength={10}
                                                value={formData.pan}
                                                onChange={(e) => handleInputChange('pan', e.target.value)}
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="label-text">Address <span className="text-red-500">*</span></label>
                                            <input
                                                type="text"
                                                className="input-field mb-3"
                                                placeholder="Street Address / Locality"
                                                value={formData.address.addressLine}
                                                onChange={(e) => handleInputChange('addressLine', e.target.value, 'address')}
                                            />
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                <select
                                                    className="input-field"
                                                    value={formData.address.district}
                                                    onChange={(e) => handleInputChange('district', e.target.value, 'address')}
                                                >
                                                    <option value="">Select District</option>
                                                    {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                                </select>
                                                <input
                                                    type="text"
                                                    className="input-field"
                                                    placeholder="Tehsil"
                                                    value={formData.address.tehsil}
                                                    onChange={(e) => handleInputChange('tehsil', e.target.value, 'address')}
                                                />
                                                <input
                                                    type="text"
                                                    className="input-field"
                                                    placeholder="Pin Code"
                                                    maxLength={6}
                                                    value={formData.address.pin}
                                                    onChange={(e) => handleInputChange('pin', e.target.value, 'address')}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Rig Details */}
                            {step === 2 && (
                                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                                        <div className="bg-primary-50 p-2 rounded-lg text-primary-700">
                                            <Shield className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-800">Rig Technical Specifications</h3>
                                            <p className="text-sm text-slate-500">Enter technical details of the drilling rig unit.</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                        <div className="md:col-span-2">
                                            <label className="label-text">Rig Type(s) <span className="text-red-500">*</span></label>
                                            <div className="flex flex-wrap gap-3 mt-2">
                                                {['DTH', 'Rotary', 'Reverse Rotary', 'Percussion', 'Combination'].map(type => (
                                                    <label key={type} className={clsx(
                                                        "inline-flex items-center px-4 py-2 rounded-full border cursor-pointer transition-all select-none",
                                                        (formData.rigType || []).includes(type)
                                                            ? "bg-primary-600 border-primary-600 text-white shadow-md transform scale-105"
                                                            : "bg-white border-slate-300 text-slate-600 hover:bg-slate-50"
                                                    )}>
                                                        <input
                                                            type="checkbox"
                                                            className="sr-only"
                                                            checked={(formData.rigType || []).includes(type)}
                                                            onChange={() => handleCheckboxChange('rigType', type)}
                                                        />
                                                        <span className="text-sm font-medium">{type}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="label-text">Manufacturer Name</label>
                                            <input type="text" className="input-field" placeholder="e.g. Atlas Copco, PRD, etc." />
                                        </div>
                                        <div>
                                            <label className="label-text">Model Number</label>
                                            <input type="text" className="input-field" placeholder="Enter Model No." />
                                        </div>
                                        <div>
                                            <label className="label-text">Year of Manufacture</label>
                                            <input type="number" className="input-field" placeholder="YYYY" min="1990" max="2026" />
                                        </div>
                                        <div>
                                            <label className="label-text">Compressor / Engine HP</label>
                                            <input type="text" className="input-field" placeholder="e.g. 450 HP" />
                                        </div>
                                        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-slate-50 rounded-lg border border-slate-100">
                                            <div>
                                                <label className="label-text">Max Drilling Depth (Meters) <span className="text-red-500">*</span></label>
                                                <div className="relative">
                                                    <input type="number" className="input-field pr-10" placeholder="0" />
                                                    <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-bold">MTR</span>
                                                </div>
                                            </div>
                                            <div>
                                                <label className="label-text">Max Bore Diameter (Inches) <span className="text-red-500">*</span></label>
                                                <div className="relative">
                                                    <input type="number" className="input-field pr-10" placeholder="0" />
                                                    <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-bold">INCH</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Vehicle Details - NEW IMPLEMENTATION */}
                            {step === 3 && (
                                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                                        <div className="bg-primary-50 p-2 rounded-lg text-primary-700">
                                            <Truck className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-800">Vehicle / Mounting Information</h3>
                                            <p className="text-sm text-slate-500">Details of the vehicle on which the rig is mounted.</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                        <div>
                                            <label className="label-text">Vehicle Registration No. (RJ-XX) <span className="text-red-500">*</span></label>
                                            <input
                                                type="text"
                                                className="input-field uppercase font-mono"
                                                placeholder="RJ-14-XX-0000"
                                                value={formData.vehicleNo}
                                                onChange={(e) => handleInputChange('vehicleNo', e.target.value)}
                                            />
                                        </div>

                                        <div>
                                            <label className="label-text">Chassis Number</label>
                                            <input
                                                type="text"
                                                className="input-field uppercase"
                                                placeholder="Enter Chassis No."
                                                value={formData.chassisNo}
                                                onChange={(e) => handleInputChange('chassisNo', e.target.value)}
                                            />
                                        </div>

                                        <div>
                                            <label className="label-text">Engine Number</label>
                                            <input
                                                type="text"
                                                className="input-field uppercase"
                                                placeholder="Enter Engine No."
                                                value={formData.engineNo}
                                                onChange={(e) => handleInputChange('engineNo', e.target.value)}
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wide border-b border-slate-200 pb-2 mb-4 mt-2">Compliance Documents Validity</h4>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                <div>
                                                    <label className="label-text">Fitness Certificate Valid Upto</label>
                                                    <div className="relative">
                                                        <input
                                                            type="date"
                                                            className="input-field pl-9"
                                                            min={new Date().toISOString().split('T')[0]}
                                                            value={formData.fitnessValidUpto}
                                                            onChange={(e) => handleInputChange('fitnessValidUpto', e.target.value)}
                                                        />
                                                        <Calendar className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-400" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="label-text">Insurance Valid Upto</label>
                                                    <div className="relative">
                                                        <input
                                                            type="date"
                                                            className="input-field pl-9"
                                                            min={new Date().toISOString().split('T')[0]}
                                                            value={formData.insuranceValidUpto}
                                                            onChange={(e) => handleInputChange('insuranceValidUpto', e.target.value)}
                                                        />
                                                        <Calendar className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-400" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="label-text">PUC Valid Upto</label>
                                                    <div className="relative">
                                                        <input
                                                            type="date"
                                                            className="input-field pl-9"
                                                            min={new Date().toISOString().split('T')[0]}
                                                            value={formData.pollutionValidUpto}
                                                            onChange={(e) => handleInputChange('pollutionValidUpto', e.target.value)}
                                                        />
                                                        <Calendar className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-400" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="md:col-span-2 mt-2">
                                            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start">
                                                <Info className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
                                                <p className="text-sm text-blue-800">
                                                    You will need to upload scanned copies of RC, Fitness Certificate, and Insurance Policy in the document upload section after submitting this form.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 4: Jurisdiction - NEW IMPLEMENTATION */}
                            {step === 4 && (
                                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                                        <div className="bg-primary-50 p-2 rounded-lg text-primary-700">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-800">Operational Jurisdiction</h3>
                                            <p className="text-sm text-slate-500">Select the districts where you intend to operate this rig.</p>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <label className="flex items-center space-x-2 mb-4">
                                                <input
                                                    type="checkbox"
                                                    className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                                                    checked={formData.operatingDistricts.length === districts.length}
                                                    onChange={(e) => {
                                                        if (e.target.checked) setFormData(p => ({ ...p, operatingDistricts: districts }));
                                                        else setFormData(p => ({ ...p, operatingDistricts: [] }));
                                                    }}
                                                />
                                                <span className="text-sm font-bold text-slate-800">Select All Districts (State-wide Operation)</span>
                                            </label>

                                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                                                {districts.map(dist => (
                                                    <label key={dist} className={clsx(
                                                        "flex items-center p-3 rounded-md border cursor-pointer transition-colors",
                                                        formData.operatingDistricts.includes(dist)
                                                            ? "bg-primary-50 border-primary-300"
                                                            : "bg-white border-slate-200 hover:bg-slate-50"
                                                    )}>
                                                        <input
                                                            type="checkbox"
                                                            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                                                            checked={formData.operatingDistricts.includes(dist)}
                                                            onChange={() => handleCheckboxChange('operatingDistricts', dist)}
                                                        />
                                                        <span className={clsx(
                                                            "ml-2 text-sm",
                                                            formData.operatingDistricts.includes(dist) ? "font-semibold text-primary-900" : "text-slate-600"
                                                        )}>{dist}</span>
                                                    </label>
                                                ))}
                                            </div>

                                            <div className="mt-3 text-right text-xs text-slate-500">
                                                {formData.operatingDistricts.length} districts selected
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 5: Declarations */}
                            {step === 5 && (
                                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
                                        <div className="bg-red-50 p-2 rounded-lg text-red-600">
                                            <FileCheck className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-800">Mandatory Declarations</h3>
                                            <p className="text-sm text-slate-500">Please read and acknowledge the following legal declarations.</p>
                                        </div>
                                    </div>

                                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 space-y-4">
                                        {[
                                            { key: 'noDrillingWithoutNoc', text: "I declare that I will NOT undertake any drilling activity without verifying a valid NOC from the Authority (RSGWA)." },
                                            { key: 'compliance', text: "I will strictly comply with all provisions of the Rajasthan State Groundwater Act and Rules made thereunder." },
                                            { key: 'gpsConsent', text: "I consent to the installation of GPS/Telemetry devices on my rig for real-time tracking by the department." },
                                            { key: 'inspectionConsent', text: "I agree to allow inspection of my rig and vehicle by authorized officers at any time and place." },
                                            { key: 'liability', text: "I understand that any false information provided herein will lead to cancellation of registration, seizure of the rig, and legal action." }
                                        ].map((item) => (
                                            <div key={item.key} className="flex items-start">
                                                <div className="flex items-center h-5">
                                                    <input
                                                        id={item.key}
                                                        type="checkbox"
                                                        className="h-5 w-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500 cursor-pointer"
                                                        checked={formData.declarations[item.key]}
                                                        onChange={() => setFormData(p => ({
                                                            ...p,
                                                            declarations: { ...p.declarations, [item.key]: !p.declarations[item.key] }
                                                        }))}
                                                    />
                                                </div>
                                                <div className="ml-3 text-sm">
                                                    <label htmlFor={item.key} className="font-medium text-slate-800 cursor-pointer hover:text-primary-800 transition-colors">
                                                        {item.text}
                                                    </label>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-center p-4 bg-slate-50 rounded-lg text-sm text-slate-500 text-center">
                                        Before submitting, please ensure all details are correct. You will be asked to make a nominal registration application payment of ₹500 in the next step.
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer / Action Bar */}
                <div className="bg-slate-50 px-8 py-5 border-t border-slate-200 flex justify-between items-center">
                    <button
                        onClick={handlePrev}
                        disabled={step === 1}
                        className="px-5 py-2.5 border border-slate-300 rounded-md text-slate-700 font-medium hover:bg-white hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed flex items-center transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4 mr-2" /> Previous Step
                    </button>

                    <div className="flex space-x-3">
                        <button className="px-5 py-2.5 bg-white border border-slate-300 rounded-md text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                            Save Draft
                        </button>

                        {step < 5 ? (
                            <button
                                onClick={handleNext}
                                className="px-6 py-2.5 bg-primary-900 text-white rounded-md font-medium hover:bg-primary-800 flex items-center shadow-md shadow-primary-900/10 transition-colors"
                            >
                                Next Step <ChevronRight className="w-4 h-4 ml-2" />
                            </button>
                        ) : (
                            <button
                                className="px-8 py-2.5 bg-green-600 text-white rounded-md font-bold hover:bg-green-700 flex items-center shadow-lg shadow-green-600/20 transition-all transform hover:scale-[1.02]"
                            >
                                Submit Application <Save className="w-4 h-4 ml-2" />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegistrationForm;
