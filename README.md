# Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Node.js.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between dark and light themes
- **Smooth Animations**: Beautiful animations using Framer Motion
- **Resume Download**: Download resume functionality with loading states
- **Contact Form**: Functional contact form with backend integration
- **Project Showcase**: Display your projects with filtering and search
- **Skills & Experience**: Showcase your skills and work experience
- **Certificates**: Display your certifications and achievements

## Resume Download Functionality

The portfolio includes a robust resume download feature:

- **Direct Download**: Clicking the resume button triggers a direct file download
- **Loading States**: Visual feedback during download with spinner animation
- **Fallback Support**: If download fails, falls back to opening in new tab
- **Multiple Locations**: Download buttons available in navbar and hero section
- **Error Handling**: Proper error handling with console logging

### How it works:

1. User clicks the "Download Resume" or "Resume" button
2. Frontend makes API call to `/api/resume` endpoint
3. Backend serves the PDF file with proper headers for download
4. Browser automatically downloads the file as `resume.pdf`
5. Loading state provides visual feedback during the process

## Tech Stack

### Frontend

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React Icons

### Backend

- Node.js
- Express.js
- Multer (for file uploads)
- CORS
- Helmet (security)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd portfolio
```

2. Install backend dependencies:

```bash
cd backend
npm install
```

3. Install frontend dependencies:

```bash
cd ../frontend
npm install
```

4. Start the backend server:

```bash
cd ../backend
npm start
```

5. Start the frontend development server:

```bash
cd ../frontend
npm run dev
```

6. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
portfolio/
├── backend/
│   ├── data/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── data/
│   │   └── services/
│   └── package.json
└── README.md
```

## Configuration

### Resume File

Place your resume PDF file in `backend/uploads/resume.pdf` to enable the download functionality.

### Personal Information

Update your personal information in `frontend/src/data/personalInfo.ts`:

- Name, role, and description
- Social media links
- Skills and experience
- Projects and certificates

## API Endpoints

- `GET /api/resume` - Download resume PDF
- `GET /api/resume/info` - Get resume file information
- `POST /api/contact` - Submit contact form
- `GET /api/projects` - Get projects list
- `POST /api/admin/login` - Admin login

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
