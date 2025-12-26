# Product Inventory Management System

A full-stack web application for managing product stock, featuring a **Django REST Framework** backend and a **React** frontend built with **Material UI**.

## 📁 Project Structure

* **backend/**: Django REST Framework API and SQLite database.
* **frontend/**: React.js SPA (Single Page Application) built with MUI.

### Clone the repository
```bash
git clone [https://github.com/AmalSanthosh1403/product_inventory.git](https://github.com/AmalSanthosh1403/product_inventory.git)
cd product_inventory

## 🛠 Tech Stack
- **Backend:** Python, Django, Django REST Framework
- **Frontend:** React, Material UI (MUI), Axios
- **Database:** SQLite (Development)

---

## 🚀 Installation & Setup

### 1. Backend Setup
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate | Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start