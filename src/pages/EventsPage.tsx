import React, { useState } from 'react';
import { 
  Plus, 
  Calendar, 
  Sparkles, 
  Trash2, 
  ExternalLink, 
  X,
  Store,
  PartyPopper,
  Zap,
  Tag
} from 'lucide-react';
import { EventItem, Brand } from '../types';

interface EventsPageProps {
  events: EventItem[];
  brands: Brand[];
  onAddEvent: (eventData: any) => Promise<void>;
  onDeleteEvent: (id: string) => Promise<void>;
}

export const EventsPage: React.FC<EventsPageProps> = ({
  events,
  brands,
  onAddEvent,
  onDeleteEvent,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [brandId, setBrandId] = useState(brands[0]?.id || '');
  const [title, setTitle] = useState('');
  const [type, setType] = useState<EventItem['type']>('Launch');
  const [discountOrInfo, setDiscountOrInfo] = useState('');
  const [eventDate, setEventDate] = useState('18 Sep 2026');
  const [day, setDay] = useState('18');
  const [officialUrl, setOfficialUrl] = useState('');
  const [category, setCategory] = useState('women');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const eventTypes: { label: EventItem['type']; icon: any; color: string }[] = [
    { label: 'Sale', icon: Tag, color: 'bg-rose-100 text-rose-700' },
    { label: 'New Collection', icon: Sparkles, color: 'bg-emerald-100 text-emerald-800' },
    { label: 'Launch', icon: Zap, color: 'bg-purple-100 text-purple-700' },
    { label: 'Flash Sale', icon: Zap, color: 'bg-amber-100 text-amber-800' },
    { label: 'Festival Sale', icon: PartyPopper, color: 'bg-orange-100 text-orange-800' },
    { label: 'Store Opening', icon: Store, color: 'bg-blue-100 text-blue-700' },
    { label: 'Special Event', icon: Calendar, color: 'bg-slate-100 text-slate-700' },
  ];

  const resetForm = () => {
    setBrandId(brands[0]?.id || '');
    setTitle('');
    setType('Launch');
    setDiscountOrInfo('');
    setEventDate('18 Sep 2026');
    setDay('18');
    setOfficialUrl('');
    setCategory('women');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandId || !title) {
      alert('Please select a Brand and fill in Event Title');
      return;
    }

    try {
      setIsSubmitting(true);
      await onAddEvent({
        brandId,
        title,
        type,
        discountOrInfo: discountOrInfo || 'Special event drop',
        eventDate,
        day: parseInt(day, 10) || 15,
        month: 9,
        year: 2026,
        category,
        officialUrl,
      });

      setIsModalOpen(false);
      resetForm();
    } catch (err: any) {
      alert(err.message || 'Error saving event');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTypeStyle = (t: string) => {
    const found = eventTypes.find((e) => e.label === t);
    return found ? found.color : 'bg-slate-100 text-slate-700';
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Events & Launches</h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage non-sale happenings: Lookbook drops, flash hours, exhibitions & store openings
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="flex items-center space-x-2 bg-brand-700 hover:bg-brand-800 text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-emerald-950/20 transition-all active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Event / Drop</span>
        </button>
      </div>

      {/* Events Grid / Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
              <th className="py-3.5 px-6">Event Title & Brand</th>
              <th className="py-3.5 px-6">Type</th>
              <th className="py-3.5 px-6">Scheduled Date</th>
              <th className="py-3.5 px-6">Info / Perks</th>
              <th className="py-3.5 px-6">Category</th>
              <th className="py-3.5 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {events.map((ev) => (
              <tr key={ev.id} className="hover:bg-slate-50/60 transition-colors">
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-3">
                    <img
                      src={ev.brand?.logo || 'https://images.unsplash.com/photo-1544441893-675973e31985?w=100'}
                      alt={ev.title}
                      className="w-9 h-9 rounded-full object-cover border border-slate-200"
                    />
                    <div>
                      <span className="font-extrabold text-sm text-slate-900 block">{ev.title}</span>
                      <span className="text-[11px] text-brand-700 font-bold">{ev.brand?.name || 'Brand'}</span>
                    </div>
                  </div>
                </td>

                <td className="py-4 px-6">
                  <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${getTypeStyle(ev.type)}`}>
                    {ev.type}
                  </span>
                </td>

                <td className="py-4 px-6 text-slate-700 font-semibold">
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-700" />
                    <span>{ev.eventDate}</span>
                  </div>
                </td>

                <td className="py-4 px-6 text-slate-600 font-medium max-w-xs truncate">
                  {ev.discountOrInfo}
                </td>

                <td className="py-4 px-6">
                  <span className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2 py-0.5 rounded capitalize">
                    {ev.category}
                  </span>
                </td>

                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    {ev.officialUrl && (
                      <a
                        href={ev.officialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 text-slate-400 hover:text-brand-700 hover:bg-slate-100 rounded-lg transition-colors"
                        title="Open Link"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      onClick={() => {
                        if (confirm(`Delete event "${ev.title}"?`)) {
                          onDeleteEvent(ev.id);
                        }
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Delete Event"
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

      {/* Add Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">+ Add Fashion Event / Drop</h3>
                <p className="text-xs text-slate-500 mt-0.5">Will display on the mobile app's September Calendar</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Brand *</label>
                <select
                  required
                  value={brandId}
                  onChange={(e) => setBrandId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700 bg-white"
                >
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Event Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Velvet Couture & Formal Preview"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Event Type</label>
                  <select
                    value={type}
                    onChange={(e: any) => setType(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700 bg-white font-semibold"
                  >
                    {eventTypes.map((et) => (
                      <option key={et.label} value={et.label}>
                        {et.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Date String</label>
                  <input
                    type="text"
                    placeholder="18 Sep 2026"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Calendar Day (1-30)</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    placeholder="18"
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Perks / Highlight Info</label>
                <input
                  type="text"
                  placeholder="e.g. Flat 30% OFF on festive outfits, or early bird lookbook access"
                  value={discountOrInfo}
                  onChange={(e) => setDiscountOrInfo(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Official Event URL</label>
                <input
                  type="url"
                  placeholder="https://brand.com/event"
                  value={officialUrl}
                  onChange={(e) => setOfficialUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700"
                />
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
                  {isSubmitting ? 'Saving...' : 'Add Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
