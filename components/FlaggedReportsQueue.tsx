import React from 'react';
import { Report, RiskLevel } from '../types';
import { AlertTriangle, Check, X, ShieldAlert, AlertOctagon, Info } from 'lucide-react';

interface FlaggedReportsQueueProps {
  reports: Report[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onViewDetails: (report: Report) => void;
}

const getRiskColor = (risk: RiskLevel | undefined) => {
  switch (risk) {
    case 'Critical': return 'border-red-500 bg-red-50 text-red-700';
    case 'High': return 'border-orange-500 bg-orange-50 text-orange-700';
    case 'Medium': return 'border-yellow-500 bg-yellow-50 text-yellow-700';
    default: return 'border-gray-300 bg-gray-50 text-gray-600';
  }
};

const getRiskBadge = (risk: RiskLevel | undefined) => {
  const baseClasses = "text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider";
  switch (risk) {
    case 'Critical': return <span className={`${baseClasses} bg-red-100 text-red-800 border border-red-200`}>Critical Risk</span>;
    case 'High': return <span className={`${baseClasses} bg-orange-100 text-orange-800 border border-orange-200`}>High Risk</span>;
    case 'Medium': return <span className={`${baseClasses} bg-yellow-100 text-yellow-800 border border-yellow-200`}>Medium Risk</span>;
    default: return <span className={`${baseClasses} bg-gray-200 text-gray-700`}>Low Risk</span>;
  }
};

const FlaggedReportsQueue: React.FC<FlaggedReportsQueueProps> = ({ reports, onApprove, onReject, onViewDetails }) => {
  // Filter only flagged reports if parent didn't already
  const flaggedReports = reports.filter(r => r.isFlagged);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[calc(100vh-140px)]">
      <div className="p-6 border-b border-gray-100 bg-liwa-whiteSoft">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-xl font-bold text-liwa-dark flex items-center">
                    <ShieldAlert className="mr-2 text-red-500" />
                    Flagged / Suspicious Queue
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                    AI-detected anomalies requiring manual review. <span className="font-bold">{flaggedReports.length} items pending.</span>
                </p>
            </div>
            <div className="flex space-x-2">
                 <span className="flex items-center text-xs bg-red-100 text-red-600 px-3 py-1 rounded-full font-medium">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></span>
                    Live Monitoring Active
                 </span>
            </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 bg-liwa-offWhite">
        {flaggedReports.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <Check className="w-16 h-16 text-green-300 mb-4" />
            <p className="text-lg font-medium">All clear! No flagged reports.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {flaggedReports.map((report) => (
              <div 
                key={report.id} 
                className={`relative bg-white rounded-lg border-l-4 shadow-sm p-5 hover:shadow-md transition-shadow ${getRiskColor(report.riskLevel).split(' ')[0]}`}
              >
                <div className="flex justify-between items-start mb-3">
                    <div className="flex flex-col">
                        <span className="text-xs font-mono text-gray-400 mb-1">{report.id}</span>
                        <div className="flex items-center space-x-2">
                             {getRiskBadge(report.riskLevel)}
                             <span className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-0.5 rounded">
                                AI Score: {report.confidenceScore}%
                             </span>
                        </div>
                    </div>
                    <button 
                        onClick={() => onViewDetails(report)}
                        className="text-gray-400 hover:text-liwa-purple transition-colors"
                        title="View Full Details"
                    >
                        <Info size={20} />
                    </button>
                </div>

                <div className="mb-4">
                    <h4 className="font-bold text-liwa-dark flex items-center text-sm mb-1 uppercase tracking-wide">
                        <AlertOctagon size={14} className="mr-1.5 text-liwa-yellow" />
                        Flag Reason
                    </h4>
                    <p className="text-sm text-red-600 font-medium bg-red-50 p-2 rounded border border-red-100">
                        {report.flagReason || "Anomaly detected by AI heuristics."}
                    </p>
                </div>

                <div className="mb-4">
                    <p className="text-sm text-gray-600 line-clamp-2 italic">
                        "{report.description}"
                    </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-400">
                        Reporter: {report.reporterId}
                    </div>
                    <div className="flex space-x-2">
                        <button 
                            onClick={() => onApprove(report.id)}
                            className="flex items-center px-4 py-2 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg text-sm font-bold transition-colors border border-green-200"
                        >
                            <Check size={16} className="mr-1.5" />
                            Approve
                        </button>
                        <button 
                            onClick={() => onReject(report.id)}
                            className="flex items-center px-4 py-2 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg text-sm font-bold transition-colors border border-red-200"
                        >
                            <X size={16} className="mr-1.5" />
                            Reject
                        </button>
                    </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FlaggedReportsQueue;
