import React, { useState } from 'react';
import { Shield, Eye, EyeOff, Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: () => void;
  onNavigateToRegister: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onNavigateToRegister }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (email && password) {
        setIsLoading(false);
        onLoginSuccess();
      } else {
        setIsLoading(false);
        setError('Invalid credentials. Please check your agency email and password.');
      }
    }, 1500);
  };

  return (
    <div className="min-h-[100dvh] w-full bg-liwa-dark flex items-center justify-center p-4 relative overflow-y-auto">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
         <div className="absolute top-[-10%] left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-liwa-purple rounded-full blur-[80px] md:blur-[120px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-liwa-purpleDark rounded-full blur-[60px] md:blur-[100px]"></div>
      </div>

      {/* Main Card */}
      <div className="relative w-full max-w-md bg-liwa-offWhite rounded-2xl shadow-[0_0_40px_rgba(143,136,255,0.25)] p-6 md:p-10 border border-liwa-purpleLight/20 z-10 my-auto">
        
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-6 md:mb-8">
            <div className="bg-liwa-purple p-3 rounded-xl shadow-lg mb-4">
                <Shield className="text-white" size={32} />
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-liwa-dark tracking-wide text-center">
                LIWA <span className="text-liwa-yellow font-light">Safety Admin</span>
            </h1>
            <p className="text-xs text-gray-500 mt-2 font-medium uppercase tracking-wider text-center">Restricted Access Portal</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4 md:space-y-5">
            {error && (
                <div className="bg-red-50 text-red-600 text-xs md:text-sm p-3 rounded-lg border border-red-200 flex items-center animate-pulse">
                    <Shield className="mr-2 shrink-0" size={14} />
                    {error}
                </div>
            )}

            <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 uppercase ml-1">Agency Email</label>
                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="officer@agency.gov.ph"
                        className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-liwa-purple text-sm font-medium text-gray-700 placeholder-gray-400 shadow-sm"
                        required
                    />
                </div>
            </div>

            <div className="space-y-1">
                <div className="flex justify-between items-center ml-1">
                     <label className="text-xs font-bold text-gray-600 uppercase">Password</label>
                </div>
                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full pl-11 pr-11 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-liwa-purple text-sm font-medium text-gray-700 placeholder-gray-400 shadow-sm"
                        required
                    />
                    <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-liwa-purple"
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>
                <div className="flex justify-end pt-1">
                    <button type="button" className="text-xs font-bold text-liwa-yellow hover:text-yellow-600 transition-colors">
                        Forgot Password?
                    </button>
                </div>
            </div>

            <div className="flex items-center">
                <input id="remember-me" type="checkbox" className="w-4 h-4 text-liwa-purple border-gray-300 rounded focus:ring-liwa-purple" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-600">Remember this device</label>
            </div>

            <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-liwa-purple hover:bg-liwa-purpleDark text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center group disabled:opacity-70 disabled:cursor-not-allowed"
            >
                {isLoading ? (
                    <><Loader2 size={20} className="animate-spin mr-2" /> Authenticating...</>
                ) : (
                    <>Login to Dashboard <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" /></>
                )}
            </button>
        </form>

        <div className="mt-6 md:mt-8 text-center border-t border-gray-200 pt-6">
             <p className="text-sm text-gray-500 mb-4">First time here?</p>
             <button 
                onClick={onNavigateToRegister}
                className="text-sm font-bold text-liwa-purple hover:text-liwa-purpleDark hover:underline"
             >
                Activate Agency Account
             </button>
        </div>

        {/* Security Footer */}
        <div className="mt-6 md:mt-8 bg-liwa-purple/5 border border-liwa-purple/10 rounded-lg p-3 flex items-start">
            <Shield className="text-liwa-purple shrink-0 mt-0.5" size={16} />
            <p className="text-[10px] text-gray-500 ml-3 leading-relaxed">
                <span className="font-bold text-liwa-dark block mb-0.5">Authorized agencies only.</span>
                All actions are logged for transparency and safety compliance (RA 10173).
            </p>
        </div>

      </div>
      
      <div className="absolute bottom-4 md:bottom-6 text-liwa-offWhite/30 text-[10px] md:text-xs text-center w-full">
         &copy; 2024 LIWA Safety Systems. v1.0.4 Secure Build.
      </div>
    </div>
  );
};

export default LoginScreen;
