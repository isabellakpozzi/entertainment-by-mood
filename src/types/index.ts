export interface UserProfile {
  age: string
  gender: string
  occupation: string
  location: string
}

export interface MoodData {
  currentMood: string
  feelings: string
  recentEvents: string
  energyLevel: string
}

export interface CravingsData {
  aspirations: string
  escapism: string
  preferredGenres: string[]
  contentWarnings: string[]
}

export type Step = 'demographics' | 'mood' | 'cravings' | 'loading' | 'results'

export interface Recommendation {
  title: string
  year?: string
  creator?: string
  genre: string
  personalizedExplanation: string
  whySuggested: string
  emotionalInvocation: string
  rating?: string
  imageQuery: string
}

export interface RecommendationsResult {
  movies: Recommendation[]
  books: Recommendation[]
  tvSeries: Recommendation[]
  overallTheme: string
  personalNote: string
}

export type FormData = UserProfile & MoodData & CravingsData
