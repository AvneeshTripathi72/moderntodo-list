# Modern Todo List

A React Native (Expo + TypeScript) task manager app with a clean modern UI, categories, priorities, search, filtering, light/dark theme toggle, and persistent local storage.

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

## Getting Started

```bash
cd moderntodo-list
npm install
npm start
```

From the Expo CLI menu you can press:
- `i` to open in the iOS Simulator
- `a` to open in the Android Emulator
- `w` to open in a web browser
- Or scan the QR code with the **Expo Go** app on your phone.

## Project Structure

```text
moderntodo-list/
├── App.tsx
├── app.json
├── src/
│   ├── components/
│   │   ├── EmptyState.tsx
│   │   ├── ProgressCard.tsx
│   │   ├── TodoItemCard.tsx
│   │   └── TodoModal.tsx
│   ├── constants/
│   │   └── theme.ts
│   ├── storage/
│   │   └── todoStorage.ts
│   └── types/
│       └── todo.ts
└── assets/
```
