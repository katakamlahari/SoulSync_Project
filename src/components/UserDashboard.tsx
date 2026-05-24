import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useI18n } from '../hooks/useI18n';
import { supabase } from '../lib/supabase';
import type { Celebration, CompanionBooking, Notification, GiftPurchase, TheaterSurpriseBooking } from '../types/database';
import { Gift, Calendar, Users, Bell, Plus, Star, Heart, Clock, Sparkles, Award, Share2, ShoppingCart, Ticket, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';

interface UserDashboardProps {
  onNavigate: (page: string) => void;
}

interface UnifiedOrder {
  id: string;
  type: 'gift' | 'celebration' | 'companion_call' | 'theater_surprise' | 'event_planning';
  title: string;
  description: string;
  amount: number;
  status: string;
  date: string;
  icon: any;
  color: string;
}

export default function UserDashboard({ onNavigate }: UserDashboardProps) {
  const { user, profile } = useAuth();
  const { t } = useI18n();
  const [celebrations, setCelebrations] = useState<Celebration[]>([]);
  const [bookings, setBookings] = useState<CompanionBooking[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [giftPurchases, setGiftPurchases] = useState<GiftPurchase[]>([]);
  const [theaterBookings, setTheaterBookings] = useState<TheaterSurpriseBooking[]>([]);
  const [allOrders, setAllOrders] = useState<UnifiedOrder[]>([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      const [celebRes, bookRes, notifRes, giftsRes, companionRes, theaterRes] = await Promise.all([
        supabase.from('celebrations').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5),
        supabase.from('companion_bookings').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5),
        supabase.from('notifications').select('*').eq('user_id', user.id).eq('is_read', false).order('created_at', { ascending: false }).limit(10),
        supabase.from('gift_purchases').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('companion_call_bookings').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('theater_surprise_bookings').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
      ]);
      
      if (celebRes.data) setCelebrations(celebRes.data);
      if (bookRes.data) setBookings(bookRes.data);
      if (notifRes.data) setNotifications(notifRes.data);
      if (giftsRes.data) setGiftPurchases(giftsRes.data);
      if (theaterRes.data) setTheaterBookings(theaterRes.data);
      
      // Build unified order list
      const orders: UnifiedOrder[] = [];
      
      giftsRes.data?.forEach(g => orders.push({
        id: g.id, type: 'gift', title: g.product_title, description: `From ${g.product_creator}`, 
        amount: g.price * g.quantity, status: g.status, date: g.created_at, icon: ShoppingCart, color: 'from-purple-400 to-pink-500'
      }));
      
      celebRes.data?.forEach(c => orders.push({
        id: c.id, type: 'celebration', title: c.title || c.celebration_type, description: `For ${c.receiver_name}`,
        amount: c.budget, status: c.status, date: c.created_at, icon: Gift, color: 'from-rose-400 to-pink-500'
      }));
      
      companionRes.data?.forEach(cc => orders.push({
        id: cc.id, type: 'companion_call', title: `${cc.session_type} Session with ${cc.companion_name}`, description: `${cc.duration_minutes} minutes`,
        amount: cc.amount, status: cc.status, date: cc.created_at, icon: Heart, color: 'from-sky-400 to-blue-500'
      }));
      
      theaterRes.data?.forEach(t => orders.push({
        id: t.id, type: 'theater_surprise', title: `${t.show_name} at ${t.venue_name}`, description: `${t.num_tickets} tickets`,
        amount: t.total_amount, status: t.status, date: t.created_at, icon: Ticket, color: 'from-amber-400 to-orange-500'
      }));
      
      setAllOrders(orders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    };
    fetchData();
  }, [user]);

  const statusColors: Record<string, string> = {
    planning: 'bg-amber-50 text-amber-600', confirmed: 'bg-sky-50 text-sky-600', pending: 'bg-blue-50 text-blue-600',
    in_progress: 'bg-emerald-50 text-emerald-600', processing: 'bg-purple-50 text-purple-600', shipped: 'bg-indigo-50 text-indigo-600',
    completed: 'bg-gray-50 text-gray-600', delivered: 'bg-green-50 text-green-600', cancelled: 'bg-red-50 text-red-600',
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Sparkles },
    { id: 'orders', label: 'All Orders', icon: TrendingUp },
    { id: 'celebrations', label: 'Celebrations', icon: Gift },
    { id: 'bookings', label: 'Companion Sessions', icon: Users },
    { id: 'rewards', label: 'Rewards', icon: Award },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Welcome back, {profile?.full_name || 'there'}!</h1>
          <p className="text-gray-500 mt-1">Manage your celebrations, companions, and memories.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Celebrations', value: celebrations.length, icon: Gift, color: 'from-rose-400 to-pink-500', shadow: 'shadow-rose-200' },
            { label: 'Gifts', value: giftPurchases.length, icon: ShoppingCart, color: 'from-purple-400 to-pink-500', shadow: 'shadow-purple-200' },
            { label: 'Sessions', value: bookings.length, icon: Heart, color: 'from-sky-400 to-blue-500', shadow: 'shadow-sky-200' },
            { label: 'Theater', value: theaterBookings.length, icon: Ticket, color: 'from-amber-400 to-orange-500', shadow: 'shadow-amber-200' },
            { label: 'Points', value: profile?.reward_points || 0, icon: Star, color: 'from-emerald-400 to-teal-500', shadow: 'shadow-emerald-200' },
          ].map((stat, i) => (
            <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-100 hover:shadow-lg transition-all">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg ${stat.shadow} mb-3`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' : 'bg-white/80 text-gray-600 hover:bg-white border border-gray-100'}`}>
              <tab.icon className="w-4 h-4" />{tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button onClick={() => onNavigate('new-celebration')} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 hover:border-rose-100 hover:shadow-lg transition-all text-left group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-lg shadow-rose-200 mb-4 group-hover:scale-110 transition-transform"><Plus className="w-6 h-6 text-white" /></div>
                <h3 className="font-semibold text-gray-900 mb-1">New Celebration</h3>
                <p className="text-sm text-gray-500">Plan a surprise for someone you love</p>
              </button>
              <button onClick={() => onNavigate('companions')} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 hover:border-sky-100 hover:shadow-lg transition-all text-left group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-lg shadow-sky-200 mb-4 group-hover:scale-110 transition-transform"><Heart className="w-6 h-6 text-white" /></div>
                <h3 className="font-semibold text-gray-900 mb-1">Find Companion</h3>
                <p className="text-sm text-gray-500">Talk to someone who cares</p>
              </button>
              <button onClick={() => onNavigate('memories')} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 hover:border-amber-100 hover:shadow-lg transition-all text-left group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-200 mb-4 group-hover:scale-110 transition-transform"><Share2 className="w-6 h-6 text-white" /></div>
                <h3 className="font-semibold text-gray-900 mb-1">Share Memory</h3>
                <p className="text-sm text-gray-500">Capture a precious moment</p>
              </button>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Recent Celebrations</h3>
                <button onClick={() => setActiveTab('celebrations')} className="text-sm text-rose-500 hover:text-rose-600">View all</button>
              </div>
              {celebrations.length === 0 ? (
                <div className="text-center py-8"><Gift className="w-12 h-12 text-gray-300 mx-auto mb-3" /><p className="text-gray-500 text-sm">No celebrations yet. Create your first one!</p></div>
              ) : (
                <div className="space-y-3">
                  {celebrations.slice(0, 3).map((c) => (
                    <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50/50 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-rose-50 flex items-center justify-center"><Gift className="w-5 h-5 text-rose-500" /></div>
                        <div><p className="font-medium text-gray-900 text-sm">{c.title || c.celebration_type}</p><p className="text-xs text-gray-500">{c.receiver_name} - {new Date(c.event_date).toLocaleDateString()}</p></div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[c.status] || 'bg-gray-50 text-gray-600'}`}>{c.status.replace('_', ' ')}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {notifications.length > 0 && (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-4"><Bell className="w-5 h-5 text-rose-500" /><h3 className="font-semibold text-gray-900">Notifications</h3></div>
                <div className="space-y-2">
                  {notifications.slice(0, 5).map((n) => (
                    <div key={n.id} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/50">
                      <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 flex-shrink-0" />
                      <div><p className="text-sm font-medium text-gray-900">{n.title}</p><p className="text-xs text-gray-500">{n.message}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <div className="mb-4">
              <h3 className="font-semibold text-gray-900 mb-2">Order Tracking & History</h3>
              <p className="text-sm text-gray-500">Track all your purchases, bookings, and events in one place</p>
            </div>
            {allOrders.length === 0 ? (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-12 text-center">
                <TrendingUp className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-500 mb-2">No orders yet</p>
                <p className="text-sm text-gray-400 mb-4">Start by booking a celebration, gift, or companion session</p>
                <div className="flex gap-2 justify-center flex-wrap">
                  <button onClick={() => onNavigate('new-celebration')} className="px-4 py-2 rounded-lg bg-rose-500 text-white text-sm font-medium hover:bg-rose-600">Book Celebration</button>
                  <button onClick={() => onNavigate('marketplace')} className="px-4 py-2 rounded-lg bg-purple-500 text-white text-sm font-medium hover:bg-purple-600">Buy Gift</button>
                  <button onClick={() => onNavigate('companions')} className="px-4 py-2 rounded-lg bg-sky-500 text-white text-sm font-medium hover:bg-sky-600">Book Companion</button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {allOrders.map((order) => (
                  <div key={`${order.type}-${order.id}`} className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-5 hover:shadow-lg transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${order.color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                          <order.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{order.title}</p>
                          <p className="text-sm text-gray-500">{order.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">₹{order.amount.toLocaleString()}</p>
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium mt-1 ${statusColors[order.status]}`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>Order #{order.id.slice(0, 8).toUpperCase()}</span>
                      <span>{new Date(order.date).toLocaleDateString()}</span>
                    </div>
                    {order.status === 'completed' || order.status === 'delivered' ? (
                      <div className="mt-3 flex items-center gap-2 text-xs text-green-600">
                        <CheckCircle className="w-4 h-4" /> Order completed successfully
                      </div>
                    ) : order.status === 'cancelled' ? (
                      <div className="mt-3 flex items-center gap-2 text-xs text-red-600">
                        <AlertCircle className="w-4 h-4" /> Order cancelled
                      </div>
                    ) : (
                      <div className="mt-3 flex items-center gap-2 text-xs text-blue-600">
                        <Clock className="w-4 h-4" /> Order in progress
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'celebrations' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Your Celebrations</h3>
              <button onClick={() => onNavigate('new-celebration')} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500 text-white text-sm font-medium shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all"><Plus className="w-4 h-4" />{t('celebration.new')}</button>
            </div>
            {celebrations.length === 0 ? (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-12 text-center"><Gift className="w-16 h-16 text-gray-200 mx-auto mb-4" /><p className="text-gray-500">No celebrations yet</p><button onClick={() => onNavigate('new-celebration')} className="mt-4 px-6 py-2 rounded-xl bg-rose-500 text-white text-sm font-medium">Create First Celebration</button></div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {celebrations.map((c) => (
                  <div key={c.id} className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-5 hover:shadow-lg transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[c.status]}`}>{c.status.replace('_', ' ')}</span>
                      <span className="text-sm font-semibold text-gray-900">${c.budget}</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">{c.title || c.celebration_type}</h4>
                    <p className="text-sm text-gray-500 mb-3">For {c.receiver_name}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400"><Calendar className="w-3.5 h-3.5" />{new Date(c.event_date).toLocaleDateString()}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'bookings' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Companion Sessions</h3>
              <button onClick={() => onNavigate('companions')} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 text-white text-sm font-medium shadow-lg shadow-sky-200 hover:bg-sky-600 transition-all"><Plus className="w-4 h-4" />Book Session</button>
            </div>
            {bookings.length === 0 ? (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-12 text-center"><Users className="w-16 h-16 text-gray-200 mx-auto mb-4" /><p className="text-gray-500">No sessions booked yet</p><button onClick={() => onNavigate('companions')} className="mt-4 px-6 py-2 rounded-xl bg-sky-500 text-white text-sm font-medium">Find a Companion</button></div>
            ) : (
              <div className="space-y-3">
                {bookings.map((b) => (
                  <div key={b.id} className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-sky-50 flex items-center justify-center"><Users className="w-5 h-5 text-sky-500" /></div>
                      <div><p className="font-medium text-gray-900 text-sm">{b.session_type} session</p><p className="text-xs text-gray-500">{b.duration_minutes} min - {new Date(b.scheduled_at).toLocaleDateString()}</p></div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[b.status]}`}>{b.status.replace('_', ' ')}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'rewards' && (
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-200"><Award className="w-6 h-6 text-white" /></div>
                <div><p className="text-2xl font-bold text-gray-900">{profile?.reward_points || 0}</p><p className="text-sm text-gray-500">Reward Points</p></div>
              </div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center gap-2 mb-4"><Share2 className="w-5 h-5 text-rose-500" /><h3 className="font-semibold text-gray-900">{t('reward.referral')}</h3></div>
              <p className="text-sm text-gray-500 mb-4">{t('reward.discount')}</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 font-mono text-sm text-gray-700">{profile?.referral_code || 'Loading...'}</div>
                <button onClick={() => { if (profile?.referral_code) navigator.clipboard.writeText(profile.referral_code); }} className="px-4 py-3 rounded-xl bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors">Copy</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
