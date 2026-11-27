import React from 'react'
import { Search, Bell, MessageSquare, Settings, User as UserIcon, Menu } from 'lucide-react'
import { motion } from 'framer-motion'
import { useHubStore } from '../store/hubStore'
import './Header.css'

export function Header({ user, onProfileClick, onSkillsClick }) {
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)

  return (
    <header className="header">
      <div className="header-left">
        <motion.button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Menu size={20} />
        </motion.button>

        <motion.div
          className="logo-group"
          whileHover={{ scale: 1.05 }}
        >
          <span className="hub-icon">🧠</span>
          <h1 className="hub-title">Claude Hub</h1>
        </motion.div>
      </div>

      <div className="header-center">
        <div className="search-container">
          {searchOpen ? (
            <motion.input
              className="search-input"
              placeholder="Search skills, posts, or commands..."
              autoFocus
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '300px', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
            />
          ) : (
            <button
              className="search-btn"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={20} />
              <span>Search</span>
            </button>
          )}
        </div>
      </div>

      <div className="header-right">
        <motion.button
          className="header-btn"
          onClick={() => {}}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell size={20} />
          <span className="badge">✓</span>
        </motion.button>

        <motion.button
          className="header-btn skills-btn"
          onClick={onSkillsClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Settings size={20} />
          <span>Skills</span>
        </motion.button>

        <motion.button
          className="header-btn"
          onClick={() => {}}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageSquare size={20} />
          <span className="badge">3</span>
        </motion.button>

        <motion.button
          className="profile-btn"
          onClick={onProfileClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <UserIcon size={20} />
          <span className="user-name">{user?.name?.split(' ')[0]}</span>
          <div className="avatar">{user?.name?.charAt(0) || 'S'}</div>
        </motion.button>
      </div>
    </header>
  )
}