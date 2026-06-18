# Dynamic Form Builder

A modern, intuitive, no-code form builder application built with the **MERN Stack** (MongoDB, Express, React, Node.js). It allows administrators to effortlessly create, edit, customize, and share dynamic web forms, while effortlessly collecting user submissions and providing data export capabilities.

## 🚀 Features

- **No-Code Form Builder**: Drag-and-drop-like interface to add various input fields (Text, Textarea, Dropdowns, Radio buttons, Checkboxes).
- **Custom Styling**: Define the visual identity of your forms by customizing primary theme colors, typography (font families), and text alignment.
- **Dynamic Layouts**: Keep forms compact by configuring specific fields to be full width or half width, allowing inputs to sit side-by-side.
- **Submission Management**: Track and view all form responses in a clean tabular layout.
- **Data Export**: Instantly download form submission data as a CSV file for offline analysis.
- **Public Form Links**: Generate dedicated, responsive sharing links for end-users to fill out.

## 🛠️ Tech Stack

This project utilizes a split-architecture approach for robust performance and scalability.

- **Frontend (`/client`)**
  - React 18
  - Vite (Build Tool & Dev Server)
  - Tailwind CSS v4 (Styling)
  - React Router v6 (Routing)
  - React Hook Form (Form state management & validation)
  - Lucide React (Icons)
  - PapaParse (CSV generation)

- **Backend (`/server`)**
  - Node.js
  - Express.js
  - MongoDB Atlas
  - Mongoose (Object Data Modeling)

## 📁 Project Structure

```
yogi/
│
├── client/                 # React Frontend application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application routes (Admin, Builder, Public Form)
│   │   ├── App.jsx         # Main router configuration
│   │   └── index.css       # Tailwind entry point
│   ├── vite.config.js      # Vite and API Proxy configuration
│   └── package.json
│
├── server/                 # Node.js Express API
│   ├── models/             # Mongoose schemas (Form, Submission)
│   ├── routes/             # RESTful API endpoints
│   ├── config/             # Database connection setup
│   ├── index.js            # Express server entry point
│   └── package.json
│
└── README.md
```

## ⚙️ Local Development Setup

To run this application locally, you will need two terminal windows—one for the backend and one for the frontend.

### Prerequisites
- Node.js installed (v18+ recommended)
- A MongoDB Atlas account and connection URI

### 1. Backend Server Setup
Open a terminal and navigate to the `server` directory:

```bash
cd server
```

Install the dependencies:
```bash
npm install
```

Configure your environment variables:
1. Create a `.env` file in the `server` directory.
2. Add your MongoDB connection string and desired port:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/formbuilder?retryWrites=true&w=majority
   ```

Start the backend development server:
```bash
npm run dev
```
*(The server will start on `http://localhost:5000`)*

### 2. Frontend Application Setup
Open a second terminal window and navigate to the `client` directory:

```bash
cd client
```

Install the dependencies:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```
*(The frontend will start on `http://localhost:5173`)*

## 🌐 Usage

1. Open `http://localhost:5173/admin` in your browser to access the Admin Dashboard.
2. Click **Create your first form** to open the builder.
3. Use the sidebar to inject fields and customize styling.
4. Save the form and return to the dashboard.
5. Click the **Eye icon** to view the live public form, or the **Copy icon** to get a shareable link.
6. Once users submit data, click the **Bar Chart icon** to view submissions and export them to CSV.
