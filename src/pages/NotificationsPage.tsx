import React, { useState } from 'react';
import { 
  Bell, 
  Send, 
  Users, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  Flame, 
  AlertTriangle,
  History
} from 'lucide-react';
import { NotificationRecord, Brand } from '../types';

interface NotificationsPageProps {
  notifications: NotificationRecord[];
  brands: Brand[];
  onSendNotification: (payload: { title: string; message: string; audience: string; brandName?: string; type?: string }) => Promise<any>;
}

export const NotificationsPage: React.FC<NotificationsPageProps> = ({
  notifications,
  brands,
  onSendNotification,
}) => {
  const [title, setTitle] = useState('🔥 Sapphire Sale is LIVE!');
  const [message, setMessage] = useState('Up to 50% OFF. Shop now before stock runs out.');
  const [audience, setAudience] = useState<string>('Sapphire followers');
  const [isSending, setIsSending] = useState(false);
  const [sendSuccessMessage, setSendSuccessMessage] = useState<string | null>(null);

  const audienceOptions = [
    { id: 'Everyone', label: 'Everyone', reach: '2,431 Shoppers' },
    { id: 'Sapphire followers', label: 'Sapphire followers', reach: '1,482 Shoppers' },
    { id: 'Khaadi followers', label: 'Khaadi followers', reach: '1,824 Shoppers' },
    { id: "Women's fashion", label: "Women's fashion", reach: '1,950 Shoppers' },
    { id: "Men's fashion", label: "Men's fashion", reach: '920 Shoppers' },
  ];

  const quickTemplates = [
    {
      label: 'Live Sale Alert',
      title: '🔥 Sapphire Sale is LIVE!',
      message: 'Up to 50% OFF on Ready to Wear & Unstitched. Don\'t miss it.',
      audience: 'Sapphire followers',
    },
    {
      label: 'Starts Tomorrow',
      title: '⏰ Khaadi Sale starts tomorrow!',
      message: 'Flat 40% OFF Flash Sale begins at 12:00 AM. Set your reminder now.',
      audience: 'Khaadi followers',
    },
    {
      label: 'Ending Tonight',
      title: '⚠️ Gul Ahmed Sale ends tonight!',
      message: 'The Great Clearance with Up to 60% OFF ends in just a few hours.',
      audience: 'Everyone',
    },
    {
      label: 'New Collection',
      title: '✨ Maria.B just launched a new collection!',
      message: 'Explore the Mprints Velvet & Linen Fall Edit with exquisite patterns.',
      audience: "Women's fashion",
    },
  ];

  const handleApplyTemplate = (tmpl: typeof quickTemplates[0]) => {
    setTitle(tmpl.title);
    setMessage(tmpl.message);
    setAudience(tmpl.audience);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) {
      alert('Please enter notification title and message');
      return;
    }

    try {
      setIsSending(true);
      const res = await onSendNotification({
        title,
        message,
        audience,
      });

      setSendSuccessMessage(res.message || 'Notification dispatched successfully!');
      setTimeout(() => setSendSuccessMessage(null), 5000);
    } catch (err: any) {
      alert(err.message || 'Failed to send notification');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Push Notifications Center</h2>
        <p className="text-xs text-slate-500 mt-1">
          Dispatch targeted alerts directly to mobile app users without spamming
        </p>
      </div>

      {sendSuccessMessage && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-2xl flex items-center space-x-3 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span className="text-xs font-bold">{sendSuccessMessage}</span>
        </div>
      )}

      {/* Grid: Composer & Delivery Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Composer Card (3 cols) */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-extrabold text-base text-slate-900">Send Notification</h3>
              <p className="text-xs text-slate-500 mt-0.5">Compose and target an instant push message</p>
            </div>
            <span className="bg-purple-100 text-purple-700 font-bold text-[10px] px-2.5 py-1 rounded-full flex items-center space-x-1">
              <Bell className="w-3 h-3" />
              <span>Targeted Delivery</span>
            </span>
          </div>

          {/* Quick Presets */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
              Quick Templates
            </label>
            <div className="flex flex-wrap gap-2">
              {quickTemplates.map((tmpl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyTemplate(tmpl)}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 transition-colors"
                >
                  {tmpl.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSend} className="space-y-4 text-xs">
            {/* Title */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Title *</label>
              <input
                type="text"
                required
                placeholder="🔥 Sapphire Sale is LIVE!"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700 font-bold text-sm"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Message *</label>
              <textarea
                rows={3}
                required
                placeholder="Up to 50% OFF. Shop now before stock runs out."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-700 font-medium"
              />
            </div>

            {/* Audience Selector (Per prompt: ○ Everyone, ○ Sapphire followers, ○ Women's fashion, ○ Men's fashion) */}
            <div>
              <label className="block font-bold text-slate-700 mb-2">Target Audience *</label>
              <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                {audienceOptions.map((opt) => {
                  const isSelected = audience === opt.id;
                  return (
                    <label
                      key={opt.id}
                      onClick={() => setAudience(opt.id)}
                      className={`flex items-center justify-between p-2.5 rounded-lg cursor-pointer border transition-all ${
                        isSelected
                          ? 'bg-white border-brand-700 shadow-sm'
                          : 'border-transparent hover:bg-white/60'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="audience"
                          checked={isSelected}
                          onChange={() => setAudience(opt.id)}
                          className="text-brand-700 focus:ring-brand-700"
                        />
                        <span className={`font-bold ${isSelected ? 'text-brand-800' : 'text-slate-700'}`}>
                          {opt.label}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {opt.reach}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Anti-spam Policy Note */}
            <p className="text-[11px] text-slate-500 italic">
              🛡️ Zero-Spam Policy: App users only receive notifications for brands and categories they follow.
            </p>

            <button
              type="submit"
              disabled={isSending}
              className="w-full py-3 bg-brand-700 hover:bg-brand-800 text-white font-extrabold rounded-xl shadow-lg shadow-emerald-950/20 disabled:opacity-50 flex items-center justify-center space-x-2 text-sm transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{isSending ? 'Dispatching Push Alert...' : 'Send Notification'}</span>
            </button>
          </form>
        </div>

        {/* Live Preview & Phone Shell (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Mobile Notification Preview */}
          <div className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Mobile Push Preview
              </span>
              <span className="text-[10px] bg-slate-800 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                Lock Screen
              </span>
            </div>

            {/* Notification Bubble */}
            <div className="bg-slate-800/90 rounded-2xl p-4 border border-slate-700/80 shadow-lg space-y-2">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center space-x-1.5">
                  <div className="w-4 h-4 rounded bg-brand-700 flex items-center justify-center text-[9px] font-black text-white">
                    SR
                  </div>
                  <span className="font-bold text-slate-300">SaleRadar Pakistan</span>
                </div>
                <span>now</span>
              </div>

              <div className="text-xs">
                <p className="font-bold text-white">{title || '🔥 Sale is LIVE!'}</p>
                <p className="text-slate-300 mt-1 leading-relaxed">{message || 'Discounts are active. Shop now!'}</p>
              </div>
            </div>

            <div className="text-[11px] text-slate-400 leading-relaxed bg-slate-800/40 p-3 rounded-xl">
              Targeted to <span className="text-emerald-300 font-bold">{audience}</span>.
            </div>
          </div>

          {/* Delivery History */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <History className="w-4 h-4 text-slate-500" />
              <h4 className="font-extrabold text-sm text-slate-900">Recent Dispatches</h4>
            </div>

            <div className="space-y-3">
              {notifications.slice(0, 5).map((n) => (
                <div key={n.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span className="truncate max-w-[180px]">{n.title}</span>
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      ✓ Sent
                    </span>
                  </div>
                  <p className="text-slate-600 line-clamp-1">{n.message}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                    <span>Target: {n.audience}</span>
                    <span>{n.sentCount?.toLocaleString()} delivered</span>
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
