import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery } from 'react-query'
import { Heart, Comment, Share, Bookmark, MoreHorizontal } from 'lucide-react'
import { SkillCard } from './SkillCard'
import { useHubStore } from '../store/hubStore'
import './Feed.css'

export function Feed() {
  const { skills, user } = useHubStore()
  const { data: skillsData = skills } = useQuery('skills', () => Promise.resolve(skills))

  return (
    <motion.div
      className="feed"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="feed-header">
        <h2>Your Claude Hub</h2>
        <p className="feed-subtitle">Manage skills and workflows for your AI projects</p>
      </div>

      <div className="feed-posts">
        {/* Welcome Post */}
        <motion.article
          className="post"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="post-header">
            <div className="post-avatar">🧠</div>
            <div className="post-info">
              <h3 className="post-author">{user?.name || 'Salman Kabir'}</h3>
              <p className="post-time">Just now • Seoul, South Korea</p>
            </div>
            <button className="post-more">•••</button>
          </div>

          <div className="post-content">
            <h3 className="post-title">Welcome to Claude Hub! 🚀</h3>
            <p className="post-text">
              Your personalized AI control center is ready. Manage your Claude Code skills,
              execute web automation, search the web, and build interfaces - all from this
              interactive 3D hub interface.
            </p>

            <div className="post-image-placeholder">
              <div className="hub-preview">
                <div className="hub-center">🧠</div>
                <div className="hub-orbit">
                  <div className="orbit-skill">🛠️</div>
                  <div className="orbit-skill">🔍</div>
                  <div className="orbit-skill">🎨</div>
                  <div className="orbit-skill">🎯</div>
                </div>
              </div>
            </div>

            <div className="post-actions">
              <button className="action-btn">
                <Heart size={20} />
                <span>Like</span>
              </button>
              <button className="action-btn">
                <Comment size={20} />
                <span>Comment</span>
              </button>
              <button className="action-btn">
                <Share size={20} />
                <span>Share</span>
              </button>
              <button className="action-btn bookmark-btn">
                <Bookmark size={20} />
              </button>
            </div>
          </div>
        </motion.article>

        {/* Skills Grid */}
        <div className="section">
          <h3 className="section-title">Available Skills</h3>
          <div className="skills-grid">
            <AnimatePresence>
              {skillsData.slice(0, 6).map((skill, index) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <SkillCard skill={skill} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  )
}