# Modern Todo List

A bare **React Native CLI** (TypeScript, no Expo) task manager app with native `android/` and `ios/` projects, a clean modern UI, categories, priorities, search, filtering, light/dark theme toggle, and persistent local storage.

## Features

- Add, edit, complete, and delete tasks
- Optional task notes
- Priority levels (`Low`, `Medium`, `High`)
- Categories (`Personal`, `Work`, `Health`, `Errands`, `Study`)
- Search bar and status filters (`All`, `Active`, `Done`)
- Live completion progress card
- Clear completed tasks action
- Persistent storage via `@react-native-async-storage/async-storage`
- Light and Dark theme toggle (saved across sessions)
- Zero Expo dependencies

## Getting Started

```bash
cd moderntodo-list
npm install
```

### Start Metro bundler
```bash
npm start
```

### Run on Android
```bash
npm run android
```

### Run on iOS (macOS)
```bash
cd ios && bundle install && bundle exec pod install && cd ..
npm run ios
```

## Project Structure

```text
moderntodo-list/
├── App.tsx
├── android/
├── ios/
├── index.js
├── app.json
└── src/
    ├── components/
    │   ├── AppIcon.tsx
    │   ├── EmptyState.tsx
    │   ├── ProgressCard.tsx
    │   ├── TodoItemCard.tsx
    │   └── TodoModal.tsx
    ├── constants/
    │   └── theme.ts
    ├── storage/
    │   └── todoStorage.ts
    └── types/
        └── todo.ts
```
