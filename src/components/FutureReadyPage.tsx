import { Gem, Layers, Heart, Sparkles, ArrowRight, Shield, Star, Lock } from 'lucide-react';
import { ScrollReveal, AnimatedCard, FloatingBlobs, GlowButton } from './Animations';

interface FutureReadyPageProps {
  onNavigate: (page: string) => void;
}

const nftAlbums = [
  {
    title: 'Birthday Collection',
    description: 'Mint your birthday memories as unique NFTs. Each album captures the joy, laughter, and love of that special day.',
    price: '0.25 ETH',
    items: 12,
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
    glow: 'shadow-pink-500/30',
  },
  {
    title: 'Anniversary Edition',
    description: 'Celebrate your milestone years with limited-edition NFT albums. Timeless love, immortalized on-chain.',
    price: '0.5 ETH',
    items: 8,
    icon: Gem,
    color: 'from-fuchsia-500 to-purple-500',
    glow: 'shadow-fuchsia-500/30',
  },
  {
    title: 'Festival Series',
    description: 'Diwali, Eid, Christmas, and more — collect festival memory albums and relive the celebrations forever.',
    price: '0.15 ETH',
    items: 20,
    icon: Sparkles,
    color: 'from-amber-500 to-orange-500',
    glow: 'shadow-amber-500/30',
  },
];

const hologramFeatures = [
  {
    title: 'AR Birthday Wish',
    description: 'Send a holographic birthday greeting that appears right in the recipient\'s room. Record a 3D message they can walk around and experience from every angle.',
    icon: Star,
    color: 'from-cyan-400 to-blue-500',
    badge: 'Preview',
  },
  {
    title: 'Immersive Anniversary',
    description: 'Revisit your most cherished moments in AR. Project a life-size hologram of your favorite photo or video memory and feel like you\'re right back there.',
    icon: Layers,
    color: 'from-violet-400 to-indigo-500',
    badge: 'Coming Soon',
  },
];

export default function FutureReadyPage({ onNavigate }: FutureReadyPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden pt-20 pb-16">
      <FloatingBlobs />

      {/* Hero */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-6">
              <Shield className="w-4 h-4 text-fuchsia-400" />
              Future-Ready Features
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              The Future of <span className="bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent">Gifting</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              NFT Memory Albums and Hologram Messages — the next generation of heartfelt, digital celebrations.
            </p>
          </div>
        </ScrollReveal>

        {/* NFT Memory Albums Section */}
        <ScrollReveal delay={0.1}>
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <Gem className="w-6 h-6 text-pink-400" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white">NFT Memory Albums</h2>
            </div>
            <p className="text-gray-400 mb-8">
              Turn your most precious memories into collectible digital assets on the blockchain.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {nftAlbums.map((album, i) => (
            <ScrollReveal key={album.title} delay={0.15 + i * 0.1}>
              <AnimatedCard className="h-full">
                <div className={`relative h-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden group hover:${album.glow} hover:shadow-lg transition-all duration-500`}>
                  <div className={`h-2 bg-gradient-to-r ${album.color}`} />
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${album.color} flex items-center justify-center`}>
                        <album.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/10">
                        <Lock className="w-3.5 h-3.5 text-gray-400" />
                        <span className="text-sm font-semibold text-white">{album.price}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{album.title}</h3>
                    <p className="text-sm text-gray-400 mb-4">{album.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <span className="text-xs text-gray-500">{album.items} items</span>
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Lock className="w-3 h-3" />
                        Minting locked
                      </span>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-sm text-yellow-300 mb-16">
            <Shield className="w-4 h-4 flex-shrink-0" />
            <span>Blockchain integration coming soon. NFT minting is not yet available. Stay tuned for updates!</span>
          </div>
        </ScrollReveal>

        {/* Hologram Messages Section */}
        <ScrollReveal delay={0.1}>
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <Layers className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Hologram Messages</h2>
            </div>
            <p className="text-gray-400 mb-8">
              Send messages that break out of the screen and into the real world with AR and holographic technology.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          {hologramFeatures.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={0.15 + i * 0.1}>
              <AnimatedCard className="h-full">
                <div className="relative h-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden group">
                  <div className="absolute top-4 right-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      feature.badge === 'Preview'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                        : 'bg-white/10 text-gray-400 border border-white/10'
                    }`}>
                      {feature.badge}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5`}>
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-gray-500">
                      <Lock className="w-3 h-3" />
                      AR/VR experience requires compatible device
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-sm text-cyan-300 mb-16">
            <Layers className="w-4 h-4 flex-shrink-0" />
            <span>AR/VR SDK in development. Hologram messaging features will be available in a future release.</span>
          </div>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal delay={0.2}>
          <div className="text-center mt-8">
            <GlowButton
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 text-white font-semibold text-lg shadow-xl"
            >
              Back to Home
              <ArrowRight className="w-5 h-5" />
            </GlowButton>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
