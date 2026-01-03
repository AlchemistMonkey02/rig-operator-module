import { Link, useLocation } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
    Home,
    FileText,
    Upload,
    CreditCard,
    Activity,
    ShieldCheck,
    LogOut,
    Files,
    Settings,
    Map
} from 'lucide-react';
import clsx from 'clsx';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const getLinks = () => {
        switch (user?.role) {
            case ROLES.RIG_OWNER:
                return [
                    { name: 'Dashboard', path: '/applicant/dashboard', icon: Home },
                    { name: 'New Registration', path: '/applicant/apply', icon: FileText },
                    { name: 'My Licenses', path: '/applicant/license', icon: ShieldCheck },
                    { name: 'Track Status', path: '/applicant/status', icon: Activity },
                    { name: 'Settings', path: '/applicant/settings', icon: Settings },
                ];
            case ROLES.DGO:
                return [
                    { name: 'Dashboard', path: '/dgo/dashboard', icon: Home },
                    { name: 'Applications', path: '/dgo/applications', icon: Files },
                    { name: 'Inspections', path: '/dgo/inspections', icon: Activity },
                    { name: 'Inventory', path: '/dgo/inventory', icon: FileText },
                ];
            case ROLES.RSGWA:
                return [
                    { name: 'Dashboard', path: '/rsgwa/dashboard', icon: Home },
                    { name: 'Approvals', path: '/rsgwa/approvals', icon: ShieldCheck },
                    { name: 'Suspensions', path: '/rsgwa/suspension', icon: Activity },
                    { name: 'District Map', path: '/rsgwa/map', icon: Map },
                    { name: 'Policy Config', path: '/rsgwa/config', icon: Settings },
                ];
            case ROLES.ENFORCEMENT:
                return [
                    { name: 'Dashboard', path: '/enforcement/dashboard', icon: Home },
                    { name: 'Field Verification', path: '/enforcement/verify', icon: Activity },
                    { name: 'Illegal Rigs', path: '/enforcement/report-illegal', icon: ShieldCheck },
                ];
            default:
                return [];
        }
    };

    const links = getLinks();

    return (
        <div className="flex flex-col w-64 bg-slate-900 border-r border-slate-800 min-h-screen text-slate-100 shadow-xl z-20">
            {/* Logo Area */}
            <div className="p-5 bg-slate-800 border-b border-slate-700 flex items-center shadow-md">
                <div className="h-10 w-10 mr-3 bg-white rounded-lg flex items-center justify-center text-primary-600 font-bold text-xl overflow-hidden p-1 shadow-inner">
                    <img src="/rig-logo.svg" alt="R" className="h-full w-full object-contain" onError={(e) => e.target.style.display = 'none'} />
                </div>
                <div>
                    <h1 className="text-lg font-bold text-white tracking-wide leading-none">RSGWA</h1>
                    <p className="text-[10px] uppercase text-slate-400 tracking-wider font-semibold mt-1">Rig Mgmt System</p>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-6">
                <nav className="px-3 space-y-1">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = location.pathname === link.path;
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={clsx(
                                    'group flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-all duration-200',
                                    isActive
                                        ? 'bg-primary-600 text-white shadow-md'
                                        : 'text-slate-300 hover:bg-slate-800 hover:text-white hover:translate-x-1'
                                )}
                            >
                                <Icon className={clsx(
                                    'mr-3 h-5 w-5 flex-shrink-0 transition-colors',
                                    isActive ? 'text-white' : 'text-slate-500 group-hover:text-white'
                                )} />
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* User Profile Footer */}
            <div className="p-4 bg-slate-800 border-t border-slate-700 key-footer">
                <div className="flex items-center mb-4">
                    <div className="h-9 w-9 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white border-2 border-slate-600 ring-2 ring-slate-800 shadow-sm">
                        {user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="ml-3">
                        <p className="text-sm font-bold text-white line-clamp-1">{user?.name || 'User'}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">{user?.role?.replace('_', ' ')}</p>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="w-full flex items-center justify-center px-4 py-2 text-xs font-bold uppercase text-red-100 bg-red-900/40 hover:bg-red-900/60 rounded-md transition-colors border border-red-900/60 hover:shadow-md"
                >
                    <LogOut className="mr-2 h-3 w-3" />
                    Sign Out
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
