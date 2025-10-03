# Palestine Heritage Project

A web application showcasing Palestine's rich history, geography, and cultural heritage using modern web technologies.

## Technology Stack
- Backend: Flask, SQLite
- Frontend: React, Tailwind CSS
- Mapping: Leaflet
- Animations: Framer Motion

## Features
- Interactive Palestine map with major cities
- Historical timeline from Ancient to Modern times
- Cultural heritage sections (cuisine, music, traditional dress)
- Palestine & Olive Trees section
- Responsive design with smooth animations
- Palestinian flag color scheme

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 14+
- Git

### Backend Setup
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
# source venv/bin/activate
pip install -r requirements.txt
python app.py
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Project Structure
```
palestine-heritage/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── venv/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── tests/
│   └── test_app.py
└── README.md
```

## Git Workflow
This project follows a specific Git workflow with 5 commits:
1. Initial Setup
2. Main Page + History
3. Gaza Branch Features
4. Palestine & Olive Trees
5. Final Integration

## Vibe Coding Principles
- Clean code structure
- Meaningful variable names
- Proper documentation
- DRY principle
- Single responsibility

## License
This project is for educational purposes showcasing Palestinian heritage.