#!/bin/bash

echo "🚀 Building PoderTimer for distribution..."
echo ""

# Clean any previous builds
if [ -d "dist" ]; then
    echo "🧹 Cleaning previous builds..."
    rm -rf dist
fi

echo "📦 Building for Mac (unsigned for distribution)..."
CSC_IDENTITY_AUTO_DISCOVERY=false npx electron-builder --mac --publish=never

echo ""
echo "📦 Building for Windows..."
npx electron-builder --win --publish=never

echo ""
echo "✅ Build complete! Check the 'dist' folder for your distributables."
echo ""
echo "📁 Files created:"
if [ -d "dist" ]; then
    find dist -name "*.dmg" -o -name "*.exe" -o -name "*.zip" | while read file; do
        echo "  📄 $(basename "$file") ($(du -h "$file" | cut -f1))"
    done
else
    echo "No dist folder found - check for build errors above"
fi

echo ""
echo "📋 Distribution Instructions:"
echo "  🍎 Mac users: Send them the .dmg file"
echo "  🖥️  PC users: Send them the .exe file"
echo "  ☁️  Upload to: Dropbox, Google Drive, or OneDrive"
