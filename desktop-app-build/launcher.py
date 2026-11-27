#!/usr/bin/env python3
"""Claude Hub Desktop App - Launcher"""

import sys
import os
import webbrowser
import threading
import time

def main():
    """Main launcher function"""

    print("=" * 60)
    print("    🚀 Claude Hub Desktop App")
    print("=" * 60)
    print()

    # Get HTML file path
    if getattr(sys, 'frozen', False):
        # Running as compiled executable
        html_path = os.path.join(sys._MEIPASS, 'index.html')
    else:
        # Running as script
        html_path = os.path.join(os.path.dirname(__file__), 'index.html')

    print(f"📁 HTML file: {html_path}")
    print(f"🌐 Opening in your default browser...")
    print()

    # Open in browser
    file_url = f'file:///{html_path}'
    webbrowser.open(file_url)

    print("✅ Claude Hub is now running!")
    print()
    print("💡 Usage:")
    print("   • Click any skill card to execute")
    print("   • All 4 skills are ready to use:")
    print("     🛠️ Browser Automation")
    print("     🔍 Web Search")
    print("     🎨 Hub UI Builder")
    print("     ⚔️ Skill Hunter")
    print()
    print("🎨 For full 3D experience, open hub-with-claude.html")
    print()
    print("=" * 60)

    # Keep running (for debugging)
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n👋 Exiting Claude Hub...")
        pass

if __name__ == '__main__':
    main()