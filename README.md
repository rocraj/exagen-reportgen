# ReportGen Frontend

A modern React application for processing log files and generating reports.

## Features

- 🔐 **Authentication** - Login page with form validation
- 📁 **File Upload** - Drag-and-drop or button-based upload for .txt files
- ⚙️ **Automation** - Process log files to generate CSV and PDF reports
- 📥 **Downloads** - Download generated reports
- 🛡️ **Protected Routes** - Authentication-based navigation guard
- 🎨 **Modern UI** - Built with TailwindCSS

## Tech Stack

- **Vite** - Fast build tool and dev server
- **React 18** - UI library with hooks
- **React Router v6** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Usage

1. **Login**: Navigate to `/login` and enter any email and password (min 6 characters)
2. **Upload**: Drag and drop or select a `.txt` log file
3. **Process**: Click "Run Automation" to process the file
4. **Download**: Download the generated CSV and PDF reports

## Project Structure

```
src/
├── components/
│   ├── FileUpload.jsx      # File upload component with drag-and-drop
│   └── ProtectedRoute.jsx  # Route guard for authentication
├── context/
│   └── AuthContext.jsx     # Authentication context and provider
├── pages/
│   ├── Login.jsx           # Login page
│   └── Home.jsx            # Main home page
├── utils/
│   ├── automation.js       # Mock automation logic
│   └── fileUtils.js        # File handling utilities
├── App.jsx                 # Main app component with routing
├── main.jsx               # App entry point
└── index.css              # Global styles with Tailwind
```

## Features in Detail

### Authentication
- Client-side validation for email and password
- Session persistence using localStorage
- Automatic redirect for unauthenticated users

### File Upload
- Accepts only `.txt` files
- Drag-and-drop support
- File size display
- Replace file option

### Automation
- Mock processing with 2-second delay
- Generates CSV with log analysis
- Generates mock PDF report
- Error handling

### Downloads
- Download CSV reports
- Download PDF reports
- Proper MIME types for file downloads

## License

MIT
