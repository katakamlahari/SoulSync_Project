import { useState } from 'react';
import { motion } from 'framer-motion';
import { Theater, Zap, Clock, Upload, Calendar, MapPin, Phone, ArrowRight, CheckCircle, AlertTriangle, Sparkles } from 'lucide-react';
import { ScrollReveal, FloatingBlobs, GlowButton, AnimatedCard } from './Animations';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase';

interface TheatreEmergencyPageProps {
  onNavigate: (page: string) => void;
}

const theaters = [
  { id: 1, name: 'Cinepolis Grand Mall', location: 'Andheri West, Mumbai' },
  { id: 2, name: 'PVR Cinemas Oasis', location: 'Bandra Kurla Complex, Mumbai' },
  { id: 3, name: 'INOX Raghuleela', location: 'Vashi, Navi Mumbai' },
  { id: 4, name: 'PVR Icon Oberoi', location: 'Goregaon East, Mumbai' },
];

const timeSlots = [
  '10:00 AM', '12:30 PM', '3:00 PM', '5:30 PM', '8:00 PM', '10:30 PM'
];

const emergencyVendors = [
  { id: 1, name: 'QuickBite Catering', type: 'Food & Cake', rating: 4.8, eta: '25 min', phone: '+91 98765 43210' },
  { id: 2, name: 'BloomRoom Florists', type: 'Flowers & Decor', rating: 4.9, eta: '30 min', phone: '+91 98765 43211' },
  { id: 3, name: 'SnapStar Photography', type: 'Photography', rating: 4.7, eta: '20 min', phone: '+91 98765 43212' },
];

export default function TheatreEmergencyPage({ onNavigate }: TheatreEmergencyPageProps) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'theatre' | 'emergency'>('theatre');
  const [theatreForm, setTheatreForm] = useState({
    theater: '',
    name: '',
    phone: '',
    date: '',
    timeSlot: '',
    message: '',
    video: null as File | null,
  });
  const [theatreSubmitted, setTheatreSubmitted] = useState(false);
  const [emergencyActivated, setEmergencyActivated] = useState(false);

  const handleTheatreSubmit = async () => {
    if (theatreForm.theater && theatreForm.name && theatreForm.phone && theatreForm.date && theatreForm.timeSlot) {
      // Save to database if user is logged in
      if (user) {
        const paymentRef = `SS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
        await supabase.from('theater_surprise_bookings').insert({
          user_id: user.id,
          venue_name: theatreForm.theater,
          show_name: 'Theatre Surprise',
          show_date: new Date(theatreForm.date + 'T' + theatreForm.timeSlot).toISOString(),
          num_tickets: 2,
          total_amount: 1500,
          recipient_details: { name: theatreForm.name, phone: theatreForm.phone, message: theatreForm.message },
          status: 'confirmed',
          payment_reference: paymentRef,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }
      setTheatreSubmitted(true);
    }
  };

  const handleEmergencyActivate = () => {
    setEmergencyActivated(true);
  };

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-pink-50 via-white to-fuchsia-50">
      <FloatingBlobs />

      {/* Header */}
      <div className="relative z-10 pt-8 pb-4 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent">
            Surprise & Emergency
          </h1>
          <p className="mt-2 text-gray-500 text-lg">Make every moment magical, even the unexpected ones</p>
        </motion.div>
      </div>

      {/* Tab Switcher */}
      <div className="relative z-10 flex justify-center px-4 mb-8">
        <div className="bg-white/70 backdrop-blur-md rounded-2xl p-1.5 flex gap-1 shadow-lg border border-pink-100">
          <button
            onClick={() => { setActiveTab('theatre'); setTheatreSubmitted(false); }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'theatre'
                ? 'bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white shadow-lg'
                : 'text-gray-600 hover:text-pink-600'
            }`}
          >
            <Theater className="w-5 h-5" />
            Theatre Surprise
          </button>
          <button
            onClick={() => { setActiveTab('emergency'); setEmergencyActivated(false); }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'emergency'
                ? 'bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white shadow-lg'
                : 'text-gray-600 hover:text-fuchsia-600'
            }`}
          >
            <Zap className="w-5 h-5" />
            Emergency Mode
          </button>
        </div>
      </div>

      {/* Theatre Tab */}
      {activeTab === 'theatre' && (
        <div className="relative z-10 max-w-3xl mx-auto px-4 pb-16">
          {!theatreSubmitted ? (
            <ScrollReveal>
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-pink-100 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-400 to-fuchsia-400 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Book a Theatre Surprise</h2>
                </div>

                <div className="space-y-5">
                  {/* Theater Selection */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <MapPin className="w-4 h-4 inline mr-1 text-pink-500" />
                      Select Theater
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {theaters.map((t) => (
                        <AnimatedCard key={t.id}>
                          <div
                            onClick={() => setTheatreForm({ ...theatreForm, theater: t.name })}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                              theatreForm.theater === t.name
                                ? 'border-pink-400 bg-pink-50 shadow-md'
                                : 'border-gray-200 hover:border-pink-200 bg-white'
                            }`}
                          >
                            <p className="font-semibold text-gray-800">{t.name}</p>
                            <p className="text-sm text-gray-500">{t.location}</p>
                          </div>
                        </AnimatedCard>
                      ))}
                    </div>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <Phone className="w-4 h-4 inline mr-1 text-pink-500" />
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={theatreForm.name}
                        onChange={(e) => setTheatreForm({ ...theatreForm, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition-colors bg-white/80"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <Phone className="w-4 h-4 inline mr-1 text-pink-500" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={theatreForm.phone}
                        onChange={(e) => setTheatreForm({ ...theatreForm, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition-colors bg-white/80"
                      />
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <Calendar className="w-4 h-4 inline mr-1 text-pink-500" />
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={theatreForm.date}
                        onChange={(e) => setTheatreForm({ ...theatreForm, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition-colors bg-white/80"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <Clock className="w-4 h-4 inline mr-1 text-pink-500" />
                        Time Slot
                      </label>
                      <select
                        value={theatreForm.timeSlot}
                        onChange={(e) => setTheatreForm({ ...theatreForm, timeSlot: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition-colors bg-white/80"
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Special Message / Instructions
                    </label>
                    <textarea
                      value={theatreForm.message}
                      onChange={(e) => setTheatreForm({ ...theatreForm, message: e.target.value })}
                      placeholder="Any special message or instructions for the surprise..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none transition-colors bg-white/80 resize-none"
                    />
                  </div>

                  {/* Video Upload */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Upload className="w-4 h-4 inline mr-1 text-pink-500" />
                      Upload Video Message (Optional)
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-pink-400 transition-colors cursor-pointer bg-white/50">
                      <input
                        type="file"
                        accept="video/*"
                        onChange={(e) => setTheatreForm({ ...theatreForm, video: e.target.files?.[0] || null })}
                        className="hidden"
                        id="video-upload"
                      />
                      <label htmlFor="video-upload" className="cursor-pointer">
                        <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-500">
                          {theatreForm.video ? theatreForm.video.name : 'Click to upload a video message'}
                        </p>
                      </label>
                    </div>
                  </div>

                  {/* Submit */}
                  <GlowButton
                    onClick={handleTheatreSubmit}
                    className="w-full mt-2"
                  >
                    <div className="w-full py-4 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 text-lg">
                      Book Theatre Surprise
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </GlowButton>
                </div>
              </div>
            </ScrollReveal>
          ) : (
            <ScrollReveal>
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-pink-100 p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                  <CheckCircle className="w-16 h-16 mx-auto text-emerald-500 mb-4" />
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Surprise Booked!</h2>
                <p className="text-gray-600 mb-4">
                  Your theatre surprise at <span className="font-semibold text-pink-600">{theatreForm.theater}</span> on{' '}
                  <span className="font-semibold text-pink-600">{theatreForm.date}</span> at{' '}
                  <span className="font-semibold text-pink-600">{theatreForm.timeSlot}</span> has been confirmed.
                </p>
                <p className="text-gray-500 text-sm mb-6">
                  We'll coordinate everything to make this moment unforgettable. You'll receive a confirmation shortly.
                </p>
                <GlowButton onClick={() => onNavigate('dashboard')}>
                  <div className="px-6 py-3 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-semibold rounded-2xl flex items-center gap-2">
                    Go to Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </GlowButton>
              </div>
            </ScrollReveal>
          )}
        </div>
      )}

      {/* Emergency Tab */}
      {activeTab === 'emergency' && (
        <div className="relative z-10 max-w-3xl mx-auto px-4 pb-16">
          {!emergencyActivated ? (
            <ScrollReveal>
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-fuchsia-100 p-8">
                {/* Animated Alert */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center justify-center gap-3 mb-6"
                >
                  <AlertTriangle className="w-10 h-10 text-fuchsia-500" />
                  <h2 className="text-2xl font-bold text-gray-800">Emergency Celebration Mode</h2>
                </motion.div>

                <p className="text-center text-gray-600 mb-6">
                  Forgot a special occasion? Need a last-minute celebration? We've got you covered with our rapid-response celebration service.
                </p>

                {/* 30-Minute Promise */}
                <div className="bg-gradient-to-r from-fuchsia-50 to-pink-50 rounded-2xl p-6 mb-6 border border-fuchsia-100">
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    >
                      <Clock className="w-8 h-8 text-fuchsia-600" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-fuchsia-700">30-Minute Delivery Promise</h3>
                  </div>
                  <p className="text-center text-gray-600 text-sm">
                    From activation to celebration - our AI coordinates with nearby vendors to deliver a complete surprise setup within 30 minutes.
                  </p>
                </div>

                {/* Instant Matching */}
                <div className="bg-gradient-to-r from-pink-50 to-fuchsia-50 rounded-2xl p-6 mb-6 border border-pink-100">
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Zap className="w-8 h-8 text-pink-600" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-pink-700">Instant Vendor Matching</h3>
                  </div>
                  <p className="text-center text-gray-600 text-sm">
                    Our AI instantly scans available vendors near your location and matches the best ones for your emergency celebration.
                  </p>
                </div>

                {/* Activate Button */}
                <GlowButton onClick={handleEmergencyActivate} className="w-full">
                  <div className="w-full py-4 bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 text-lg">
                    <Zap className="w-5 h-5" />
                    Activate Emergency Mode
                  </div>
                </GlowButton>
              </div>
            </ScrollReveal>
          ) : (
            <ScrollReveal>
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-fuchsia-100 p-8">
                {/* Success Header */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="text-center mb-6"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-fuchsia-400 to-pink-400 flex items-center justify-center mb-4">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">Emergency Plan Activated!</h2>
                  <p className="text-gray-600 mt-1">Our AI has generated your rapid celebration plan</p>
                </motion.div>

                {/* AI-Generated Plan */}
                <div className="bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-2xl p-6 mb-6 border border-fuchsia-200">
                  <h3 className="font-bold text-fuchsia-700 mb-3 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    AI-Generated Celebration Plan
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      Instant cake delivery from the nearest bakery
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      Flower bouquet arranged and dispatched within 10 minutes
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      On-call photographer for surprise moment capture
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      Personalized digital greeting card sent instantly
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      Real-time coordination dashboard for tracking
                    </li>
                  </ul>
                </div>

                {/* Available Vendors */}
                <h3 className="font-bold text-gray-800 mb-4">Available Vendors Near You</h3>
                <div className="space-y-3">
                  {emergencyVendors.map((vendor, index) => (
                    <ScrollReveal key={vendor.id} delay={index * 0.1}>
                      <AnimatedCard>
                        <div className="bg-white rounded-2xl p-4 border border-pink-100 shadow-sm flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-400 to-fuchsia-400 flex items-center justify-center text-white font-bold text-sm">
                              {vendor.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-800">{vendor.name}</p>
                              <p className="text-xs text-gray-500">{vendor.type}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs font-medium text-amber-600">{vendor.rating} ★</span>
                                <span className="text-xs text-fuchsia-600 font-medium flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {vendor.eta}
                                </span>
                              </div>
                            </div>
                          </div>
                          <a
                            href={`tel:${vendor.phone}`}
                            className="px-4 py-2 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white text-sm font-semibold rounded-xl flex items-center gap-1"
                          >
                            <Phone className="w-3 h-3" />
                            Call
                          </a>
                        </div>
                      </AnimatedCard>
                    </ScrollReveal>
                  ))}
                </div>

                {/* Back to Dashboard */}
                <div className="mt-6 text-center">
                  <GlowButton onClick={() => onNavigate('dashboard')}>
                    <div className="px-6 py-3 bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-semibold rounded-2xl flex items-center gap-2">
                      Track on Dashboard
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </GlowButton>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      )}
    </div>
  );
}
