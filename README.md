# Feature Voting System

A full-stack application that allows users to post feature requests and vote on them. Built for the Meta CTO AI Developer interview challenge.

## Project Overview

This system consists of:
- **Backend**: Node.js/Express REST API with SQLite database
- **Frontend**: Native iOS app built with SwiftUI
- **Database**: SQLite for persistent feature and vote storage

Users can create new feature requests, vote on existing features, and see real-time vote counts with features automatically sorted by popularity.

## Project Structure

```
feature-voting-system/
├── backend/                 # Node.js/Express server
│   ├── server.js           # Main server file with API endpoints
│   ├── package.json        # Node dependencies
│   └── features.db         # SQLite database (auto-generated)
├── mobile/
│   └── ios/                # iOS SwiftUI application
│       ├── FeatureVoting.xcodeproj/
│       └── FeatureVoting/  # Swift source files
│           ├── Models.swift         # Data models
│           ├── NetworkManager.swift # API client
│           ├── FeatureListView.swift   # Main list UI
│           ├── AddFeatureView.swift    # Create feature form
│           └── ContentView.swift       # Root view
├── CLAUDE.md               # Development guidance
└── README.md               # This file
```

## API Endpoints

- `GET /api/features` - List all features (sorted by votes DESC)
- `POST /api/features` - Create new feature
- `POST /api/features/:id/vote` - Vote for a feature

## Running the App Locally

### Prerequisites

- Node.js (v16+)
- Xcode (for iOS development)
- macOS (required for iOS simulator)

### Step 1: Start the Backend

```bash
cd backend
npm install
npm start
```

Backend will run on `http://localhost:3000`

### Step 2: Run the iOS App

1. Open the iOS project in Xcode:
   ```bash
   open mobile/ios/FeatureVoting.xcodeproj
   ```

2. In Xcode:
   - Select an iPhone simulator (iPhone 15 Pro recommended)
   - Click the Play button (▶️) or press `⌘ + R`
   - Wait for build to complete

### Step 3: Test the Application

1. **Initial State**: App shows "No features yet" message
2. **Add Feature**: Tap the + button, enter title and description
3. **Vote**: Tap the up arrow next to any feature to vote
4. **Refresh**: Pull down on the list to refresh from server
5. **Sorting**: Features automatically sort by vote count

## Features

- ✅ Create new feature requests with title and description
- ✅ Vote on existing features (increments vote count)
- ✅ Real-time vote updates and sorting
- ✅ Pull-to-refresh functionality
- ✅ Error handling and loading states
- ✅ Persistent data storage with SQLite
- ✅ REST API with proper HTTP methods
- ✅ Native iOS UI with SwiftUI

## Technical Details

- **Backend**: Express.js with SQLite, CORS enabled for mobile access
- **Frontend**: SwiftUI with async/await networking, MVVM architecture
- **Database**: SQLite with auto-incrementing IDs and timestamps
- **Networking**: URLSession with proper error handling
- **State Management**: ObservableObject pattern for reactive UI updates

## Development Notes

This project was built as part of a 90-150 minute coding challenge focusing on:
- AI-assisted development workflow
- Full-stack system architecture
- Native mobile development
- Clean code organization and git practices