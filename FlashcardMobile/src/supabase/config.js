/**
 * Supabase Configuration
 * Contains all Supabase-related configuration and constants
 */

// Supabase credentials
export const SUPABASE_CONFIG = {
  url: "https://vetmdmcfwgtiewtoveet.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZldG1kbWNmd2d0aWV3dG92ZWV0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNjgzMjcsImV4cCI6MjA3Nzg0NDMyN30.qStIRW8PnQz40cpoe8qrJnxSvX-4sfAqEMKq0VDm4Ko",
};

// Database table names
export const TABLES = {
  LISTS: "lists",
  WORDS: "words",
  PROFILES: "profiles",
};

// Storage bucket names
export const STORAGE_BUCKETS = {
  AVATARS: "avatars",
  IMAGES: "images",
};

// Auth configuration
export const AUTH_CONFIG = {
  redirectTo: undefined, // For web redirects
  detectSessionInUrl: false, // For web
  persistSession: true, // Keep user logged in
  autoRefreshToken: true, // Automatically refresh tokens
};

// Default lists that will be created for new users
export const DEFAULT_LISTS = [
  {
    title: "Günlük İngilizce",
    description: "Günlük hayatta kullanılan temel İngilizce kelimeler",
    level: "Beginner",
    image_url: null,
    words: [
      { word: "Hello", meaning: "Merhaba", example: "Hello, how are you?" },
      { word: "Thank you", meaning: "Teşekkür ederim", example: "Thank you for your help." },
      { word: "Please", meaning: "Lütfen", example: "Please help me." },
      { word: "Excuse me", meaning: "Affedersiniz", example: "Excuse me, where is the bathroom?" },
      { word: "Sorry", meaning: "Özür dilerim", example: "Sorry, I'm late." },
    ],
  },
  {
    title: "Sayılar",
    description: "Temel sayılar ve matematik terimleri",
    level: "Beginner",
    image_url: null,
    words: [
      { word: "One", meaning: "Bir", example: "I have one apple." },
      { word: "Two", meaning: "İki", example: "Two plus two equals four." },
      { word: "Three", meaning: "Üç", example: "I bought three books." },
      { word: "Four", meaning: "Dört", example: "There are four seasons." },
      { word: "Five", meaning: "Beş", example: "I have five fingers." },
    ],
  },
  {
    title: "Renkler",
    description: "Temel renkler ve tonları",
    level: "Beginner",
    image_url: null,
    words: [
      { word: "Red", meaning: "Kırmızı", example: "The apple is red." },
      { word: "Blue", meaning: "Mavi", example: "The sky is blue." },
      { word: "Green", meaning: "Yeşil", example: "The grass is green." },
      { word: "Yellow", meaning: "Sarı", example: "The sun is yellow." },
      { word: "Black", meaning: "Siyah", example: "The cat is black." },
    ],
  },
];
