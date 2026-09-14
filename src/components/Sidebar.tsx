import React from 'react';
import { 
  LayoutDashboard, 
  Tag, 
  Flame, 
  Calendar, 
  Bell, 
  Radio, 
  Smartphone, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onSelectTab }) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'brands', label: 'Brands', icon: Tag },
    { id: 'sales', label: 'Sales & Discounts', icon: Flame, badge: 'Live' },
    { id: 'events', label: 'Events & Launches', icon: Calendar },
    { id: 'notifications', label: 'Push Notifications', icon: Bell },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col flex-shrink-0 h-screen sticky top-0 border-r border-slate-800">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-brand-700 text-white flex items-center justify-center shadow-lg shadow-emerald-950/40">
            <Radio className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-lg text-white tracking-tight">SaleRadar</span>
              <span className="bg-brand-700/80 text-emerald-200 text-[10px] font-bold px-1.5 py-0.5 rounded">PK</span>
            </div>
            <p className="text-xs text-slate-400 font-medium">Admin Portal v1.0</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          Management
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-brand-700 text-white font-semibold shadow-md shadow-emerald-950/30'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-300' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        <div className="pt-6 px-3 pb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          Mobile App
        </div>
        <div className="bg-slate-800/60 rounded-xl p-3.5 border border-slate-700/50 space-y-2">
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold">
            <Smartphone className="w-4 h-4" />
            <span>React Native App</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Connected to live backend. Changes published here update on users' phones immediately.
          </p>
          <div className="pt-1 flex items-center text-[11px] text-slate-300 font-medium space-x-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Port: 4000 (Live)</span>
          </div>
        </div>
      </div>

      {/* Footer / User Profile */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/50">
        <div className="flex items-center space-x-3">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
            alt="Admin"
            className="w-9 h-9 rounded-full object-cover ring-2 ring-brand-700"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate">Super Admin</p>
            <p className="text-[11px] text-slate-400 truncate">admin@saleradar.pk</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
