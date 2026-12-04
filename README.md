# Darshan — Personal Portfolio Website

A modern, responsive, production-ready **Full-Stack Personal Portfolio Website** built with **HTML5, CSS3, JavaScript, Bootstrap 5**, **Python Flask**, and **MongoDB**.

---

## Features

- **Hero Section**: Professional introduction for **Darshan (Full Stack Developer)**, developer portrait, typing role animation, **Download Resume** (`Darshan_Resume.pdf`), and **Contact Me** smooth-scroll CTA.
- **About Section**: Personal bio, career objective, and technical interests.
- **Skills Section**: Interactive category filter (`All`, `Frontend`, `Backend`, `Database`) with animated progress bars and skill cards for **HTML5, CSS3, Bootstrap 5, JavaScript, Python, Flask, MySQL, and MongoDB**.
- **Projects Showcase**: Showcases **AutoCare Management System**, **Online Job Portal**, **Explore India Tourism Website**, and **AI-Powered Smart Factory Advisor** with category filtering, project previews, tech badges, GitHub links, and an interactive **Live Demo** preview modal.
- **Editable Education Section**: Timeline of academic milestones that can be customized directly in `frontend/js/data.js` or edited live in the browser via the **Edit Education Details** modal (saved in `localStorage` with JSON export).
- **Certifications Section**: Filterable **Internship Certificates** and **Technical Workshops** with a certificate verification modal.
- **Contact Form (Flask + MongoDB)**: Client-side and server-side validation, loading states, success/error alerts, live API health badge, and persistent storage in MongoDB (`contacts` collection).
- **Dark & Light Mode**: Persistent theme toggle synced with Bootstrap 5.3 (`data-bs-theme`) and smooth CSS transitions.

---

## Project Structure

```text
personal-portfolio-website/
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── Procfile
│   ├── render.yaml
│   ├── requirements.txt
│   ├── app.py
│   ├── config.py
│   ├── db.py
│   ├── routes.py
│   ├── validators.py
│   └── tests/
│       └── test_api.py
└── frontend/
    ├── index.html
    ├── netlify.toml
    ├── vercel.json
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── config.js
    │   ├── data.js
    │   ├── theme.js
    │   ├── animations.js
    │   └── main.js
    └── assets/
        ├── Darshan_Resume.pdf
        └── images/
            ├── profile.svg
            ├── autocare.svg
            ├── job-portal.svg
            ├── explore-india.svg
            └── smart-factory.svg
```

---

## How to Run the Project in VS Code

### 1. Open in VS Code
1. Launch **Visual Studio Code**.
2. Click **File → Open Folder...** and select `personal-portfolio-website`.
3. Recommended VS Code extensions:
   - **Python** (`ms-python.python`)
   - **Live Server** (`ritwickdey.LiveServer`) *(optional, if running frontend separately)*

### 2. Set Up the Python Backend
Open the integrated terminal in VS Code (`Ctrl + ~`) and run:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

*(On macOS/Linux, activate with `source .venv/bin/activate`.)*

### 3. Configure Environment Variables (MongoDB)
Create `backend/.env` from the template:

```powershell
Copy-Item .env.example .env
```

Edit `backend/.env` and set `MONGO_URI`:
- **Local MongoDB**:
  ```env
  MONGO_URI=mongodb://localhost:27017/portfolio_db
  ```
- **MongoDB Atlas (Recommended)**:
  ```env
  MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/portfolio_db?retryWrites=true&w=majority
  ```

### 4. Start the Application
**Option A — Unified Full-Stack Server (Recommended):**
From `backend/` (with `.venv` activated):
```powershell
python app.py
```
Open your browser at **http://127.0.0.1:5000**. Flask serves both the frontend UI and `/api/*` endpoints on port `5000`.

**Option B — VS Code Live Server + Flask API:**
1. Keep `python app.py` running in the terminal on port `5000`.
2. Right-click `frontend/index.html` in VS Code and select **Open with Live Server** (runs on `http://127.0.0.1:5500`).
3. `frontend/js/config.js` automatically detects localhost and sends API requests to `http://127.0.0.1:5000`.

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Returns API status and MongoDB connectivity (`connected` / `unavailable`). |
| `POST` | `/api/contact` | Validates `name`, `email`, `subject`, `message` and saves submission to MongoDB `contacts` collection. |
| `GET` | `/api/messages` | Lists stored contact submissions (requires `X-Admin-Key` header matching `ADMIN_API_KEY`). |

---

## Running Backend Tests

From the `backend/` directory with `.venv` active:

```powershell
python -m unittest discover -s tests -v
```

---

## Production Deployment Guide

### Step 1: Database — MongoDB Atlas
1. Create a free M0 cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under **Database Access**, create a database user and save the username/password.
3. Under **Network Access**, allow Render outbound IPs (or `0.0.0.0/0` for initial setup).
4. Copy the Python driver connection string (`mongodb+srv://...`).

### Step 2: Backend — Render
1. Push this repository to GitHub.
2. In [Render](https://render.com), click **New → Web Service** (or **Blueprint** using `backend/render.yaml`).
3. Set **Root Directory** to `backend`.
4. **Build Command**: `pip install -r requirements.txt`
5. **Start Command**: `gunicorn app:app --bind 0.0.0.0:$PORT --workers 2 --timeout 60`
6. Add Environment Variables:
   - `FLASK_ENV` = `production`
   - `FLASK_DEBUG` = `false`
   - `MONGO_URI` = your MongoDB Atlas URI
   - `MONGO_DB_NAME` = `portfolio_db`
   - `CORS_ORIGINS` = `https://your-portfolio.netlify.app,https://your-portfolio.vercel.app`
   - `ADMIN_API_KEY` = a strong random secret string
7. Copy your live Render URL (e.g., `https://darshan-portfolio-backend.onrender.com`).

### Step 3: Frontend — Netlify or Vercel
1. Open `frontend/js/config.js` and update `PRODUCTION_API_URL` to your live Render URL.
2. **Netlify**:
   - Connect your GitHub repo and set **Base directory / Publish directory** to `frontend`.
   - `frontend/netlify.toml` handles security headers and routing automatically.
3. **Vercel**:
   - Import your GitHub repo and set **Root Directory** to `frontend`.
   - `frontend/vercel.json` handles clean URLs and security headers automatically.

---

## Customization Tips

- **Profile Photo**: Replace `frontend/assets/images/profile.svg` with your own photo (or update the `<img src="...">` in `frontend/index.html`).
- **Resume**: Replace `frontend/assets/Darshan_Resume.pdf` with your latest CV PDF.
- **Projects / Skills / Education / Certifications**: Edit `frontend/js/data.js` or use the built-in **Edit Education Details** modal in the UI.
