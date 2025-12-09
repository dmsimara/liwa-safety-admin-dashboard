import React, { useState } from 'react';
import { Moderator } from '../types';
import { Users, Bell, Shield, Download, FileText, Trash2, Plus, Mail, Save, AlertTriangle } from 'lucide-react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'team' | 'notifications' | 'data'>('team');
  const [moderators, setModerators] = useState<Moderator[]>([
    { id: 'MOD-001', name: 'Officer J. Dela Cruz', email: 'j.delacruz@pnp.gov.ph', role: 'Chief', status: 'Active', lastActive: 'Now' },
    { id: 'MOD-002', name: 'Sgt. A. Santos', email: 'a.santos@pnp.gov.ph', role: 'Reviewer', status: 'Active', lastActive: '2h ago' },
    { id: 'MOD-003', name: 'Civilian Viewer 1', email: 'c.viewer@agency.gov', role: 'Viewer', status: 'Inactive', lastActive: '2 days ago' },
  ]);

  const [toggles, setToggles] = useState({
    emailAlerts: true,
    pushNotifications: true,
    sound: false,
    highRiskOnly: false
  });

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to remove this moderator?')) {
      setModerators(prev => prev.filter(m => m.id !== id));
    }
  };

  const toggleSetting = (key: keyof typeof toggles) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-[calc(100vh-140px)] overflow-hidden">
      
      {/* Header */}
      <div className="p-6 border-b border-gray-100 bg-liwa-whiteSoft">
        <h2 className="text-xl font-bold text-liwa-dark mb-1">Agency Settings</h2>
        <p className="text-sm text-gray-500">Manage team roles, alert preferences, and data compliance.</p>
        
        {/* Tabs */}
        <div className="flex space-x-6 mt-6">
          <button 
            onClick={() => setActiveTab('team')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center ${activeTab === 'team' ? 'border-liwa-purple text-liwa-purple' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            <Users size={16} className="mr-2" /> Team & Roles
          </button>
          <button 
            onClick={() => setActiveTab('notifications')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center ${activeTab === 'notifications' ? 'border-liwa-purple text-liwa-purple' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            <Bell size={16} className="mr-2" /> Notifications
          </button>
          <button 
            onClick={() => setActiveTab('data')}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center ${activeTab === 'data' ? 'border-liwa-purple text-liwa-purple' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            <Shield size={16} className="mr-2" /> Data & Compliance
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-8 bg-liwa-offWhite">
        
        {/* TEAM MANAGEMENT */}
        {activeTab === 'team' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-liwa-dark">Moderators ({moderators.length})</h3>
              <button className="bg-liwa-purple hover:bg-liwa-purpleDark text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors">
                <Plus size={16} className="mr-2" /> Add Moderator
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Name / Email</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {moderators.map(mod => (
                    <tr key={mod.id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-liwa-purpleLight text-white flex items-center justify-center font-bold text-xs mr-3">
                            {mod.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-sm text-gray-900">{mod.name}</p>
                            <p className="text-xs text-gray-500">{mod.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium border ${
                          mod.role === 'Chief' ? 'bg-purple-100 text-purple-700 border-purple-200' :
                          mod.role === 'Reviewer' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                          'bg-gray-100 text-gray-700 border-gray-200'
                        }`}>
                          {mod.role}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`flex items-center text-xs ${mod.status === 'Active' ? 'text-green-600' : 'text-gray-400'}`}>
                          <span className={`w-2 h-2 rounded-full mr-2 ${mod.status === 'Active' ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                          {mod.status} ({mod.lastActive})
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={() => handleDelete(mod.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-2"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex items-start">
              <Users className="text-blue-500 mt-1 mr-3 flex-shrink-0" size={20} />
              <div>
                <h4 className="text-sm font-bold text-blue-800">Role Permissions Guide</h4>
                <ul className="text-xs text-blue-700 mt-1 space-y-1 list-disc list-inside">
                  <li><strong>Chief:</strong> Full access to settings, user management, and sensitive data export.</li>
                  <li><strong>Reviewer:</strong> Can verify incidents, dismiss reports, and view logs.</li>
                  <li><strong>Viewer:</strong> Read-only access to dashboard and map.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-liwa-dark mb-4">Alert Preferences</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                  <div className="flex items-center">
                    <Mail className="text-gray-400 mr-3" size={20} />
                    <div>
                      <p className="font-medium text-sm text-gray-800">Email Alerts</p>
                      <p className="text-xs text-gray-500">Receive daily summaries and critical alerts via email.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={toggles.emailAlerts} onChange={() => toggleSetting('emailAlerts')} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-liwa-purple"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                  <div className="flex items-center">
                    <Bell className="text-gray-400 mr-3" size={20} />
                    <div>
                      <p className="font-medium text-sm text-gray-800">Browser Push Notifications</p>
                      <p className="text-xs text-gray-500">Real-time popups for new incoming reports.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={toggles.pushNotifications} onChange={() => toggleSetting('pushNotifications')} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-liwa-purple"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                   <div className="flex items-center">
                    <AlertTriangle className="text-gray-400 mr-3" size={20} />
                    <div>
                      <p className="font-medium text-sm text-gray-800">High Risk Only</p>
                      <p className="text-xs text-gray-500">Only notify me for High or Critical risk incidents.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={toggles.highRiskOnly} onChange={() => toggleSetting('highRiskOnly')} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-liwa-purple"></div>
                  </label>
                </div>
              </div>
              
              <div className="mt-6 pt-4">
                 <button className="flex items-center bg-liwa-dark text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-black transition-colors">
                    <Save size={16} className="mr-2" /> Save Preferences
                 </button>
              </div>
            </div>
          </div>
        )}

        {/* DATA & COMPLIANCE */}
        {activeTab === 'data' && (
          <div className="max-w-2xl mx-auto space-y-6">
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                    <Download className="text-liwa-purple mb-3" size={32} />
                    <h4 className="font-bold text-gray-800 mb-1">Export Incident Data</h4>
                    <p className="text-xs text-gray-500 mb-4">Download CSV logs of verified incidents for external analysis.</p>
                    <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
                        Download .CSV
                    </button>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                    <FileText className="text-liwa-yellow mb-3" size={32} />
                    <h4 className="font-bold text-gray-800 mb-1">Transparency Report</h4>
                    <p className="text-xs text-gray-500 mb-4">Generate a public-facing PDF summary of agency actions.</p>
                    <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
                        Generate PDF
                    </button>
                </div>
             </div>

             <div className="bg-red-50 border border-red-100 p-6 rounded-xl">
                <h4 className="font-bold text-red-800 mb-2">Data Retention Policy</h4>
                <p className="text-sm text-red-700 mb-4">
                    Sensitive user data (images, chat logs) is automatically anonymized after 30 days. 
                    Full deletion occurs after 5 years unless flagged for legal hold.
                </p>
                <button className="text-red-600 text-sm font-bold underline">View Full Compliance Policy</button>
             </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Settings;
