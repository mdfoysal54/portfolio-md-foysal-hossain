# Md. Foysal Hossain — Portfolio

A full-stack personal portfolio built with **React** (frontend) and **Django REST Framework** (backend).

---

## 🚀 Quick Start

### Backend (Django)

```bash
cd backend

# Create a virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py makemigrations
python manage.py migrate

# (Optional) Create an admin user to manage projects via /admin
python manage.py createsuperuser

# Start the server
python manage.py runserver
```

Backend runs at: http://localhost:8000

API Endpoints:
- GET  http://localhost:8000/api/projects/   — list all projects
- POST http://localhost:8000/api/contact/    — send a contact message

---

### Frontend (React)

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm start
```

Frontend runs at: http://localhost:3000

---

## 📁 Project Structure

```
portfolio-project/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   └── api/
│       ├── models.py       ← Project & Contact models
│       ├── serializers.py  ← DRF serializers
│       ├── views.py        ← API views
│       ├── urls.py         ← API routes
│       └── admin.py        ← Admin panel config
│
└── frontend/
    ├── package.json
    └── src/
        ├── App.js
        ├── App.css
        ├── index.js
        ├── index.css
        └── components/
            ├── Navbar.js / .css
            ├── Hero.js / .css
            ├── About.js / .css
            ├── Skills.js / .css
            ├── Projects.js / .css
            ├── Contact.js / .css
            └── Footer.js / .css
```

---

## ✨ Features

- Responsive design — works on mobile, tablet, and desktop
- Animated hero section with typewriter effect
- Skill bars with animated fill
- Projects fetched from Django API (with static fallback)
- Contact form that saves messages to the database
- Smooth scroll navigation
- Django Admin panel to add/edit projects

---

## 🛠️ Tech Stack

| Layer    | Tech                              |
|----------|-----------------------------------|
| Frontend | React 18, Axios, react-simple-typewriter |
| Backend  | Django 4, Django REST Framework   |
| Database | SQLite (dev) — swap for PostgreSQL in prod |
| Styling  | Pure CSS with CSS variables       |

---

## 📝 Adding Projects via Admin

1. Run the backend and go to http://localhost:8000/admin
2. Log in with your superuser credentials
3. Click **Projects → Add Project**
4. Fill in title, description, tech stack, and optional URLs
5. Save — they'll appear live on the frontend immediately
