import React from 'react'
import { motion } from 'framer-motion'
import { Play, CheckCircle, Clock } from 'lucide-react'
import { useHubStore } from '../store/hubStore'
import './SkillCard.css'

export function SkillCard({ skill }) {
  const { executeSkill, activeSkill } = useHubStore()
  const isActive = activeSkill === skill.id

  return (
    <motion.div
      className="skill-card"
      whileHover={{ y: -5, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => executeSkill(skill.id)}
    >
      <div className="skill-top">
        <motion.div
          className="skill-icon-wrapper"
          animate={isActive ? { rotate: [0, 5, 0] } : {}}
          transition={{ duration: 0.3 }}
        >
          <div className="skill-icon">{getSkillIcon(skill.id)}</div>
          {skill.active ? (
            <CheckCircle className="skill-active-badge" size={16} />
          ) : (
            <Clock className="skill-inactive-badge" size={16} />
          )}
        </motion.div>

        <div className="skill-info">
          <h3 className="skill-name">{skill.name}</h3>
          <p className="skill-desc">{skill.description}</p>
          <div className="skill-meta">
            <Play size={14} />
            <span className="skill-status">{skill.active ? 'Ready' : 'Inactive'}</span>
          </div>
        </div>
      </div>

      <motion.button
        className="skill-action-btn"
        onClick={(e) => {
          e.stopPropagation()
          executeSkill(skill.id)
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Execute
      </motion.button>
    </motion.div>
  )
}

function getSkillIcon(skillId) {
  const icons = {
    'browser-automation': '🌐',
    'web-search': '🔍',
    'hub-ui-builder': '🎨',
    'skill-hunter': '⚔️',
    'claude-hub': '🧠',
    'workflow': '🔄'
  }
  return icons[skillId] || '🔧'
}