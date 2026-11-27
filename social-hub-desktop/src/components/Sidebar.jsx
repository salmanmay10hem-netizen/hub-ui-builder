import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Grid, Play, Settings, User, Heart, Messages, Notifications } from 'lucide-react'
import { motion } from 'framer-motion'
import { useHubStore } from '../store/hubStore'
import './Sidebar.css'

const navItems = [
  { name: 'Home', icon: Home, path: '/home' },
  { name: 'Grid', icon: Grid, path: '/grid' },
  { name: 'Stories', icon: Play, path: '/play' },
  { name: 'Reels', icon: Play, path: '/reels' },
  { name: 'Heart', icon: Heart, path: '/liked' },
  { name: 'Messages', icon: Messages, path: '/messages' },
  { name: 'Notifications', icon: Notifications, path: '/notifications' },
  { name: 'Settings', icon: Settings, path: '/settings' },
]

export function Sidebar() {
  const { user } = useHubStore()

  return (
    <motion.nav className="sidebar" initial={{ x: -100 }} animate={{ x: 0 }}>
      <div className="sidebar-header">
        <motion.div
          className="logo"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="logo-icon">🧠</span>
          <span className="logo-text">Claude Hub</span>
        </motion.div>
      </div>

      <div className="nav-container">
        {navItems.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <NavLink
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <item.icon className="nav-icon" />
              <span className="nav-text">{item.name}</span>
              {item.name === 'Messages' && <span className="badge">3</span>}
              {item.name === 'Notifications' && <span className="badge">✓</span>}
            </NavLink>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="sidebar-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="version">v1.0.0</div>
        <div className="location">{user?.location}</div>
      </motion.div>
    </motion.nav>
  )
}