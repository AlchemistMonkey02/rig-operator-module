import { Search, Bell, Menu, User, Settings, LogOut, Globe } from 'lucide-react';

const Header = ({ title }) => {
    return (
        <header className="bg-white sticky top-0 z-30 shadow-md">
            {/* Top Strip - Government Contact/Accessibility */}
            <div className="bg-slate-100 text-slate-600 border-b border-slate-200 py-1 px-4 text-[10px] md:text-xs font-medium flex justify-between items-center">
                <div className="flex space-x-4">
                    <span>Govt of Rajasthan</span>
                    <span className="hidden sm:inline">Ground Water Department</span>
                </div>
                <div className="flex items-center space-x-3">
                    <span className="hover:text-primary-900 cursor-pointer transition-colors">+91-141-2223334</span>
                    <span className="hidden sm:inline">|</span>
                    <span className="hover:text-primary-900 cursor-pointer transition-colors hidden sm:inline">support@rgw-dept.gov.in</span>
                    <div className="flex items-center space-x-1 border-l border-slate-300 pl-3 ml-2">
                        <span className="cursor-pointer font-bold hover:text-black">A+</span>
                        <span className="cursor-pointer hover:text-black">A</span>
                        <span className="cursor-pointer text-[10px] hover:text-black">A-</span>
                    </div>
                    <button className="flex items-center hover:text-primary-900">
                        <Globe className="w-3 h-3 mr-1" />
                        <span>English</span>
                    </button>
                </div>
            </div>

            {/* Main Header Area */}
            <div className="bg-white border-b-4 border-primary-500 px-6 py-3 flex items-center justify-between">
                <div className="flex items-center">
                    <button className="mr-4 lg:hidden p-2 rounded-md hover:bg-slate-100 text-slate-600">
                        <Menu className="h-6 w-6" />
                    </button>

                    {/* Brand / Logo Area */}
                    <div className="flex items-center">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/8/86/Emblem_of_Rajasthan.svg"
                            alt="Emblem"
                            className="h-10 w-auto mr-3 hidden sm:block"
                        />
                        <div>
                            <h1 className="text-lg md:text-xl font-extrabold text-primary-900 leading-none uppercase tracking-tight">
                                Rig Management System
                            </h1>
                            <p className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                                Ground Water Department (RGWCMA)
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center space-x-2 md:space-x-4">
                    {/* Search Bar - Desktop Only */}
                    <div className="relative hidden md:block">
                        <input
                            type="text"
                            placeholder="SEARCH PORTAL..."
                            className="pl-9 pr-4 py-1.5 border border-slate-300 rounded-sm text-xs focus:outline-none focus:ring-1 focus:ring-primary-900 focus:border-primary-900 w-56 lg:w-64 bg-slate-50 transition-colors uppercase placeholder-slate-400 font-bold"
                        />
                        <Search className="absolute left-2.5 top-2 h-4 w-4 text-slate-400" />
                    </div>

                    <button className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors relative border border-slate-200">
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-0 right-0 h-2.5 w-2.5 bg-live-red rounded-full border-2 border-white"></span>
                    </button>

                    <button className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors hidden sm:block border border-slate-200">
                        <Settings className="h-5 w-5" />
                    </button>
                </div>
            </div>

            {/* Page Title Breadcrumb Strip (Optional, good for portal feel) */}
            {/* Page Title Breadcrumb Strip - Styled like the Official Green Nav Bar */}
            <div className="bg-secondary-600 px-6 py-3 border-b border-secondary-700 flex items-center shadow-sm">
                <div className="flex items-center text-sm font-bold text-white uppercase tracking-wide">
                    <span className="opacity-80">Portal</span>
                    <span className="mx-2 opacity-60">/</span>
                    <span className="text-white drop-shadow-sm">{title}</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
