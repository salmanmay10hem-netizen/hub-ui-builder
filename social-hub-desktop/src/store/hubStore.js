import { create } from 'zustand'

const useHubStore = create((set, get) => ({
  // State
  user: {
    name: 'Salman Kabir',
    alias: 'Rex / Supreme Leader',
    location: 'Seoul, South Korea',
    university: 'Sejong University'
  },

  skills: [
    { id: 'browser-automation', name: 'Browser Automation', description: 'Web scraping, form automation, data extraction', active: true },
    { id: 'web-search', name: 'Web Search', description: 'Web browsing, search queries, information retrieval', active: true },
    { id: 'hub-ui-builder', name: 'Hub UI Builder', description: 'Build 3D interactive hub interfaces', active: true },
    { id: 'skill-hunter', name: 'Skill Hunter', description: 'Find and install Claude Code skills', active: true }
  ],

  posts: [],
  activeSkill: null,
  theme: 'dark',
  loading: false,

  // Actions
  executeSkill: async (skillId, args = {}) => {
    set({ loading: true, activeSkill: skillId })

    try {
      // In a real app, this would call the Tauri backend
      const skill = get().skills.find(s => s.id === skillId)
      console.log(`Executing skill: ${skill?.name || skillId}`, args)

      set({ loading: false })
      return { success: true, message: `Skill ${skillId} executed successfully` }
    } catch (error) {
      set({ loading: false })
      return { success: false, error: error.message }
    }
  },

  setTheme: (theme) => set({ theme }),
  addUserPost: (post) => set({ posts: [...get().posts, post] })
}))

export { useHubStore }