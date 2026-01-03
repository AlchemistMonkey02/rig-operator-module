import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Lock, CheckCircle, ArrowRight, Download, ChevronLeft } from 'lucide-react';

const PaymentScreen = () => {
    const navigate = useNavigate();
    const [paymentStatus, setPaymentStatus] = useState('pending'); // pending, processing, success
    const [showReceipt, setShowReceipt] = useState(false);

    const fees = {
        registration: 5000,
        processing: 500,
        gst: 990,
        total: 6490
    };

    const handlePayment = () => {
        setPaymentStatus('processing');
        // Simulate payment gateway delay
        setTimeout(() => {
            setPaymentStatus('success');
            setShowReceipt(true);
        }, 2000);
    };

    if (showReceipt) {
        return (
            <div className="max-w-2xl mx-auto pt-10 text-center">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 mb-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Payment Successful!</h2>
                    <p className="text-slate-600 mb-6">Your transaction ID is <span className="font-mono font-medium text-slate-800">TXN-8374928374</span></p>

                    <div className="bg-slate-50 rounded-xl p-4 mb-6 text-left">
                        <div className="flex justify-between mb-2">
                            <span className="text-slate-500">Amount Paid</span>
                            <span className="font-bold text-slate-800">₹{fees.total.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-slate-500">Date</span>
                            <span className="text-slate-800">{new Date().toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">Payment Mode</span>
                            <span className="text-slate-800">e-GRAS (Netbanking)</span>
                        </div>
                    </div>

                    <div className="flex justify-center space-x-4">
                        <button className="btn-secondary flex items-center">
                            <Download className="w-4 h-4 mr-2" /> Download Receipt
                        </button>
                        <button
                            onClick={() => navigate('/applicant/status')}
                            className="btn-primary flex items-center"
                        >
                            Track Status <ArrowRight className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto pb-10">
            <button onClick={() => navigate('/applicant/upload-documents')} className="text-slate-500 hover:text-slate-700 flex items-center mb-6 text-sm">
                <ChevronLeft className="w-4 h-4 mr-1" /> Back to Uploads
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Order Summary */}
                <div className="space-y-6">
                    <h1 className="text-2xl font-bold text-slate-800">Payment Details</h1>
                    <p className="text-slate-600">Review the fee breakdown before proceeding to the government payment gateway.</p>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-semibold text-slate-800 mb-4 border-b pb-2">Fee Breakdown</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between text-slate-600">
                                <span>Rig Registration Fee</span>
                                <span>₹{fees.registration.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Processing Charges</span>
                                <span>₹{fees.processing.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>GST (18%)</span>
                                <span>₹{fees.gst.toLocaleString()}</span>
                            </div>
                            <div className="border-t pt-3 flex justify-between font-bold text-lg text-slate-800">
                                <span>Total Payable</span>
                                <span>₹{fees.total.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg flex items-start">
                        <Lock className="w-5 h-5 text-blue-600 mt-0.5 mr-3" />
                        <p className="text-xs text-blue-800">
                            Payments are securely processed via e-GRAS (Government Rajasthan Accounting System). No card details are stored on this portal.
                        </p>
                    </div>
                </div>

                {/* Payment Gateway Mock */}
                <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 flex flex-col justify-center items-center text-center">
                    <div className="mb-6">
                        <img src="https://egras.rajasthan.gov.in/egras/images/egras_logo.png" alt="e-GRAS" className="h-16 mx-auto mb-2 opacity-80" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block' }} />
                        <div className="text-2xl font-bold text-slate-400 hidden">e-GRAS</div>
                        <p className="text-sm text-slate-500 mt-2">Government of Rajasthan</p>
                    </div>

                    {paymentStatus === 'processing' ? (
                        <div className="py-10">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                            <p className="mt-4 text-slate-600 font-medium">Redirecting to Bank...</p>
                            <p className="text-xs text-slate-400 mt-2">Do not close this window</p>
                        </div>
                    ) : (
                        <button
                            onClick={handlePayment}
                            className="w-full bg-[#1a4f8b] hover:bg-[#133d6b] text-white font-bold py-4 px-6 rounded-lg shadow-md transition-all transform active:scale-95 flex justify-center items-center"
                        >
                            <CreditCard className="w-5 h-5 mr-2" />
                            Pay ₹{fees.total.toLocaleString()} via e-GRAS
                        </button>
                    )}

                    <div className="mt-6 flex space-x-2 justify-center">
                        <div className="h-6 w-10 bg-slate-100 rounded border border-slate-200"></div>
                        <div className="h-6 w-10 bg-slate-100 rounded border border-slate-200"></div>
                        <div className="h-6 w-10 bg-slate-100 rounded border border-slate-200"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentScreen;
