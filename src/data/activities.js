// Pre-defined activities data with categories, moods, and durations
export const activitiesData = [
  // Food & Dining
  {
    id: 'food-1',
    title: 'Weekend Brunch',
    description: 'Enjoy a relaxing brunch at a cozy cafe',
    category: 'food',
    duration: 120, // minutes
    mood: ['happy', 'social', 'relaxed'],
    icon: '🥐',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&h=200&fit=crop',
    tags: ['dining', 'social', 'weekend'],
    timeSlots: ['09:00', '10:00', '11:00', '12:00']
  },
  {
    id: 'food-2',
    title: 'Home Cooking',
    description: 'Try a new recipe and cook something special',
    category: 'food',
    duration: 90,
    mood: ['creative', 'relaxed'],
    icon: '👨‍🍳',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop',
    tags: ['cooking', 'home', 'creative'],
    timeSlots: ['10:00', '11:00', '17:00', '18:00']
  },
  {
    id: 'food-3',
    title: 'Food Market Visit',
    description: 'Explore local farmers market or food hall',
    category: 'food',
    duration: 180,
    mood: ['energetic', 'social'],
    icon: '🛒',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=300&h=200&fit=crop',
    tags: ['market', 'social', 'exploration'],
    timeSlots: ['09:00', '10:00', '11:00']
  },

  // Outdoor Activities
  {
    id: 'outdoor-1',
    title: 'Nature Hiking',
    description: 'Explore scenic trails and enjoy fresh air',
    category: 'outdoor',
    duration: 240,
    mood: ['energetic', 'relaxed'],
    icon: '🥾',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=300&h=200&fit=crop',
    tags: ['nature', 'exercise', 'adventure'],
    timeSlots: ['08:00', '09:00', '10:00', '14:00']
  },
  {
    id: 'outdoor-2',
    title: 'City Walk',
    description: 'Stroll through interesting neighborhoods',
    category: 'outdoor',
    duration: 120,
    mood: ['relaxed', 'social'],
    icon: '🚶‍♀️',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop',
    tags: ['city', 'exploration', 'casual'],
    timeSlots: ['10:00', '11:00', '14:00', '15:00', '16:00']
  },
  {
    id: 'outdoor-3',
    title: 'Park Picnic',
    description: 'Relax with food and games in the park',
    category: 'outdoor',
    duration: 180,
    mood: ['happy', 'social', 'relaxed'],
    icon: '🧺',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
    tags: ['park', 'social', 'relaxation'],
    timeSlots: ['11:00', '12:00', '13:00', '14:00']
  },
  {
    id: 'outdoor-4',
    title: 'Beach Day',
    description: 'Sun, sand, and relaxation by the water',
    category: 'outdoor',
    duration: 300,
    mood: ['happy', 'relaxed', 'energetic'],
    icon: '🏖️',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&h=200&fit=crop',
    tags: ['beach', 'sun', 'water'],
    timeSlots: ['10:00', '11:00', '12:00']
  },

  // Entertainment
  {
    id: 'entertainment-1',
    title: 'Movie Night',
    description: 'Watch a great film with snacks',
    category: 'entertainment',
    duration: 150,
    mood: ['relaxed', 'happy'],
    icon: '🎬',
    image: 'https://images.unsplash.com/photo-1489599328109-790502b2dd2f?w=300&h=200&fit=crop',
    tags: ['movies', 'indoor', 'relaxation'],
    timeSlots: ['14:00', '19:00', '20:00', '21:00']
  },
  {
    id: 'entertainment-2',
    title: 'Live Music',
    description: 'Enjoy live performances or concerts',
    category: 'entertainment',
    duration: 180,
    mood: ['energetic', 'happy', 'social'],
    icon: '🎵',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop',
    tags: ['music', 'live', 'social'],
    timeSlots: ['19:00', '20:00', '21:00']
  },
  {
    id: 'entertainment-3',
    title: 'Game Night',
    description: 'Board games or video games with friends',
    category: 'entertainment',
    duration: 180,
    mood: ['happy', 'social', 'energetic'],
    icon: '🎲',
    image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=300&h=200&fit=crop',
    tags: ['games', 'social', 'indoor'],
    timeSlots: ['14:00', '19:00', '20:00']
  },

  // Culture & Learning
  {
    id: 'culture-1',
    title: 'Museum Visit',
    description: 'Explore art, history, or science exhibitions',
    category: 'culture',
    duration: 180,
    mood: ['creative', 'relaxed'],
    icon: '🏛️',
    image: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=300&h=200&fit=crop',
    tags: ['museum', 'culture', 'learning'],
    timeSlots: ['10:00', '11:00', '14:00', '15:00']
  },
  {
    id: 'culture-2',
    title: 'Reading Session',
    description: 'Dive into a good book in a comfortable spot',
    category: 'culture',
    duration: 120,
    mood: ['relaxed', 'creative'],
    icon: '📚',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop',
    tags: ['reading', 'learning', 'quiet'],
    timeSlots: ['09:00', '10:00', '14:00', '15:00', '16:00']
  },
  {
    id: 'culture-3',
    title: 'Art Workshop',
    description: 'Create something beautiful with your hands',
    category: 'culture',
    duration: 150,
    mood: ['creative', 'relaxed'],
    icon: '🎨',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=200&fit=crop',
    tags: ['art', 'creative', 'hands-on'],
    timeSlots: ['10:00', '11:00', '14:00', '15:00']
  },

  // Wellness & Self-care
  {
    id: 'wellness-1',
    title: 'Yoga Session',
    description: 'Stretch and find inner peace',
    category: 'wellness',
    duration: 90,
    mood: ['relaxed', 'energetic'],
    icon: '🧘‍♀️',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&h=200&fit=crop',
    tags: ['yoga', 'wellness', 'mindfulness'],
    timeSlots: ['07:00', '08:00', '09:00', '17:00', '18:00']
  },
  {
    id: 'wellness-2',
    title: 'Spa Day',
    description: 'Pamper yourself with relaxing treatments',
    category: 'wellness',
    duration: 240,
    mood: ['relaxed', 'happy'],
    icon: '🛁',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
    tags: ['spa', 'relaxation', 'self-care'],
    timeSlots: ['10:00', '11:00', '14:00']
  },
  {
    id: 'wellness-3',
    title: 'Meditation',
    description: 'Find peace and clarity through mindfulness',
    category: 'wellness',
    duration: 45,
    mood: ['relaxed'],
    icon: '🕯️',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
    tags: ['meditation', 'mindfulness', 'peace'],
    timeSlots: ['07:00', '08:00', '09:00', '18:00', '19:00']
  },

  // Social & Family
  {
    id: 'social-1',
    title: 'Friends Gathering',
    description: 'Catch up with friends over drinks or activities',
    category: 'social',
    duration: 180,
    mood: ['happy', 'social', 'energetic'],
    icon: '👥',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&h=200&fit=crop',
    tags: ['friends', 'social', 'gathering'],
    timeSlots: ['14:00', '15:00', '19:00', '20:00']
  },
  {
    id: 'social-2',
    title: 'Family Time',
    description: 'Quality time with family members',
    category: 'social',
    duration: 240,
    mood: ['happy', 'relaxed', 'social'],
    icon: '👨‍👩‍👧‍👦',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=300&h=200&fit=crop',
    tags: ['family', 'bonding', 'quality-time'],
    timeSlots: ['10:00', '11:00', '12:00', '14:00']
  },
  {
    id: 'social-3',
    title: 'Date Night',
    description: 'Romantic evening with your special someone',
    category: 'social',
    duration: 180,
    mood: ['happy', 'relaxed'],
    icon: '💕',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=300&h=200&fit=crop',
    tags: ['romantic', 'date', 'couple'],
    timeSlots: ['18:00', '19:00', '20:00']
  },

  // Adventure & Sports
  {
    id: 'adventure-1',
    title: 'Rock Climbing',
    description: 'Challenge yourself with indoor or outdoor climbing',
    category: 'adventure',
    duration: 180,
    mood: ['energetic', 'creative'],
    icon: '🧗‍♂️',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=200&fit=crop',
    tags: ['climbing', 'challenge', 'sport'],
    timeSlots: ['10:00', '11:00', '14:00', '15:00']
  },
  {
    id: 'adventure-2',
    title: 'Cycling Tour',
    description: 'Explore the city or nature on two wheels',
    category: 'adventure',
    duration: 180,
    mood: ['energetic', 'happy'],
    icon: '🚴‍♂️',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
    tags: ['cycling', 'exercise', 'exploration'],
    timeSlots: ['09:00', '10:00', '11:00', '14:00']
  },
  {
    id: 'adventure-3',
    title: 'Water Sports',
    description: 'Kayaking, paddleboarding, or swimming',
    category: 'adventure',
    duration: 180,
    mood: ['energetic', 'happy'],
    icon: '🏄‍♀️',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&h=200&fit=crop',
    tags: ['water', 'sport', 'adventure'],
    timeSlots: ['10:00', '11:00', '12:00', '14:00']
  },

  // Home & Hobbies
  {
    id: 'home-1',
    title: 'Gardening',
    description: 'Tend to plants and enjoy nature at home',
    category: 'home',
    duration: 120,
    mood: ['relaxed', 'creative'],
    icon: '🌱',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=200&fit=crop',
    tags: ['gardening', 'plants', 'nature'],
    timeSlots: ['08:00', '09:00', '10:00', '16:00', '17:00']
  },
  {
    id: 'home-2',
    title: 'DIY Project',
    description: 'Work on creative home improvement projects',
    category: 'home',
    duration: 180,
    mood: ['creative', 'energetic'],
    icon: '🔨',
    image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=300&h=200&fit=crop',
    tags: ['diy', 'creative', 'home'],
    timeSlots: ['09:00', '10:00', '14:00', '15:00']
  },
  {
    id: 'home-3',
    title: 'Deep Cleaning',
    description: 'Organize and refresh your living space',
    category: 'home',
    duration: 180,
    mood: ['energetic'],
    icon: '🧹',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
    tags: ['cleaning', 'organization', 'home'],
    timeSlots: ['08:00', '09:00', '10:00', '14:00']
  }
];

// Category definitions
export const categories = [
  { id: 'all', name: 'All Activities', icon: '🎯', color: '#6366f1' },
  { id: 'food', name: 'Food & Dining', icon: '🍽️', color: '#f59e0b' },
  { id: 'outdoor', name: 'Outdoor', icon: '🌳', color: '#10b981' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎭', color: '#ef4444' },
  { id: 'culture', name: 'Culture', icon: '🎨', color: '#8b5cf6' },
  { id: 'wellness', name: 'Wellness', icon: '🧘‍♀️', color: '#06b6d4' },
  { id: 'social', name: 'Social', icon: '👥', color: '#f97316' },
  { id: 'adventure', name: 'Adventure', icon: '⛰️', color: '#dc2626' },
  { id: 'home', name: 'Home & Hobbies', icon: '🏠', color: '#65a30d' }
];

// Mood definitions
export const moods = [
  { id: 'all', name: 'Any Mood', icon: '😊', color: '#6366f1' },
  { id: 'happy', name: 'Happy', icon: '😄', color: '#fbbf24' },
  { id: 'relaxed', name: 'Relaxed', icon: '😌', color: '#8b5cf6' },
  { id: 'energetic', name: 'Energetic', icon: '⚡', color: '#ef4444' },
  { id: 'creative', name: 'Creative', icon: '🎨', color: '#f59e0b' },
  { id: 'social', name: 'Social', icon: '🤝', color: '#10b981' }
];

// Duration options
export const durations = [
  { id: 'all', name: 'Any Duration', min: 0, max: Infinity },
  { id: 'short', name: 'Short (< 1 hour)', min: 0, max: 60 },
  { id: 'medium', name: 'Medium (1-3 hours)', min: 60, max: 180 },
  { id: 'long', name: 'Long (3+ hours)', min: 180, max: Infinity }
];

// Theme configurations
export const themes = [
  {
    id: 'default',
    name: 'Balanced',
    description: 'Perfect mix of activities for any weekend',
    icon: '⚖️',
    primaryColor: '#6366f1',
    secondaryColor: '#818cf8',
    suggestedCategories: ['food', 'outdoor', 'entertainment', 'social']
  },
  {
    id: 'lazy',
    name: 'Lazy Weekend',
    description: 'Slow-paced, relaxing activities',
    icon: '😴',
    primaryColor: '#8b5cf6',
    secondaryColor: '#a78bfa',
    suggestedCategories: ['wellness', 'culture', 'home', 'entertainment']
  },
  {
    id: 'adventurous',
    name: 'Adventure Mode',
    description: 'High-energy, exciting activities',
    icon: '🚀',
    primaryColor: '#ef4444',
    secondaryColor: '#f87171',
    suggestedCategories: ['adventure', 'outdoor', 'social', 'entertainment']
  },
  {
    id: 'family',
    name: 'Family Time',
    description: 'Activities perfect for family bonding',
    icon: '👨‍👩‍👧‍👦',
    primaryColor: '#10b981',
    secondaryColor: '#34d399',
    suggestedCategories: ['social', 'outdoor', 'culture', 'food']
  }
];
