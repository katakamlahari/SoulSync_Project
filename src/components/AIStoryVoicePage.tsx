import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Play, Pause, Download, Share2, Mic, Volume2 } from 'lucide-react';
import { ScrollReveal, FloatingBlobs, GlowButton } from './Animations';

interface AIStoryVoicePageProps {
  onNavigate: (page: string) => void;
}

const sampleStories: Record<string, Record<string, string>> = {
  birthday: {
    title: 'A Birthday to Remember',
    story:
      'On this special day, the world paused to celebrate you. Every candle on the cake carried a wish, every smile held a memory, and every heartbeat whispered gratitude for the gift of your existence. May this new year of your life be painted with moments that take your breath away, surrounded by the love of those who cherish you most.',
  },
  anniversary: {
    title: 'Love Through the Seasons',
    story:
      'Through the changing seasons, your love has remained a constant — a warm fire on winter nights, a gentle breeze in summer. Every shared glance, every held hand, every quiet moment together has woven a tapestry of devotion that time can never unravel. Here is to the love that grows deeper with every passing day.',
  },
  achievement: {
    title: 'Reaching for the Stars',
    story:
      'When the world said it was impossible, you dared to believe. Through sleepless nights and relentless effort, you carved a path where none existed. This achievement is not just a milestone — it is a testament to the unbreakable spirit within you. The stars have always been within your reach; today, you finally hold one in your hands.',
  },
  festival: {
    title: 'Light of the Festival',
    story:
      'As the festival lights illuminate the night sky, they mirror the joy that radiates from your heart. This season of celebration brings with it the warmth of togetherness, the sweetness of shared laughter, and the promise of new beginnings. May the light of this festival guide you to a year filled with abundance, peace, and boundless happiness.',
  },
};

const templates = [
  { id: 'birthday', label: 'Birthday', icon: '🎂', color: 'from-pink-400 to-rose-400' },
  { id: 'anniversary', label: 'Anniversary', icon: '💕', color: 'from-fuchsia-400 to-pink-400' },
  { id: 'achievement', label: 'Achievement', icon: '🏆', color: 'from-amber-400 to-orange-400' },
  { id: 'festival', label: 'Festival', icon: '🎉', color: 'from-purple-400 to-fuchsia-400' },
];

const voiceOptions = [
  { id: 'female-soft', label: 'Female Soft', description: 'Gentle and soothing' },
  { id: 'male-deep', label: 'Male Deep', description: 'Warm and resonant' },
  { id: 'female-energetic', label: 'Female Energetic', description: 'Bright and lively' },
  { id: 'male-calm', label: 'Male Calm', description: 'Smooth and reassuring' },
];

const toneOptions = ['Emotional', 'Joyful', 'Romantic', 'Inspirational', 'Nostalgic'];

export default function AIStoryVoicePage({ onNavigate: _onNavigate }: AIStoryVoicePageProps) {
  const [activeTab, setActiveTab] = useState<'story' | 'voice'>('story');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [generatedStory, setGeneratedStory] = useState<{ title: string; story: string } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const [wishText, setWishText] = useState('');
  const [selectedVoice, setSelectedVoice] = useState<string>('female-soft');
  const [selectedTone, setSelectedTone] = useState<string>('Emotional');
  const [isVoiceGenerating, setIsVoiceGenerating] = useState(false);
  const [voiceGenerated, setVoiceGenerated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playProgress, setPlayProgress] = useState(0);

  const handleGenerateStory = () => {
    if (!selectedTemplate) return;
    setIsGenerating(true);
    setGeneratedStory(null);
    setTimeout(() => {
      setGeneratedStory(sampleStories[selectedTemplate] as { title: string; story: string });
      setIsGenerating(false);
    }, 1500);
  };

  const handleGenerateVoice = () => {
    if (!wishText.trim()) return;
    setIsVoiceGenerating(true);
    setVoiceGenerated(false);
    setPlayProgress(0);
    setTimeout(() => {
      setIsVoiceGenerating(false);
      setVoiceGenerated(true);
    }, 2000);
  };

  const handlePlayPause = () => {
    if (!voiceGenerated) return;
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      const interval = setInterval(() => {
        setPlayProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 100);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-pink-50 via-white to-fuchsia-50 overflow-hidden">
      <FloatingBlobs />

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12 sm:py-16">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-10">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-600 text-sm font-medium mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles className="w-4 h-4" />
              AI-Powered Creations
            </motion.div>
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-pink-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent mb-3">
              Story & Voice Generator
            </h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Craft heartfelt stories and generate personalized voice wishes with the magic of AI
            </p>
          </div>
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal delay={0.1}>
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-white/80 backdrop-blur-sm rounded-2xl p-1.5 shadow-lg shadow-pink-100/50 border border-pink-100">
              <button
                onClick={() => setActiveTab('story')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'story'
                    ? 'bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white shadow-md shadow-pink-300/40'
                    : 'text-gray-500 hover:text-pink-600'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                AI Story Generator
              </button>
              <button
                onClick={() => setActiveTab('voice')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'voice'
                    ? 'bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white shadow-md shadow-pink-300/40'
                    : 'text-gray-500 hover:text-fuchsia-600'
                }`}
              >
                <Mic className="w-4 h-4" />
                Voice Wish Generator
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Story Tab */}
        {activeTab === 'story' && (
          <div className="space-y-8">
            {/* Template Selection */}
            <ScrollReveal delay={0.15}>
              <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">Choose a Template</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {templates.map((template) => (
                  <motion.button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    whileHover={{ y: -4, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative p-5 rounded-2xl border-2 transition-all duration-300 text-center ${
                      selectedTemplate === template.id
                        ? 'border-pink-400 bg-white shadow-lg shadow-pink-200/50'
                        : 'border-transparent bg-white/60 hover:bg-white/90 shadow-sm'
                    }`}
                  >
                    <div className="text-3xl mb-2">{template.icon}</div>
                    <div className="text-sm font-semibold text-gray-700">{template.label}</div>
                    {selectedTemplate === template.id && (
                      <motion.div
                        layoutId="story-template-ring"
                        className="absolute inset-0 rounded-2xl border-2 border-pink-400"
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </ScrollReveal>

            {/* Generate Button */}
            <ScrollReveal delay={0.2}>
              <div className="flex justify-center">
                <GlowButton
                  onClick={handleGenerateStory}
                  disabled={!selectedTemplate || isGenerating}
                  className=""
                >
                  <div
                    className={`px-8 py-3 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                      selectedTemplate && !isGenerating
                        ? 'bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {isGenerating ? (
                      <span className="flex items-center gap-2">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Sparkles className="w-4 h-4" />
                        </motion.span>
                        Generating...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        Generate Story
                      </span>
                    )}
                  </div>
                </GlowButton>
              </div>
            </ScrollReveal>

            {/* Generated Story */}
            {generatedStory && (
              <ScrollReveal delay={0.1}>
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl shadow-pink-100/40 border border-pink-100"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-400 to-fuchsia-400 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{generatedStory.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
                    {generatedStory.story}
                  </p>
                  <div className="flex gap-3 mt-6">
                    <GlowButton onClick={() => {}} className="">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white text-sm font-medium">
                        <Share2 className="w-4 h-4" />
                        Share
                      </div>
                    </GlowButton>
                    <GlowButton onClick={() => {}} className="">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-pink-200 text-pink-600 text-sm font-medium">
                        <Download className="w-4 h-4" />
                        Download
                      </div>
                    </GlowButton>
                  </div>
                </motion.div>
              </ScrollReveal>
            )}
          </div>
        )}

        {/* Voice Tab */}
        {activeTab === 'voice' && (
          <div className="space-y-8">
            {/* Wish Text Input */}
            <ScrollReveal delay={0.15}>
              <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">Write Your Wish</h2>
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg shadow-pink-100/30 border border-pink-100">
                <textarea
                  value={wishText}
                  onChange={(e) => setWishText(e.target.value)}
                  placeholder="Write a heartfelt wish... e.g., Happy Birthday! May this year bring you all the joy and love you deserve."
                  className="w-full h-32 resize-none bg-transparent text-gray-700 placeholder:text-gray-400 focus:outline-none text-lg leading-relaxed"
                />
                <div className="flex justify-end mt-2">
                  <span className="text-xs text-gray-400">{wishText.length} / 500</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Voice Selection */}
            <ScrollReveal delay={0.2}>
              <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">Choose a Voice</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {voiceOptions.map((voice) => (
                  <motion.button
                    key={voice.id}
                    onClick={() => setSelectedVoice(voice.id)}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    className={`p-4 rounded-2xl border-2 transition-all duration-300 text-center ${
                      selectedVoice === voice.id
                        ? 'border-fuchsia-400 bg-white shadow-lg shadow-fuchsia-100/50'
                        : 'border-transparent bg-white/60 hover:bg-white/90 shadow-sm'
                    }`}
                  >
                    <Volume2
                      className={`w-6 h-6 mx-auto mb-2 ${
                        selectedVoice === voice.id ? 'text-fuchsia-500' : 'text-gray-400'
                      }`}
                    />
                    <div className="text-sm font-semibold text-gray-700">{voice.label}</div>
                    <div className="text-xs text-gray-400 mt-1">{voice.description}</div>
                  </motion.button>
                ))}
              </div>
            </ScrollReveal>

            {/* Tone Selection */}
            <ScrollReveal delay={0.25}>
              <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">Select Tone</h2>
              <div className="flex flex-wrap justify-center gap-3">
                {toneOptions.map((tone) => (
                  <motion.button
                    key={tone}
                    onClick={() => setSelectedTone(tone)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedTone === tone
                        ? 'bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white shadow-md shadow-pink-300/40'
                        : 'bg-white/80 text-gray-500 border border-pink-100 hover:border-pink-300 hover:text-pink-600'
                    }`}
                  >
                    {tone}
                  </motion.button>
                ))}
              </div>
            </ScrollReveal>

            {/* Generate Button */}
            <ScrollReveal delay={0.3}>
              <div className="flex justify-center">
                <GlowButton
                  onClick={handleGenerateVoice}
                  disabled={!wishText.trim() || isVoiceGenerating}
                  className=""
                >
                  <div
                    className={`px-8 py-3 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                      wishText.trim() && !isVoiceGenerating
                        ? 'bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {isVoiceGenerating ? (
                      <span className="flex items-center gap-2">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Mic className="w-4 h-4" />
                        </motion.span>
                        Generating Voice...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Mic className="w-4 h-4" />
                        Generate Voice Wish
                      </span>
                    )}
                  </div>
                </GlowButton>
              </div>
            </ScrollReveal>

            {/* Generated Voice Player */}
            {voiceGenerated && (
              <ScrollReveal delay={0.1}>
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl shadow-fuchsia-100/40 border border-fuchsia-100"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-400 to-pink-400 flex items-center justify-center">
                      <Volume2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">Your Voice Wish</h3>
                      <p className="text-xs text-gray-400">
                        {voiceOptions.find((v) => v.id === selectedVoice)?.label} &middot; {selectedTone}
                      </p>
                    </div>
                  </div>

                  {/* Audio Player UI */}
                  <div className="flex items-center gap-4 mb-5">
                    <motion.button
                      onClick={handlePlayPause}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-pink-300/40"
                    >
                      {isPlaying ? (
                        <Pause className="w-5 h-5 text-white" />
                      ) : (
                        <Play className="w-5 h-5 text-white ml-0.5" />
                      )}
                    </motion.button>
                    <div className="flex-1">
                      <div className="h-2 bg-pink-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-pink-500 to-fuchsia-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${playProgress}%` }}
                          transition={{ duration: 0.1, ease: 'linear' }}
                        />
                      </div>
                      <div className="flex justify-between mt-1 text-xs text-gray-400">
                        <span>{Math.floor((playProgress / 100) * 30)}s</span>
                        <span>30s</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <GlowButton onClick={() => {}} className="">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white text-sm font-medium">
                        <Share2 className="w-4 h-4" />
                        Share
                      </div>
                    </GlowButton>
                    <GlowButton onClick={() => {}} className="">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-fuchsia-200 text-fuchsia-600 text-sm font-medium">
                        <Download className="w-4 h-4" />
                        Download
                      </div>
                    </GlowButton>
                  </div>
                </motion.div>
              </ScrollReveal>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
