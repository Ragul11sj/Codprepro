# CodePrep Pro - Complete Authentication System

A complete full-stack interview preparation platform with MongoDB authentication system.

## 🚀 Project Structure

```
JobPrePro/client 
|   amcat.html
|   aptitude.html
|   coding.html
|   dashboard.html
|   home.html
|   hr.html
|   index.html
|   leaderboard.html
|   login.html
|   register.html
|   roadmap.html
|   test-login.html
|   test-signin.html
|   
+---js
|       aptitude.js
|       auth.js
|       bookmark.js
|       coding.js
|       compiler.js
|       dashboard.js
|       hr.js
|       leaderboard.js
|       roadmap.js
|       utils.js
|
+---lib
|   |   jspdf.min.js
|   |
|   \---codemirror
\---style
        aptitude.css
        coding.css
        dashboard.css
        hr.css
        leaderboard.css
        main.css
        roadmap.css
JobPrePro/server
server
├── config
      db.js
├── controllers
    aptitudecontroller.js
    authcontroller.js
    bookmarkcontroller.js
    codingcontroller.js
    hrcontroller.js
    usercontroller.js
├── middleware
    authmiddleware.js    
├── routes
    aptitude.js
    authroutes.js
    bookmark.js
    coding.js
    hr.js
    user.js
└── models
   bookmark.js
   question.js
   user.js
.env
debug-registration.js
index.js
package-lock.json
package.json
test-auth.js
test-connection.js
testMonga.js
usermanager.js
quick-email-test.html
test-login-fix.html
working-login-test.html
readme.md


## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account (or local MongoDB)
- Modern web browser

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd JobPrePro
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Configure Environment Variables
The `.env` file is already configured. Update if needed:
```env
MONGODB_URI=mongodb+srv://ragul12:mypass123@cluster0.nqgdoab.mongodb.net/project?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

### 4. Test MongoDB Connection
```bash
node test-connection.js
```
You should see: `✅ MongoDB connected successfully with .env credentials`

### 5. Start the Server
```bash
npm start
```
Server will start on: http://localhost:5000

### 6. Open the Application
Navigate to the client folder and open any of these pages in your browser:
- `client/register.html` - User registration
- `client/login.html` - User login
- `client/test-login.html` - Testing interface
- `client/dashboard.html` - Main application

## 🔗 API Endpoints

### Authentication Endpoints

#### Register User
```http
POST /api/register
Content-Type: application/json

{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64a7b123c456d789e012f345",
    "username": "testuser",
    "email": "test@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Login User
```http
POST /api/login
Content-Type: application/json

{
  "username": "test@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64a7b123c456d789e012f345",
    "username": "testuser",
    "email": "test@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Get User Profile (Protected)
```http
GET /api/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Debug: Get All Users
```http
GET /api/debug/users
```

## 🧪 Testing the System

### Method 1: Using the Web Interface
1. Start the server: `npm start`
2. Open `client/register.html` in your browser
3. Register a new user
4. Open `client/login.html` and login with your credentials

### Method 2: Using the Debug Interface
1. Start the server: `npm start`
2. Open `client/test-login.html` in your browser
3. Use the buttons to test registration, login, and user fetching

### Method 3: Using the Command Line
```bash
# Test registration and login programmatically
node debug-registration.js
```

## 📊 Database Schema

### Users Collection
```javascript
{
  "_id": ObjectId("..."),
  "username": "testuser",
  "email": "test@example.com", 
  "passwordHash": "$2b$10$...", // bcrypt hashed password
  "createdAt": Date("2024-01-01T00:00:00.000Z")
}
```

## 🔒 Security Features

1. **Password Hashing**: All passwords are hashed using bcrypt before storage
2. **JWT Tokens**: Secure, stateless authentication tokens with expiration
3. **Environment Variables**: Sensitive data stored in `.env` file
4. **Input Validation**: Server-side validation for all user inputs
5. **CORS Protection**: Configured for secure cross-origin requests
6. **MongoDB Injection Protection**: Using Mongoose ORM with parameterized queries

## 🚀 How to Use in Your Frontend

### Store Authentication Token
```javascript
// After successful login/registration
localStorage.setItem('authToken', data.token);
localStorage.setItem('userData', JSON.stringify(data.user));
```

### Make Authenticated Requests
```javascript
const token = localStorage.getItem('authToken');
const response = await fetch('/api/profile', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
```

### Check if User is Logged In
```javascript
function isLoggedIn() {
  return localStorage.getItem('authToken') !== null;
}
```

## 📱 Frontend Integration

The authentication system seamlessly integrates with your existing frontend:

1. **Login Page**: `client/login.html` - Clean, responsive login form
2. **Registration Page**: `client/register.html` - Comprehensive signup form with validation
3. **Session Management**: Automatic token storage and retrieval
4. **Protected Routes**: Redirect to login if user is not authenticated

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Test connection
node test-connection.js

# Check environment variables
echo $MONGODB_URI  # Linux/Mac
echo %MONGODB_URI% # Windows
```

### Server Won't Start
1. Check if port 5000 is available
2. Verify all dependencies are installed: `npm install`
3. Check the `.env` file exists and has correct values

### Authentication Not Working
1. Check browser console for JavaScript errors
2. Verify API endpoints are responding: `curl http://localhost:5000`
3. Test registration with debug interface: `client/test-login.html`

## 🎯 Next Steps

Your complete authentication system is now ready! You can:

1. **Extend User Schema**: Add more user fields (profile picture, phone, etc.)
2. **Add Password Reset**: Implement forgot password functionality
3. **Social Login**: Add Google/GitHub OAuth integration
4. **Email Verification**: Add email confirmation for new accounts
5. **Role-Based Access**: Implement user roles and permissions
6. **Rate Limiting**: Add API rate limiting for security

## 📞 Support

If you encounter any issues:
1. Check the server logs for error messages
2. Use the debug interface (`client/test-login.html`) to test API endpoints
3. Verify MongoDB connection with `node test-connection.js`

---

**🎉 Your MongoDB authentication system is now fully integrated and ready to use!**