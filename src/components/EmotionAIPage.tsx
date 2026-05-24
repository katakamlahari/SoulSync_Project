import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Gift, ArrowRight, Zap, Music, Palette, Star } from 'lucide-react';
import { ScrollReveal, AnimatedCard, FloatingBlobs, ConfettiBurst } from './Animations';

type Mood = 'Longing' | 'Loneliness' | 'Urgency' | 'Joy' | 'Sadness' | null;

interface Suggestion {
  title: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
}

const presetPrompts = [
  'I miss someone',
  'I feel lonely',
  'I forgot an anniversary!',
  'I want to celebrate!',
  'I feel sad',
];

function detectMood(text: string): Mood {
  const lower = text.toLowerCase();
  if (lower.includes('miss')) return 'Longing';
  if (lower.includes('lonely')) return 'Loneliness';
  if (lower.includes('forgot') || lower.includes('anniversary')) return 'Urgency';
  if (lower.includes('happy') || lower.includes('celebrate') || lower.includes('excited')) return 'Joy';
  if (lower.includes('sad') || lower.includes('down') || lower.includes('unhappy')) return 'Sadness';
  return null;
}

const moodMap: Record<string, Suggestion[]> = {
  Longing: [
    { title: 'Send a Memory Jar', desc: 'Collect shared moments in a beautiful digital jar they can open anytime.', icon: <Gift className="w-6 h-6" />, color: 'from-pink-400 to-rose-500' },
    { title: 'Write a Voice Letter', desc: 'Record a heartfelt message so they can hear your voice when they miss you.', icon: <Music className="w-6 h-6" />, color: 'from-fuchsia-400 to-pink-500' },
    { title: 'Create a Playlist', desc: 'Curate songs that remind you of them and share the feeling through music.', icon: <Palette className="w-6 h-6" />, color: 'from-rose-400 to-fuchsia-500' },
  ],
  Loneliness: [
    { title: 'Plan a Virtual Date', desc: 'Bridge the distance with a shared activity — cook together, watch a movie, or just talk.', icon: <Heart className="w-6 h-6" />, color: 'from-pink-400 to-fuchsia-500' },
    { title: 'Send a Surprise Box', desc: 'A tangible reminder that someone cares — curated gifts delivered to their door.', icon: <Gift className="w-6 h-6" />, color: 'from-fuchsia-400 to-rose-500' },
    { title: 'Start a Shared Journal', desc: 'Write entries back and forth so you always feel connected, even apart.', icon: <Palette className="w-6 h-6" />, color: 'from-rose-400 to-pink-500' },
  ],
  Urgency: [
    { title: 'Last-Minute Gift Rescue', desc: 'Quick, thoughtful gift ideas that ship fast — because you still care, even if you\'re late.', icon: <Zap className="w-6 h-6" />, color: 'from-amber-400 to-orange-500' },
    { title: 'Write a Heartfelt Apology', desc: 'Sometimes the best gift is honesty. Let us help you find the right words.', icon: <Heart className="w-6 h-6" />, color: 'from-pink-400 to-rose-500' },
    { title: 'Send a Celebration Now', desc: 'It\'s never too late to celebrate. Create an instant digital celebration.', icon: <Sparkles className="w-6 h-6" />, color: 'from-fuchsia-400 to-pink-500' },
  ],
  Joy: [
    { title: 'Throw a Celebration', desc: 'Turn your happiness into a shared moment — create a beautiful celebration page.', icon: <Sparkles className="w-6 h-6" />, color: 'from-pink-400 to-fuchsia-500' },
    { title: 'Send a Joy Bundle', desc: 'A curated gift box full of happiness — treats, notes, and surprises.', icon: <Gift className="w-6 h-6" />, color: 'from-fuchsia-400 to-rose-500' },
    { title: 'Share the Moment', desc: 'Create a memory they can revisit — photos, messages, and love, all in one place.', icon: <Star className="w-6 h-6" />, color: 'from-rose-400 to-pink-500' },
  ],
  Sadness: [
    { title: 'Comfort Care Package', desc: 'A warm, gentle gift box to remind them they\'re not alone — tea, treats, and love.', icon: <Gift className="w-6 h-6" />, color: 'from-pink-400 to-rose-500' },
    { title: 'Write a Love Note', desc: 'Sometimes a few honest words can change someone\'s whole day. We\'ll help you write them.', icon: <Heart className="w-6 h-6" />, color: 'from-fuchsia-400 to-pink-500' },
    { title: 'Plan a Cheer-Up Date', desc: 'A shared moment to look forward to — the best antidote to sadness is connection.', icon: <Music className="w-6 h-6" />, color: 'from-rose-400 to-fuchsia-500' },
  ],
};

export default function EmotionAIPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [feeling, setFeeling] = useState('');
  const [detectedMood, setDetectedMood] = useState<Mood>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleAnalyze = () => {
    const mood = detectMood(feeling);
    setDetectedMood(mood);
    if (mood) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  };

  const handlePreset = (prompt: string) => {
    setFeeling(prompt);
    const mood = detectMood(prompt);
    setDetectedMood(mood);
    if (mood) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  };

  const suggestions = detectedMood ? moodMap[detectedMood] : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-fuchsia-50 relative overflow-hidden">
      <FloatingBlobs />
      <ConfettiBurst trigger={showConfetti} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-16">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-fuchsia-500 mb-6 shadow-lg shadow-pink-200"
            >
              <Heart className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 to-fuchsia-600 bg-clip-text text-transparent mb-4">
              Emotion AI Engine
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tell us how you feel and we'll help you find the perfect way to connect with someone you love.
            </p>
          </div>
        </ScrollReveal>

        {/* Input Section */}
        <ScrollReveal>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl shadow-pink-100 p-8 mb-8 border border-pink-100">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              How are you feeling right now?
            </label>
            <textarea
              value={feeling}
              onChange={(e) => setFeeling(e.target.value)}
              placeholder="Type how you feel... e.g. I miss someone, I feel lonely, I want to celebrate..."
              className="w-full h-32 p-4 rounded-xl border border-pink-200 focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-100 outline-none resize-none text-gray-700 placeholder-gray-400 transition-all"
            />

            {/* Preset Prompts */}
            <div className="flex flex-wrap gap-2 mt-4">
              {presetPrompts.map((prompt) => (
                <motion.button
                  key={prompt}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handlePreset(prompt)}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-50 to-fuchsia-50 text-pink-700 text-sm font-medium border border-pink-200 hover:border-fuchsia-300 hover:from-pink-100 hover:to-fuchsia-100 transition-all"
                >
                  {prompt}
                </motion.button>
              ))}
            </div>

            {/* Analyze Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAnalyze}
              disabled={!feeling.trim()}
              className="mt-6 w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-semibold text-lg shadow-lg shadow-pink-200 hover:shadow-xl hover:shadow-pink-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Analyze My Feelings
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </ScrollReveal>

        {/* Results Section */}
        <AnimatePresence>
          {detectedMood && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Detected Mood */}
              <ScrollReveal>
                <div className="text-center mb-8">
                  <p className="text-sm text-gray-500 mb-2">We detected your mood as</p>
                  <motion.h2
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                    className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-fuchsia-600 bg-clip-text text-transparent"
                  >
                    {detectedMood}
                  </motion.h2>
                </div>
              </ScrollReveal>

              {/* Suggestion Cards */}
              <ScrollReveal>
                <h3 className="text-xl font-semibold text-gray-700 mb-6 text-center">
                  Here are some ways to feel better
                </h3>
              </ScrollReveal>

              <div className="grid gap-6 md:grid-cols-3">
                {suggestions.map((suggestion, index) => (
                  <ScrollReveal key={suggestion.title} delay={index * 0.15}>
                    <AnimatedCard
                      onClick={() => onNavigate('new-celebration')}
                      className="cursor-pointer"
                    >
                      <div className="p-6 text-center">
                        <div
                          className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${suggestion.color} mb-4 shadow-lg`}
                        >
                          <span className="text-white">{suggestion.icon}</span>
                        </div>
                        <h4 className="text-lg font-bold text-gray-800 mb-2">{suggestion.title}</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">{suggestion.desc}</p>
                        <div className="mt-4 flex items-center justify-center gap-1 text-pink-500 text-sm font-medium">
                          <span>Try it</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </AnimatedCard>
                  </ScrollReveal>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
