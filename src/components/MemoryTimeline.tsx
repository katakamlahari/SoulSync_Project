import { motion } from 'framer-motion';
import { Heart, Gift, Star, Cake, Music, GraduationCap } from 'lucide-react';
import { ScrollReveal, FloatingBlobs } from './Animations';

interface MemoryTimelineProps {
  onNavigate: (page: string) => void;
}

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  color: string;
  location?: string;
}

const defaultTimelineEvents: TimelineEvent[] = [
  {
    date: 'January 2019',
    title: 'First Date',
    description: 'A cozy cafe, warm laughter, and the beginning of something beautiful. We talked for hours and knew this was the start of forever.',
    icon: Heart,
    image: 'https://images.pexels.com/photos/794421/pexels-photo-794421.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-pink-400 to-rose-500',
    location: 'Cafe Downtown',
  },
  {
    date: 'March 2019',
    title: 'Surprise Gift',
    description: 'That thoughtful handmade gift that brought tears of joy. It wasn\'t about the price, but the love poured into every detail.',
    icon: Gift,
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-fuchsia-400 to-purple-500',
  },
  {
    date: 'June 2019',
    title: 'Stargazing Night',
    description: 'Lying under a blanket of stars, sharing dreams and whispering wishes. The universe felt small when it was just the two of us.',
    icon: Star,
    image: 'https://images.pexels.com/photos/1400172/pexels-photo-1400172.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-amber-400 to-orange-500',
    location: 'Mountain Peak',
  },
  {
    date: 'December 2019',
    title: 'Birthday Celebration',
    description: 'A surprise party filled with love, laughter, and the most delicious cake. Surrounded by the people who matter most.',
    icon: Cake,
    image: 'https://images.pexels.com/photos/2253870/pexels-photo-2253870.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-pink-400 to-fuchsia-500',
  },
  {
    date: 'April 2020',
    title: 'Our Song',
    description: 'That melody that became ours. Every time it plays, we\'re transported back to that moment, dancing in the living room without a care.',
    icon: Music,
    image: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-violet-400 to-fuchsia-500',
  },
  {
    date: 'May 2021',
    title: 'Graduation Day',
    description: 'Walking across that stage together, proud of every late night and every sacrifice. This milestone was ours to celebrate.',
    icon: GraduationCap,
    image: 'https://images.pexels.com/photos/3735709/pexels-photo-3735709.jpeg?auto=compress&cs=tinysrgb&w=600',
    color: 'from-fuchsia-400 to-pink-500',
  },
];

const timelineEvents = defaultTimelineEvents;

export default function MemoryTimeline({ onNavigate: _onNavigate }: MemoryTimelineProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-fuchsia-50 pt-20 pb-16 relative overflow-hidden">
      <FloatingBlobs />

      {/* Header */}
      <ScrollReveal className="text-center mb-16 relative z-10">
        <motion.h1
          className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-pink-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Memory Timeline
        </motion.h1>
        <p className="mt-4 text-gray-500 text-lg max-w-xl mx-auto">
          A journey through our most cherished moments, woven together in time.
        </p>
      </ScrollReveal>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Center line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-200 via-fuchsia-300 to-pink-200 hidden md:block" />
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-200 via-fuchsia-300 to-pink-200 md:hidden" />

        {timelineEvents.map((event, index) => {
          const Icon = event.icon;
          const isLeft = index % 2 === 0;

          return (
            <ScrollReveal key={index} delay={index * 0.15} className="relative mb-12 md:mb-16">
              <div className={`flex items-start gap-6 md:gap-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Card */}
                <div className={`flex-1 ${isLeft ? 'md:pr-12' : 'md:pl-12'} pl-14 md:pl-0`}>
                  <motion.div
                    className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 overflow-hidden shadow-lg shadow-pink-100/30 hover:shadow-xl hover:shadow-fuchsia-100/40 transition-shadow duration-300"
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-700">
                        {event.date}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{event.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{event.description}</p>
                    </div>
                  </motion.div>
                </div>

                {/* Center icon (desktop) */}
                <div className="hidden md:flex items-center justify-center w-12 shrink-0 relative z-10">
                  <motion.div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${event.color} flex items-center justify-center shadow-lg`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20, delay: index * 0.15 + 0.2 }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </motion.div>
                </div>

                {/* Spacer for opposite side (desktop) */}
                <div className="flex-1 hidden md:block" />

                {/* Mobile icon */}
                <div className="absolute left-1.5 top-0 md:hidden">
                  <motion.div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${event.color} flex items-center justify-center shadow-lg`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20, delay: index * 0.15 + 0.2 }}
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </motion.div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}

        {/* End marker */}
        <ScrollReveal delay={timelineEvents.length * 0.15} className="flex justify-center relative z-10">
          <div className="hidden md:flex items-center justify-center">
            <motion.div
              className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-400 via-fuchsia-400 to-pink-400 flex items-center justify-center shadow-lg shadow-fuchsia-200"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Heart className="w-6 h-6 text-white" fill="currentColor" />
            </motion.div>
          </div>
          <div className="md:hidden absolute left-1.5">
            <motion.div
              className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 via-fuchsia-400 to-pink-400 flex items-center justify-center shadow-lg shadow-fuchsia-200"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Heart className="w-4 h-4 text-white" fill="currentColor" />
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
