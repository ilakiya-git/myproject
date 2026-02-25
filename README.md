# Sign Kit - AI-Powered Sign Language Application

## Project Structure
```
AI-Powered-Sign-Language/
├── client/          # React frontend
├── server/          # Node.js backend
└── setup.bat        # Quick setup script
```

## Quick Start

### Option 1: Automated Setup (Windows)
```bash
setup.bat
```

### Option 2: Manual Setup

#### Backend
```bash
cd server
npm install
npm run seed    # Seed database with initial users
npm start       # Start on port 5000
```

#### Frontend
```bash
cd client
npm install
npm start       # Start on port 3000
```

## Features

### Existing Features
- Sign language conversion
- Learning modules
- Video tutorials

### New Community Feature
✅ User profiles with online/offline status
✅ Real-time chat messaging
✅ MongoDB database integration
✅ Socket.io for instant messaging
✅ RESTful API
✅ Responsive UI

## Technology Stack

### Frontend
- React 17
- Bootstrap 5
- Axios
- Socket.io Client
- React Router

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- Socket.io
- CORS

## Environment Setup

### Prerequisites
1. Node.js (v14+)
2. MongoDB (local or Atlas)
3. npm or yarn

### Configuration

**Backend (.env):**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/signkit
```

**Frontend (config.js):**
```javascript
export const communityURL = 'http://localhost:5000/api'
```

## Running the Application

1. **Start MongoDB**
   - Windows: MongoDB service should be running
   - Or use MongoDB Atlas cloud

2. **Start Backend**
   ```bash
   cd server
   npm start
   ```

3. **Start Frontend**
   ```bash
   cd client
   npm start
   ```

4. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - Community: http://localhost:3000/sign-kit/community

## API Documentation

See `server/README.md` for detailed API documentation.

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

MIT License
