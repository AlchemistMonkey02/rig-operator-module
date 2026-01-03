import React from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';

const Guidelines = () => {
    const docs = [
        { title: 'Standard Operating Procedure (SOP) for Rig Registration', date: '01 Jan 2025', size: '2.4 MB' },
        { title: 'Guidelines for Installation of Telemetry/GPS on Rigs', date: '15 Dec 2024', size: '1.1 MB' },
        { title: 'Rajasthan Ground Water Management Act, 2024', date: '10 Nov 2024', size: '4.5 MB' },
        { title: 'List of Prohibited Areas for Borewell Drilling', date: '05 Jan 2025', size: '0.8 MB' },
    ];

    return (
        <div className="max-w-5xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-8">Instructions & Guidelines</h2>

            <div className="grid grid-cols-1 gap-4">
                {docs.map((doc, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between group hover:border-primary-300 transition-colors">
                        <div className="flex items-start">
                            <div className="bg-red-50 p-3 rounded-lg mr-6 hidden sm:block">
                                <FileText className="w-8 h-8 text-red-500" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-800 group-hover:text-primary-700 transition-colors">{doc.title}</h3>
                                <div className="flex items-center space-x-4 mt-2 text-xs font-bold text-slate-400 uppercase tracking-wide">
                                    <span>Published: {doc.date}</span>
                                    <span>•</span>
                                    <span>PDF Size: {doc.size}</span>
                                </div>
                            </div>
                        </div>
                        <button className="mt-4 md:mt-0 px-6 py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold uppercase border border-slate-200 hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all flex items-center">
                            Download <Download className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-12 bg-slate-900 rounded-2xl p-8 text-center text-white">
                <h3 className="text-2xl font-bold mb-2">Need Technical Assistance?</h3>
                <p className="text-slate-400 mb-6">Our support team is available during working hours (10 AM - 5 PM)</p>
                <div className="flex justify-center gap-4">
                    <button className="bg-white text-slate-900 px-6 py-3 rounded-lg font-bold uppercase tracking-wide hover:bg-slate-100 transition-colors">Contact Helpdesk</button>
                    <button className="border border-slate-600 text-white px-6 py-3 rounded-lg font-bold uppercase tracking-wide hover:bg-slate-800 transition-colors flex items-center">
                        Video Tutorials <ExternalLink className="w-4 h-4 ml-2" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Guidelines;
