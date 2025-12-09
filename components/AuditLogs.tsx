import React, { useState } from 'react';
import { AuditLog, AuditActionType } from '../types';
import { Search, FileText, CheckCircle, XCircle, User, ShieldAlert, LogIn, Server } from 'lucide-react';

interface AuditLogsProps {
  logs: AuditLog[];
}

const getActionIcon = (action: AuditActionType) => {
    switch (action) {
        case 'VERIFY': return <CheckCircle className="text-green-500" size={18} />;
        case 'DISMISS': return <XCircle className="text-gray-500" size={18} />;
        case 'FLAG_APPROVE': return <CheckCircle className="text-liwa-purple" size={18} />;
        case 'FLAG_REJECT': return <ShieldAlert className="text-red-500" size={18} />;
        case 'LOGIN': return <LogIn className="text-blue-500" size={18} />;
        default: return <Server className="text-gray-400" size={18} />;
    }
};

const getActionStyle = (action: AuditActionType) => {
    switch (action) {
        case 'VERIFY': return 'text-green-700 bg-green-50 border-green-200';
        case 'DISMISS': return 'text-gray-600 bg-gray-100 border-gray-200';
        case 'FLAG_APPROVE': return 'text-liwa-purple bg-liwa-offWhite border-liwa-purpleMid/30';
        case 'FLAG_REJECT': return 'text-red-700 bg-red-50 border-red-200';
        case 'LOGIN': return 'text-blue-700 bg-blue-50 border-blue-200';
        default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
};

const AuditLogs: React.FC<AuditLogsProps> = ({ logs }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState<string>('ALL');

  const filteredLogs = logs.filter(log => {
      const matchSearch = log.details.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchFilter = filterAction === 'ALL' || log.action === filterAction;
      return matchSearch && matchFilter;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-[calc(100vh-140px)]">
      
      {/* Header */}
      <div className="p-6 border-b border-gray-100 bg-liwa-whiteSoft">
        <div className="flex justify-between items-center mb-4">
            <div>
                <h2 className="text-xl font-bold text-liwa-dark flex items-center">
                    <FileText className="mr-2 text-liwa-purple" />
                    System Audit Logs
                </h2>
                <p className="text-sm text-gray-500">Immutable record of all administrative actions for compliance.</p>
            </div>
            <div className="text-xs text-gray-400 font-mono">
                Session ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
            </div>
        </div>

        <div className="flex space-x-3">
             <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <input 
                    type="text" 
                    placeholder="Search logs by user, action, or details..." 
                    className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-liwa-purple/50 text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
             <select 
                className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-liwa-purple/50"
                value={filterAction}
                onChange={(e) => setFilterAction(e.target.value)}
             >
                 <option value="ALL">All Actions</option>
                 <option value="VERIFY">Verifications</option>
                 <option value="DISMISS">Dismissals</option>
                 <option value="FLAG_APPROVE">Flag Approvals</option>
                 <option value="LOGIN">Logins</option>
                 <option value="SYSTEM">System Events</option>
             </select>
        </div>
      </div>

      {/* Log Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
          {filteredLogs.length > 0 ? (
            filteredLogs.map((log) => (
                <div key={log.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-start space-x-4 hover:shadow-md transition-shadow">
                    <div className={`p-2 rounded-lg border ${getActionStyle(log.action)}`}>
                        {getActionIcon(log.action)}
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="font-bold text-gray-800 text-sm">
                                    {log.user} 
                                    <span className="font-normal text-gray-500 mx-2">performed</span> 
                                    <span className={`px-1.5 py-0.5 rounded text-xs font-bold uppercase tracking-wide ${getActionStyle(log.action)}`}>
                                        {log.action.replace('_', ' ')}
                                    </span>
                                </h4>
                                <p className="text-sm text-gray-600 mt-1">{log.details}</p>
                                {log.targetId && (
                                    <span className="inline-block mt-1 text-xs font-mono text-gray-400 bg-gray-50 px-1 rounded border border-gray-100">
                                        Ref: {log.targetId}
                                    </span>
                                )}
                            </div>
                            <span className="text-xs text-gray-400 whitespace-nowrap">
                                {log.timestamp}
                            </span>
                        </div>
                    </div>
                </div>
            ))
          ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <p>No audit records found.</p>
              </div>
          )}
      </div>

    </div>
  );
};

export default AuditLogs;
