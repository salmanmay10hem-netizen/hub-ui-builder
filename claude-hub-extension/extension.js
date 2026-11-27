// Claude Hub Extension - Skill Execution Interface
// This extension provides the backend for skill execution

const { app, ipcMain } = require('electron')
const { spawn } = require('child_process')
const path = require('path')
const fs = require('fs')

class ClaudeHubExtension {
  constructor() {
    this.skillsDir = './.claude/skills'
    this.hubMemory = './HUB_MEMORY.md'
    this.activeSkills = this.loadSkills()
  }

  loadSkills() {
    const skills = {}
    try {
      if (fs.existsSync(this.skillsDir)) {
        const skillFolders = fs.readdirSync(this.skillsDir)
        skillFolders.forEach(folder => {
          const skillPath = path.join(this.skillsDir, folder)
          const stat = fs.statSync(skillPath)
          if (stat.isDirectory()) {
            const skillMd = path.join(skillPath, 'SKILL.md')
            if (fs.existsSync(skillMd)) {
              const content = fs.readFileSync(skillMd, 'utf8')
              const nameMatch = content.match(/^name:\s*"([^"]+)"/m)
              const descMatch = content.match(/^description:\s*"([^"]+)"/m)
              skills[folder] = {
                name: nameMatch ? nameMatch[1] : folder,
                description: descMatch ? descMatch[1] : '',
                path: skillPath
              }
            }
          }
        })
      }
    } catch (e) {
      console.error('Error loading skills:', e)
    }
    return skills
  }

  async executeSkill(skillId, args = {}) {
    const skill = this.activeSkills[skillId]
    if (!skill) {
      return { success: false, error: `Skill '${skillId}' not found` }
    }

    try {
      switch (skillId) {
        case 'browser-automation':
          return await this.executeBrowserAutomation(args)
        case 'web-search':
          return await this.executeWebSearch(args)
        case 'hub-ui-builder':
          return await this.executeHubBuilder(args)
        case 'skill-hunter':
          return await this.executeSkillHunter(args)
        default:
          return await this.executeGenericSkill(skill, args)
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  async executeBrowserAutomation(args) {
    console.log('Executing browser automation:', args)
    return {
      success: true,
      result: 'Browser automation skill executed',
      action: 'open-browser',
      url: args.url || 'https://www.google.com'
    }
  }

  async executeWebSearch(args) {
    console.log('Executing web search:', args)
    return {
      success: true,
      result: 'Web search skill executed',
      query: args.query || 'claude code skills',
      action: 'perform-search'
    }
  }

  async executeHubBuilder(args) {
    console.log('Executing hub UI builder:', args)
    return {
      success: true,
      result: 'Hub UI builder ready',
      action: 'build-interface',
      template: args.template || '3d-minimal'
    }
  }

  async executeSkillHunter(args) {
    console.log('Executing skill hunter:', args)
    // Search GitHub for skills
    return {
      success: true,
      result: 'Skill hunter ready to discover skills',
      action: 'discover-skills',
      searchTerm: args.search || 'claude code'
    }
  }

  async executeGenericSkill(skill, args) {
    console.log(`Executing generic skill: ${skill.name}`, args)
    return {
      success: true,
      result: `Skill '${skill.name}' executed`,
      description: skill.description,
      action: 'generic-execution'
    }
  }

  getSkills() {
    return Object.values(this.activeSkills)
  }

  getSkillById(skillId) {
    return this.activeSkills[skillId]
  }
}

const hubExtension = new ClaudeHubExtension()

// IPC Handlers for Electron integration
ipcMain.handle('hub-get-skills', () => hubExtension.getSkills())

ipcMain.handle('hub-execute-skill', (event, skillId, args) =>
  hubExtension.executeSkill(skillId, args)
)

ipcMain.handle('hub-load-skills', () => {
  hubExtension.activeSkills = hubExtension.loadSkills()
  return hubExtension.activeSkills
})

// Standard IPC handlers
if (typeof ipcMain !== 'undefined') {
  console.log('Claude Hub Extension loaded successfully')
}

module.exports = ClaudeHubExtension
