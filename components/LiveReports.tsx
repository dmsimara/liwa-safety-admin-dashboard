import React from 'react';
import { Report, ReportStatus, IncidentType } from '../types';
import { Siren, Car, AlertOctagon, MoreHorizontal, Construction } from 'lucide-react';

interface LiveReportsProps {
  reports: Report[];
  onSelectReport: (report: Report) => void;
}

const getIcon = (type: IncidentType) => {
  switch (type) {
    case IncidentType.EMERGENCY: return <Siren className="text-red-500" />;
    case IncidentType.ACCIDENT: return <Car className="text-orange-500" />;
    case IncidentType.INFRASTRUCTURE: return <Construction className="text-yellow-600" />;
    default: return <AlertOctagon className="text-liwa-purple" />;
  }
};

const getStatusBadge = (status: ReportStatus) => {
  switch (status) {
    case ReportStatus.PENDING:
      return <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full border border-yellow-200 font-medium whitespace-nowrap">Pending</span>;
    case ReportStatus.VERIFIED:
      return <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full border border-green-200 font-medium whitespace-nowrap">Verified</span>;
    case ReportStatus.UNDER_REVIEW:
      return <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full border border-orange-200 font-medium whitespace-nowrap">Reviewing</span>;
    default:
      return <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full border border-gray-200 font-medium whitespace-nowrap">Dismissed</span>;
  }
};

const LiveReports: React.FC<LiveReportsProps> = ({ reports, onSelectReport }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[calc(100vh-140px)]">
      <div className="p-4 md:p-6 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-liwa-dark">Incoming Reports</h2>
          <p className="text-xs md:text-sm text-gray-400">Real-time feed from LIWA mobile users</p>
        </div>
        <div className="flex space-x-2">
            <span className="flex items-center space-x-1 text-xs font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full whitespace-nowrap">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="hidden sm:inline">Live Connection Active</span>
                <span className="sm:hidden">Live</span>
            </span>
        </div>
      </div>
      
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead className="bg-liwa-offWhite sticky top-0 z-10">
            <tr>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Location</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Time</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Confidence</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {reports.map((report) => (
              <tr 
                key={report.id} 
                className="hover:bg-gray-50 transition-colors cursor-pointer group"
                onClick={() => onSelectReport(report)}
              >
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-white transition-colors">
                        {getIcon(report.type)}
                    </div>
                    <div>
                        <p className="font-semibold text-liwa-dark text-sm whitespace-nowrap">{report.type}</p>
                        <p className="text-xs text-gray-400">ID: {report.id}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-sm text-gray-600 font-medium">{report.locationName}</td>
                <td className="p-4 text-sm text-gray-500 whitespace-nowrap">{report.timestamp}</td>
                <td className="p-4">
                    <div className="w-full bg-gray-200 rounded-full h-1.5 w-16 mb-1">
                        <div 
                            className={`h-1.5 rounded-full ${report.confidenceScore > 80 ? 'bg-green-500' : report.confidenceScore > 50 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                            style={{width: `${report.confidenceScore}%`}}
                        ></div>
                    </div>
                    <span className="text-xs text-gray-400 whitespace-nowrap">{report.confidenceScore}% match</span>
                </td>
                <td className="p-4">{getStatusBadge(report.status)}</td>
                <td className="p-4">
                  <button className="p-2 text-gray-400 hover:text-liwa-purple hover:bg-liwa-purple/10 rounded-full transition-colors">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LiveReports;
