# LiFriends Chrome Extension

A simple Chrome extension that detects when you're on LinkedIn's feed and shows an alert saying "Hello LinkedIn!".

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the `~/dev/lifriends` directory
6. The extension should now be installed and active

## How It Works

- The extension monitors the current tab when it loads
- If the URL matches `https://www.linkedin.com/feed/*`, it shows an alert with "Hello LinkedIn!"
- You can uninstall the extension at any time from the Chrome extensions page

## Files

- `manifest.json` - Extension configuration
- `content.js` - Main script that runs on LinkedIn pages