import React, { useState, useRef, useEffect } from 'react';
import { Bell, LogOut, Shield, AlertTriangle, CheckCircle, Info, Radio, Menu } from 'lucide-react';
import { AppNotification } from '../types';

interface HeaderProps {
    onLogoutRequest: () => void;
    onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogoutRequest, onToggleSidebar }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Mock Notifications
  const [notifications, setNotifications] = useState<AppNotification[]>([
    { id: '1', type: 'INCIDENT', message: 'New incident reported in Barangay 12.', time: '2m ago', read: false },
    { id: '2', type: 'FLAGGED', message: 'Suspicious activity flagged by AI (99% Conf).', time: '15m ago', read: false },
    { id: '3', type: 'VERIFIED', message: 'Accident report #8902 verified by Officer Santos.', time: '1h ago', read: true },
    { id: '4', type: 'SYSTEM', message: 'Database maintenance scheduled for 2AM.', time: '5h ago', read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getIcon = (type: string) => {
      switch(type) {
          case 'INCIDENT': return <Radio size={16} className="text-blue-500" />;
          case 'FLAGGED': return <AlertTriangle size={16} className="text-red-500" />;
          case 'VERIFIED': return <CheckCircle size={16} className="text-green-500" />;
          default: return <Info size={16} className="text-gray-500" />;
      }
  };

  return (
    <header className="h-16 bg-liwa-dark flex items-center justify-between px-4 md:px-6 shadow-md z-30 relative shrink-0">
      <div className="flex items-center space-x-3">
        {/* Mobile Sidebar Toggle */}
        <button 
          onClick={onToggleSidebar} 
          className="md:hidden text-white/70 hover:text-white transition-colors p-1"
        >
          <Menu size={24} />
        </button>

        <div className="bg-liwa-purple p-1.5 rounded-lg hidden sm:block">
          <Shield className="text-white" size={24} />
        </div>
        <h1 className="text-lg md:text-xl font-bold text-white tracking-wide truncate max-w-[150px] sm:max-w-none">
          LIWA <span className="text-liwa-yellow font-light hidden sm:inline">Safety Admin</span>
        </h1>
      </div>

      <div className="flex items-center space-x-4 md:space-x-6">
        {/* Notification Bell */}
        <div className="relative" ref={dropdownRef}>
          <div 
            className="relative cursor-pointer group p-1"
            onClick={toggleNotifications}
          >
            <Bell className={`text-liwa-offWhite/70 group-hover:text-liwa-yellow transition-colors ${showNotifications ? 'text-liwa-yellow' : ''}`} size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 bg-liwa-yellow text-liwa-dark text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </div>

          {/* Notification Dropdown */}
          {showNotifications && (
              <div className="absolute right-0 top-full mt-3 w-72 md:w-80 bg-liwa-whiteSoft rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="p-3 border-b border-gray-100 flex justify-between items-center bg-white">
                      <h3 className="text-sm font-bold text-gray-800">Notifications</h3>
                      {unreadCount > 0 && (
                        <button onClick={markAllRead} className="text-xs text-liwa-purple hover:underline">Mark all read</button>
                      )}
                  </div>
                  <div className="max-h-60 md:max-h-80 overflow-y-auto">
                      {notifications.length > 0 ? (
                          notifications.map((notif) => (
                            <div 
                                key={notif.id} 
                                className={`p-3 flex items-start space-x-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0 ${
                                    !notif.read ? 'bg-liwa-purpleLight/10' : ''
                                }`}
                            >
                                <div className={`mt-1 p-1.5 rounded-full ${!notif.read ? 'bg-white shadow-sm' : 'bg-gray-100'}`}>
                                    {getIcon(notif.type)}
                                </div>
                                <div className="flex-1">
                                    <p className={`text-xs ${!notif.read ? 'font-bold text-gray-900' : 'text-gray-600'}`}>
                                        {notif.message}
                                    </p>
                                    <p className="text-[10px] text-gray-400 mt-1">{notif.time}</p>
                                </div>
                                {!notif.read && (
                                    <div className="w-2 h-2 rounded-full bg-liwa-yellow mt-2"></div>
                                )}
                            </div>
                          ))
                      ) : (
                          <div className="p-6 text-center text-gray-400 text-sm">No new notifications</div>
                      )}
                  </div>
                  <div className="p-2 bg-gray-50 text-center border-t border-gray-100">
                      <button className="text-xs font-bold text-liwa-purple hover:text-liwa-purpleDark py-1 w-full rounded hover:bg-gray-100 transition-colors">
                          View All Notifications
                      </button>
                  </div>
              </div>
          )}
        </div>

        <div className="flex items-center space-x-3 pl-4 md:pl-6 border-l border-white/10">
          <div className="text-right hidden lg:block">
            <p className="text-sm font-medium text-white">Officer J. Dela Cruz</p>
            <p className="text-xs text-liwa-yellow">Chief Reviewer</p>
          </div>
          <div className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-liwa-purpleLight flex items-center justify-center text-white font-bold shadow-lg border-2 border-liwa-dark text-xs md:text-base">
            JD
          </div>
          <button 
            onClick={onLogoutRequest}
            className="ml-1 md:ml-2 text-liwa-offWhite/50 hover:text-red-400 transition-colors"
            title="Log Out"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
