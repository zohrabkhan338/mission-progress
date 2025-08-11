# Mission Progress Task

A full-stack app for tracking user mission progress, XP, and gamified actions.

## Features

- User authentication (signup/login with JWT)
- Missions with XP and progress tracking
- Responsive frontend with React, Redux, and mission progress UI
- Backend with Node.js, Express, MongoDB

## Getting Started

### Prerequisites

- **MongoDB**:  
  You need a running MongoDB instance (local or cloud, e.g. [MongoDB Atlas](https://www.mongodb.com/atlas/database)).
  - For local: [Install MongoDB Community Edition](https://docs.mongodb.com/manual/installation/)
  - For cloud: Create a free cluster on Atlas and get your connection string.

### Backend

1. Copy `example.env` to `.env` and fill in your values (including your MongoDB connection string).
2. Install dependencies:
   ```
   npm install
   ```
3. Start the backend:
   ```
   npm run dev
   ```

### Frontend

1. Copy `example.env` to `.env` and fill in your values.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the frontend:
   ```
   npm run dev
   ```

## Folder Structure

- `mission-progress-backend`: Node.js/Express/MongoDB backend
- `mission-progress-frontend`: React/Redux frontend

## Missions

- Send 3 DMs
- Share with friends
- Regular Customer (login 3 times)
- (Add more in `seedMissions.ts`)

### Mission Setup Notes

- **Test missions** are stored in the database and are initially set via the `seedMissions.ts` file in the backend.
- If you want to change or add missions, update the `seedMissions.ts` file and re-run the backend to seed the new missions.
- **Important:**  
  If you change mission names in `seedMissions.ts`, you must also update the mission names in the frontend constants (`src/utils/constants.ts`) to keep everything in sync.
