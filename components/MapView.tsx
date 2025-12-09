import React, { useState } from 'react';
import { MapPin, AlertTriangle, Construction, Navigation, Eye, Layers } from 'lucide-react';
import { Report, ReportStatus, IncidentType } from '../types';

interface MapViewProps {
  reports: Report[];
  onSelectReport: (report: Report) => void;
}

const MapView: React.FC<MapViewProps> = ({ reports, onSelectReport }) => {
  const [layers, setLayers] = useState({
    safeRoutes: false,
    dangerZones: true,
    construction: false,
    heatMap: true
  });
  
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(null);

  const toggleLayer = (key: keyof typeof layers) => {
    setLayers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Helper to map lat/lng to simple % coordinates for this static map mockup
  // Base area roughly: Lat 14.59 - 14.61, Lng 120.98 - 121.00
  const getPosition = (lat: number, lng: number) => {
    const latMin = 14.5980;
    const latMax = 14.6120;
    const lngMin = 120.9800;
    const lngMax = 121.0000;
    
    // Invert Lat because screen Y goes down, Lat goes up
    const y = 100 - ((lat - latMin) / (latMax - latMin)) * 100;
    const x = ((lng - lngMin) / (lngMax - lngMin)) * 100;
    
    // Clamp to 5-95% to keep on screen
    return {
        top: `${Math.max(5, Math.min(95, y))}%`,
        left: `${Math.max(5, Math.min(95, x))}%`
    };
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden h-[calc(100vh-140px)] relative flex flex-col md:flex-row">
      
      {/* Sidebar Controls - Stacked on mobile, Sidebar on Desktop */}
      <div className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-gray-200 z-20 flex flex-row md:flex-col shadow-lg overflow-x-auto md:overflow-visible">
          <div className="p-4 border-r md:border-r-0 md:border-b border-gray-100 shrink-0 flex items-center md:block">
              <h3 className="font-bold text-liwa-dark flex items-center whitespace-nowrap">
                  <Layers size={18} className="mr-2 text-liwa-purple" />
                  Map Layers
              </h3>
          </div>
          <div className="p-4 flex flex-row md:flex-col space-x-4 md:space-x-0 md:space-y-4 items-center md:items-start shrink-0">
              <label className="flex items-center space-x-3 cursor-pointer group whitespace-nowrap">
                  <input type="checkbox" checked={layers.heatMap} onChange={() => toggleLayer('heatMap')} className="form-checkbox h-5 w-5 text-liwa-purple rounded border-gray-300 focus:ring-liwa-purple" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-liwa-purple">Incident Density</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer group whitespace-nowrap">
                  <input type="checkbox" checked={layers.dangerZones} onChange={() => toggleLayer('dangerZones')} className="form-checkbox h-5 w-5 text-red-500 rounded border-gray-300 focus:ring-red-500" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-red-500">Danger Zones</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer group whitespace-nowrap">
                  <input type="checkbox" checked={layers.safeRoutes} onChange={() => toggleLayer('safeRoutes')} className="form-checkbox h-5 w-5 text-green-500 rounded border-gray-300 focus:ring-green-500" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-green-500">Safe Routes</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer group whitespace-nowrap">
                  <input type="checkbox" checked={layers.construction} onChange={() => toggleLayer('construction')} className="form-checkbox h-5 w-5 text-orange-500 rounded border-gray-300 focus:ring-orange-500" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-orange-500">Construction</span>
              </label>
          </div>

          <div className="mt-auto p-4 border-t border-gray-100 bg-gray-50 hidden md:block">
              <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Legend</h4>
              <div className="space-y-2">
                <div className="flex items-center text-xs">
                    <MapPin size={16} className="text-liwa-purple fill-liwa-purple mr-2" /> Pending Report
                </div>
                <div className="flex items-center text-xs">
                    <MapPin size={16} className="text-liwa-yellow fill-liwa-yellow mr-2" /> Verified Incident
                </div>
              </div>
          </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative bg-[#e5e7eb] overflow-hidden group min-h-[300px]">
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-30 pointer-events-none" style={{
            backgroundImage: 'linear-gradient(#9ca3af 1px, transparent 1px), linear-gradient(90deg, #9ca3af 1px, transparent 1px)',
            backgroundSize: '50px 50px'
        }}></div>

        {/* --- LAYERS --- */}
        
        {/* Heatmap Layer */}
        {layers.heatMap && (
            <>
                <div className="absolute top-[30%] left-[25%] w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-[20%] right-[30%] w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>
            </>
        )}

        {/* Danger Zones Layer */}
        {layers.dangerZones && (
            <div className="absolute top-[35%] left-[45%] w-32 h-32 bg-red-900/10 border-2 border-red-500/30 rounded-full flex items-center justify-center pointer-events-none animate-pulse">
                <span className="text-xs font-bold text-red-600 bg-white/80 px-1 rounded">High Crime</span>
            </div>
        )}

        {/* Safe Routes Layer */}
        {layers.safeRoutes && (
             <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M10,90 Q50,80 90,90" stroke="#22c55e" strokeWidth="2" fill="none" strokeDasharray="5,5" />
                <path d="M20,10 L20,90" stroke="#22c55e" strokeWidth="2" fill="none" strokeDasharray="5,5" />
             </svg>
        )}

        {/* Construction Layer */}
        {layers.construction && (
             <div className="absolute top-[10%] left-[60%] w-20 h-20 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] bg-orange-200/50 border border-orange-400 flex items-center justify-center">
                 <Construction className="text-orange-600 opacity-50" />
             </div>
        )}

        {/* --- MARKERS --- */}
        {reports.map((report) => {
            const pos = getPosition(report.coordinates.lat, report.coordinates.lng);
            const isVerified = report.status === ReportStatus.VERIFIED;
            const isFlagged = report.isFlagged;
            const isActive = activeMarkerId === report.id;

            if (report.status === ReportStatus.DISMISSED && !isFlagged) return null; // Don't show dismissed unless flagged for review

            return (
                <div 
                    key={report.id} 
                    className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer hover:z-50 transition-all duration-200"
                    style={{ top: pos.top, left: pos.left, zIndex: isActive ? 40 : 10 }}
                    onClick={() => setActiveMarkerId(isActive ? null : report.id)}
                >
                    {/* Popover Card */}
                    {isActive && (
                        <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-64 bg-white rounded-lg shadow-xl p-3 z-50 animate-in fade-in slide-in-from-bottom-2">
                             <div className="flex justify-between items-start mb-2">
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                                    isFlagged ? 'bg-red-100 text-red-600' : 
                                    isVerified ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                                }`}>
                                    {isFlagged ? 'Suspicious' : report.status}
                                </span>
                                <span className="text-[10px] text-gray-400">{report.timestamp}</span>
                             </div>
                             <h4 className="text-sm font-bold text-liwa-dark leading-tight mb-1">{report.type}</h4>
                             <p className="text-xs text-gray-500 line-clamp-2 mb-3">{report.description}</p>
                             <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectReport(report);
                                }}
                                className="w-full bg-liwa-purple hover:bg-liwa-purpleDark text-white text-xs font-bold py-1.5 rounded transition-colors flex items-center justify-center"
                             >
                                <Eye size={12} className="mr-1" /> View Details
                             </button>
                             {/* Arrow down */}
                             <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white transform rotate-45 shadow-sm"></div>
                        </div>
                    )}

                    {/* Pin Icon */}
                    <div className={`${isActive ? 'scale-125' : 'scale-100'} transition-transform duration-200`}>
                        <MapPin 
                            className={`
                                w-8 h-8 drop-shadow-lg
                                ${isFlagged ? 'text-red-500 fill-red-600' : 
                                  isVerified ? 'text-liwa-yellow fill-liwa-yellow' : 'text-liwa-purple fill-liwa-purple'}
                            `} 
                        />
                        {isFlagged && (
                            <div className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                                <AlertTriangle size={10} className="text-red-600" />
                            </div>
                        )}
                    </div>
                    {/* Ripple effect for pending */}
                    {!isVerified && !isFlagged && (
                        <span className="absolute top-1/2 left-1/2 w-3 h-3 bg-liwa-purple rounded-full animate-ping -translate-x-1/2 -translate-y-1/2 opacity-75"></span>
                    )}
                </div>
            );
        })}

        {/* Map Controls */}
         <div className="absolute bottom-6 right-6 flex flex-col space-y-2">
            <button className="bg-white p-2 rounded shadow hover:bg-gray-50 text-xl font-bold text-gray-600 w-10 h-10 flex items-center justify-center z-10">+</button>
            <button className="bg-white p-2 rounded shadow hover:bg-gray-50 text-xl font-bold text-gray-600 w-10 h-10 flex items-center justify-center z-10">-</button>
            <button className="bg-white p-2 rounded shadow hover:bg-gray-50 text-gray-600 w-10 h-10 flex items-center justify-center z-10">
                <Navigation size={20} />
            </button>
         </div>
      </div>
    </div>
  );
};

export default MapView;
