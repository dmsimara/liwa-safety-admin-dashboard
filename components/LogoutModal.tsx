import React from 'react';
import { LogOut, AlertTriangle } from 'lucide-react';

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const LogoutModal: React.FC<LogoutModalProps> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#0A0C22]/50 backdrop-blur-sm transition-opacity"></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-liwa-whiteSoft rounded-2xl shadow-2xl p-8 transform transition-all scale-100">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6 border border-red-100">
             <LogOut size={32} className="text-red-500 ml-1" />
          </div>

          <h3 className="text-xl font-bold text-liwa-dark mb-2">Confirm Logout?</h3>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">
            You are about to sign out of the LIWA Safety Admin Dashboard. <br/>
            Make sure all pending work is saved.
          </p>

          <div className="w-full space-y-3">
             <button 
                onClick={onConfirm}
                className="w-full bg-liwa-yellow hover:bg-yellow-400 text-liwa-dark font-bold py-3 rounded-xl shadow-sm transition-colors flex items-center justify-center"
             >
                <LogOut size={18} className="mr-2" />
                Sign Out Securely
             </button>
             
             <button 
                onClick={onClose}
                className="w-full bg-transparent hover:bg-liwa-purple/5 text-liwa-purple font-medium py-3 rounded-xl transition-colors"
             >
                Cancel
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
