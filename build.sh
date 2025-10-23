#!/bin/bash

echo "🚀 Building PoderTimer for distribution..."

# Clean any previous builds
rm -rf dist/

echo "📦 Building for Mac..."
npx electron-builder --mac

echo "📦 Building for Windows..."  
npx electron-builder --win

echo "✅ Build complete! Check the 'dist' folder for installers."
echo ""
echo "📁 Distribution files:"
ls -la dist/
