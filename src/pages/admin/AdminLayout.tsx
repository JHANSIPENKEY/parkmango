import React, { useState } from 'react';
import {
  LayoutDashboard,
  Layers,
  PlusCircle,
  Image,
  FileText,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Leaf,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface AdminLayoutProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onExitAdmin: () => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentTab,
  onTabChange,
  onExitAdmin,
  children,
}) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'manage-varieties', label: 'Manage Varieties', icon: Layers },
    { id: 'add-variety', label: 'Add New Variety', icon: PlusCircle },
    { id: 'gallery', label: 'Image Gallery', icon: Image },
    { id: 'content', label: 'Website Content', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleSelectTab = (id: string) => {
    onTabChange(id);
    setSidebarOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    onExitAdmin();
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] flex flex-col md:flex-row text-stone-900">
      {/* Mobile Header */}
      <div className="md:hidden bg-[#0d281e] text-white px-4 py-3 flex items-center justify-between border-b border-emerald-950">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-400 text-[#0d281e] flex items-center justify-center font-bold">
            <Leaf className="w-4 h-4" />
          </div>
          <div>
            <span className="font-serif font-bold text-sm">PARK MANGO</span>
            <span className="text-[10px] block text-emerald-300 font-mono">Curator Console</span>
          </div>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-xl text-stone-300 hover:text-white"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 z-30 h-screen w-72 bg-[#0d281e] text-stone-300 flex flex-col justify-between p-6 transition-transform duration-200 ease-in-out md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Logo & Brand */}
          <div className="flex items-center justify-between pb-6 border-b border-emerald-900/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-md shadow-amber-500/20 text-[#0d281e]">
                <Leaf className="w-5 h-5 transform -rotate-12" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-white tracking-wide block">
                  PARK MANGO
                </span>
                <span className="text-[11px] font-semibold text-amber-300 tracking-wider uppercase block">
                  Admin System
                </span>
              </div>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 font-extrabold'
                      : 'text-stone-300 hover:bg-emerald-950/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Info & Bottom Actions */}
        <div className="pt-6 border-t border-emerald-900/60 space-y-3">
          <div className="p-3 bg-emerald-950/60 rounded-2xl border border-emerald-900 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <div className="text-[11px] font-bold text-white truncate">
                {user?.email || 'Admin'}
              </div>
              <div className="text-[10px] text-emerald-400 font-medium">Orchard Curator</div>
            </div>
          </div>

          <button
            onClick={onExitAdmin}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-900/40 hover:bg-emerald-900/70 text-xs text-stone-200 font-semibold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Website</span>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-rose-950/40 hover:bg-rose-900/40 text-xs text-rose-300 font-semibold transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-8 lg:p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};
