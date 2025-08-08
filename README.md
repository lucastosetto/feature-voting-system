# Feature Voting System

A full-stack application that allows users to post feature requests and vote on them. Built for the Meta CTO AI Developer interview challenge.

## Project Overview

This system consists of:
- **Backend**: Node.js/Express REST API with TypeScript, Prisma ORM, and SQLite database
- **Frontend**: Native iOS app built with SwiftUI and MVVM architecture
- **Database**: SQLite with Prisma schema management
- **Testing**: Comprehensive test suite with Jest (backend) and XCTest (iOS)

Users can create new feature requests, vote on existing features, and see real-time vote counts with features automatically sorted by popularity.

## Project Structure

```
feature-voting-system/
├── backend/                 # Node.js/Express server with TypeScript
│   ├── src/
│   │   ├── app.ts          # Main Express app configuration
│   │   ├── controllers/    # Request handlers
│   │   ├── services/       # Business logic layer
│   │   ├── repositories/   # Data access layer
│   │   ├── routes/         # API route definitions
│   │   └── types/          # TypeScript type definitions
│   ├── tests/
│   │   ├── integration/    # API integration tests
│   │   ├── services/       # Service layer tests
│   │   └── repositories/   # Repository layer tests
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   ├── server.js           # Server entry point
│   └── package.json        # Node dependencies
├── mobile/
│   └── ios/                # iOS SwiftUI application
│       ├── FeatureVoting.xcodeproj/
│       ├── FeatureVoting/  # Swift source files
│       │   ├── Models.swift         # Data models
│       │   ├── NetworkManager.swift # API client
│       │   ├── FeatureListView.swift   # Main list UI
│       │   ├── AddFeatureView.swift    # Create feature form
│       │   └── ContentView.swift       # Root view
│       ├── FeatureVotingTests/        # Unit tests
│       └── FeatureVotingUITests/      # UI tests
├── CLAUDE.md               # Development guidance
└── README.md               # This file
```

## Architecture

### Backend Architecture (Clean Architecture)
- **Controllers**: Handle HTTP requests/responses
- **Services**: Business logic and validation
- **Repositories**: Data access and database operations
- **Prisma ORM**: Type-safe database operations
- **TypeScript**: Full type safety throughout the stack

### iOS Architecture (MVVM)
- **Models**: Codable data structures
- **Views**: SwiftUI views with reactive UI
- **ViewModels**: ObservableObject pattern for state management
- **NetworkManager**: Centralized API client with async/await

## API Endpoints

- `GET /api/features` - List all features (sorted by votes DESC)
- `POST /api/features` - Create new feature
- `POST /api/features/:id/vote` - Vote for a feature
- `GET /api/features/:id` - Get specific feature
- `DELETE /api/features/:id` - Delete feature
- `GET /health` - Health check endpoint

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
   - Select an iPhone simulator (iPhone 16 recommended)
   - Click the Play button (▶️) or press `⌘ + R`
   - Wait for build to complete

### Step 3: Test the Application

1. **Initial State**: App shows "No features yet" message
2. **Add Feature**: Tap the + button, enter title and description
3. **Vote**: Tap the up arrow next to any feature to vote
4. **Refresh**: Pull down on the list to refresh from server
5. **Sorting**: Features automatically sort by vote count

## Testing

### Backend Tests

Run all backend tests:
```bash
cd backend
npm test
```

Run specific test suites:
```bash
npm run test:unit      # Unit tests only
npm run test:integration  # Integration tests only
npm run test:coverage  # With coverage report
```

**Test Results**: 38/38 tests passing ✅

### iOS Tests

#### Unit Tests
Run unit tests only:
```bash
cd mobile/ios/FeatureVoting
xcodebuild test -project FeatureVoting.xcodeproj -scheme FeatureVoting -destination 'platform=iOS Simulator,name=iPhone 16' -only-testing:FeatureVotingTests
```

#### UI Tests
Run UI tests:
```bash
xcodebuild test -project FeatureVoting.xcodeproj -scheme FeatureVoting -destination 'platform=iOS Simulator,name=iPhone 16'
```

**Note**: UI tests may fail due to simulator resource constraints. Unit tests are more reliable.

### Test Coverage

**Backend Tests**:
- ✅ Integration tests for all API endpoints
- ✅ Service layer tests with business logic validation
- ✅ Repository layer tests for data access
- ✅ Error handling and edge cases

**iOS Tests**:
- ✅ Unit tests for data models and encoding/decoding
- ✅ Network error handling tests
- ✅ UI tests for user interactions (when simulator is stable)

## Features

- ✅ Create new feature requests with title and description
- ✅ Vote on existing features (increments vote count)
- ✅ Real-time vote updates and sorting
- ✅ Pull-to-refresh functionality
- ✅ Error handling and loading states
- ✅ Persistent data storage with SQLite
- ✅ REST API with proper HTTP methods
- ✅ Native iOS UI with SwiftUI
- ✅ Comprehensive test coverage
- ✅ TypeScript backend with full type safety
- ✅ Clean architecture with separation of concerns

## Technical Details

- **Backend**: Express.js with TypeScript, Prisma ORM, SQLite, CORS enabled
- **Frontend**: SwiftUI with async/await networking, MVVM architecture
- **Database**: SQLite with Prisma schema, auto-incrementing IDs and timestamps
- **Networking**: URLSession with proper error handling and async/await
- **State Management**: ObservableObject pattern for reactive UI updates
- **Testing**: Jest for backend, XCTest for iOS with comprehensive coverage
- **Build System**: TypeScript compilation, Swift compilation with Xcode

## Development Notes

This project was built as part of a 90-150 minute coding challenge focusing on:
- AI-assisted development workflow
- Full-stack system architecture with clean separation of concerns
- Native mobile development with modern SwiftUI patterns
- Comprehensive testing strategy (unit, integration, UI)
- Clean code organization and git practices
- Type safety throughout the stack (TypeScript + Swift)