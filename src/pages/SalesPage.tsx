import React, { useState } from 'react';
import { 
  Plus, 
  Flame, 
  ExternalLink, 
  Trash2, 
  Edit3, 
  Clock, 
  Bell, 
  Sparkles,
  X,
  Filter,
  Percent
} from 'lucide-react';
import { Sale, Brand } from '../types';

interface SalesPageProps {
  sales: Sale[];
  brands: Brand[];
  onAddSale: (saleData: any) => Promise<void>;
  onUpdateSale: (id: string, saleData: any) => Promise<void>;
  onDeleteSale: (id: string) => Promise<void>;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
}

export const SalesPage: React.FC<SalesPageProps> = ({
  sales,
  brands,
  onAddSale,
  onUpdateSale,
  onDeleteSale,
  isModalOpen,
  setIsModalOpen,
}) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<string>('all');
  const [editingSale, setEditingSale] = useState<Sale | null>(null);

  // Form states
  const [brandId, setBrandId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState('50');
  const [discountTag, setDiscountTag] = useState('Up to 50% OFF');
  const [categoryTags, setCategoryTags] = useState("Women's, Ready to Wear, Unstitched");
  const [primaryCategory, setPrimaryCategory] = useState('women');
  const [startDate, setStartDate] = useState('05 Sep 2026');
  const [endDate, setEndDate] = useState('15 Sep 2026');
  const [officialUrl, setOfficialUrl] = useState('');
  const [image, setImage] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [status, setStatus] = useState<'Active' | 'Upcoming' | 'Ended' | 'Draft'>('Active');
  const [notifyFollowers, setNotifyFollowers] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredSales = sales.filter((s) => {
    if (selectedStatus !== 'all' && s.status !== selectedStatus) return false;
    if (selectedBrandFilter !== 'all' && s.brandId !== selectedBrandFilter) return false;
    return true;
  });

  const resetForm = () => {
    setBrandId(brands[0]?.id || '');
    setTitle('');
    setDescription('');
    setDiscountPercentage('50');
    setDiscountTag('Up to 50% OFF');
    setCategoryTags("Women's, Ready to Wear, Unstitched");
    setPrimaryCategory('women');
    setStartDate('05 Sep 2026');
    setEndDate('15 Sep 2026');
    setOfficialUrl('');
    setImage('');
    setPromoCode('');
    setStatus('Active');
    setNotifyFollowers(true);
    setEditingSale(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sale: Sale) => {
    setEditingSale(sale);
    setBrandId(sale.brandId);
    setTitle(sale.title);
    setDescription(sale.description || '');
    setDiscountPercentage(sale.discountPercentage.toString());
    setDiscountTag(sale.discountTag);
    setCategoryTags(sale.categoryTags);
    setPrimaryCategory(sale.primaryCategory);
    setStartDate(sale.startDate);
    setEndDate(sale.endDate);
    setOfficialUrl(sale.officialUrl);
    setImage(sale.image);
    setPromoCode(sale.promoCode || '');
    setStatus(sale.status);
    setNotifyFollowers(false); // don't re-notify on simple edit
    setIsModalOpen(true);
  };

  // Auto-fill template when brand changes
  const handleBrandChange = (bId: string) => {
    setBrandId(bId);
    const brand = brands.find((b) => b.id === bId);
    if (brand && !officialUrl) {
      setOfficialUrl(brand.websiteUrl + '/sale');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandId || !title || !officialUrl) {
      alert('Please select a Brand and fill in Sale Title and Official URL');
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = {
        brandId,
        title,
        description,
        discountPercentage: parseInt(discountPercentage, 10) || 0,
        discountTag: discountTag || `Up to ${discountPercentage}% OFF`,
        categoryTags,
        primaryCategory,
        startDate,
        endDate,
        officialUrl,
        image: image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800',
        promoCode,
        status,
        notifyFollowers: status === 'Active' && notifyFollowers,
      };

      if (editingSale) {
        await onUpdateSale(editingSale.id, payload);
      } else {
        await onAddSale(payload);
      }

      setIsModalOpen(false);
      resetForm();
    } catch (err: any) {
      alert(err.message || 'Error saving sale');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Sales & Discounts</h2>
          <p className="text-xs text-slate-500 mt-1">
            Publish sales and discount alerts directly to mobile app feeds
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center space-x-2 bg-rose-600 hover:bg-rose-500 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-rose-900/30 transition-all active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Create Sale</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-2 text-xs font-bold text-slate-500">
          <Filter className="w-3.5 h-3.5" />
          <span>Filter:</span>
        </div>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="Active">Active (Live)</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Ended">Ended</option>
          <option value="Draft">Draft</option>
        </select>

        <select
          value={selectedBrandFilter}
          onChange={(e) => setSelectedBrandFilter(e.target.value)}
          className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 focus:outline-none"
        >
          <option value="all">All Brands</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>

        <div className="ml-auto text-xs text-slate-400 font-medium">
          Showing <span className="font-bold text-slate-700">{filteredSales.length}</span> sales
        </div>
      </div>

      {/* Sales Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
              <th className="py-3.5 px-6">Sale Title & Brand</th>
              <th className="py-3.5 px-6">Discount</th>
              <th className="py-3.5 px-6">Active Period</th>
              <th className="py-3.5 px-6">Categories</th>
              <th className="py-3.5 px-6">Status</th>
              <th className="py-3.5 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {filteredSales.map((sale) => (
              <tr key={sale.id} className="hover:bg-slate-50/60 transition-colors">
                {/* Title & Brand */}
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-3.5">
                    <img
                      src={sale.image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=100'}
                      alt={sale.title}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                    />
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-extrabold text-sm text-slate-900">{sale.title}</span>
                      </div>
                      <p className="text-[11px] text-brand-700 font-bold mt-0.5">{sale.brand?.name || 'Brand'}</p>
                    </div>
                  </div>
                </td>

                {/* Discount */}
                <td className="py-4 px-6">
                  <span className="bg-rose-100 text-rose-700 font-extrabold text-xs px-2.5 py-1 rounded-full inline-flex items-center space-x-1">
                    <Flame className="w-3 h-3 text-rose-600" />
                    <span>{sale.discountTag}</span>
                  </span>
                </td>

                {/* Dates */}
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-1.5 text-slate-600 font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{sale.startDate} — {sale.endDate}</span>
                  </div>
                </td>

                {/* Category Tags */}
                <td className="py-4 px-6">
                  <span className="text-slate-600 font-medium line-clamp-1 max-w-[160px]">
                    {sale.categoryTags}
                  </span>
                </td>

                {/* Status */}
                <td className="py-4 px-6">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      sale.status === 'Active'
                        ? 'bg-emerald-100 text-emerald-800'
                        : sale.status === 'Upcoming'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        sale.status === 'Active'
                          ? 'bg-emerald-600'
                          : sale.status === 'Upcoming'
                          ? 'bg-amber-500'
                          : 'bg-slate-400'
                      }`}
                    />
                    {sale.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <a
                      href={sale.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 text-slate-400 hover:text-brand-700 hover:bg-slate-100 rounded-lg transition-colors"
                      title="Test Official URL"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => handleOpenEdit(sale)}
                      className="p-1.5 text-slate-400 hover:text-brand-700 hover:bg-slate-100 rounded-lg transition-colors"
                      title="Edit Sale"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete sale "${sale.title}"?`)) {
                          onDeleteSale(sale.id);
                        }
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Delete Sale"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Sale Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">
                  {editingSale ? `Edit Sale: ${editingSale.title}` : '+ Create New Sale'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Publishing will immediately show this sale in the mobile app
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Brand Selector */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Brand *</label>
                <select
                  required
                  value={brandId}
                  onChange={(e) => handleBrandChange(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700 bg-white"
                >
                  <option value="" disabled>Select Brand...</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Title & Status */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Sale Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. End of Season Sale"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e: any) => setStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700 bg-white"
                  >
                    <option value="Active">Active (Live on App)</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Ended">Ended</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              </div>

              {/* Discount Details */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Discount Tag *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Up to 50% OFF"
                    value={discountTag}
                    onChange={(e) => setDiscountTag(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Discount % Number</label>
                  <input
                    type="number"
                    min="0"
                    max="90"
                    placeholder="50"
                    value={discountPercentage}
                    onChange={(e) => {
                      setDiscountPercentage(e.target.value);
                      if (!discountTag.includes('Flat')) {
                        setDiscountTag(`Up to ${e.target.value}% OFF`);
                      }
                    }}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Start Date</label>
                  <input
                    type="text"
                    placeholder="05 Sep 2026"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">End Date</label>
                  <input
                    type="text"
                    placeholder="15 Sep 2026"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>
              </div>

              {/* Category Tags & Primary */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Primary Category</label>
                  <select
                    value={primaryCategory}
                    onChange={(e) => setPrimaryCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700 bg-white"
                  >
                    <option value="women">Women's Fashion</option>
                    <option value="men">Men's Fashion</option>
                    <option value="kids">Kids</option>
                    <option value="shoes">Shoes</option>
                    <option value="accessories">Accessories</option>
                    <option value="fragrances">Fragrances</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category Tags</label>
                  <input
                    type="text"
                    placeholder="Women's, Ready to Wear, Unstitched"
                    value={categoryTags}
                    onChange={(e) => setCategoryTags(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>
              </div>

              {/* Official URL */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Official Brand Sale URL *</label>
                <input
                  type="url"
                  required
                  placeholder="https://pk.sapphireonline.com.pk/pages/sale"
                  value={officialUrl}
                  onChange={(e) => setOfficialUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                />
              </div>

              {/* Banner Image URL */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Sale Image Banner URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Details regarding discount applicability (online, in-store, pret, lawn)..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                />
              </div>

              {/* Auto Push Notification Checkbox per prompt requirement */}
              {!editingSale && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="notify"
                    checked={notifyFollowers}
                    onChange={(e) => setNotifyFollowers(e.target.checked)}
                    className="mt-0.5 rounded text-brand-700 focus:ring-brand-700"
                  />
                  <label htmlFor="notify" className="cursor-pointer">
                    <span className="font-bold text-emerald-900 block">
                      🔔 Send instant push notification to followers upon publishing
                    </span>
                    <span className="text-emerald-700 text-[11px] block mt-0.5">
                      Followers of this brand will receive an immediate alert on their mobile device.
                    </span>
                  </label>
                </div>
              )}

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-rose-600 hover:bg-rose-700 text-white font-extrabold rounded-xl shadow-lg shadow-rose-900/30 disabled:opacity-50 flex items-center space-x-1.5"
                >
                  <Flame className="w-4 h-4" />
                  <span>{isSubmitting ? 'Publishing...' : editingSale ? 'Save Changes' : 'Publish'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
