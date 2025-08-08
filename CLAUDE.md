# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Feature Voting System built as part of a Meta CTO AI Developer interview challenge. The system allows users to post feature requests and upvote others' features. The architecture consists of:

- **Backend**: Node.js/Express REST API with SQLite database
- **Frontend**: Native iOS app built with SwiftUI
- **Database**: SQLite with a single `features` table

## Development Commands

### Backend Development
```bash
# Navigate to backend directory
cd backend/

# Install dependencies
npm install

# Start development server
npm run dev
# or
npm start

# Server runs on http://localhost:3000
```

### iOS Development
```bash
# Navigate to iOS project
cd mobile/ios/

# Open in Xcode
open FeatureVoting.xcodeproj

# Build and run in simulator from Xcode
# Or use command line (requires Xcode Command Line Tools):
xcodebuild -project FeatureVoting.xcodeproj -scheme FeatureVoting -destination 'platform=iOS Simulator,name=iPhone 15' build

# Install Xcode Command Line Tools if needed:
xcode-select --install
```

## Architecture Overview

### Backend API Structure
The Express server (`backend/server.js`) provides three main endpoints:
- `GET /api/features` - Fetch all features ordered by votes DESC
- `POST /api/features` - Create new feature (requires title, optional description)
- `POST /api/features/:id/vote` - Increment vote count for a feature

Database schema is simple with auto-initialization:
```sql
features (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  votes INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### iOS App Architecture
SwiftUI-based app with MVVM pattern:
- `FeatureVotingApp.swift` - Main app entry point
- `ContentView.swift` - Root view that sets up NavigationView and environment
- `FeatureListView.swift` - Main list view with voting functionality and empty states
- `AddFeatureView.swift` - Modal form for creating new features
- `NetworkManager.swift` - Centralized API client using async/await
- `Models.swift` - Data models (Feature, CreateFeatureRequest, APIResponse)

The NetworkManager is an `@MainActor ObservableObject` that handles all API communication and is passed through the environment to all views.

### Key Implementation Details

**Networking**: iOS app expects backend on `http://localhost:3000/api`. The NetworkManager uses URLSession with async/await pattern and proper error handling.

**State Management**: Uses SwiftUI's built-in state management with `@StateObject`, `@EnvironmentObject`, and `@State` for local UI state.

**Data Flow**: Features are fetched on app launch, voting updates individual features in-place and re-sorts the list, new features are prepended to the list.

**Error Handling**: Both backend and iOS have comprehensive error handling with user-friendly messages.

## Database Management

The SQLite database (`features.db`) is created automatically on first server start. No migrations needed for basic setup. Database file is gitignored but will be recreated with empty schema on fresh clone.

## Testing the Full Stack

1. Start backend server: `cd backend && npm start`
2. Open iOS project in Xcode: `cd mobile/ios && open FeatureVoting.xcodeproj`
3. Run iOS simulator from Xcode
4. iOS app will connect to localhost:3000 - ensure both are running

## Project Context

This is an interview project with specific constraints:
- Built in 90-150 minutes using AI assistance
- Prioritizes functionality over styling
- Demonstrates AI collaboration and system thinking
- All prompts are logged in `prompts.txt` for evaluation purposes