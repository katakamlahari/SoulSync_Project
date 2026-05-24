import { motion } from "framer-motion";
import { Share2, Heart, MessageCircle, Bookmark, Download } from "lucide-react";

interface SocialShareProps {
  title: string;
  onClose: () => void;
}

const SocialShare = ({ title, onClose }: SocialShareProps) => {
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(window.location.href);

  const shareOptions = [
    {
      name: "WhatsApp",
      bg: "bg-emerald-500",
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    },
    {
      name: "Instagram",
      bg: "bg-gradient-to-br from-fuchsia-500 to-pink-500",
      href: "#",
    },
    {
      name: "Facebook",
      bg: "bg-blue-600",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: "Twitter / X",
      bg: "bg-gray-800",
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center gap-2">
          <Share2 className="h-5 w-5 text-gray-700" />
          <h2 className="text-lg font-semibold text-gray-800">
            Share "{title}"
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {shareOptions.map((option) => (
            <a
              key={option.name}
              href={option.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${option.bg} flex items-center justify-center rounded-xl py-3 text-sm font-medium text-white transition-transform hover:scale-105`}
            >
              {option.name}
            </a>
          ))}
        </div>

        <div className="flex items-center justify-around border-t border-gray-100 pt-4 mb-4">
          <button className="flex flex-col items-center gap-1 text-pink-500 hover:text-pink-600 transition-colors">
            <Heart className="h-5 w-5" />
            <span className="text-xs font-medium">Like</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-sky-500 hover:text-sky-600 transition-colors">
            <MessageCircle className="h-5 w-5" />
            <span className="text-xs font-medium">Comment</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-amber-500 hover:text-amber-600 transition-colors">
            <Bookmark className="h-5 w-5" />
            <span className="text-xs font-medium">Save</span>
          </button>
        </div>

        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-100 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200">
          <Download className="h-4 w-4" />
          Download / Export
        </button>
      </motion.div>
    </motion.div>
  );
};

export default SocialShare;
