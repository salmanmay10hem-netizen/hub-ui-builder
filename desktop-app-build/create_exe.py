#!/usr/bin/env python3
"""Create standalone Claude Hub executable"""

import subprocess
import sys
import os
from pathlib import Path

def create_exe():
    script_dir = Path(__file__).parent

    # Path to HTML file
    html_path = script_dir / 'index.html'

    # Build PyInstaller command
    cmd = [
        sys.executable,
        '-m', 'PyInstaller',
        '--onefile',
        '--windowed',
        '--name=Claude Hub',
        f'--add-data={html_path};.',
        f'--add-data={script_dir};.',
        str(script_dir / 'launcher.py')
    ]

    print(f"\n🏗️ Building with: {' '.join(cmd[:4])}...")

    try:
        result = subprocess.run(cmd, capture_output=True, text=True)

        if result.returncode == 0:
            exe_path = script_dir / 'dist' / 'Claude Hub.exe'
            if exe_path.exists():
                print(f"\n✅ Executable created: {exe_path}")
                print(f"\n📦 To distribute:")
                print(f"   Copy the .exe file and distribute it!")
                print(f"   Users can run it directly - no installation needed!")
                return True
            else:
                print("❓ Executable location unknown")
                return True
        else:
            print("❌ Build failed!")
            print(result.stderr)
            return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

if __name__ == '__main__':
    success = create_exe()
    sys.exit(0 if success else 1)