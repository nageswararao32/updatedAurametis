import React from 'react';
import { useData } from '../../context/DataContext';
import { BarChart, Grid, Layers, Users, ExternalLink, ArrowRight } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { navItems, services, products, projects, jobs } = useData();

  const stats = [
    { label: 'Active Services', value: services.filter(s => s.isVisible).length, icon: Grid, color: 'bg-blue-500' },
    { label: 'Products', value: products.filter(p => p.isVisible).length, icon: Layers, color: 'bg-purple-500' },
    { label: 'Live Projects', value: projects.filter(p => p.isVisible).length, icon: BarChart, color: 'bg-green-500' },
    { label: 'Open Jobs', value: jobs.filter(j => j.isVisible).length, icon: Users, color: 'bg-orange-500' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
            const Icon = stat.icon;
            return (
                <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center text-white shadow-lg shadow-blue-500/20`}>
                        <Icon size={24} />
                    </div>
                    <div>
                        <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                        <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
                    </div>
                </div>
            );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Welcome & Info */}
        <div className="lg:col-span-2 bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold mb-4">Welcome back, Admin</h2>
            <p className="text-slate-600 mb-6">
                Use the sidebar to manage website content. Changes made here will instantly reflect on the live public website. 
                You can manage services, products, projects, and careers.
            </p>
            
            {/* Public Portal Link */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg border border-slate-200 text-blue-600">
                        <ExternalLink size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900">Public Portal</h4>
                        <p className="text-sm text-slate-500">View the live website as a visitor</p>
                    </div>
                </div>
                <a 
                    href="/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:border-blue-500 hover:text-blue-600 transition-all shadow-sm group whitespace-nowrap"
                >
                    Visit Website <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
            </div>
        </div>

        {/* Quick Actions / Status */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-4">System Status</h3>
            <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-slate-50">
                    <span className="text-sm text-slate-600">Data Source</span>
                    <span className="text-xs font-bold px-2 py-1 bg-green-100 text-green-700 rounded">Local Storage</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-50">
                    <span className="text-sm text-slate-600">Last Backup</span>
                    <span className="text-sm text-slate-900">Auto-saved</span>
                </div>
                <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-slate-600">Version</span>
                    <span className="text-sm text-slate-900 font-mono">v1.2.0</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};