import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Building2, User, Phone, Mail, ArrowRight, ChevronLeft, CheckCircle } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        ownerType: 'INDIVIDUAL',
        name: '',
        firmName: '',
        mobile: '',
        email: '',
        password: '',
        confirmPassword: '',
        termsAccepted: false
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate registration API call
        setTimeout(() => {
            setIsLoading(false);
            navigate('/login');
        }, 1500);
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

                <div className="relative sm:mx-auto sm:w-full sm:max-w-xl">
                    <Link to="/login" className="flex items-center text-sm font-bold text-slate-500 hover:text-primary-700 mb-6 transition-colors w-fit group">
                        <ChevronLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Back to Login
                    </Link>

                    <div className="bg-white py-8 px-4 shadow-xl sm:rounded-lg sm:px-10 border-t-4 border-primary-500 relative">
                        <div className="sm:mx-auto sm:w-full sm:max-w-md mb-8 text-center">
                            <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase">
                                Create Account
                            </h2>
                            <p className="mt-2 text-sm text-slate-500 font-medium">
                                Register as a Rig Owner or Agency
                            </p>
                        </div>

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {/* Owner Type Selection */}
                            <div>
                                <label className="block text-xs font-bold text-slate-700 uppercase mb-2 tracking-wide">
                                    I am registering as a...
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    {['INDIVIDUAL', 'FIRM', 'COMPANY'].map((type) => (
                                        <label key={type} className={`
                                            cursor-pointer text-center py-2.5 px-3 rounded-md text-xs font-bold border transition-all uppercase tracking-wide
                                            ${formData.ownerType === type
                                                ? 'bg-primary-50 border-primary-500 text-primary-700 ring-1 ring-primary-500 shadow-sm'
                                                : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:border-slate-300'}
                                        `}>
                                            <input
                                                type="radio"
                                                name="ownerType"
                                                value={type}
                                                checked={formData.ownerType === type}
                                                onChange={handleChange}
                                                className="sr-only"
                                            />
                                            {type}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Name Fields */}
                            <div className="grid grid-cols-1 gap-6">
                                {formData.ownerType !== 'INDIVIDUAL' && (
                                    <div className="space-y-1">
                                        <label className="block text-sm font-bold text-slate-700">
                                            Registered Firm / Company Name
                                        </label>
                                        <div className="relative rounded-md shadow-sm">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <Building2 className="h-5 w-5 text-slate-400" />
                                            </div>
                                            <input
                                                type="text"
                                                name="firmName"
                                                required
                                                className="block w-full pl-10 rounded-sm border-gray-300 focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-2.5"
                                                placeholder="Enter registered name"
                                                value={formData.firmName}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-1">
                                    <label className="block text-sm font-bold text-slate-700">
                                        {formData.ownerType === 'INDIVIDUAL' ? 'Full Name' : 'Authorized Person Name'}
                                    </label>
                                    <div className="relative rounded-md shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <User className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            className="block w-full pl-10 rounded-sm border-gray-300 focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-2.5"
                                            placeholder="Enter your full name"
                                            value={formData.name}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Contact Details */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="block text-sm font-bold text-slate-700">Mobile Number</label>
                                    <div className="relative rounded-md shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Phone className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input
                                            type="tel"
                                            name="mobile"
                                            required
                                            pattern="[0-9]{10}"
                                            maxLength={10}
                                            className="block w-full pl-10 rounded-sm border-gray-300 focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-2.5"
                                            placeholder="9876543210"
                                            value={formData.mobile}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="block text-sm font-bold text-slate-700">Email Address</label>
                                    <div className="relative rounded-md shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Mail className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            className="block w-full pl-10 rounded-sm border-gray-300 focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-2.5"
                                            placeholder="name@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Password */}
                            <div className="space-y-1">
                                <label className="block text-sm font-bold text-slate-700">Create Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    minLength={6}
                                    className="block w-full rounded-sm border-gray-300 focus:border-primary-500 focus:ring-primary-500 sm:text-sm py-2.5"
                                    placeholder="Min. 6 characters"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Terms */}
                            <div className="flex items-start bg-slate-50 p-3 rounded-md border border-slate-100">
                                <div className="flex items-center h-5">
                                    <input
                                        id="termsAccepted"
                                        name="termsAccepted"
                                        type="checkbox"
                                        required
                                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                                        checked={formData.termsAccepted}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="ml-3 text-sm">
                                    <label htmlFor="termsAccepted" className="font-medium text-slate-600">
                                        I agree to the <a href="#" className="text-primary-700 hover:text-primary-900 font-bold underline">Terms of Service</a> and <a href="#" className="text-primary-700 hover:text-primary-900 font-bold underline">Privacy Policy</a>
                                    </label>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-sm shadow-sm text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all uppercase tracking-wide disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                ) : (
                                    <span className="flex items-center">
                                        Register Account <ArrowRight className="ml-2 h-4 w-4" />
                                    </span>
                                )}
                            </button>

                            <div className="mt-6 text-center border-t border-slate-100 pt-4">
                                <p className="text-sm text-slate-600">
                                    Already have an account?{' '}
                                    <Link to="/login" className="font-bold text-primary-700 hover:text-primary-900">
                                        Sign in here
                                    </Link>
                                </p>
                            </div>
                        </form>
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

export default Register;
