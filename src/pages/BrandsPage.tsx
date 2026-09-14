import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  ExternalLink, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  Globe, 
  Instagram,
  X,
  Users
} from 'lucide-react';
import { Brand } from '../types';

interface BrandsPageProps {
  brands: Brand[];
  onAddBrand: (brandData: Partial<Brand>) => Promise<void>;
  onUpdateBrand: (id: string, brandData: Partial<Brand>) => Promise<void>;
  onDeleteBrand: (id: string) => Promise<void>;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
}

export const BrandsPage: React.FC<BrandsPageProps> = ({
  brands,
  onAddBrand,
  onUpdateBrand,
  onDeleteBrand,
  isModalOpen,
  setIsModalOpen,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [logo, setLogo] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Active');
  const [categories, setCategories] = useState<string[]>(['women', 'pret']);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categoryOptions = [
    { id: 'women', label: "Women's Fashion" },
    { id: 'men', label: "Men's Fashion" },
    { id: 'kids', label: 'Kids' },
    { id: 'shoes', label: 'Shoes' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'fragrances', label: 'Fragrances' },
  ];

  const filteredBrands = brands.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const resetForm = () => {
    setName('');
    setLogo('');
    setTagline('');
    setDescription('');
    setWebsiteUrl('');
    setInstagramUrl('');
    setStatus('Active');
    setCategories(['women']);
    setEditingBrand(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleOpenEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setName(brand.name);
    setLogo(brand.logo);
    setTagline(brand.tagline || '');
    setDescription(brand.description || '');
    setWebsiteUrl(brand.websiteUrl);
    setInstagramUrl(brand.instagramUrl || '');
    setStatus(brand.status);
    setCategories(brand.categories ? brand.categories.split(',') : ['women']);
    setIsModalOpen(true);
  };

  const toggleCategory = (catId: string) => {
    if (categories.includes(catId)) {
      setCategories(categories.filter((c) => c !== catId));
    } else {
      setCategories([...categories, catId]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !logo || !websiteUrl) {
      alert('Please fill in Brand Name, Logo URL, and Website URL');
      return;
    }

    try {
      setIsSubmitting(true);
      const payload: Partial<Brand> = {
        name,
        logo,
        tagline,
        description,
        websiteUrl,
        instagramUrl,
        status,
        categories: categories.join(','),
      };

      if (editingBrand) {
        await onUpdateBrand(editingBrand.id, payload);
      } else {
        await onAddBrand(payload);
      }

      setIsModalOpen(false);
      resetForm();
    } catch (err: any) {
      alert(err.message || 'Error saving brand');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Fashion Brands</h2>
          <p className="text-xs text-slate-500 mt-1">Manage Pakistani fashion brands and their store links</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-700 w-64 shadow-sm"
            />
          </div>

          <button
            onClick={handleOpenAdd}
            className="flex items-center space-x-2 bg-brand-700 hover:bg-brand-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-emerald-950/20 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Brand</span>
          </button>
        </div>
      </div>

      {/* Brands Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
              <th className="py-3.5 px-6">Brand Name</th>
              <th className="py-3.5 px-6">Categories</th>
              <th className="py-3.5 px-6">Official Portal</th>
              <th className="py-3.5 px-6">Followers</th>
              <th className="py-3.5 px-6">Status</th>
              <th className="py-3.5 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {filteredBrands.map((brand) => (
              <tr key={brand.id} className="hover:bg-slate-50/60 transition-colors">
                {/* Brand Info */}
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-3.5">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200 flex-shrink-0"
                    />
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-extrabold text-sm text-slate-900">{brand.name}</span>
                        {brand.isVerified && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-700" />
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 max-w-xs">{brand.tagline || brand.description}</p>
                    </div>
                  </div>
                </td>

                {/* Categories */}
                <td className="py-4 px-6">
                  <div className="flex flex-wrap gap-1">
                    {brand.categories ? (
                      brand.categories.split(',').slice(0, 3).map((cat, i) => (
                        <span key={i} className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2 py-0.5 rounded capitalize">
                          {cat.trim()}
                        </span>
                      ))
                    ) : (
                      <span className="text-slate-400 text-xs">All</span>
                    )}
                  </div>
                </td>

                {/* Official Website */}
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-2">
                    <a
                      href={brand.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center space-x-1 text-brand-700 hover:text-brand-800 font-semibold truncate max-w-[160px]"
                    >
                      <Globe className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{brand.websiteUrl.replace(/^https?:\/\//, '')}</span>
                      <ExternalLink className="w-3 h-3 flex-shrink-0" />
                    </a>
                  </div>
                </td>

                {/* Followers */}
                <td className="py-4 px-6 text-slate-700 font-semibold">
                  <div className="flex items-center space-x-1">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span>{brand.followersCount?.toLocaleString() || '10,000'}</span>
                  </div>
                </td>

                {/* Status */}
                <td className="py-4 px-6">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      brand.status === 'Active'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        brand.status === 'Active' ? 'bg-emerald-600' : 'bg-slate-400'
                      }`}
                    />
                    {brand.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={() => handleOpenEdit(brand)}
                      className="p-1.5 text-slate-400 hover:text-brand-700 hover:bg-slate-100 rounded-lg transition-colors"
                      title="Edit Brand"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete ${brand.name}?`)) {
                          onDeleteBrand(brand.id);
                        }
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Delete Brand"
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

      {/* Add / Edit Brand Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">
                  {editingBrand ? `Edit Brand: ${editingBrand.name}` : '+ Add New Brand'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Brand will immediately appear in the mobile app</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Brand Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sapphire, Khaadi, J."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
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
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Logo URL *</label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/... or brand CDN"
                  value={logo}
                  onChange={(e) => setLogo(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Tagline / Short Slogan</label>
                <input
                  type="text"
                  placeholder="e.g. Pure Style, Modern Craftsmanship"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Detailed description of brand collections and categories..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Official Website URL *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://pk.sapphireonline.com.pk"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Instagram URL</label>
                  <input
                    type="url"
                    placeholder="https://instagram.com/brandname"
                    value={instagramUrl}
                    onChange={(e) => setInstagramUrl(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">Categories</label>
                <div className="flex flex-wrap gap-2">
                  {categoryOptions.map((opt) => (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => toggleCategory(opt.id)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                        categories.includes(opt.id)
                          ? 'bg-brand-700 text-white border-brand-700'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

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
                  className="px-5 py-2 bg-brand-700 hover:bg-brand-800 text-white font-bold rounded-xl shadow-md shadow-emerald-950/20 disabled:opacity-50"
                >
                  {isSubmitting ? 'Saving...' : editingBrand ? 'Save Changes' : 'Create Brand'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
