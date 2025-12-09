import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardOverview from './components/DashboardOverview';
import LiveReports from './components/LiveReports';
import ReportDetailsPanel from './components/ReportDetailsPanel';
import MapView from './components/MapView';
import FlaggedReportsQueue from './components/FlaggedReportsQueue';
import VerifiedIncidentsArchive from './components/VerifiedIncidentsArchive';
import AuditLogs from './components/AuditLogs';
import Settings from './components/Settings';
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import LogoutModal from './components/LogoutModal';
import { ViewState, Report, ReportStatus, IncidentType, AuditLog, AuditActionType } from './types';

// Mock Data Generation
const generateMockReports = (): Report[] => {
  return [
    {
      id: 'RPT-2023-8901',
      type: IncidentType.THEFT,
      locationName: 'Central Market, Zone 4',
      coordinates: { lat: 14.5995, lng: 120.9842 },
      timestamp: '10:42 AM',
      description: 'Reports of a group pickpocketing near the vegetable section. Three individuals observed, wearing dark hoodies. Bystander stated they ran towards the north exit.',
      confidenceScore: 88,
      status: ReportStatus.PENDING,
      imageUrl: 'https://picsum.photos/600/400?random=1',
      reporterId: 'USR-anon-01',
      riskLevel: 'Medium'
    },
    {
      id: 'RPT-2023-8902',
      type: IncidentType.ACCIDENT,
      locationName: 'Rizal Ave. Intersection',
      coordinates: { lat: 14.6000, lng: 120.9850 },
      timestamp: '10:38 AM',
      description: 'Motorcycle collision with a tricycle. Minor injuries reported. Traffic building up rapidly. Ambulance requested.',
      confidenceScore: 95,
      status: ReportStatus.VERIFIED,
      imageUrl: 'https://picsum.photos/600/400?random=2',
      reporterId: 'USR-verified-99',
      riskLevel: 'High',
      verifiedBy: 'Officer J. Dela Cruz',
      verifiedAt: '10:45 AM'
    },
    {
      id: 'RPT-2023-8903',
      type: IncidentType.SUSPICIOUS,
      locationName: 'Old Railway Track',
      coordinates: { lat: 14.6100, lng: 120.9900 },
      timestamp: '10:15 AM',
      description: 'Unattended black bag left near the perimeter fence for over an hour. No owner in sight.',
      confidenceScore: 65,
      status: ReportStatus.UNDER_REVIEW,
      imageUrl: 'https://picsum.photos/600/400?random=3',
      reporterId: 'USR-anon-05',
      riskLevel: 'High'
    },
     {
      id: 'RPT-2023-8904',
      type: IncidentType.INFRASTRUCTURE,
      locationName: 'Barangay Hall St.',
      coordinates: { lat: 14.6050, lng: 120.9950 },
      timestamp: '09:45 AM',
      description: 'Broken streetlight pole leaning dangerously over the sidewalk.',
      confidenceScore: 92,
      status: ReportStatus.PENDING,
      imageUrl: 'https://picsum.photos/600/400?random=4',
      reporterId: 'USR-anon-22',
      riskLevel: 'Medium'
    },
    // FLAGGED REPORT MOCKS
    {
        id: 'RPT-2023-8905',
        type: IncidentType.EMERGENCY,
        locationName: 'City Plaza (GPS Offset)',
        coordinates: { lat: 14.6020, lng: 120.9880 },
        timestamp: '11:05 AM',
        description: 'FIRE FIRE FIRE!!! HELP NOW!!!',
        confidenceScore: 12,
        status: ReportStatus.PENDING,
        isFlagged: true,
        flagReason: 'Velocity Anomaly: User moving at 120km/h',
        riskLevel: 'Critical',
        reporterId: 'USR-anon-99'
    },
    {
        id: 'RPT-2023-8906',
        type: IncidentType.SUSPICIOUS,
        locationName: 'North Gate',
        coordinates: { lat: 14.6080, lng: 120.9820 },
        timestamp: '11:10 AM',
        description: 'Check this link for free money: http://spam-link.com',
        confidenceScore: 5,
        status: ReportStatus.PENDING,
        isFlagged: true,
        flagReason: 'Spam Pattern Detected',
        riskLevel: 'High',
        reporterId: 'USR-bot-01'
    }
  ];
};

const generateMockLogs = (): AuditLog[] => {
    return [
        {
            id: 'LOG-001',
            timestamp: new Date(Date.now() - 3600000).toLocaleTimeString(),
            action: 'LOGIN',
            user: 'Officer J. Dela Cruz',
            details: 'Successful system authentication'
        },
        {
            id: 'LOG-002',
            timestamp: new Date(Date.now() - 3500000).toLocaleTimeString(),
            action: 'SYSTEM',
            user: 'System',
            details: 'Daily database backup completed'
        },
        {
            id: 'LOG-003',
            timestamp: '10:45 AM',
            action: 'VERIFY',
            user: 'Officer J. Dela Cruz',
            targetId: 'RPT-2023-8902',
            details: 'Confirmed accident report via CCTV feed'
        }
    ];
};

const App: React.FC = () => {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  
  // Mobile Sidebar State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // App State
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [reports, setReports] = useState<Report[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [logs, setLogs] = useState<AuditLog[]>([]);

  useEffect(() => {
    // In a real app, check session/token here
    setReports(generateMockReports());
    setLogs(generateMockLogs());
  }, []);

  const addLog = (action: AuditActionType, details: string, targetId?: string) => {
      const newLog: AuditLog = {
          id: `LOG-${Math.floor(Math.random() * 10000)}`,
          timestamp: new Date().toLocaleTimeString(),
          action,
          user: 'Officer J. Dela Cruz',
          targetId,
          details
      };
      setLogs(prev => [newLog, ...prev]);
  };

  const handleVerifyReport = (id: string) => {
    setReports(prev => prev.map(r => 
        r.id === id 
        ? { ...r, status: ReportStatus.VERIFIED, isFlagged: false, verifiedBy: 'Officer J. Dela Cruz', verifiedAt: new Date().toLocaleTimeString() } 
        : r
    ));
    addLog('VERIFY', 'Verified report validity', id);
    if (selectedReport && selectedReport.id === id) {
      setSelectedReport(prev => prev ? { ...prev, status: ReportStatus.VERIFIED, isFlagged: false } : null);
    }
  };

  const handleDismissReport = (id: string) => {
    setReports(prev => prev.map(r => r.id === id ? { ...r, status: ReportStatus.DISMISSED } : r));
    addLog('DISMISS', 'Dismissed report', id);
    if (selectedReport && selectedReport.id === id) {
        setSelectedReport(null);
    }
  };

  const handleApproveFlag = (id: string) => {
      setReports(prev => prev.map(r => r.id === id ? { ...r, isFlagged: false, status: ReportStatus.PENDING } : r));
      addLog('FLAG_APPROVE', 'Cleared suspicion flags, moved to pending', id);
  };

  const handleRejectFlag = (id: string) => {
      handleDismissReport(id);
      addLog('FLAG_REJECT', 'Confirmed suspicious flag, dismissed report', id);
  };

  // Auth Handlers
  const handleLogin = () => {
      setIsAuthenticated(true);
      addLog('LOGIN', 'User logged in');
  };

  const handleLogoutConfirm = () => {
      setIsAuthenticated(false);
      setIsLogoutModalOpen(false);
      setAuthView('login');
      // No log added here as session is cleared
  };

  const handleViewChange = (view: ViewState) => {
      setCurrentView(view);
      setIsSidebarOpen(false); // Close sidebar on mobile when navigating
  };

  // View Routing
  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'live-reports':
        const liveReports = reports.filter(r => !r.isFlagged && r.status !== ReportStatus.DISMISSED);
        return <LiveReports reports={liveReports} onSelectReport={setSelectedReport} />;
      case 'map':
        return <MapView reports={reports} onSelectReport={setSelectedReport} />;
      case 'flagged':
        return (
            <FlaggedReportsQueue 
                reports={reports} 
                onApprove={handleApproveFlag}
                onReject={handleRejectFlag}
                onViewDetails={setSelectedReport}
            />
        );
      case 'verified':
        return (
            <VerifiedIncidentsArchive 
                reports={reports} 
                onViewDetails={setSelectedReport}
            />
        );
      case 'logs':
        return <AuditLogs logs={logs} />;
      case 'settings':
        return <Settings />;
      default:
        return (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <p className="text-xl">Component for {currentView} is under construction.</p>
            </div>
        );
    }
  };

  // Unauthenticated View
  if (!isAuthenticated) {
      if (authView === 'login') {
          return <LoginScreen onLoginSuccess={handleLogin} onNavigateToRegister={() => setAuthView('register')} />;
      } else {
          return <RegisterScreen onNavigateToLogin={() => setAuthView('login')} />;
      }
  }

  // Authenticated Dashboard View
  return (
    <div className="flex h-screen bg-liwa-offWhite overflow-hidden relative">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar - Responsive */}
      <div className={`fixed inset-y-0 left-0 z-50 transform md:relative md:translate-x-0 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
         <Sidebar currentView={currentView} setView={handleViewChange} />
      </div>
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative w-full">
        <Header 
            onLogoutRequest={() => setIsLogoutModalOpen(true)} 
            onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth pb-20">
            {renderContent()}
        </main>
        
        {/* Report Details Slide-over Modal */}
        <ReportDetailsPanel 
            report={selectedReport} 
            onClose={() => setSelectedReport(null)}
            onVerify={handleVerifyReport}
            onDismiss={handleDismissReport}
        />

        {/* Logout Modal Overlay */}
        <LogoutModal 
            isOpen={isLogoutModalOpen}
            onClose={() => setIsLogoutModalOpen(false)}
            onConfirm={handleLogoutConfirm}
        />
      </div>
    </div>
  );
};

export default App;
