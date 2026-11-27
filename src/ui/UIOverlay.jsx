import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useHubStore } from '../stores/hubStore'
import { FaSkills, FaUser, FaCog, FaChevronDown } from 'react-icons/fa'
import './UIOverlay.css'

export function UIOverlay() {
  const { user, activeSkill, skills, selectSkill, theme } = useHubStore()
  const [showMenu, setShowMenu] = React.useState(false)

  return (
    <div className="ui-overlay">
      <header className="hub-header">
        <motion.div
          className="hub-title"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h1>Claude Hub</h1>
          <p className="hub-subtitle">Dynamic AI Interface Center</p>
        </motion.div>

        <motion.div
          className="hub-profile"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="profile-info">
            <span className="profile-name">{user.name}</span>
            <span className="profile-alias">({user.alias})</span>
          </div>
          <div className="profile-menu" onClick={() => setShowMenu(!showMenu)}>
            <FaUser />
            <FaChevronDown className={`chevron ${showMenu ? 'open' : ''}`} />
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {showMenu && (
          <motion.div
            className="profile-dropdown"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="menu-item">
              <FaUser /> {user.name}
            </div>
            <div className="menu-item">
              {user.location}, {user.university}
            </div>
            <div className="menu-item" onClick={() => {/* toggle theme */}}>
              <FaCog /> Theme: {theme}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="hub-footer">
        <motion.div
          className="skills-selector"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <h3>Active Skills</h3>
          <div className="skills-list">
            {skills.map((skill, index) => (
              <motion.button
                key={skill.id}
                className={`skill-btn ${activeSkill === skill.id ? 'active' : ''}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => selectSkill(skill.id)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                <span className="skill-status">{skill.active ? '●' : '○'}</span>
                {skill.name}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="hub-info">
          <span>Powered by React Three Fiber • GSAP • Framer Motion</span>
          <span>v1.0.0</span>
        </div>
      </footer>
    </div>
  )
}</div>