# Pictionary – Frontend

A simple web application for playing Pictionary in real-time rooms.

## Features

- Real-time chat with multiple users
- Join and switch between rooms
- Draw on a shared canvas in a given room
- User list and room list display
- System messages and notifications

Currently, there is no implementation for drawing queue, displaying points table or guessing words.

## Project Structure

```
src/
  App.jsx
  index.js
  global.css
  api/
    canvasApi.js
    chatApi.js
  components/
    Canvas/
      CanvasLayout.jsx
      CanvasBoard/
      Toolbar/
    Chat/
      ChatLayout.jsx
      Message/
      NewMessageArea/
      SystemMessage/
    RoomsList/
    TopBar/
    UsersList/
  context/
    LobbyContext.jsx
  hooks/
    useCanvas.js
    useChat.js
    useLobby.js
    useSocket.js
  layouts/
    LoggedLayout/
    UnloggedLayout/
  utils/
    canvasDrawing.js
    canvasUtils.js
    helpers/
      trimString.js
```

## Getting Started

1. Clone the repository.
2. Install dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Requirements

- Node.js >= 18
- npm >= 9

## Technologies Used

- React
- styled-components
- react-use-websocket

## TODO

- Implement drawing queue (only one player draws at a time)
- Points system for users
- Add authentication
- Improve error handling and notifications
- Mobile responsiveness