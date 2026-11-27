import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, MapPin, GraduationCap, Edit, Settings } from 'lucide-react'
import { useHubStore } from '../store/hubStore'
import './ProfileModal.css'

export function ProfileModal({ onClose }) {
  const { user } = useHubStore()
  const [activeTab, setActiveTab] = React.useState('about')

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-content"
          initial={{ scale: 0.9, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 50 }}
          onClick={e => e.stopPropagation()}
        >
          <div className="modal-header">
            <h2>Profile</h2>
            <button className="modal-close" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          <div className="modal-body">
            <div className="profile-header">
              <div className="profile-avatar">🧠</div>
              <div className="profile-basic">
                <h3>{user?.name || 'Salman Kabir'}</h3>
                <p className="profile-alias">
                  {user?.alias || 'Rex / Supreme Leader'}
                </p>
                <div className="profile-location">
                  <MapPin size={16} />
                  <span>{user?.location || 'Seoul, South Korea'}</span>
                </div>
                <div className="profile-university">
                  <GraduationCap size={16} />
                  <span>{user?.university || 'Sejong University'}</span>
                </div>
              </div>
              <button className="edit-btn">
                <Edit size={16} />
                <Edit size={16} />
              </button>
            </div>

            <div className="profile-tabs">
              <button
                className={`tab ${activeTab === 'about' ? 'active' : ''}`}
                onClick={() => setActiveTab('about')}
              >
                About
              </button>
              <button
                className={`tab ${activeTab === 'skills' ? 'active' : ''}`}
                onClick={() => setActiveTab('skills')}
              >
                Skills
              </button>
              <button
                className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                Settings
              </button>
            </div>

            <AnimatePresence>
              {activeTab === 'about' && (
                <motion.div
                  className="tab-content"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="info-item">
                    <label>Claude Code User ID</label>
                    <p>salmanmay10hem-netizen</p>
                  </div>
                  <div className="info-item">
                    <label>Profile</label>
                    <p>Hub builder and AI enthusiast</p>
                  </div>
                  <div className="info-item">
                    <label>Last Active</label>
                    <p>Just now</p>
                  </div>
                  <div className="info-item">
                    <label>Platform</label>
                    <p>Claude Code Hub Interface</p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'skills' && (
                <motion.div
                  className="tab-content"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="skills-list">
                    <div className="skill-item">
                      <div className="skill-dot active"></div>
                      <span>Browser Automation</span>
                    </div>
                    <div className="skill-item">
                      <div className="skill-dot active"></div>
                      <span>Web Search</span>
                    </div>
                    <div className="skill-item">
                      <div className="skill-dot active"></div>
                      <span>Hub UI Builder</span>
                    </div>
                    <div className="skill-item">
                      <div className="skill-dot active"></div>
                      <span>Skill Hunter</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  className="tab-content"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="setting-item">
                    <span>Dark Mode</span>
                    <div className="toggle"></div>
                  </div>
                  <div className="setting-item">
                    <span>Auto Execute Skills</span>
                    <div className="toggle"></div>
                  </div>
                  <div className="setting-item">
                    <span>Keyboard Shortcuts</span>
                    <div className="toggle"></div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}