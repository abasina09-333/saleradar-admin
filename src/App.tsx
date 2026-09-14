import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { OverviewPage } from './pages/OverviewPage';
import { BrandsPage } from './pages/BrandsPage';
import { SalesPage } from './pages/SalesPage';
import { EventsPage } from './pages/EventsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { api } from './services/api';
import { DashboardStats, Brand, Sale, EventItem, NotificationRecord } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Data states
  const [stats, setStats] = useState<DashboardStats>({
    brands: 124,
    actualBrands: 8,
    activeSales: 18,
    actualActiveSales: 4,
    upcomingSales: 27,
    actualUpcomingSales: 1,
    users: 2431,
    notifications: 8,
  });
  const [brands, setBrands] = useState<Brand[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);

  // Modals
  const [isAddBrandOpen, setIsAddBrandOpen] = useState(false);
  const [isCreateSaleOpen, setIsCreateSaleOpen] = useState(false);

  // Load all live data from backend
  const loadData = async () => {
    try {
      setIsRefreshing(true);
      const [statsData, brandsData, salesData, eventsData, notifsData] = await Promise.all([
        api.getStats(),
        api.getBrands(),
        api.getSales(),
        api.getEvents(),
        api.getNotifications(),
      ]);

      setStats(statsData);
      setBrands(brandsData);
      setSales(salesData);
      setEvents(eventsData);
      setNotifications(notifsData);
    } catch (e) {
      console.error('Error loading data:', e);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Brand actions
  const handleAddBrand = async (brandData: Partial<Brand>) => {
    const created = await api.createBrand(brandData);
    setBrands([created, ...brands]);
    setStats((prev) => ({
      ...prev,
      brands: prev.brands + 1,
      actualBrands: prev.actualBrands + 1,
    }));
  };

  const handleUpdateBrand = async (id: string, updateData: Partial<Brand>) => {
    const updated = await api.updateBrand(id, updateData);
    setBrands(brands.map((b) => (b.id === id ? updated : b)));
  };

  const handleDeleteBrand = async (id: string) => {
    await api.deleteBrand(id);
    setBrands(brands.filter((b) => b.id !== id));
    setStats((prev) => ({
      ...prev,
      brands: Math.max(0, prev.brands - 1),
      actualBrands: Math.max(0, prev.actualBrands - 1),
    }));
  };

  // Sale actions
  const handleAddSale = async (saleData: any) => {
    const created = await api.createSale(saleData);
    setSales([created, ...sales]);
    if (created.status === 'Active') {
      setStats((prev) => ({
        ...prev,
        activeSales: prev.activeSales + 1,
        actualActiveSales: prev.actualActiveSales + 1,
      }));
    }
    // Refresh notifications as publish may have added one
    const notifs = await api.getNotifications();
    setNotifications(notifs);
  };

  const handleUpdateSale = async (id: string, updateData: any) => {
    const updated = await api.updateSale(id, updateData);
    setSales(sales.map((s) => (s.id === id ? updated : s)));
  };

  const handleDeleteSale = async (id: string) => {
    await api.deleteSale(id);
    setSales(sales.filter((s) => s.id !== id));
  };

  // Event actions
  const handleAddEvent = async (eventData: any) => {
    const created = await api.createEvent(eventData);
    setEvents([created, ...events]);
  };

  const handleDeleteEvent = async (id: string) => {
    await api.deleteEvent(id);
    setEvents(events.filter((e) => e.id !== id));
  };

  // Notification actions
  const handleSendNotification = async (payload: any) => {
    const res = await api.sendNotification(payload);
    if (res.data) {
      setNotifications([res.data, ...notifications]);
      setStats((prev) => ({ ...prev, notifications: prev.notifications + 1 }));
    }
    return res;
  };

  const getPageTitle = () => {
    switch (currentTab) {
      case 'brands':
        return { title: 'Brand Directory', subtitle: 'Manage Pakistani fashion brands & official store domains' };
      case 'sales':
        return { title: 'Sales & Discounts Feed', subtitle: 'Publish live promotions & sales directly to app users' };
      case 'events':
        return { title: 'Fashion Calendar & Drops', subtitle: 'Schedule non-sale events, lookbooks & launches' };
      case 'notifications':
        return { title: 'Push Notifications Center', subtitle: 'Send targeted sale alerts without user spam' };
      case 'overview':
      default:
        return { title: 'Platform Overview', subtitle: 'SaleRadar Pakistan metrics, sales activity & system status' };
    }
  };

  const pageInfo = getPageTitle();

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-800">
      {/* Sidebar */}
      <Sidebar currentTab={currentTab} onSelectTab={setCurrentTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <Header
          title={pageInfo.title}
          subtitle={pageInfo.subtitle}
          onRefresh={loadData}
          isRefreshing={isRefreshing}
        />

        <main className="flex-1">
          {currentTab === 'overview' && (
            <OverviewPage
              stats={stats}
              sales={sales}
              brands={brands}
              notifications={notifications}
              onNavigate={setCurrentTab}
              onOpenCreateSale={() => {
                setCurrentTab('sales');
                setIsCreateSaleOpen(true);
              }}
              onOpenAddBrand={() => {
                setCurrentTab('brands');
                setIsAddBrandOpen(true);
              }}
              onOpenSendNotif={() => setCurrentTab('notifications')}
            />
          )}

          {currentTab === 'brands' && (
            <BrandsPage
              brands={brands}
              onAddBrand={handleAddBrand}
              onUpdateBrand={handleUpdateBrand}
              onDeleteBrand={handleDeleteBrand}
              isModalOpen={isAddBrandOpen}
              setIsModalOpen={setIsAddBrandOpen}
            />
          )}

          {currentTab === 'sales' && (
            <SalesPage
              sales={sales}
              brands={brands}
              onAddSale={handleAddSale}
              onUpdateSale={handleUpdateSale}
              onDeleteSale={handleDeleteSale}
              isModalOpen={isCreateSaleOpen}
              setIsModalOpen={setIsCreateSaleOpen}
            />
          )}

          {currentTab === 'events' && (
            <EventsPage
              events={events}
              brands={brands}
              onAddEvent={handleAddEvent}
              onDeleteEvent={handleDeleteEvent}
            />
          )}

          {currentTab === 'notifications' && (
            <NotificationsPage
              notifications={notifications}
              brands={brands}
              onSendNotification={handleSendNotification}
            />
          )}
        </main>
      </div>
    </div>
  );
}
