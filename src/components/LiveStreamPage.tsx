import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Download, Heart, MessageCircle, Radio, Send, Share2, Sparkles, Upload, Users } from 'lucide-react';
import { FloatingBlobs, GlowButton, ScrollReveal } from './Animations';

interface LiveStreamPageProps {
  onNavigate: (page: string) => void;
}

interface ChatMessage {
  id: number;
  user: string;
  text: string;
  timestamp: string;
}

interface FloatingReaction {
  id: number;
  emoji: string;
  x: number;
}

interface UploadedMedia {
  id: number;
  name: string;
  type: string;
  url: string;
}

const sharePlatformLabels = [
  { key: 'Instagram', label: 'Instagram' },
  { key: 'YouTube', label: 'YouTube' },
  { key: 'Facebook', label: 'Facebook' },
  { key: 'Twitter', label: 'X / Twitter' },
  { key: 'WhatsApp', label: 'WhatsApp' },
];

export default function LiveStreamPage({ onNavigate: _onNavigate }: LiveStreamPageProps) {
  const [isLive, setIsLive] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [viewerCount] = useState(247);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: 1, user: 'Priya', text: 'So excited for this! 🎉', timestamp: '2:01 PM' },
    { id: 2, user: 'Amit', text: 'Happy Birthday! 🎂', timestamp: '2:02 PM' },
    { id: 3, user: 'Sneha', text: 'Can\'t wait for the celebration!', timestamp: '2:03 PM' },
    { id: 4, user: 'Rahul', text: 'This is going to be amazing! ✨', timestamp: '2:04 PM' },
    { id: 5, user: 'Meera', text: 'Sending love from Mumbai 💕', timestamp: '2:05 PM' },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [floatingReactions, setFloatingReactions] = useState<FloatingReaction[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [memories, setMemories] = useState('Your celebration memory will be shared with the private room.');
  const [uploadedMedia, setUploadedMedia] = useState<UploadedMedia[]>([]);
  const [statusMessage, setStatusMessage] = useState('Your private livestream room is ready to go live.');

  const caption = useMemo(() => {
    const base = memories.trim() || 'Private celebration memory';
    return `${base} • Join SoulSync for a warm livestream celebration. • Save, share, and relive the moment.`;
  }, [memories]);

  const currentThumbnail = uploadedMedia.find((media) => media.type.startsWith('image/'))?.url;

  const startCountdown = () => {
    setCountdown(10);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          setIsLive(true);
          setCountdown(null);
          setStatusMessage('Your private celebration is now live with a cozy room and live reactions.');
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const addReaction = (emoji: string) => {
    const id = Date.now() + Math.random();
    const x = 10 + Math.random() * 80;
    setFloatingReactions((prev) => [...prev, { id, emoji, x }]);
    setTimeout(() => {
      setFloatingReactions((prev) => prev.filter((r) => r.id !== id));
    }, 3000);
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        user: 'You',
        text: newMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setNewMessage('');
  };

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  const toggleMusic = () => {
    setMusicPlaying((prev) => !prev);
    setStatusMessage(musicPlaying ? 'Music is paused for the next moment.' : 'Music mix is now playing for the celebration.');
  };

  const endStream = () => {
    setIsLive(false);
    setCountdown(null);
    setStatusMessage('The livestream has ended. You can re-open the room anytime.');
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files?.length) return;

    const nextUploads = Array.from(files).map((file, index) => ({
      id: Date.now() + index,
      name: file.name,
      type: file.type,
      url: URL.createObjectURL(file),
    }));

    setUploadedMedia((prev) => [...nextUploads, ...prev]);
    setStatusMessage(`Uploaded ${nextUploads.length} media item${nextUploads.length > 1 ? 's' : ''} for the private room.`);
  };

  const handleShare = (platform: string) => {
    const shareUrl = encodeURIComponent('https://soulsync.app/private-celebration');
    const shareText = encodeURIComponent(caption);

    const urls: Record<string, string> = {
      Instagram: `https://www.instagram.com/`,
      YouTube: `https://www.youtube.com/results?search_query=${shareText}`,
      Facebook: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${shareText}`,
      Twitter: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`,
      WhatsApp: `https://wa.me/?text=${shareText}%20${shareUrl}`,
    };

    if (navigator.share && platform !== 'YouTube' && platform !== 'Instagram') {
      navigator.share({ title: 'SoulSync Celebration', text: caption, url: 'https://soulsync.app/private-celebration' }).catch(() => window.open(urls[platform], '_blank'));
      return;
    }

    window.open(urls[platform], '_blank');
  };

  const saveRecording = () => {
    if (!uploadedMedia.length) {
      const summary = new Blob([`Private Celebration Summary\n\n${caption}`], { type: 'text/plain' });
      const url = URL.createObjectURL(summary);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'soulsync-celebration-summary.txt';
      link.click();
      URL.revokeObjectURL(url);
      setStatusMessage('Saved a summary file for your celebration export.');
      return;
    }

    const firstMedia = uploadedMedia[0];
    const link = document.createElement('a');
    link.href = firstMedia.url;
    link.download = firstMedia.name || 'soulsync-recording';
    link.click();
    setStatusMessage(`Saved ${firstMedia.name} to your local downloads.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-fuchsia-50 relative overflow-hidden">
      <FloatingBlobs />

      <AnimatePresence>
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
            {Array.from({ length: 40 }).map((_, i) => {
              const colors = ['bg-pink-400', 'bg-fuchsia-400', 'bg-amber-400', 'bg-sky-400', 'bg-emerald-400', 'bg-rose-400'];
              return (
                <motion.div
                  key={i}
                  className={`absolute w-2 h-2 rounded-full ${colors[i % colors.length]}`}
                  initial={{ x: '50%', y: '50%', scale: 0 }}
                  animate={{
                    x: `${Math.random() * 100}%`,
                    y: `${Math.random() * 100}%`,
                    scale: [0, 1.5, 0],
                    rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2 + Math.random() * 0.8, delay: Math.random() * 0.2 }}
                />
              );
            })}
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {floatingReactions.map((reaction) => (
          <motion.div
            key={reaction.id}
            className="absolute text-3xl pointer-events-none z-40"
            style={{ left: `${reaction.x}%`, bottom: '20%' }}
            initial={{ y: 0, opacity: 1, scale: 0.5 }}
            animate={{ y: -300, opacity: 0, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.5, ease: 'easeOut' }}
          >
            {reaction.emoji}
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        <ScrollReveal>
          <div className="text-center mb-8">
            <motion.div className="inline-flex items-center gap-2 mb-4" animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              <Sparkles className="w-6 h-6 text-fuchsia-500" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
                Live Private Celebration
              </h1>
              <Sparkles className="w-6 h-6 text-pink-500" />
            </motion.div>
            <p className="text-gray-500 text-lg">Share your special moment with loved ones in real time</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <ScrollReveal delay={0.1}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
                    <Radio className="w-4 h-4" />
                    {isLive ? 'LIVE' : countdown !== null ? 'STARTING' : 'OFFLINE'}
                    {isLive && <motion.span className="w-2 h-2 bg-white rounded-full" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }} />}
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-medium">{viewerCount.toLocaleString()} watching</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{isLive ? 'Streaming now' : countdown !== null ? 'Starting soon...' : 'Not started'}</span>
                </div>
              </div>

              <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl overflow-hidden aspect-video flex items-center justify-center border border-gray-700/50">
                {countdown !== null ? (
                  <div className="text-center">
                    <motion.div className="text-8xl font-bold text-white" key={countdown} initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }}>
                      {countdown}
                    </motion.div>
                    <p className="text-pink-300 mt-4 text-lg">Going live in...</p>
                  </div>
                ) : isLive ? (
                  <div className="text-center">
                    <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                      <Radio className="w-16 h-16 text-pink-400 mx-auto" />
                    </motion.div>
                    <p className="text-white mt-4 text-xl font-semibold">Celebration is Live!</p>
                    <p className="text-gray-400 mt-1">Your private stream is active</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Radio className="w-16 h-16 text-gray-600 mx-auto" />
                    <p className="text-gray-400 mt-4 text-xl">Stream Preview</p>
                    <p className="text-gray-500 mt-1">Start the countdown to go live</p>
                  </div>
                )}

                {isLive && (
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600/90 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                    <motion.span className="w-2 h-2 bg-white rounded-full" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }} />
                    <span className="text-white text-xs font-bold tracking-wide">LIVE</span>
                  </div>
                )}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="grid gap-4 lg:grid-cols-[1fr,0.9fr]">
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-pink-100">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-800">Share memory</h3>
                    <span className="text-xs text-gray-500">Auto-caption ready</span>
                  </div>
                  <textarea value={memories} onChange={(event) => setMemories(event.target.value)} rows={4} className="mt-3 w-full rounded-xl border border-pink-100 bg-white/80 px-3 py-2 text-sm text-gray-700" />
                  <div className="mt-3 rounded-xl bg-pink-50 px-3 py-2 text-sm text-gray-700">{caption}</div>
                </div>

                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-pink-100">
                  <h3 className="font-semibold text-gray-800">Upload media</h3>
                  <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-pink-200 bg-pink-50/70 px-4 py-3 text-sm text-pink-700">
                    <Upload className="w-4 h-4" />
                    Upload photo / video
                    <input type="file" accept="image/*,video/*" multiple onChange={handleUpload} className="hidden" />
                  </label>
                  <div className="mt-3 space-y-2">
                    {uploadedMedia.length === 0 && <p className="text-sm text-gray-500">No media added yet. Upload a photo or short video to build your preview.</p>}
                    {uploadedMedia.map((media) => (
                      <div key={media.id} className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2 text-sm text-gray-700">
                        <span className="truncate">{media.name}</span>
                        <span className="text-xs text-gray-500">{media.type.startsWith('image/') ? 'Image' : 'Video'}</span>
                      </div>
                    ))}
                  </div>
                  {currentThumbnail && (
                    <div className="mt-3 rounded-xl overflow-hidden border border-pink-100">
                      <img src={currentThumbnail} alt="Thumbnail preview" className="h-28 w-full object-cover" />
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 border border-pink-100">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-fuchsia-500" />
                  Host Controls
                </h3>
                <div className="flex flex-wrap gap-3">
                  {!isLive && countdown === null && (
                    <GlowButton onClick={startCountdown} className="bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg">Start Countdown</GlowButton>
                  )}
                  <GlowButton onClick={toggleMusic} className={`${musicPlaying ? 'bg-gradient-to-r from-fuchsia-500 to-purple-500' : 'bg-gradient-to-r from-gray-600 to-gray-700'} text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg`}>
                    {musicPlaying ? 'Music On' : 'Play Music'}
                  </GlowButton>
                  <GlowButton onClick={triggerConfetti} className="bg-gradient-to-r from-amber-400 to-orange-400 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg">Confetti Burst</GlowButton>
                  {isLive && <GlowButton onClick={endStream} className="bg-gradient-to-r from-red-500 to-rose-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg">End Stream</GlowButton>}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={saveRecording} className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white"><Download className="w-4 h-4" /> Save recording</button>
                  <button onClick={() => setStatusMessage('Reel export is ready for your private room preview.')} className="inline-flex items-center gap-2 rounded-xl bg-pink-50 px-4 py-2 text-sm font-semibold text-pink-700"><Share2 className="w-4 h-4" /> Reel export</button>
                </div>
                <p className="mt-3 text-sm text-gray-600">{statusMessage}</p>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-1">
            <ScrollReveal delay={0.2}>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-pink-100 flex flex-col h-[calc(100vh-12rem)] max-h-[700px]">
                <div className="px-4 py-3 border-b border-pink-100 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-pink-500" />
                  <h3 className="font-semibold text-gray-800">Live Chat</h3>
                  <span className="ml-auto bg-pink-100 text-pink-600 text-xs font-medium px-2 py-0.5 rounded-full">{chatMessages.length} messages</span>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {chatMessages.map((msg) => (
                    <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                      <div className="flex items-start gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-fuchsia-400 flex items-center justify-center text-white text-xs font-bold shrink-0">{msg.user[0]}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span className={`text-sm font-semibold ${msg.user === 'You' ? 'text-fuchsia-600' : 'text-gray-800'}`}>{msg.user}</span>
                            <span className="text-xs text-gray-400">{msg.timestamp}</span>
                          </div>
                          <p className="text-sm text-gray-600 break-words">{msg.text}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="p-3 border-t border-pink-100">
                  <div className="flex items-center gap-2">
                    <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendMessage()} placeholder="Say something..." className="flex-1 bg-pink-50/50 border border-pink-100 rounded-xl px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all" />
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={sendMessage} className="bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white p-2.5 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                      <Send className="w-4 h-4" />
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => addReaction('❤️')} className="text-pink-500 hover:text-pink-600 p-2.5 rounded-xl hover:bg-pink-50 transition-colors">
                      <Heart className="w-4 h-4" fill="currentColor" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-pink-100">
                <h3 className="font-semibold text-gray-800">Share to</h3>
                <div className="mt-3 grid gap-2">
                  {sharePlatformLabels.map((platform) => (
                    <button key={platform.key} onClick={() => handleShare(platform.key)} className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2 text-sm text-gray-700">
                      {platform.label}
                      <Share2 className="w-4 h-4 text-pink-500" />
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
