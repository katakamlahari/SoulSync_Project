import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Shield, Users, Star, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { ScrollReveal, AnimatedCard, FloatingBlobs, GlowButton } from './Animations';

const stats = [
  { label: 'Volunteers', value: '2,400+', icon: Users },
  { label: 'Acts of Kindness', value: '15,000+', icon: Heart },
  { label: 'Cities', value: '50+', icon: MapPin },
  { label: 'Receivers', value: '12,000+', icon: Sparkles },
];

const volunteers = [
  {
    name: 'Priya Sharma',
    rating: 4.9,
    specialties: ['Elderly Care', 'Meal Delivery'],
    verified: true,
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    city: 'Mumbai',
  },
  {
    name: 'David Chen',
    rating: 4.8,
    specialties: ['Tutoring', 'Tech Support'],
    verified: true,
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150',
    city: 'San Francisco',
  },
  {
    name: 'Aisha Okonkwo',
    rating: 5.0,
    specialties: ['Medical Aid', 'Counseling'],
    verified: true,
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    city: 'Lagos',
  },
  {
    name: 'Marcus Rivera',
    rating: 4.7,
    specialties: ['Home Repair', 'Grocery Runs'],
    verified: true,
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    city: 'Austin',
  },
];

const kindnessFeed = [
  {
    id: 1,
    user: 'Priya Sharma',
    action: 'delivered warm meals to 12 elderly neighbors',
    time: '2 hours ago',
    hearts: 34,
  },
  {
    id: 2,
    user: 'David Chen',
    action: 'helped a senior set up their new tablet for video calls',
    time: '4 hours ago',
    hearts: 28,
  },
  {
    id: 3,
    user: 'Aisha Okonkwo',
    action: 'provided free health checkups at a community center',
    time: '6 hours ago',
    hearts: 52,
  },
  {
    id: 4,
    user: 'Marcus Rivera',
    action: 'repaired a family\'s broken heater before winter',
    time: '8 hours ago',
    hearts: 41,
  },
  {
    id: 5,
    user: 'SoulSync Community',
    action: 'organized a neighborhood cleanup with 30 volunteers',
    time: '12 hours ago',
    hearts: 67,
  },
];

const volunteerBenefits = [
  'Connect with people who need your skills and kindness',
  'Earn recognition badges and build your kindness reputation',
  'Join a global community of 2,400+ compassionate volunteers',
  'Receive SoulSync rewards for every act of kindness',
  'Flexible scheduling — volunteer on your own terms',
  'Make a real, measurable difference in your community',
];

function KindnessNetwork({ onNavigate: _onNavigate }: { onNavigate: (page: string) => void }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-50 via-white to-fuchsia-50 overflow-hidden">
      <FloatingBlobs />

      {/* Hero Section */}
      <section className="relative z-10 pt-24 pb-16 px-6 text-center">
        <ScrollReveal>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-10 h-10 text-pink-500" fill="currentColor" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-fuchsia-600 bg-clip-text text-transparent">
              Stranger Kindness Network
            </h1>
            <Sparkles className="w-10 h-10 text-fuchsia-500" />
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4">
            A global movement of strangers helping strangers. Every act of kindness creates a ripple
            that changes lives. Join our network and become someone's unexpected blessing.
          </p>
        </ScrollReveal>

        {/* Stats */}
        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-12">
            {stats.map((stat) => (
              <AnimatedCard key={stat.label} className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-pink-100">
                <stat.icon className="w-8 h-8 text-pink-500 mx-auto mb-2" />
                <p className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-fuchsia-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </AnimatedCard>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Volunteer Cards */}
      <section className="relative z-10 px-6 pb-16">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Featured Volunteers
          </h2>
          <p className="text-center text-gray-500 mb-10">
            Verified kindness champions making a difference every day
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {volunteers.map((vol, idx) => (
            <ScrollReveal key={vol.name} delay={idx * 0.1}>
              <AnimatedCard className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-pink-100 h-full">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <img
                      src={vol.avatar}
                      alt={vol.name}
                      className="w-20 h-20 rounded-full object-cover border-3 border-pink-200 shadow-md"
                    />
                    {vol.verified && (
                      <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow">
                        <Shield className="w-5 h-5 text-emerald-500" fill="currentColor" />
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">{vol.name}</h3>
                  <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{vol.city}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="w-4 h-4 text-amber-400" fill="currentColor" />
                    <span className="text-sm font-medium text-gray-700">{vol.rating}</span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 mt-3">
                    {vol.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="text-xs px-2.5 py-1 rounded-full bg-pink-50 text-pink-600 border border-pink-100"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                  <button className="mt-4 flex items-center gap-1.5 text-sm text-pink-600 hover:text-fuchsia-600 font-medium transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    Connect
                  </button>
                </div>
              </AnimatedCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Kindness Feed */}
      <section className="relative z-10 px-6 pb-16">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
            Kindness Feed
          </h2>
          <p className="text-center text-gray-500 mb-10">
            Recent acts of kindness from our community
          </p>
        </ScrollReveal>

        <div className="max-w-2xl mx-auto space-y-4">
          {kindnessFeed.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 0.08}>
              <AnimatedCard className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-md border border-pink-100">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-fuchsia-400 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" fill="currentColor" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-800">
                      <span className="font-semibold">{item.user}</span>{' '}
                      <span className="text-gray-600">{item.action}</span>
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                      <span>{item.time}</span>
                      <span className="flex items-center gap-1 text-pink-500">
                        <Heart className="w-3.5 h-3.5" fill="currentColor" />
                        {item.hearts}
                      </span>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Become a Volunteer CTA */}
      <section className="relative z-10 px-6 pb-20 text-center">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto bg-gradient-to-r from-pink-500 to-fuchsia-500 rounded-3xl p-10 shadow-2xl">
            <Heart className="w-12 h-12 text-white mx-auto mb-4" fill="currentColor" />
            <h2 className="text-3xl font-bold text-white mb-3">
              Ready to Make a Difference?
            </h2>
            <p className="text-pink-100 mb-8">
              Join thousands of volunteers spreading kindness across the world.
            </p>
            <GlowButton
              className="bg-white text-pink-600 font-bold px-8 py-4 rounded-2xl text-lg shadow-lg"
              onClick={() => setShowModal(true)}
            >
              Become a Volunteer
            </GlowButton>
          </div>
        </ScrollReveal>
      </section>

      {/* Volunteer Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            />
            <motion.div
              className="relative bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-pink-100"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors text-2xl leading-none"
              >
                &times;
              </button>
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-fuchsia-400 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" fill="currentColor" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">Become a Volunteer</h3>
                <p className="text-gray-500 mt-1">Share your kindness with those who need it most</p>
              </div>
              <ul className="space-y-3 mb-8">
                {volunteerBenefits.map((benefit, idx) => (
                  <motion.li
                    key={idx}
                    className="flex items-start gap-3 text-gray-700"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.07 }}
                  >
                    <Sparkles className="w-5 h-5 text-fuchsia-500 flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </motion.li>
                ))}
              </ul>
              <GlowButton
                className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-bold py-4 rounded-2xl text-lg"
                onClick={() => setShowModal(false)}
              >
                Sign Up as Volunteer
              </GlowButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default KindnessNetwork;
