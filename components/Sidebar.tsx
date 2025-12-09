import React from 'react';
import { LayoutDashboard, Radio, AlertTriangle, CheckCircle, Map as MapIcon, FileText, Settings, ShieldAlert } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: <LayoutDashboard size={20} /> },
    { id: 'live-reports', label: 'Live Reports', icon: <Radio size={20} /> },
    { id: 'flagged', label: 'Flagged / Suspicious', icon: <ShieldAlert size={20} /> },
    { id: 'verified', label: 'Verified Incidents', icon: <CheckCircle size={20} /> },
    { id: 'map', label: 'Map View', icon: <MapIcon size={20} /> },
    { id: 'logs', label: 'Audit Logs', icon: <FileText size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="w-64 h-full bg-liwa-purpleDark text-liwa-offWhite flex flex-col shadow-xl z-20">
      <div className="p-6 border-b border-liwa-purpleMid/30">
        <h2 className="text-xl font-bold tracking-wider text-liwa-offWhite">MENU</h2>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-2 px-3">
          {menuItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setView(item.id as ViewState)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-liwa-purpleLight text-white font-medium shadow-md' 
                      : 'hover:bg-liwa-purpleMid/20 text-liwa-offWhite/70 hover:text-white'
                  }`}
                >
                  <span className={isActive ? 'text-white' : 'text-liwa-yellow'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-liwa-purpleMid/30 text-xs text-center text-liwa-offWhite/40">
        v1.0.4 • LIWA Secure System
      </div>
    </div>
  );
};

export default Sidebar;
