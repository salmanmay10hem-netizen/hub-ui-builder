#!/usr/bin/env python3
"""Create HTML interface for Claude Hub"""

import os
from pathlib import Path

HTML_CONTENT = '''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Claude Hub Desktop</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', sans-serif;
            background: linear-gradient(135deg, #0a0a1a 0%, #1a1a2e 100%);
            color: #fff;
            height: 100vh;
            overflow: hidden;
        }
        .container { display: flex; height: 100vh; padding: 20px; }
        .sidebar {
            width: 250px;
            background: rgba(26,26,46,0.8);
            border-radius: 12px; padding: 20px;
            backdrop-filter: blur(12px);
        }
        .main {
            flex: 1;
            background: rgba(255,255,255,0.05);
            border-radius: 12px; padding: 20px;
            margin-left: 20px;
        }
        .skill-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px; margin-top: 20px;
        }
        .skill-card {
            background: rgba(255,255,255,0.05);
            border-radius: 12px; padding: 20px;
            border: 1px solid rgba(255,255,255,0.1);
            cursor: pointer; transition: all 0.3s;
        }
        .skill-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.3);
            background: rgba(255,255,255,0.1);
        }
        .skill-card h3 { font-size: 1.1rem; margin-bottom: 8px; }
        .skill-card p { color: #9ca3af; font-size: 0.875rem; }
        .btn {
            background: linear-gradient(90deg, #6366f1, #8b5cf6);
            border: none; padding: 8px 16px;
            border-radius: 8px; color: white;
            cursor: pointer; margin-top: 10px;
        }
        .btn:hover { transform: scale(1.05); }
    </style>
</head>
<body>
    <div class="container">
        <div class="sidebar">
            <h1 style="background: linear-gradient(90deg, #6366f1, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-size: 1.5rem;">
                🧠 Claude Hub
            </h1>
            <div style="color: #9ca3af; font-size: 0.875rem; margin-top: 10px;">
                Dynamic AI Interface Center
            </div>
            <div style="margin-top: 20px;">
                <div style="padding: 8px 12px; background: rgba(255,255,255,0.1); border-radius: 8px; margin-bottom: 8px; cursor: pointer;">🏠 Home</div>
                <div style="padding: 8px 12px; background: rgba(255,255,255,0.1); border-radius: 8px; margin-bottom: 8px; cursor: pointer;">🔍 Search</div>
                <div style="padding: 8px 12px; background: rgba(255,255,255,0.1); border-radius: 8px; margin-bottom: 8px; cursor: pointer;">🔔 Notifications</div>
                <div style="padding: 8px 12px; background: rgba(255,255,255,0.1); border-radius: 8px; cursor: pointer;">⚙️ Settings</div>
            </div>
        </div>
        <div class="main">
            <h2>Available Skills</h2>
            <p style="color: #9ca3af; margin-bottom: 20px;">Click any skill to execute</p>
            <div class="skill-grid">
                <div class="skill-card" data-skill="browser-automation">
                    <h3>🛠️ Browser Automation</h3>
                    <p>Web scraping, form automation, data extraction</p>
                    <button class="btn" onclick="executeSkill('browser-automation')">Execute</button>
                </div>
                <div class="skill-card" data-skill="web-search">
                    <h3>🔍 Web Search</h3>
                    <p>Web browsing, search queries, information retrieval</p>
                    <button class="btn" onclick="executeSkill('web-search')">Execute</button>
                </div>
                <div class="skill-card" data-skill="hub-ui-builder">
                    <h3>🎨 Hub UI Builder</h3>
                    <p>Build 3D interactive hub interfaces</p>
                    <button class="btn" onclick="executeSkill('hub-ui-builder')">Execute</button>
                </div>
                <div class="skill-card" data-skill="skill-hunter">
                    <h3>⚔️ Skill Hunter</h3>
                    <p>Find and install Claude Code skills</p>
                    <button class="btn" onclick="executeSkill('skill-hunter')">Execute</button>
                </div>
            </div>
        </div>
    </div>
    <script>
        function executeSkill(skillId) {
            alert('Executing skill: ' + skillId + '\\n\\nIn the full web version (hub-with-claude.html), this processes /skill commands through Claude Code.');
        }
    </script>
</body>
</html>
'''

if __name__ == '__main__':
    script_dir = Path(__file__).parent
    html_path = script_dir / 'index.html'

    with open(html_path, 'w', encoding='utf-8') as f:
        f.write(HTML_CONTENT)

    print(f"✅ Created {html_path}")