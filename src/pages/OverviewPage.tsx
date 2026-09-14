import React from 'react';
import { 
  Tag, 
  Flame, 
  Calendar, 
  Users, 
  Bell, 
  ArrowUpRight, 
  TrendingUp, 
  ExternalLink,
  PlusCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { DashboardStats, Sale, Brand, NotificationRecord } from '../types';

interface OverviewPageProps {
  stats: DashboardStats;
  sales: Sale[];
  brands: Brand[];
  notifications: NotificationRecord[];
  onNavigate: (tab: string) => void;
  onOpenCreateSale: () => void;
  onOpenAddBrand: () => void;
  onOpenSendNotif: () => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  stats,
  sales,
  brands,
  notifications,
  onNavigate,
  onOpenCreateSale,
  onOpenAddBrand,
  onOpenSendNotif,
}) => {
  const statCards = [
    {
      title: 'Brands',
      value: stats.brands.toLocaleString(),
      subtitle: `${stats.actualBrands} verified in catalog`,
      icon: Tag,
      color: 'from-emerald-500 to-teal-700',
      tab: 'brands',
      badge: '+12 this month',
    },
    {
      title: 'Active Sales',
      value: stats.activeSales.toString(),
      subtitle: `${stats.actualActiveSales} live brand discounts`,
      icon: Flame,
      color: 'from-rose-500 to-red-600',
      tab: 'sales',
      badge: 'Live Now',
    },
    {
      title: 'Upcoming Sales',
      value: stats.upcomingSales.toString(),
      subtitle: `${stats.actualUpcomingSales} scheduled drops`,
      icon: Calendar,
      color: 'from-amber-500 to-orange-600',
      tab: 'events',
      badge: 'Sep 2026',
    },
    {
      title: 'Users',
      value: stats.users.toLocaleString(),
      subtitle: 'Pakistani shoppers',
      icon: Users,
      color: 'from-blue-500 to-indigo-600',
      tab: 'overview',
      badge: '+18% growth',
    },
    {
      title: 'Notifications',
      value: stats.notifications.toString(),
      subtitle: 'Alerts delivered',
      icon: Bell,
      color: 'from-purple-500 to-violet-700',
      tab: 'notifications',
      badge: 'Zero spam',
    },
  ];

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Quick Action Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-brand-800 to-brand-900 rounded-2xl p-6 text-white shadow-xl shadow-brand-900/20">
        <div>
          <div className="flex items-center space-x-2">
            <span className="bg-emerald-500/30 text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-400/30">
              Live Fashion Intelligence
            </span>
            <span className="text-xs text-slate-300 font-medium">Pakistan High-Street</span>
          </div>
          <h2 className="text-2xl font-black mt-2 tracking-tight">SaleRadar Control Hub</h2>
          <p className="text-slate-300 text-sm mt-1 max-w-xl">
            Publish brand sales, launch alerts, and scheduled drops. Updates sync automatically to all connected iOS & Android apps without code changes.
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-3">
          <button
            onClick={onOpenCreateSale}
            className="flex items-center space-x-2 bg-rose-600 hover:bg-rose-500 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-rose-900/40 transition-all active:scale-95"
          >
            <Flame className="w-4 h-4" />
            <span>+ Create Sale</span>
          </button>

          <button
            onClick={onOpenAddBrand}
            className="flex items-center space-x-2 bg-slate-800/80 hover:bg-slate-700 text-white border border-slate-600 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all"
          >
            <Tag className="w-4 h-4 text-emerald-400" />
            <span>+ Add Brand</span>
          </button>

          <button
            onClick={onOpenSendNotif}
            className="flex items-center space-x-2 bg-slate-800/80 hover:bg-slate-700 text-white border border-slate-600 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all"
          >
            <Bell className="w-4 h-4 text-purple-400" />
            <span>Send Alert</span>
          </button>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              onClick={() => onNavigate(card.tab)}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{card.title}</span>
                <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
                  {card.badge}
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-3xl font-black text-slate-900 tracking-tight">{card.value}</span>
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.color} text-white flex items-center justify-center shadow-md`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-2 font-medium">{card.subtitle}</p>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Active Sales & Recent Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Sales List (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">Live Sales on Mobile App</h3>
              <p className="text-xs text-slate-500 mt-0.5">Top promotions visible on user devices</p>
            </div>
            <button
              onClick={() => onNavigate('sales')}
              className="text-brand-700 hover:text-brand-800 text-xs font-bold flex items-center space-x-1"
            >
              <span>View All Sales</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {sales.slice(0, 5).map((sale) => (
              <div key={sale.id} className="py-3.5 flex items-center justify-between hover:bg-slate-50/70 px-2 rounded-xl transition-colors">
                <div className="flex items-center space-x-3.5 min-w-0">
                  <img
                    src={sale.image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100'}
                    alt={sale.title}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-sm text-slate-900 truncate">{sale.title}</span>
                      <span className="bg-rose-100 text-rose-700 font-extrabold text-[10px] px-2 py-0.5 rounded-full flex-shrink-0">
                        {sale.discountTag}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-slate-500 mt-1">
                      <span className="font-semibold text-brand-700">{sale.brand?.name || 'Brand'}</span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>Ends {sale.endDate}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                  <a
                    href={sale.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 text-slate-400 hover:text-brand-700 hover:bg-emerald-50 rounded-lg transition-colors"
                    title="Visit Official Store"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                    sale.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {sale.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Notifications Feed & Top Brands */}
        <div className="space-y-6">
          {/* Notifications Log Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-extrabold text-base text-slate-900">Recent Push Alerts</h3>
                <p className="text-xs text-slate-500 mt-0.5">Dispatched to mobile shoppers</p>
              </div>
              <button
                onClick={() => onNavigate('notifications')}
                className="text-brand-700 hover:text-brand-800 text-xs font-bold flex items-center space-x-1"
              >
                <span>All Logs</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {notifications.slice(0, 4).map((notif) => (
                <div key={notif.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 truncate max-w-[180px]">{notif.title}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{notif.audience}</span>
                  </div>
                  <p className="text-slate-600 line-clamp-2">{notif.message}</p>
                  <div className="text-[10px] text-brand-700 font-semibold pt-1">
                    ✓ Delivered to {notif.sentCount?.toLocaleString() || '10,000+'} users
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Pakistani Brands */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-extrabold text-base text-slate-900">Featured Pakistani Labels</h3>
                <p className="text-xs text-slate-500 mt-0.5">Most followed by shoppers</p>
              </div>
              <button
                onClick={() => onNavigate('brands')}
                className="text-brand-700 hover:text-brand-800 text-xs font-bold flex items-center space-x-1"
              >
                <span>Manage</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {brands.slice(0, 4).map((b) => (
                <div key={b.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center space-x-2.5">
                  <img src={b.logo} alt={b.name} className="w-8 h-8 rounded-full object-cover border border-slate-200" />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-xs text-slate-900 truncate">{b.name}</p>
                    <p className="text-[10px] text-emerald-700 font-medium">
                      {b.followersCount?.toLocaleString() || '100k'} fans
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
