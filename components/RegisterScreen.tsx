import React, { useState } from 'react';
import { User, Building, Mail, Lock, Key, CheckCircle, ArrowLeft, Shield } from 'lucide-react';

interface RegisterScreenProps {
  onNavigateToLogin: () => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onNavigateToLogin }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    agency: '',
    email: '',
    password: '',
    confirmPassword: '',
    inviteCode: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (formData.inviteCode !== 'LIWA2024') {
        setError('Invalid Invitation Code. Please contact your agency supervisor.');
        return;
    }

    // Success state
    setSuccess(true);
  };

  if (success) {
      return (
        <div className="min-h-screen bg-liwa-offWhite flex items-center justify-center p-6">
            <div className="bg-white max-w-md w-full rounded-2xl shadow-xl p-8 text-center border border-gray-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="text-green-600" size={32} />
                </div>
                <h2 className="text-2xl font-bold text-liwa-dark mb-2">Account Created</h2>
                <p className="text-gray-500 mb-8">
                    Your registration for <span className="font-bold text-liwa-purple">{formData.agency}</span> has been submitted. 
                    Please check your official email to verify your identity before logging in.
                </p>
                <button 
                    onClick={onNavigateToLogin}
                    className="w-full bg-liwa-purple text-white font-bold py-3 rounded-xl hover:bg-liwa-purpleDark transition-colors"
                >
                    Return to Login
                </button>
            </div>
        </div>
      );
  }

  return (
    <div className="min-h-screen bg-liwa-offWhite flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-lg bg-whiteSoft rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-liwa-dark p-6 text-center relative">
            <button onClick={onNavigateToLogin} className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
            </button>
            <h2 className="text-xl font-bold text-white">Agency Onboarding</h2>
            <p className="text-xs text-liwa-yellow mt-1 uppercase tracking-widest font-medium">Invited Personnel Only</p>
        </div>

        <div className="p-8">
            <form onSubmit={handleRegister} className="space-y-4">
                {error && (
                    <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-200 font-medium">
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-600 uppercase ml-1">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                            <input 
                                name="fullName"
                                type="text" 
                                required
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Officer Name"
                                className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-liwa-purple text-sm"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-600 uppercase ml-1">Agency</label>
                        <div className="relative">
                            <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                            <select 
                                name="agency"
                                required
                                value={formData.agency}
                                onChange={handleChange}
                                className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-liwa-purple text-sm appearance-none"
                            >
                                <option value="">Select...</option>
                                <option value="PNP">PNP (Police)</option>
                                <option value="BFP">BFP (Fire)</option>
                                <option value="LGU">LGU / Barangay</option>
                                <option value="Medical">Medical / EMT</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-600 uppercase ml-1">Official Email</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                        <input 
                            name="email"
                            type="email" 
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="name@agency.gov.ph"
                            className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-liwa-purple text-sm"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-600 uppercase ml-1">Invitation Code</label>
                    <div className="relative">
                        <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-liwa-purple" size={16} />
                        <input 
                            name="inviteCode"
                            type="text" 
                            required
                            value={formData.inviteCode}
                            onChange={handleChange}
                            placeholder="Enter 8-digit code"
                            className="w-full pl-9 pr-3 py-2.5 bg-purple-50 border border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-liwa-purple text-sm font-mono text-liwa-purpleDark placeholder-purple-300"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-600 uppercase ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                            <input 
                                name="password"
                                type="password" 
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-liwa-purple text-sm"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-600 uppercase ml-1">Confirm</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                            <input 
                                name="confirmPassword"
                                type="password" 
                                required
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full pl-9 pr-3 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-liwa-purple text-sm"
                            />
                        </div>
                    </div>
                </div>

                {/* Password Strength Meter (Visual) */}
                {formData.password && (
                    <div className="flex space-x-1 h-1 mt-1">
                        <div className={`flex-1 rounded-full ${formData.password.length > 0 ? 'bg-red-400' : 'bg-gray-200'}`}></div>
                        <div className={`flex-1 rounded-full ${formData.password.length > 5 ? 'bg-yellow-400' : 'bg-gray-200'}`}></div>
                        <div className={`flex-1 rounded-full ${formData.password.length > 8 ? 'bg-green-400' : 'bg-gray-200'}`}></div>
                        <div className={`flex-1 rounded-full ${formData.password.length > 12 ? 'bg-liwa-purple' : 'bg-gray-200'}`}></div>
                    </div>
                )}

                <div className="pt-4">
                    <button 
                        type="submit" 
                        className="w-full bg-liwa-yellow hover:bg-yellow-400 text-liwa-dark font-bold py-3.5 rounded-xl shadow-md transition-colors"
                    >
                        Create Account
                    </button>
                    
                    <div className="text-center mt-4">
                         <button 
                            type="button"
                            onClick={onNavigateToLogin}
                            className="text-sm font-medium text-liwa-purple hover:underline"
                         >
                            Back to Login
                         </button>
                    </div>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterScreen;
