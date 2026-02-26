import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Download, Search, Calendar, ChevronLeft, ChevronRight, Activity } from 'lucide-react';
import { api } from '../../api/apiClient';

export const AuditLogs: React.FC = () => {
  const logs = api.getLogs();
  
  const [filterEmail, setFilterEmail] = useState('');
  const [dateRange, setDateRange] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const filteredLogs = logs.filter((log: any) => {
    const matchesEmail = log.userEmail.toLowerCase().includes(filterEmail.toLowerCase());
    const matchesDate = dateRange ? log.timestamp.includes(dateRange) : true;
    return matchesEmail && matchesDate;
  });

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const paginatedLogs = filteredLogs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const startEntry = filteredLogs.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0;
  const endEntry = Math.min(currentPage * itemsPerPage, filteredLogs.length);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6 print:hidden">
        <h2 className="text-2xl font-bold">System Audit Logs</h2>
        <button onClick={() => window.print()} className="bg-slate-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-900 transition-colors">
          <Download size={18} /> Export PDF
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 flex flex-col md:flex-row gap-4 print:hidden">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input type="text" placeholder="Filter by User Email..." className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={filterEmail} onChange={(e) => { setFilterEmail(e.target.value); setCurrentPage(1); }} />
        </div>
        <div className="relative">
          <Calendar className="absolute left-3 top-3 text-slate-400" size={18} />
          <input type="date" className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={dateRange} onChange={(e) => { setDateRange(e.target.value); setCurrentPage(1); }} />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden print:border-none">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-600 text-xs uppercase font-bold">
            <tr>
              <th className="p-4">Timestamp</th>
              <th className="p-4">User</th>
              <th className="p-4">Action</th>
              <th className="p-4">Details</th>
              <th className="p-4">IP Address</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedLogs.map((log: any) => (
              <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 text-[10px] font-mono text-slate-400">{new Date(log.timestamp).toLocaleString()}</td>
                <td className="p-4 font-bold text-slate-800 text-sm">{log.userEmail}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${log.action === 'LOGIN' ? 'bg-green-100 text-green-700' : log.action === 'DELETE' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                    {log.action}
                  </span>
                </td>
                <td className="p-4 text-xs text-slate-600">{log.details}</td>
                <td className="p-4 text-[10px] font-mono text-slate-400">{log.ipAddress}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredLogs.length > 0 && (
            <div className="p-6 border-t bg-slate-50/50 flex flex-col md:flex-row justify-between items-center gap-4 print:hidden">
                {/* Specialized Entries Info */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-ngt-blue to-purple-600 rounded-lg blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <div className="relative px-5 py-2.5 bg-white border border-slate-200 rounded-lg shadow-sm flex items-center gap-3 animate-in fade-in slide-in-from-left duration-700">
                        <Activity className="w-4 h-4 text-ngt-blue animate-pulse" />
                        <span className="text-sm font-medium text-slate-600 whitespace-nowrap">
                            Showing <span className="text-ngt-blue font-bold px-1">{startEntry}</span> 
                            to <span className="text-ngt-blue font-bold px-1">{endEntry}</span> 
                            of <span className="text-slate-900 font-extrabold px-1">{filteredLogs.length}</span> entries
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl shadow-sm border border-slate-200">
                    <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="p-2.5 rounded-lg hover:bg-slate-100 disabled:opacity-30 transition-colors"><ChevronLeft size={18} /></button>
                    <div className="flex gap-1 px-2">
                        {Array.from({length: Math.min(5, totalPages)}).map((_, i) => (
                            <button key={i} onClick={() => setCurrentPage(i + 1)} className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${currentPage === i+1 ? 'bg-ngt-blue text-white shadow-md shadow-blue-500/20' : 'text-slate-500 hover:bg-slate-50'}`}>
                                {i + 1}
                            </button>
                        ))}
                    </div>
                    <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="p-2.5 rounded-lg hover:bg-slate-100 disabled:opacity-30 transition-colors"><ChevronRight size={18} /></button>
                </div>
            </div>
        )}
      </div>
      <style>{`@media print { aside { display: none; } main { margin: 0; padding: 0; } }`}</style>
    </div>
  );
};