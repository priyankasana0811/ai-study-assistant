# AI Study Assistant

An AI-powered full-stack web application that helps students
learn concepts, explore topics, and generate educational
answers using Google Gemini AI.

## 🌐 Live Demo

[Launch AI Study Assistant](https://ai-study-assistant-ruby-one.vercel.app/)

- Frontend Hosting: Vercel
- Backend Hosting: Render
- AI Integration: Google Gemini API

Note: The backend uses Render's free tier.
The first request may take longer due to a cold start.

## Features

- AI-powered question answering
- Markdown-formatted AI responses
- Conversation history during the current session
- Clear History functionality
- Input validation and character counter
- Animated loading spinner
- API timeout and error handling
- AI response validation
- Responsive desktop, tablet, and mobile interface

## Project Screenshots

### Homepage

![AI Study Assistant Homepage](screenshots/homepage.png)

### AI-Generated Answer

![AI Generated Answer](screenshots/ai-response.png)

### Mobile Responsive View (375px)

![Mobile Responsive View](screenshots/mobile-view.png)


## Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Markdown

### Backend
- Python
- FastAPI
- Uvicorn

### Artificial Intelligence
- Google Gemini API

### Development Tools
- Visual Studio Code
- Git
- GitHub

## Application Architecture

```text
User (Browser)
      |
      v
React Frontend (Vercel)
      |
      | REST API
      v
FastAPI Backend (Render)
      |
      v
Google Gemini API
```

The frontend sends user questions to the FastAPI
backend through a REST API. The backend communicates
with Google Gemini AI and returns the generated
answer to the frontend.


The frontend sends questions to the backend using a REST API.
The backend communicates with Gemini and returns the
generated answer to the frontend.


## Project Structure

    ai-study-assistant/
    ├── backend/
    │   ├── main.py
    │   └── requirements.txt
    ├── frontend/
    │   ├── src/
    │   │   ├── App.jsx
    │   │   └── App.css
    │   └── package.json
    ├── screenshots/
    │   ├── homepage.png
    │   ├── ai-response.png
    │   └── mobile-view.png
    ├── .gitignore
    └── README.md


## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Backend welcome message |
| POST | /ask | Generate an AI answer |
| GET | /docs | Interactive API documentation |

## Installation and Setup

### Prerequisites

- Python 3.13
- Node.js 22
- npm
- Git
- Google Gemini API key

### Backend Setup

Open a terminal in the project root directory.

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Create a `.env` file inside the backend folder and add:

```env
GEMINI_API_KEY=your_api_key_here
```

Replace the placeholder with your own Gemini API key.

Start the backend server:

```powershell
python -m uvicorn main:app --reload
```

Backend URL: http://127.0.0.1:8000/

API Documentation: http://127.0.0.1:8000/docs

### Frontend Setup

Open another terminal in the project root directory.

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173/

### Using the Application

1. Start both the backend and frontend servers.
2. Open the frontend URL in your browser.
3. Enter a question in the question field.
4. Click the Generate AI Answer button.
5. View the AI-generated answer and conversation history.

### Security Note

Never share or commit your actual Gemini API key.
The `.env` file must be excluded from version control.


## Learning Outcomes

- Full-stack application development
- React state management
- REST API development and integration
- Gemini AI integration
- Asynchronous JavaScript programming
- Error handling and input validation
- Responsive web design
- Git and GitHub version control

## Future Enhancements

- User authentication and login
- Database integration
- Persistent conversation history
- Context-aware AI conversations
- Automated testing
- Improved security and scalability

## Author

Sana Priyanka

B.Tech Computer Science Engineering (Cybersecurity)

Aarupadai Veedu Institute of Technology

Expected Graduation: 2028


