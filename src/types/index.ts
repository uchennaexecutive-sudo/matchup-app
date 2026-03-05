export interface User {
  id: string
  email: string
  name: string
  age: number
  gender: string
  location: string
  bio: string
  created_at: string
}

export interface Profile {
  user_id: string
  photos: string[]
  video_url?: string
  interests: string[]
  preferences: {
    age_min: number
    age_max: number
    distance: number
    gender: string
  }
}

export interface Swipe {
  swiper_id: string
  swiped_id: string
  direction: 'like' | 'pass'
  created_at: string
}

export interface Match {
  id: string
  user1_id: string
  user2_id: string
  created_at: string
  other_user?: DiscoverProfile
}

export interface Message {
  id: string
  match_id: string
  sender_id: string
  content: string
  type: 'text' | 'image'
  created_at: string
}

export interface DiscoverProfile {
  id: string
  name: string
  age: number
  gender: string
  location: string
  bio: string
  photos: string[]
  video_url?: string
  interests: string[]
}

export const INTERESTS = [
  'Travel', 'Photography', 'Fine Dining', 'Wine', 'Art', 'Music',
  'Fitness', 'Yoga', 'Tennis', 'Golf', 'Sailing', 'Skiing',
  'Theater', 'Opera', 'Film', 'Literature', 'Architecture', 'Fashion',
  'Cooking', 'Meditation', 'Hiking', 'Dancing', 'Entrepreneurship', 'Philanthropy'
]
