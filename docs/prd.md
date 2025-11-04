# Flashcard App - Product Requirements Document (PRD)

## 1. Product Overview

### 1.1 Product Vision

A lightweight mobile vocabulary training app designed for language learners to efficiently study and review words through an interactive flashcard system. The app focuses on daily learning with both pre-made themed lists and user-created content, all while maintaining offline functionality.

### 1.2 Target Audience

- Language learners seeking efficient vocabulary memorization
- Students preparing for language exams (A1-B2 levels)
- Casual learners who want to practice 10-15 words daily
- Users who prefer offline learning without cloud dependencies

## 2. Core Features

### 2.1 Built-in Word Lists

- Pre-defined thematic lists (e.g., "Restaurant", "Travel", "Daily Life")
- Ships with app installation
- Carefully curated content for common learning scenarios
- Each list contains relevant vocabulary with meanings and example usage

### 2.2 Custom Lists

- User-created vocabulary lists
- Add, edit, and delete custom words
- Organize words by themes or learning goals
- Maximum flexibility for personal learning needs

### 2.3 Daily Learning System

- Daily limit of 10 words for focused learning
- Progress tracking within each session
- Clear visual feedback on daily goals
- Reset progress at midnight local time

### 2.4 Study Mode (Flashcards)

- Interactive flip-card interface
- Front: Word in target language
- Back: Meaning and example usage
- "Know" / "Don't Know" response tracking
- Session progress visualization
- End-of-session summary

### 2.5 Progress Tracking

- Session-based statistics
- Known vs. unknown word ratios
- Daily goal completion tracking
- Simple, motivating progress visualizations

### 2.6 Offline Functionality

- Complete offline operation
- Local SQLite database
- No internet connection required
- Instant response times

## 3. Technical Architecture

### 3.1 Frontend Stack

- React Native (Expo)
- React Navigation for routing
- React Context for state management
- Reanimated for card animations
- expo-sqlite for local storage
- AsyncStorage for simple data

### 3.2 Backend Stack (Optional)

- .NET 8 Web API
- Entity Framework Core
- SQLite database
- CORS enabled for mobile access

### 3.3 Data Models

\`\`\`javascript
// List Model
{
id: string,
name: string,
description: string,
isBuiltin: boolean,
createdAt: timestamp
}

// Word Model
{
id: string,
term: string,
meaning: string,
example: string?,
listId: string, // FK to List
createdAt: timestamp
}

// TodayWords Model
{
id: string,
wordId: string, // FK to Word
addedAt: timestamp
}

// StudySession Model
{
id: string,
total: number,
correct: number,
wrong: number,
createdAt: timestamp
}
\`\`\`

## 4. User Interface Specifications

### 4.1 Home Screen

- Daily progress widget
- Quick access to "Today's List"
- Built-in lists section
- Custom lists section
- Create new list button
- Clean, minimal design

### 4.2 List Detail Screen

- List header with name and description
- Word count and progress
- Scrollable word list
- Add to "Today's List" functionality
- Edit/Delete options for custom lists

### 4.3 Today's List Screen

- Current word count (0/10)
- Word list with preview
- "Start Studying" button
- Clear list option
- Progress for today

### 4.4 Study Mode Screen

- Large, centered flashcard
- Smooth flip animation
- Progress bar
- "Know" / "Don't Know" buttons
- Session summary on completion

## 5. User Flows

### 5.1 Adding Words to Today's List

1. User opens a word list
2. Selects words to study
3. Taps "Add to Today's List"
4. System checks daily limit
5. Updates Today's List

### 5.2 Study Session Flow

1. User enters Study Mode
2. Views word on card front
3. Flips card for meaning
4. Marks as "Know" or "Don't Know"
5. Repeats until session complete
6. Views session summary

### 5.3 Creating Custom List

1. Taps "Create New List"
2. Enters list name and description
3. Adds words one by one
4. Saves to local storage
5. List appears in custom lists

## 6. Data Management

### 6.1 Local Storage

- SQLite for structured data
- AsyncStorage for app preferences
- Daily reset logic
- Data persistence across app updates

### 6.2 Backend Integration (Optional)

- RESTful API endpoints
- Lightweight JSON payloads
- Offline-first approach
- Background sync when available

### 6.3 API Endpoints

\`\`\`
GET /api/lists
GET /api/lists/{id}/words
POST /api/today
GET /api/today
\`\`\`

## 7. Performance Requirements

### 7.1 Response Times

- App launch < 2 seconds
- Screen transitions < 100ms
- Card flip animation ~300ms
- Local data operations < 50ms

### 7.2 Storage

- Built-in lists < 5MB
- User data growth ~100KB/month
- Efficient SQLite queries
- Regular cleanup of old sessions

### 7.3 Battery Usage

- Minimal background processes
- Efficient animations
- No constant network polling
- Power-efficient local storage

## 8. Future Considerations

### 8.1 Potential Features

- Cloud sync
- Multiple languages
- Spaced repetition
- Social sharing
- Progress analytics
- Audio pronunciation

### 8.2 Scalability

- Modular architecture
- Extensible data models
- API versioning
- Performance monitoring

## 9. Success Metrics

### 9.1 User Engagement

- Daily active users
- Session completion rate
- Words learned per day
- Return user rate

### 9.2 Performance Metrics

- App crash rate
- Screen load times
- Storage usage
- Battery impact

### 9.3 Learning Metrics

- Word retention rate
- Session success rate
- Daily goal completion
- Long-term progress

## 10. Launch Checklist

### 10.1 MVP Requirements

- [x] Complete offline functionality
- [x] Built-in word lists
- [x] Custom list creation
- [x] Flashcard study mode
- [x] Daily word limit
- [x] Basic progress tracking
- [x] Local data persistence
- [x] Responsive UI/UX

### 10.2 Testing Requirements

- [ ] Unit tests
- [ ] Integration tests
- [ ] User acceptance testing
- [ ] Performance testing
- [ ] Offline mode testing
- [ ] Data persistence testing
- [ ] Cross-device testing

### 10.3 Documentation

- [ ] User guide
- [ ] API documentation
- [ ] Code documentation
- [ ] Maintenance guide
- [ ] Deployment guide
