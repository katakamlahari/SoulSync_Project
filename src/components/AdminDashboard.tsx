import { useEffect, useState } from 'react';
import { useI18n } from '../hooks/useI18n';
import { supabase } from '../lib/supabase';
import { Users, Store, Shield, AlertTriangle, CheckCircle, Clock, BarChart3, Flag } from 'lucide-react';

export default function AdminDashboard() {
  const { t } = useI18n();
  const [stats, setStats] = useState({ totalUsers: 0, totalVendors: 0, totalCompanions: 0, pendingVendors: 0, pendingCompanions: 0, totalCelebrations: 0, totalMemories: 0 });
  const [activeTab, setActiveTab] = useState('overview');
  const [recentUsers, setRecentUsers] = useState<any[]>([]);
  const [pendingVendors, setPendingVendors] = useState<any[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      const [usersRes, vendorsRes, companionsRes, celebRes, memRes] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('vendors').select('id, is_verified'),
        supabase.from('companions').select('id, is_verified'),
        supabase.from('celebrations').select('id', { count: 'exact', head: true }),
        supabase.from('memories').select('id', { count: 'exact', head: true }),
      ]);
      setStats({
        totalUsers: usersRes.count || 0, totalVendors: vendorsRes.count || 0, totalCompanions: companionsRes.count || 0,
        pendingVendors: vendorsRes.data?.filter(v => !v.is_verified).length || 0, pendingCompanions: companionsRes.data?.filter(c => !c.is_verified).length || 0,
        totalCelebrations: celebRes.count || 0, totalMemories: memRes.count || 0,
      });
      const { data: recentProfiles } = await supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(10);
      if (recentProfiles) setRecentUsers(recentProfiles);
      const { data: pendVendors } = await supabase.from('vendors').select('*').eq('is_verified', false).limit(10);
      if (pendVendors) setPendingVendors(pendVendors);
    };
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'from-sky-400 to-blue-500', shadow: 'shadow-sky-200' },
    { label: 'Total Vendors', value: stats.totalVendors, icon: Store, color: 'from-rose-400 to-pink-500', shadow: 'shadow-rose-200' },
    { label: 'Companions', value: stats.totalCompanions, icon: Shield, color: 'from-emerald-400 to-teal-500', shadow: 'shadow-emerald-200' },
    { label: 'Celebrations', value: stats.totalCelebrations, icon: BarChart3, color: 'from-amber-400 to-orange-500', shadow: 'shadow-amber-200' },
    { label: 'Pending Vendors', value: stats.pendingVendors, icon: Clock, color: 'from-amber-400 to-yellow-500', shadow: 'shadow-amber-200' },
    { label: 'Pending Companions', value: stats.pendingCompanions, icon: AlertTriangle, color: 'from-red-400 to-rose-500', shadow: 'shadow-red-200' },
    { label: 'Memories', value: stats.totalMemories, icon: Flag, color: 'from-fuchsia-400 to-pink-500', shadow: 'shadow-fuchsia-200' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8"><h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{t('admin.dashboard')}</h1><p className="text-gray-500 mt-1">Manage users, vendors, companions, and platform health.</p></div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          {statCards.map((stat, i) => (
            <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-gray-100 hover:shadow-lg transition-all">
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg ${stat.shadow} mb-2`}><stat.icon className="w-4 h-4 text-white" /></div>
              <p className="text-xl font-bold text-gray-900">{stat.value}</p><p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[{ id: 'overview', label: 'Overview', icon: BarChart3 }, { id: 'users', label: 'Users', icon: Users }, { id: 'vendors', label: 'Pending Vendors', icon: Store }].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-gray-900 text-white shadow-lg' : 'bg-white/80 text-gray-600 hover:bg-white border border-gray-100'}`}>
              <tab.icon className="w-4 h-4" />{tab.label}
            </button>
          ))}
        </div>
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Recent Users</h3>
              {recentUsers.length === 0 ? <p className="text-gray-500 text-sm">No users yet</p> : (
                <div className="space-y-3">{recentUsers.slice(0, 5).map((u) => (
                  <div key={u.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50/50">
                    <div><p className="font-medium text-gray-900 text-sm">{u.full_name || 'Unnamed'}</p><p className="text-xs text-gray-500">{u.role} - {u.language}</p></div>
                    <span className="text-xs text-gray-400">{new Date(u.created_at).toLocaleDateString()}</span>
                  </div>
                ))}</div>
              )}
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Pending Verifications</h3>
              {pendingVendors.length === 0 ? (
                <div className="text-center py-8"><CheckCircle className="w-12 h-12 text-emerald-200 mx-auto mb-3" /><p className="text-gray-500 text-sm">All vendors are verified!</p></div>
              ) : (
                <div className="space-y-3">{pendingVendors.map((v) => (
                  <div key={v.id} className="flex items-center justify-between p-3 rounded-xl bg-amber-50/50 border border-amber-100">
                    <div><p className="font-medium text-gray-900 text-sm">{v.business_name || 'Unnamed Business'}</p><p className="text-xs text-gray-500">{v.business_type} - {v.city}</p></div>
                    <button className="px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-medium hover:bg-emerald-600 transition-colors">Verify</button>
                  </div>
                ))}</div>
              )}
            </div>
          </div>
        )}
        {activeTab === 'users' && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">All Users</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-gray-100"><th className="text-left py-3 px-4 font-medium text-gray-500">Name</th><th className="text-left py-3 px-4 font-medium text-gray-500">Role</th><th className="text-left py-3 px-4 font-medium text-gray-500">Language</th><th className="text-left py-3 px-4 font-medium text-gray-500">Joined</th></tr></thead>
                <tbody>{recentUsers.map((u) => (
                  <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="py-3 px-4 font-medium text-gray-900">{u.full_name || 'Unnamed'}</td>
                    <td className="py-3 px-4"><span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-xs capitalize">{u.role}</span></td>
                    <td className="py-3 px-4 text-gray-500">{u.language}</td>
                    <td className="py-3 px-4 text-gray-400">{new Date(u.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        )}
        {activeTab === 'vendors' && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Pending Vendor Verifications</h3>
            {pendingVendors.length === 0 ? (
              <div className="text-center py-8"><CheckCircle className="w-12 h-12 text-emerald-200 mx-auto mb-3" /><p className="text-gray-500">No pending verifications</p></div>
            ) : (
              <div className="space-y-4">{pendingVendors.map((v) => (
                <div key={v.id} className="p-4 rounded-xl bg-amber-50/50 border border-amber-100">
                  <div className="flex items-center justify-between">
                    <div><h4 className="font-semibold text-gray-900">{v.business_name}</h4><p className="text-sm text-gray-500">{v.business_type} - {v.city}</p>{v.description && <p className="text-sm text-gray-500 mt-1">{v.description}</p>}</div>
                    <div className="flex gap-2"><button className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition-colors">Approve</button><button className="px-4 py-2 rounded-xl bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 transition-colors">Reject</button></div>
                  </div>
                </div>
              ))}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
