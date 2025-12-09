import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { AlertCircle, CheckCircle2, ShieldAlert, Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import { MetricCardProps } from '../types';

const data = [
  { name: '06:00', reports: 4 },
  { name: '09:00', reports: 12 },
  { name: '12:00', reports: 25 },
  { name: '15:00', reports: 18 },
  { name: '18:00', reports: 30 },
  { name: '21:00', reports: 22 },
];

const typeData = [
  { name: 'Theft', count: 45 },
  { name: 'Traffic', count: 80 },
  { name: 'Emergency', count: 12 },
  { name: 'Suspicious', count: 28 },
];

const MetricCard: React.FC<MetricCardProps> = ({ title, value, trend, trendUp, icon }) => (
  <div className="bg-liwa-whiteSoft p-6 rounded-xl shadow-sm border-l-4 border-liwa-purple hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-liwa-dark">{value}</h3>
      </div>
      <div className="p-3 bg-liwa-offWhite rounded-lg text-liwa-purple">
        {icon}
      </div>
    </div>
    {trend && (
      <div className={`mt-4 text-xs font-medium flex items-center ${trendUp ? 'text-green-600' : 'text-red-500'}`}>
        <TrendingUp size={14} className="mr-1" />
        {trend} vs yesterday
      </div>
    )}
  </div>
);

const DashboardOverview: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Reports Today" 
          value="142" 
          trend="+12%" 
          trendUp={true} 
          icon={<AlertCircle size={24} />} 
        />
        <MetricCard 
          title="Verified Incidents" 
          value="89" 
          trend="+5%" 
          trendUp={true} 
          icon={<CheckCircle2 size={24} />} 
        />
        <MetricCard 
          title="Flagged (AI)" 
          value="14" 
          trend="-2%" 
          trendUp={false} 
          icon={<ShieldAlert size={24} className="text-liwa-yellow" />} 
        />
        <MetricCard 
          title="Avg. Response Time" 
          value="8m 12s" 
          trend="-30s" 
          trendUp={true} 
          icon={<Clock size={24} />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-96">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-liwa-whiteSoft p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold text-liwa-dark mb-6">Reports Velocity (Today)</h3>
          <ResponsiveContainer width="100%" height="80%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              />
              <Line 
                type="monotone" 
                dataKey="reports" 
                stroke="#8166EB" 
                strokeWidth={3} 
                dot={{r: 4, fill: '#8166EB', strokeWidth: 2, stroke: '#fff'}} 
                activeDot={{r: 6}} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Breakdown Chart */}
        <div className="bg-liwa-whiteSoft p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold text-liwa-dark mb-6">Incident Types</h3>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={typeData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={80} axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#374151'}} />
              <Tooltip cursor={{fill: 'transparent'}} />
              <Bar dataKey="count" fill="#342E98" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* High Risk Zones */}
      <div className="bg-gradient-to-r from-liwa-purpleDark to-liwa-purple p-6 rounded-xl shadow-lg text-white">
        <h3 className="text-lg font-bold mb-4 flex items-center">
          <AlertTriangle className="text-liwa-yellow mr-2" /> 
          Current High-Risk Zones
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
            <p className="text-xs text-liwa-yellow uppercase font-bold tracking-wider mb-1">Zone A</p>
            <p className="font-semibold">Central Market Area</p>
            <p className="text-sm opacity-70 mt-1">High density of pickpocket reports</p>
          </div>
          <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
            <p className="text-xs text-liwa-yellow uppercase font-bold tracking-wider mb-1">Zone B</p>
            <p className="font-semibold">Rizal Intersection</p>
            <p className="text-sm opacity-70 mt-1">Traffic obstruction verified</p>
          </div>
          <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
            <p className="text-xs text-liwa-yellow uppercase font-bold tracking-wider mb-1">Zone C</p>
            <p className="font-semibold">Barangay 4 Alley</p>
            <p className="text-sm opacity-70 mt-1">Suspicious gathering flagged</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;