import { create } from 'zustand'
import { User, Profile, Match, DiscoverProfile } from '@/types'

interface AppState {
  user: User | null
  profile: Profile | null
  matches: Match[]
  discoverProfiles: DiscoverProfile[]
  currentMatch: { user1: DiscoverProfile; user2: DiscoverProfile } | null
  isLoading: boolean

  setUser: (user: User | null) => void
  setProfile: (profile: Profile | null) => void
  setMatches: (matches: Match[]) => void
  setDiscoverProfiles: (profiles: DiscoverProfile[]) => void
  removeTopProfile: () => void
  setCurrentMatch: (match: { user1: DiscoverProfile; user2: DiscoverProfile } | null) => void
  setIsLoading: (loading: boolean) => void
  reset: () => void
}

const initialState = {
  user: null,
  profile: null,
  matches: [],
  discoverProfiles: [],
  currentMatch: null,
  isLoading: false,
}

export const useStore = create<AppState>((set) => ({
  ...initialState,
  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setMatches: (matches) => set({ matches }),
  setDiscoverProfiles: (profiles) => set({ discoverProfiles: profiles }),
  removeTopProfile: () => set((state) => ({
    discoverProfiles: state.discoverProfiles.slice(1)
  })),
  setCurrentMatch: (match) => set({ currentMatch: match }),
  setIsLoading: (isLoading) => set({ isLoading }),
  reset: () => set(initialState),
}))
