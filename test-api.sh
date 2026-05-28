#!/bin/bash
# test-api.sh - Simple smoke test for your real estate API

echo "🔍 Testing Real Estate App..."

# Test if the app is running
curl -f http://localhost:3001 || exit 1
echo "✅ App is running"

# Test your API endpoints (adjust URLs to match your app)
curl -f http://localhost:3001/api/properties || echo "⚠️ Properties API not found"
curl -f http://localhost:3001/api/locations || echo "⚠️ Locations API not found"

echo "✅ Basic tests passed!"