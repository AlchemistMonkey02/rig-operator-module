import React from 'react';
import { ArrowRight, CheckCircle, FileText, Upload, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

const RigRegistrationInfo = () => {
    const steps = [
        { title: 'Create Account', desc: 'Sign up as a Rig Owner or Agency on the portal.', icon: FileText },
        { title: 'Upload Docs', desc: 'Submit vehicle registration, insurance, and fitness proofs.', icon: Upload },
        { title: 'Pay Fees', desc: 'Pay the requisite registration fees online.', icon: CreditCard },
        { title: 'Get Digital Permit', desc: 'Receive QR-coded digital permit upon approval.', icon: CheckCircle },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <span className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-2 block">For Rig Owners</span>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-tight mb-6">
                        Rig Registration & <br /> Itinerant Drilling Permits
                    </h1>
                    <p className="text-lg text-slate-600 leading-relaxed mb-8">
                        As per the Rajasthan Ground Water Management Act, all drilling rigs operating within the state must be registered with the RSGWA. Operating without a valid permit is a punishable offense.
                    </p>

                    <div className="space-y-4 mb-10">
                        {['Mandatory GPS Installation', 'Annual Renewal Required', 'Digital Movement Tracking', 'Compliance with GW Rules'].map((item, i) => (
                            <div key={i} className="flex items-center text-slate-700 font-medium">
                                <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                                {item}
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/register" className="bg-primary-600 text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wide hover:bg-primary-700 hover:scale-105 transition-all shadow-xl shadow-primary-600/30 flex items-center justify-center">
                            Register Your Rig Now <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                        <Link to="/public/guidelines" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-lg font-bold uppercase tracking-wide hover:bg-slate-50 transition-colors flex items-center justify-center">
                            View Guidelines
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {steps.map((step, index) => (
                        <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all group">
                            <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
                                <step.icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RigRegistrationInfo;
