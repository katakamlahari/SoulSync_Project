import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useI18n } from '../hooks/useI18n';
import { supabase } from '../lib/supabase';
import { Package, Star, CheckCircle, Clock, Camera, TrendingUp, Store } from 'lucide-react';

export default function VendorDashboard() {
  const { user } = useAuth();
  const { t } = useI18n();
  const [vendorData, setVendorData] = useState<{ business_name: string; business_type: string; rating: number; total_reviews: number; is_verified: boolean } | null>(null);
  const [assignedCelebrations, setAssignedCelebrations] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      const { data: vendor } = await supabase.from('vendors').select('*').eq('user_id', user.id).maybeSingle();
      if (vendor) {
        setVendorData(vendor);
        const { data: celebVendors } = await supabase.from('celebration_vendors').select('*, celebrations(*)').eq('vendor_id', vendor.id).order('created_at', { ascending: false });
        if (celebVendors) setAssignedCelebrations(celebVendors);
      }
    };
    fetchData();
  }, [user]);

  const stats = [
    { label: 'Assigned', value: assignedCelebrations.length, icon: Package, color: 'from-rose-400 to-pink-500', shadow: 'shadow-rose-200' },
    { label: 'Completed', value: assignedCelebrations.filter(c => c.status === 'completed').length, icon: CheckCircle, color: 'from-emerald-400 to-teal-500', shadow: 'shadow-emerald-200' },
    { label: 'Rating', value: vendorData?.rating || 'New', icon: Star, color: 'from-amber-400 to-orange-500', shadow: 'shadow-amber-200' },
    { label: 'Reviews', value: vendorData?.total_reviews || 0, icon: TrendingUp, color: 'from-sky-400 to-blue-500', shadow: 'shadow-sky-200' },
  ];

  const statusColors: Record<string, string> = { assigned: 'bg-amber-50 text-amber-600', accepted: 'bg-sky-50 text-sky-600', declined: 'bg-red-50 text-red-600', completed: 'bg-emerald-50 text-emerald-600' };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8"><h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{t('vendor.dashboard')}</h1><p className="text-gray-500 mt-1">Manage your celebration assignments and business.</p></div>
        {vendorData && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-lg shadow-rose-200"><Store className="w-7 h-7 text-white" /></div>
              <div className="flex-1"><h2 className="text-xl font-bold text-gray-900">{vendorData.business_name || 'Your Business'}</h2><p className="text-sm text-gray-500 capitalize">{vendorData.business_type?.replace('_', ' ') || 'Vendor'}</p></div>
              {vendorData.is_verified ? <span className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-sm font-medium border border-emerald-200"><CheckCircle className="w-4 h-4" /> Verified</span> : <span className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-50 text-amber-600 text-sm font-medium border border-amber-200"><Clock className="w-4 h-4" /> Pending Verification</span>}
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-100 hover:shadow-lg transition-all">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg ${stat.shadow} mb-3`}><stat.icon className="w-5 h-5 text-white" /></div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p><p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2 mb-6">
          {[{ id: 'overview', label: 'Overview', icon: Package }, { id: 'assignments', label: 'Assignments', icon: CheckCircle }].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' : 'bg-white/80 text-gray-600 hover:bg-white border border-gray-100'}`}>
              <tab.icon className="w-4 h-4" />{tab.label}
            </button>
          ))}
        </div>
        {activeTab === 'overview' && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Recent Assignments</h3>
            {assignedCelebrations.length === 0 ? (
              <div className="text-center py-8"><Package className="w-12 h-12 text-gray-200 mx-auto mb-3" /><p className="text-gray-500 text-sm">No assignments yet.</p></div>
            ) : (
              <div className="space-y-3">{assignedCelebrations.slice(0, 5).map((cv) => (
                <div key={cv.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50/50">
                  <div><p className="font-medium text-gray-900 text-sm">{cv.celebrations?.title || 'Celebration'}</p><p className="text-xs text-gray-500">{cv.celebrations?.celebration_type} - {new Date(cv.created_at).toLocaleDateString()}</p></div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[cv.status]}`}>{cv.status}</span>
                </div>
              ))}</div>
            )}
          </div>
        )}
        {activeTab === 'assignments' && (
          <div className="space-y-4">
            {assignedCelebrations.length === 0 ? (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-12 text-center"><Package className="w-16 h-16 text-gray-200 mx-auto mb-4" /><p className="text-gray-500">No assignments yet</p></div>
            ) : assignedCelebrations.map((cv) => (
              <div key={cv.id} className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-3"><h4 className="font-semibold text-gray-900">{cv.celebrations?.title || 'Celebration'}</h4><span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[cv.status]}`}>{cv.status}</span></div>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-500">
                  <p>Type: {cv.celebrations?.celebration_type}</p><p>Budget: INR {cv.celebrations?.budget}</p>
                  <p>Receiver: {cv.celebrations?.receiver_name}</p><p>Date: {cv.celebrations?.event_date ? new Date(cv.celebrations.event_date).toLocaleDateString() : 'TBD'}</p>
                </div>
                {cv.status === 'assigned' && (
                  <div className="flex gap-2 mt-4"><button className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition-colors">Accept</button><button className="px-4 py-2 rounded-xl bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 transition-colors">Decline</button></div>
                )}
                {cv.status === 'accepted' && (
                  <button className="mt-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-50 text-sky-600 text-sm font-medium hover:bg-sky-100 transition-colors"><Camera className="w-4 h-4" />Upload Proof</button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
