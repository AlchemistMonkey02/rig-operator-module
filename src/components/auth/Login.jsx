import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import { Building2, ShieldCheck, HardHat, FileText, ChevronRight } from 'lucide-react';

const Login = () => {
    const [role, setRole] = useState('RIG_OWNER');
    const [formData, setFormData] = useState({ identifier: '', password: '' });
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const roles = [
        { id: ROLES.RIG_OWNER, label: 'Rig Owner / Agency', icon: HardHat, color: 'bg-blue-500' },
        { id: ROLES.DGO, label: 'District Officer (DGO)', icon: FileText, color: 'bg-green-600' },
        { id: ROLES.RSGWA, label: 'State Authority (RSGWA)', icon: Building2, color: 'bg-indigo-600' },
        { id: ROLES.ENFORCEMENT, label: 'Enforcement Wing', icon: ShieldCheck, color: 'bg-red-600' },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(async () => {
            await login({ ...formData, role });
            setIsLoading(false);

            // Redirect based on role
            switch (role) {
                case ROLES.RIG_OWNER: navigate('/applicant/dashboard'); break;
                case ROLES.DGO: navigate('/dgo/dashboard'); break;
                case ROLES.RSGWA: navigate('/rsgwa/dashboard'); break;
                case ROLES.ENFORCEMENT: navigate('/enforcement/dashboard'); break;
                default: navigate('/');
            }
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
            {/* Government Header Strip */}
            <div className="bg-white border-b border-slate-200 py-3 px-6 shadow-sm z-10">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/8/86/Emblem_of_Rajasthan.svg"
                            alt="Govt of Rajasthan"
                            className="h-12 w-auto"
                        />
                        <div className="hidden sm:block">
                            <h1 className="text-lg font-extrabold text-primary-900 uppercase leading-none tracking-tight">Ground Water Department</h1>
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">Government of Rajasthan</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className="text-right hidden md:block mr-4">
                            <p className="text-xs font-bold text-primary-600 uppercase">Helpline</p>
                            <p className="text-sm font-bold text-slate-800">1800-180-6009</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-orange-50 relative overflow-hidden">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-500 via-white to-orange-500 opacity-80"></div>
                <div className="absolute right-[-100px] top-[-100px] w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute left-[-100px] bottom-[-100px] w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

                <div className="relative sm:mx-auto sm:w-full sm:max-w-md">

                    {/* Main Login Card */}
                    <div className="bg-white py-8 px-4 shadow-xl sm:rounded-lg sm:px-10 border-t-4 border-primary-500 relative">
                        <div className="sm:mx-auto sm:w-full sm:max-w-md mb-8 text-center">
                            <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase">
                                Portal Login
                            </h2>
                            <p className="mt-2 text-sm text-slate-500 font-medium">
                                Secure Access for Stakeholders
                            </p>
                        </div>

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">
                                    Select User Type
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    {roles.map((r) => {
                                        const Icon = r.icon;
                                        return (
                                            <button
                                                key={r.id}
                                                type="button"
                                                onClick={() => setRole(r.id)}
                                                className={`relative flex flex-col items-center p-3 border rounded-md transition-all duration-200 group ${role === r.id
                                                    ? 'border-primary-500 bg-primary-50 text-primary-700 shadow-sm ring-1 ring-primary-500'
                                                    : 'border-slate-200 hover:border-primary-300 hover:bg-slate-50 text-slate-600'
                                                    }`}
                                            >
                                                <Icon className={`h-6 w-6 mb-2 transition-colors ${role === r.id ? 'text-primary-600' : 'text-slate-400 group-hover:text-primary-500'}`} />
                                                <span className="text-[10px] font-bold text-center leading-tight uppercase tracking-wide">{r.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="identifier" className="block text-sm font-bold text-slate-700">
                                        {role === ROLES.RIG_OWNER ? 'Mobile / Email' : 'Officer ID'}
                                    </label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                            </svg>
                                        </div>
                                        <input
                                            id="identifier"
                                            name="identifier"
                                            type="text"
                                            required
                                            className="block w-full pl-10 rounded-sm border-gray-300 focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-2.5"
                                            placeholder={role === ROLES.RIG_OWNER ? "Enter registered mobile or email" : "Enter officer ID"}
                                            value={formData.identifier}
                                            onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="password" className="block text-sm font-bold text-slate-700">
                                        Password
                                    </label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <input
                                            id="password"
                                            name="password"
                                            type="password"
                                            required
                                            className="block w-full pl-10 rounded-sm border-gray-300 focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-2.5"
                                            placeholder="••••••••"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember-me"
                                        name="remember-me"
                                        type="checkbox"
                                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600">
                                        Remember me
                                    </label>
                                </div>

                                <div className="text-sm">
                                    <a href="#" className="font-bold text-primary-700 hover:text-primary-900">
                                        Forgot password?
                                    </a>
                                </div>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-sm shadow-sm text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all uppercase tracking-wide disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? 'Authenticating...' : 'Secure Login'}
                                </button>
                            </div>

                            {role === ROLES.RIG_OWNER && (
                                <div className="mt-6 text-center border-t border-slate-100 pt-4">
                                    <p className="text-sm text-slate-600">
                                        New Rig Operator?{' '}
                                        <Link to="/register" className="font-bold text-primary-700 hover:text-primary-900">
                                            Register Here
                                        </Link>
                                    </p>
                                </div>
                            )}
                        </form>
                    </div>

                    {/* Bottom Links */}
                    <div className="mt-8 text-center space-x-6">
                        <a href="#" className="text-xs font-medium text-slate-500 hover:text-slate-800">User Manual</a>
                        <a href="#" className="text-xs font-medium text-slate-500 hover:text-slate-800">Privacy Policy</a>
                        <a href="#" className="text-xs font-medium text-slate-500 hover:text-slate-800">Help Desk</a>
                    </div>

                </div>
            </div>

            {/* Footer */}
            <div className="bg-slate-900 border-t-4 border-secondary-600 py-6 text-center text-white">
                <p className="text-sm font-medium opacity-90">© 2026 Rajasthan Ground Water Department. All Rights Reserved.</p>
                <p className="text-xs text-slate-400 mt-2">
                    Designed & Developed for Hydrology & Water Management Wing
                </p>
            </div>
        </div>
    );
};

export default Login;
