import React, { useState, useEffect } from 'react';
import { Link, useLocation, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  HelpCircle, 
  LogOut, 
  Menu as MenuIcon,
  ShieldAlert,
  Grid,
  Layers,
  Monitor,
  BarChart3,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronRight
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Handle mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarOpen(false); // Default to closed on mobile
      } else {
        setSidebarOpen(true); // Default to open on desktop
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const navItems = [
    { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Header Menu', to: '/admin/menu', icon: MenuIcon },
    { label: 'Services', to: '/admin/services', icon: Grid },
    { label: 'Products', to: '/admin/products', icon: Layers },
    { label: 'Projects', to: '/admin/projects', icon: Monitor },
    { label: 'Site Stats', to: '/admin/stats', icon: BarChart3 },
    { label: 'FAQ', to: '/admin/faq', icon: HelpCircle },
    { label: 'Careers', to: '/admin/careers', icon: Briefcase },
    { label: 'Audit Logs', to: '/admin/audit', icon: FileText },
  ];

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-slate-100 flex overflow-hidden relative">
      {/* Sidebar */}
      <aside 
        className={`
          fixed z-30 h-full bg-slate-900 text-white transition-all duration-300 ease-in-out border-r border-slate-800 flex flex-col
          ${isMobile 
            ? (isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64') 
            : (isSidebarOpen ? 'w-64' : 'w-20')
          }
          print:hidden
        `}
      >
        {/* Sidebar Header */}
        <div className={`flex items-center h-16 border-b border-slate-800 flex-shrink-0 transition-all duration-300 ${isSidebarOpen ? 'px-6 justify-between' : 'justify-center px-2'}`}>
          
          {/* Logo / Title */}
          {(!isMobile && !isSidebarOpen) ? (
             <div className="p-2 bg-blue-500/10 rounded-lg cursor-pointer" onClick={toggleSidebar} title="Expand">
                <ShieldAlert className="text-blue-500 h-6 w-6" />
             </div>
          ) : (
            <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
              <ShieldAlert className="text-blue-500 flex-shrink-0" />
              <span className="font-bold text-xl">NGT Admin</span>
            </div>
          )}

          {/* Toggle Button (Desktop only inside header when open) */}
          {!isMobile && isSidebarOpen && (
            <button 
              onClick={toggleSidebar}
              className="text-slate-400 hover:text-white transition-colors p-1 rounded hover:bg-slate-800"
            >
              <PanelLeftClose size={20} />
            </button>
          )}
        </div>
        
        {/* Navigation */}
        <div className="flex-1 overflow-y-auto custom-scrollbar py-4 overflow-x-hidden">
            <nav className="space-y-1 px-3">
            {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.to;
                return (
                <Link
                    key={item.to}
                    to={item.to}
                    title={!isSidebarOpen ? item.label : ''}
                    className={`
                      flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group
                      ${isActive ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}
                      ${!isSidebarOpen && !isMobile ? 'justify-center' : ''}
                    `}
                >
                    <Icon size={20} className={`flex-shrink-0 ${!isSidebarOpen && !isMobile ? 'mx-auto' : ''}`} />
                    
                    <span className={`
                      whitespace-nowrap transition-all duration-300 origin-left
                      ${(!isSidebarOpen && !isMobile) ? 'w-0 opacity-0 hidden' : 'w-auto opacity-100'}
                    `}>
                      {item.label}
                    </span>
                    
                    {/* Tooltip for collapsed mode */}
                    {!isSidebarOpen && !isMobile && (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-xl border border-slate-700">
                        {item.label}
                      </div>
                    )}
                </Link>
                );
            })}
            </nav>
        </div>

        {/* User Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900 flex-shrink-0">
          <div className={`flex items-center gap-3 transition-all duration-300 ${!isSidebarOpen && !isMobile ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold flex-shrink-0 cursor-default">
              {user?.name.charAt(0)}
            </div>
            
            <div className={`flex-1 overflow-hidden transition-all duration-300 ${(!isSidebarOpen && !isMobile) ? 'w-0 opacity-0 hidden' : 'w-auto opacity-100'}`}>
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
            
            {/* Logout (Icon only when collapsed) */}
             <button 
                onClick={logout}
                title="Sign Out"
                className={`text-slate-400 hover:text-red-400 transition-colors ${(!isSidebarOpen && !isMobile) ? 'hidden' : 'ml-auto'}`}
              >
                <LogOut size={18} />
             </button>
          </div>
          
          {/* Centered Logout button for collapsed state */}
          {(!isSidebarOpen && !isMobile) && (
             <button 
                onClick={logout}
                title="Sign Out"
                className="mt-4 w-full flex justify-center text-slate-400 hover:text-red-400 transition-colors"
              >
                <LogOut size={18} />
             </button>
          )}
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobile && isSidebarOpen && (
        <div 
            className="fixed inset-0 bg-black/50 z-20"
            onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main 
        className={`
          flex-1 p-8 overflow-y-auto h-screen transition-all duration-300
          ${isMobile ? 'ml-0' : (isSidebarOpen ? 'ml-64' : 'ml-20')}
        `}
      >
        {/* Mobile Header Toggle */}
         {isMobile && (
           <div className="mb-6 flex items-center gap-4">
              <button 
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 bg-white rounded-lg shadow-sm border border-slate-200 text-slate-600 hover:text-blue-600 transition-colors"
              >
                  <PanelLeftOpen size={20} />
              </button>
              <span className="font-bold text-lg text-slate-700">Admin Panel</span>
           </div>
         )}
         
        <Outlet />
      </main>
    </div>
  );
};