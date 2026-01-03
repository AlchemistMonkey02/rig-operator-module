import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Phone, Mail, Globe, ChevronRight } from 'lucide-react';

const PublicLayout = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
            {/* Government Header Strip */}
            <div className="bg-white border-b border-primary-500 py-3 px-6 shadow-md z-20 sticky top-0">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/8/86/Emblem_of_Rajasthan.svg"
                            alt="Govt of Rajasthan"
                            className="h-14 w-auto drop-shadow-sm"
                        />
                        <div>
                            <h1 className="text-xl font-black text-primary-900 uppercase leading-none tracking-tight">Ground Water Department</h1>
                            <p className="text-sm font-bold text-slate-600 uppercase tracking-widest mt-1">Government of Rajasthan</p>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center space-x-6">
                        <div className="text-right">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Helpline</p>
                            <p className="text-lg font-black text-primary-600 leading-tight">1800-180-6009</p>
                        </div>
                        <Link to="/login" className="bg-primary-600 text-white px-5 py-2 rounded shadow-lg shadow-primary-600/20 text-xs font-bold uppercase hover:bg-primary-700 hover:-translate-y-0.5 transition-all">
                            Portal Login
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Navigation Bar */}
            <div className="bg-slate-900 text-white py-3 shadow-inner">
                <div className="max-w-7xl mx-auto px-6 flex items-center space-x-8 text-xs font-bold uppercase tracking-wide">
                    <Link to="/public/rig-registration" className="hover:text-primary-400 transition-colors">Rig Registration</Link>
                    <Link to="/public/registered-agencies" className="hover:text-primary-400 transition-colors">Registered Agencies</Link>
                    <Link to="/public/renewal-compliance" className="hover:text-primary-400 transition-colors">Renewals</Link>
                    <Link to="/public/guidelines" className="hover:text-primary-400 transition-colors">Guidelines</Link>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-gradient-to-br from-slate-50 to-orange-50/30">
                <Outlet />
            </div>

            {/* Government Footer */}
            <footer className="bg-slate-900 text-white py-12 border-t-4 border-secondary-600">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-3 mb-4">
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/8/86/Emblem_of_Rajasthan.svg"
                                alt="Govt of Rajasthan"
                                className="h-10 w-auto opacity-80 grayscale invert"
                            />
                            <div>
                                <h3 className="text-lg font-bold">Ground Water Department</h3>
                                <p className="text-xs text-slate-400 uppercase tracking-widest">Government of Rajasthan</p>
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                            Ensuring sustainable management and regulation of ground water resources across the state through efficient monitoring and transparent governance.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-primary-500 mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-slate-300">
                            <li><Link to="/public/rig-registration" className="hover:text-white transition-colors flex items-center"><ChevronRight className="w-3 h-3 mr-1 text-primary-600" /> Registration</Link></li>
                            <li><Link to="/public/registered-agencies" className="hover:text-white transition-colors flex items-center"><ChevronRight className="w-3 h-3 mr-1 text-primary-600" /> Agency List</Link></li>
                            <li><Link to="/login" className="hover:text-white transition-colors flex items-center"><ChevronRight className="w-3 h-3 mr-1 text-primary-600" /> Officer Login</Link></li>
                            <li><Link to="/public/guidelines" className="hover:text-white transition-colors flex items-center"><ChevronRight className="w-3 h-3 mr-1 text-primary-600" /> Guidelines</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-primary-500 mb-4">Contact Us</h4>
                        <ul className="space-y-3 text-sm text-slate-300">
                            <li className="flex items-start">
                                <Phone className="w-4 h-4 mr-3 text-primary-600 mt-0.5" />
                                <span>1800-180-6009 (Toll Free)<br />0141-2222222 (Office)</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-4 h-4 mr-3 text-primary-600" />
                                <span>support@rgwcma.gov.in</span>
                            </li>
                            <li className="flex items-center">
                                <Globe className="w-4 h-4 mr-3 text-primary-600" />
                                <span>www.water.rajasthan.gov.in</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-800 text-center">
                    <p className="text-xs text-slate-500">
                        © 2026 Rajasthan Ground Water Department. All Rights Reserved. | Designed & Developed for Hydrology & Water Management Wing
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
