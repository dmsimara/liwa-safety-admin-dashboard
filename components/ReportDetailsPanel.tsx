import React, { useState } from 'react';
import { X, Eye, EyeOff, MapPin, Clock, MessageSquare, AlertTriangle, Check, Shield, Bot } from 'lucide-react';
import { Report, ReportStatus } from '../types';
import { analyzeReportRisk } from '../services/geminiService';

interface ReportDetailsPanelProps {
  report: Report | null;
  onClose: () => void;
  onVerify: (id: string) => void;
  onDismiss: (id: string) => void;
}

const ReportDetailsPanel: React.FC<ReportDetailsPanelProps> = ({ report, onClose, onVerify, onDismiss }) => {
  const [isMediaRevealed, setIsMediaRevealed] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<{ risk: string; summary: string } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Reset states when report changes
  React.useEffect(() => {
    setIsMediaRevealed(false);
    setAiAnalysis(null);
    setIsAnalyzing(false);
  }, [report]);

  if (!report) return null;

  const handleRunAiAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeReportRisk(report.description, report.type);
      setAiAnalysis({ risk: result.riskLevel, summary: result.analysis });
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

      {/* Panel */}
      <div className="relative w-full max-w-xl bg-liwa-whiteSoft h-full shadow-2xl flex flex-col transform transition-transform duration-300 ease-out translate-x-0">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-white">
            <div>
                <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-liwa-purple uppercase tracking-wider">Report ID</span>
                    <span className="text-xs text-gray-400">#{report.id}</span>
                </div>
                <h2 className="text-2xl font-bold text-liwa-dark mt-1 flex items-center">
                    {report.type}
                    <span className={`ml-3 px-2 py-0.5 rounded text-xs font-medium border ${
                         report.status === ReportStatus.PENDING ? 'border-yellow-500 text-yellow-600 bg-yellow-50' :
                         report.status === ReportStatus.VERIFIED ? 'border-green-500 text-green-600 bg-green-50' :
                         'border-gray-500 text-gray-600'
                    }`}>
                        {report.status}
                    </span>
                </h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
                <X size={24} />
            </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-liwa-offWhite p-4 rounded-lg">
                    <div className="flex items-center text-gray-500 mb-1">
                        <MapPin size={16} className="mr-2" />
                        <span className="text-xs font-medium uppercase">Location</span>
                    </div>
                    <p className="font-semibold text-liwa-dark">{report.locationName}</p>
                    <p className="text-xs text-gray-400 mt-1">{report.coordinates.lat.toFixed(5)}, {report.coordinates.lng.toFixed(5)}</p>
                </div>
                <div className="bg-liwa-offWhite p-4 rounded-lg">
                    <div className="flex items-center text-gray-500 mb-1">
                        <Clock size={16} className="mr-2" />
                        <span className="text-xs font-medium uppercase">Time</span>
                    </div>
                    <p className="font-semibold text-liwa-dark">{report.timestamp}</p>
                    <p className="text-xs text-gray-400 mt-1">Velocity: Normal</p>
                </div>
            </div>

            {/* Description */}
            <div>
                <h3 className="text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Incident Details</h3>
                <div className="p-4 bg-white border border-gray-200 rounded-lg text-gray-700 leading-relaxed">
                    {report.description}
                </div>
            </div>

            {/* AI Analysis Section */}
            <div className="border border-liwa-purpleMid/30 rounded-xl overflow-hidden">
                <div className="bg-liwa-purpleDark/5 p-3 flex justify-between items-center border-b border-liwa-purpleMid/10">
                    <div className="flex items-center space-x-2 text-liwa-purpleDark">
                        <Bot size={18} />
                        <span className="font-bold text-sm">Gemini AI Analysis</span>
                    </div>
                    {!aiAnalysis && !isAnalyzing && (
                        <button 
                            onClick={handleRunAiAnalysis}
                            className="text-xs bg-liwa-purple text-white px-3 py-1.5 rounded hover:bg-liwa-purpleDark transition-colors"
                        >
                            Analyze Risk
                        </button>
                    )}
                </div>
                
                <div className="p-4 bg-white min-h-[100px] flex items-center justify-center">
                    {isAnalyzing ? (
                        <div className="flex items-center space-x-2 text-liwa-purple">
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-sm font-medium">Processing incident data...</span>
                        </div>
                    ) : aiAnalysis ? (
                        <div className="w-full text-left">
                           <div className="flex items-center mb-2">
                                <span className="text-gray-500 text-sm mr-2">Risk Level:</span>
                                <span className={`font-bold px-2 py-0.5 rounded text-sm ${
                                    aiAnalysis.risk === 'High' || aiAnalysis.risk === 'Critical' ? 'bg-red-100 text-red-600' : 
                                    aiAnalysis.risk === 'Medium' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                                }`}>
                                    {aiAnalysis.risk}
                                </span>
                           </div>
                           <p className="text-sm text-gray-600">{aiAnalysis.summary}</p>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-400 italic">Run analysis to detect spam, severity, and anomalies.</p>
                    )}
                </div>
            </div>

            {/* Media Reveal */}
            <div>
                <h3 className="text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Media Evidence</h3>
                <div className="relative rounded-xl overflow-hidden bg-gray-900 aspect-video group">
                    <img 
                        src={report.imageUrl || "https://picsum.photos/600/400"} 
                        alt="Incident Evidence" 
                        className={`w-full h-full object-cover transition-all duration-500 ${isMediaRevealed ? 'filter-none' : 'blur-xl scale-110 opacity-50'}`}
                    />
                    
                    {!isMediaRevealed && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                             <Shield className="text-liwa-yellow mb-2 w-12 h-12" />
                             <p className="text-white font-medium mb-4">Sensitive Content Hidden</p>
                             <button 
                                onClick={() => setIsMediaRevealed(true)}
                                className="flex items-center space-x-2 bg-white/20 backdrop-blur-md border border-white/30 text-white px-6 py-2 rounded-full hover:bg-white/30 transition-all"
                             >
                                <Eye size={18} />
                                <span>Tap to Reveal</span>
                             </button>
                        </div>
                    )}

                     {isMediaRevealed && (
                        <button 
                            onClick={() => setIsMediaRevealed(false)}
                            className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
                        >
                            <EyeOff size={18} />
                        </button>
                     )}
                </div>
            </div>

            {/* System Checks */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-3">System Automated Checks</h4>
                <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Spam Probability</span>
                        <span className="font-medium text-green-600">Low (2%)</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Reporter Credibility</span>
                        <span className="font-medium text-liwa-purple">Trusted (Tier 2)</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Duplicate Check</span>
                        <span className="font-medium text-green-600">Unique</span>
                    </div>
                </div>
            </div>

        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-200 bg-white flex space-x-3 sticky bottom-0 z-20">
            <button 
                onClick={() => onVerify(report.id)}
                className="flex-1 bg-liwa-yellow hover:bg-yellow-400 text-liwa-dark font-bold py-3 rounded-lg flex items-center justify-center space-x-2 transition-colors"
            >
                <Check size={20} />
                <span>Verify Incident</span>
            </button>
            <button 
                onClick={() => onDismiss(report.id)}
                className="flex-1 bg-liwa-purple hover:bg-liwa-purpleDark text-white font-bold py-3 rounded-lg flex items-center justify-center space-x-2 transition-colors"
            >
                <X size={20} />
                <span>Dismiss</span>
            </button>
            <button className="px-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
                <MessageSquare size={20} />
            </button>
        </div>
      </div>
    </div>
  );
};

export default ReportDetailsPanel;
