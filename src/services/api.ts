import { DashboardStats, Brand, Sale, EventItem, NotificationRecord } from '../types';

const API_BASE = 'http://localhost:4000/api';

export const api = {
  // Stats
  async getStats(): Promise<DashboardStats> {
    try {
      const res = await fetch(`${API_BASE}/stats`);
      const data = await res.json();
      if (data.success) return data.stats;
      throw new Error(data.error);
    } catch (e) {
      console.warn('API connection failed, falling back to mock stats', e);
      return {
        brands: 124,
        actualBrands: 8,
        activeSales: 18,
        actualActiveSales: 4,
        upcomingSales: 27,
        actualUpcomingSales: 1,
        users: 2431,
        notifications: 8,
      };
    }
  },

  // Brands
  async getBrands(search?: string): Promise<Brand[]> {
    try {
      const url = search ? `${API_BASE}/brands?search=${encodeURIComponent(search)}` : `${API_BASE}/brands`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) return data.data;
      throw new Error(data.error);
    } catch (e) {
      console.error(e);
      return [];
    }
  },

  async createBrand(brandData: Partial<Brand>): Promise<Brand> {
    const res = await fetch(`${API_BASE}/brands`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(brandData),
    });
    const data = await res.json();
    if (data.success) return data.data;
    throw new Error(data.error || 'Failed to create brand');
  },

  async updateBrand(id: string, updateData: Partial<Brand>): Promise<Brand> {
    const res = await fetch(`${API_BASE}/brands/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateData),
    });
    const data = await res.json();
    if (data.success) return data.data;
    throw new Error(data.error || 'Failed to update brand');
  },

  async deleteBrand(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/brands/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to delete brand');
  },

  // Sales
  async getSales(status?: string): Promise<Sale[]> {
    try {
      const url = status && status !== 'all' ? `${API_BASE}/sales?status=${status}` : `${API_BASE}/sales`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) return data.data;
      throw new Error(data.error);
    } catch (e) {
      console.error(e);
      return [];
    }
  },

  async createSale(saleData: any): Promise<Sale> {
    const res = await fetch(`${API_BASE}/sales`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(saleData),
    });
    const data = await res.json();
    if (data.success) return data.data;
    throw new Error(data.error || 'Failed to create sale');
  },

  async updateSale(id: string, updateData: any): Promise<Sale> {
    const res = await fetch(`${API_BASE}/sales/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateData),
    });
    const data = await res.json();
    if (data.success) return data.data;
    throw new Error(data.error || 'Failed to update sale');
  },

  async deleteSale(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/sales/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to delete sale');
  },

  // Events
  async getEvents(): Promise<EventItem[]> {
    try {
      const res = await fetch(`${API_BASE}/events`);
      const data = await res.json();
      if (data.success) return data.data;
      throw new Error(data.error);
    } catch (e) {
      console.error(e);
      return [];
    }
  },

  async createEvent(eventData: any): Promise<EventItem> {
    const res = await fetch(`${API_BASE}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(eventData),
    });
    const data = await res.json();
    if (data.success) return data.data;
    throw new Error(data.error || 'Failed to create event');
  },

  async deleteEvent(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/events/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to delete event');
  },

  // Notifications
  async getNotifications(): Promise<NotificationRecord[]> {
    try {
      const res = await fetch(`${API_BASE}/notifications`);
      const data = await res.json();
      if (data.success) return data.data;
      throw new Error(data.error);
    } catch (e) {
      console.error(e);
      return [];
    }
  },

  async sendNotification(payload: { title: string; message: string; audience: string; brandName?: string; type?: string }): Promise<any> {
    const res = await fetch(`${API_BASE}/notifications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (data.success) return data;
    throw new Error(data.error || 'Failed to send notification');
  },
};
