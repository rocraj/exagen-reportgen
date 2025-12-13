# Exagen ReportGen

This app parses CLI log text into HTML tables and sections using a configurable command reference. It is built with Vite + React + Tailwind and supports Firebase Hosting.

## Command Configuration

Commands are defined in `src/utils/cmd_ref.js`. Each entry specifies markers and may include parsing levels:

```
{
  "Header": "5GNR CELL STATUS",
  "Start Point": "print $Siteid:Mixed Mode CELL STATUS START",
  "End Point": "print $Siteid:Mixed Mode CELL STATUS END",
  levels: [
    { level: 1, parser: 'semicolon-table', options: { headerAfterDots: { requireMO: true }, siteIdPrompt: true, delimiter: ';', trimQuotes: true } }
  ]
}
```

If `levels` is omitted, level 1 defaults to the `semicolon-table` parser.

## Parser Registry

The parser registry lives in `src/utils/parsers/index.js`.

- `runCommand(text, cmd, levelSpec)` runs the parser specified by `levelSpec.parser` with `levelSpec.options`.
- Level 1 parser (`semicolon-table`) is implemented in `src/utils/parsers/level1.js` and supports:
  - `headerAfterDots.requireMO`: require the header line after a dots line to contain `MO`.
  - `siteIdPrompt`: prepend siteID extracted from the last prompt line ending with `>`.
  - `delimiter`: default `;`.
  - `trimQuotes`: remove surrounding quotes.

## Using in UI

Home page calls `level1_generation_from_cmd(text, cmd)`. It will:

- Prefer `cmd.levels` to pick level 1 config.
- Fall back to default semicolon parser if `levels` is not present.

## Extending for Level 2/3

1. Add a new parser and register it in `parsers/index.js`:
```
import { registerParser } from './parsers/index.js';
registerParser('group-by', (text, cmd, options) => { /* ... */ });
```
2. Add a level entry to the command:
```
levels: [
  { level: 1, parser: 'semicolon-table', options: { /* ... */ } },
  { level: 2, parser: 'group-by', options: { by: 'MO', metrics: { count: '*' } } }
]
```
3. Update the UI to call `runCommand` with the desired level.

## Dev

```
npm install
npm run dev
```

## Build & Deploy (Firebase Hosting)

```
npm run build
firebase deploy --only hosting
```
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
