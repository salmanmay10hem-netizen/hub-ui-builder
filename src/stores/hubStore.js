import { create } from 'zustand'

const useHubStore = create((set, get) => ({
  // State
  initialized: false,
  theme: 'dark',
  user: {
    name: 'Salman Kabir',
    alias: 'Rex / Supreme Leader Salman',
    location: 'Seoul, South Korea',
    university: 'Sejong University'
  },
  activeSkill: null,
  pulseIntensity: 1.5,
  skills: [
    { id: 'browser-automation', name: 'Browser Automation', description: 'Automate browsers, scrape websites, extract data' },
    { id: 'web-search', name: 'Web Search', description: 'Web browsing and search capabilities' },
    { id: 'hub-ui-builder', name: 'Hub UI Builder', description: 'Build 3D interactive hub interfaces' },
    { id: 'skill-hunter', name: 'Skill Hunter', description: 'Discover and install Claude Code skills' }
  ],

  // Actions
  initializeHub: () => {
    set({ initialized: true })
    console.log('Hub initialized for', get().user.name)
  },

  toggleTheme: () => {
    const newTheme = get().theme === 'dark' ? 'light' : 'dark'
    set({ theme: newTheme })
  },

  selectSkill: (skillId) => {
    set({ activeSkill: skillId })
    console.log('Selected skill:', skillId)
  },

  setTheme: (theme) => {
    set({ theme })
  },

  setUser: (user) => {
    set({ user: { ...get().user, ...user } })
  }
}))

export { useHubStore }