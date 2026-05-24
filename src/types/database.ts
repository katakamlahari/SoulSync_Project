export type Role = 'user' | 'vendor' | 'companion' | 'admin';
export type Language = 'en' | 'te' | 'hi' | 'kn' | 'ta';
export type Theme = 'light' | 'dark' | 'pink' | 'purple' | 'blue' | 'golden';
export type CelebrationType = 'birthday' | 'anniversary' | 'proposal' | 'festival' | 'achievement' | 'romantic' | 'other';
export type CelebrationStatus = 'planning' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type RelationshipType = 'family' | 'friend' | 'partner' | 'colleague' | 'other';
export type VendorType = 'cake_shop' | 'decorator' | 'event_organizer' | 'freelancer' | 'photographer' | 'musician' | 'florist' | 'other';
export type SessionType = 'text' | 'voice' | 'video';
export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type MessageType = 'text' | 'image' | 'system';
export type NotificationType = 'info' | 'celebration' | 'booking' | 'reward' | 'system';
export type OrderType = 'gift' | 'celebration' | 'companion_call' | 'theater_surprise' | 'event_planning';
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'completed' | 'cancelled';

export interface Profile {
  id: string;
  full_name: string;
  avatar_url: string;
  phone: string;
  role: Role;
  language: Language;
  theme: Theme;
  referral_code: string;
  referred_by: string;
  reward_points: number;
  created_at: string;
  updated_at: string;
}

export interface Celebration {
  id: string;
  user_id: string;
  title: string;
  celebration_type: CelebrationType;
  budget: number;
  receiver_name: string;
  receiver_phone: string;
  receiver_address: string;
  receiver_preferences: string;
  relationship_type: RelationshipType;
  event_date: string;
  status: CelebrationStatus;
  ai_plan: Record<string, unknown>;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface Vendor {
  id: string;
  user_id: string;
  business_name: string;
  business_type: VendorType;
  description: string;
  services: string[];
  location: string;
  city: string;
  is_verified: boolean;
  rating: number;
  total_reviews: number;
  price_range: string;
  created_at: string;
  updated_at: string;
}

export interface Companion {
  id: string;
  user_id: string;
  display_name: string;
  specialties: string[];
  bio: string;
  is_verified: boolean;
  is_available: boolean;
  rating: number;
  total_reviews: number;
  hourly_rate: number;
  languages_spoken: string[];
  created_at: string;
  updated_at: string;
}

export interface CompanionBooking {
  id: string;
  user_id: string;
  companion_id: string;
  session_type: SessionType;
  scheduled_at: string;
  duration_minutes: number;
  status: BookingStatus;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface Memory {
  id: string;
  user_id: string;
  celebration_id: string | null;
  title: string;
  story: string;
  media_urls: string[];
  is_public: boolean;
  likes_count: number;
  comments_count: number;
  saves_count: number;
  is_trending: boolean;
  created_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  vendor_id: string | null;
  companion_id: string | null;
  rating: number;
  comment: string;
  created_at: string;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  message_type: MessageType;
  is_read: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: NotificationType;
  is_read: boolean;
  created_at: string;
}

export interface GiftPurchase {
  id: string;
  user_id: string;
  product_title: string;
  product_creator: string;
  price: number;
  quantity: number;
  recipient_name?: string;
  delivery_date?: string;
  status: OrderStatus;
  payment_reference: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface CelebrationBooking {
  id: string;
  user_id: string;
  title: string;
  celebration_type: CelebrationType;
  budget: number;
  receiver_name: string;
  event_date: string;
  status: OrderStatus;
  payment_reference: string;
  ai_plan: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface CompanionCallBooking {
  id: string;
  user_id: string;
  companion_id: string;
  companion_name: string;
  session_type: SessionType;
  scheduled_at: string;
  duration_minutes: number;
  amount: number;
  status: OrderStatus;
  payment_reference: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface TheaterSurpriseBooking {
  id: string;
  user_id: string;
  venue_name: string;
  show_name: string;
  show_date: string;
  num_tickets: number;
  total_amount: number;
  recipient_details: string;
  status: OrderStatus;
  payment_reference: string;
  qr_code?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderTracking {
  id: string;
  user_id: string;
  order_id: string;
  order_type: OrderType;
  status: OrderStatus;
  title: string;
  amount: number;
  timeline: Array<{ status: OrderStatus; timestamp: string; message: string }>;
  created_at: string;
  updated_at: string;
}
// Supabase Database type wrapper
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Partial<Profile>;
        Update: Partial<Profile>;
      };
      celebrations: {
        Row: Celebration;
        Insert: Partial<Celebration>;
        Update: Partial<Celebration>;
      };
      vendors: {
        Row: Vendor;
        Insert: Partial<Vendor>;
        Update: Partial<Vendor>;
      };
      companions: {
        Row: Companion;
        Insert: Partial<Companion>;
        Update: Partial<Companion>;
      };
      companion_bookings: {
        Row: CompanionBooking;
        Insert: Partial<CompanionBooking>;
        Update: Partial<CompanionBooking>;
      };
      memories: {
        Row: Memory;
        Insert: Partial<Memory>;
        Update: Partial<Memory>;
      };
      reviews: {
        Row: Review;
        Insert: Partial<Review>;
        Update: Partial<Review>;
      };
      messages: {
        Row: Message;
        Insert: Partial<Message>;
        Update: Partial<Message>;
      };
      notifications: {
        Row: Notification;
        Insert: Partial<Notification>;
        Update: Partial<Notification>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};