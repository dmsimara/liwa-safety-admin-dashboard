import React, { useState } from 'react';
import { Report, ReportStatus, IncidentType } from '../types';
import { Search, Filter, Calendar, MapPin, ShieldCheck, Download } from 'lucide-react';

interface VerifiedIncidentsArchiveProps {
  reports: Report[];
  onViewDetails: (report: Report) => void;
}

const VerifiedIncidentsArchive: React.FC<VerifiedIncidentsArchiveProps> = ({ reports, onViewDetails }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('All');
  
  // Filter only verified reports
  const verifiedReports = reports.filter(r => r.status === ReportStatus.VERIFIED);

  // Apply search and type filters
  const filteredReports = verifiedReports.filter(report => {
    const matchesSearch = 
      report.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      report.locationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'All' || report.type === filterType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-[calc(100vh-140px)]">
      
      {/* Header & Controls */}
      <div className="p-4 md:p-6 border-b border-gray-100 bg-liwa-whiteSoft">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-liwa-dark flex items-center">
              <ShieldCheck className="mr-2 text-green-600" />
              Verified Incidents Archive
            </h2>
            <p className="text-xs md:text-sm text-gray-500">Historical record of confirmed safety incidents.</p>
          </div>
          <button className="flex items-center space-x-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors w-full md:w-auto justify-center">
            <Download size={16} />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search ID, Location, or Description..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-liwa-purple/50 focus:border-liwa-purple text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex gap-3">
            <div className="relative flex-1 md:min-w-[180px]">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <select 
                    className="w-full pl-9 pr-8 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-liwa-purple/50 text-sm appearance-none bg-white"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                >
                    <option value="All">All Types</option>
                    {Object.values(IncidentType).map(type => (
                        <option key={type} value={type}>{type}</option>
                    ))}
                </select>
                {/* Custom arrow for select */}
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
            </div>

            <div className="relative flex-1 md:min-w-[180px]">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <select className="w-full pl-9 pr-8 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-liwa-purple/50 text-sm appearance-none bg-white">
                    <option>All Time</option>
                    <option>Today</option>
                    <option>This Week</option>
                    <option>This Month</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-x-auto bg-white">
        <table className="w-full text-left border-collapse min-w-[900px]">
            <thead className="bg-gray-50 sticky top-0 z-10 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <tr>
                    <th className="p-4 border-b border-gray-100">Report ID</th>
                    <th className="p-4 border-b border-gray-100">Date Verified</th>
                    <th className="p-4 border-b border-gray-100">Verified By</th>
                    <th className="p-4 border-b border-gray-100">Type</th>
                    <th className="p-4 border-b border-gray-100">Location</th>
                    <th className="p-4 border-b border-gray-100 text-center">Severity</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
                {filteredReports.length > 0 ? (
                    filteredReports.map((report) => (
                        <tr 
                            key={report.id} 
                            onClick={() => onViewDetails(report)}
                            className="hover:bg-liwa-offWhite cursor-pointer transition-colors group"
                        >
                            <td className="p-4 font-mono text-gray-500 group-hover:text-liwa-purple font-medium">{report.id}</td>
                            <td className="p-4 text-gray-700 whitespace-nowrap">
                                {report.verifiedAt || new Date().toLocaleDateString() + ' ' + report.timestamp}
                            </td>
                            <td className="p-4 text-gray-700 flex items-center whitespace-nowrap">
                                <div className="w-6 h-6 rounded-full bg-liwa-purpleLight text-white text-xs flex items-center justify-center mr-2">
                                    {report.verifiedBy ? report.verifiedBy.charAt(0) : 'S'}
                                </div>
                                {report.verifiedBy || 'System'}
                            </td>
                            <td className="p-4">
                                <span className="font-semibold text-liwa-dark whitespace-nowrap">{report.type}</span>
                            </td>
                            <td className="p-4 text-gray-600 flex items-center">
                                <MapPin size={14} className="mr-1 text-gray-400" />
                                <span className="truncate max-w-[150px]">{report.locationName}</span>
                            </td>
                            <td className="p-4 text-center">
                                <span className={`px-2 py-1 rounded text-xs font-bold whitespace-nowrap ${
                                    report.riskLevel === 'Critical' ? 'bg-red-100 text-red-700' :
                                    report.riskLevel === 'High' ? 'bg-orange-100 text-orange-700' :
                                    'bg-green-100 text-green-700'
                                }`}>
                                    {report.riskLevel || 'Medium'}
                                </span>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={6} className="p-10 text-center text-gray-400">
                            No verified incidents found matching your criteria.
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
      </div>
      
      <div className="p-4 border-t border-gray-100 bg-gray-50 text-xs text-gray-500 flex justify-between">
          <span>Showing {filteredReports.length} records</span>
          <span>Archive retention: 5 Years</span>
      </div>
    </div>
  );
};

export default VerifiedIncidentsArchive;
