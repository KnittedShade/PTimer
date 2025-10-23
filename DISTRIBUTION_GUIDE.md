# 🚀 PoderTimer Build & Distribution Guide

## Permission Issues & Solutions

### 1. **macOS Gatekeeper (Most Common Issue)**
When your colleagues download the app, they might see "App can't be opened because it's from an unidentified developer."

**Solution for Users:**
```bash
# Right-click the app → "Open" → "Open" (bypass Gatekeeper)
# OR use terminal:
sudo xattr -rd com.apple.quarantine /Applications/PoderTimer.app
```

### 2. **Building Without Code Signing**
```bash
# Build Mac version (unsigned - for distribution)
CSC_IDENTITY_AUTO_DISCOVERY=false npm run build:mac

# Build Windows version
npm run build:win
```

### 3. **Manual Build Steps**

#### Step 1: Clean Build
```bash
rm -rf dist/
```

#### Step 2: Build for Mac
```bash
CSC_IDENTITY_AUTO_DISCOVERY=false npx electron-builder --mac --publish=never
```

#### Step 3: Build for Windows  
```bash
npx electron-builder --win --publish=never
```

### 4. **Alternative Distribution Method**

If building fails, you can distribute the source code:

#### Create a distribution package:
```bash
# Create a zip with just the needed files
zip -r PoderTimer-Source.zip . -x "node_modules/*" "dist/*" ".git/*"
```

#### Instructions for colleagues:
1. Download and unzip PoderTimer-Source.zip
2. Open Terminal/Command Prompt
3. Run:
   ```bash
   npm install
   npm start
   ```

### 5. **Fixing File Permissions**
```bash
# Make all scripts executable
chmod +x *.sh

# Fix any permission issues
chmod -R 755 .
```

### 6. **Web Version Alternative**
If desktop distribution is problematic, PoderTimer could be converted to a web app that runs in any browser.

## Distribution Checklist

- [ ] Build completed without errors
- [ ] .dmg file created for Mac users
- [ ] .exe file created for PC users  
- [ ] Files uploaded to cloud storage
- [ ] Instructions sent to colleagues
- [ ] Gatekeeper bypass instructions provided

## Troubleshooting

**Build fails?** → Use source distribution method
**Mac won't open app?** → Right-click → Open (bypass Gatekeeper)  
**Windows security warning?** → Click "More info" → "Run anyway"
