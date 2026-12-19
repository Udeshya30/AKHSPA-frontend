# AKHSPA React Project

A modern, responsive React + Vite application for the AKHSPA Ayurveda Training & Certification platform.

## 🎯 Project Structure

```
frontend/
├── src/
│   ├── components/           # Reusable React components
│   │   ├── Navigation/        # Main navigation component
│   │   │   ├── Navigation.jsx
│   │   │   └── Navigation.scss
│   │   ├── Hero/             # Hero section component
│   │   │   ├── Hero.jsx
│   │   │   └── Hero.scss
│   │   ├── Button/           # Reusable button component
│   │   │   ├── Button.jsx
│   │   │   └── Button.scss
│   │   ├── CourseCard/       # Course card component
│   │   │   ├── CourseCard.jsx
│   │   │   └── CourseCard.scss
│   │   ├── Footer/           # Footer component
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.scss
│   │   ├── PageIntro/        # Page introduction section
│   │   │   ├── PageIntro.jsx
│   │   │   └── PageIntro.scss
│   │
│   ├── pages/                # Page components (each route)
│   │   ├── Home/             # Home page
│   │   │   ├── Home.jsx
│   │   │   └── Home.scss
│   │   ├── Programs/         # Programs listing page
│   │   │   ├── Programs.jsx
│   │   │   └── Programs.scss
│   │   ├── Courses/          # Courses listing page
│   │   │   ├── Courses.jsx
│   │   │   └── Courses.scss
│   │   ├── Certificates/     # Certificates page
│   │   │   ├── Certificates.jsx
│   │   │   └── Certificates.scss
│   │   ├── About/            # About page
│   │   │   ├── About.jsx
│   │   │   └── About.scss
│   │   ├── Contact/          # Contact page
│   │   │   ├── Contact.jsx
│   │   │   └── Contact.scss
│   │   ├── NotFound/         # 404 page
│   │   │   ├── NotFound.jsx
│   │   │   └── NotFound.scss
│   │
│   ├── styles/               # Global styles
│   │   └── index.scss        # Global SCSS with Bootstrap imports
│   │
│   ├── utils/                # Utility functions
│   ├── hooks/                # Custom React hooks
│   ├── context/              # React Context API files
│   ├── assets/               # Static assets
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── App.jsx               # Main App component with routing
│   └── main.jsx              # Entry point
│
├── public/                   # Static files
├── package.json
├── vite.config.js
└── README.md
```

## 🏗️ Industry-Standard Folder Structure

### Components Folder
Each reusable component has its own folder containing:
- **ComponentName.jsx** - React component logic
- **ComponentName.scss** - Component-scoped styles

**Current Components:**
- Navigation - Header with navigation and mobile menu
- Hero - Hero banner section
- Button - Reusable button with variants
- CourseCard - Course display card
- Footer - Footer section
- PageIntro - Page header with breadcrumbs

### Pages Folder
Each page route has its own folder containing:
- **PageName.jsx** - Page component
- **PageName.scss** - Page-specific styles

**Current Pages:**
- Home - Landing page
- Programs - Program listings
- Courses - Course catalog with filters
- Certificates - Certification info
- About - About page
- Contact - Contact form
- NotFound - 404 error page

## 🎨 Styling System

### SCSS Organization
- **Global Variables**: Color palette, typography, spacing
- **Bootstrap Integration**: Responsive grid, utilities
- **Component Styles**: Scoped to component folders
- **Mobile-First Design**: Progressive enhancement

### Color Palette
```scss
--green: #164e3d       // Primary
--dark: #13392f        // Dark variant
--gold: #d7b36a        // Accent
--ink: #1b302a         // Text
--muted: #67776e       // Secondary text
--bg: #f6f8f5          // Background
--line: #e0e7df        // Borders
--white: #fff
```

### Responsive Breakpoints
- **768px**: Tablet/Mobile
- **1024px**: Large tablet
- **1100px**: Desktop
- **1220px**: Max container width

## 🚀 Getting Started

### Prerequisites
- Node.js v14+
- npm or yarn

### Installation

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

### Available Scripts

```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
```

## 📱 Responsive Design

Fully responsive with Bootstrap grid system:
- Mobile-first approach
- Bootstrap 5 grid utilities
- Custom media queries for fine-tuning
- Flexible container widths

## ✨ Key Features

✅ **Modular Architecture** - Easy to maintain and extend  
✅ **Industry-Standard Structure** - Familiar to React developers  
✅ **Responsive Design** - Works on all devices  
✅ **SCSS Styling** - Organized component styles  
✅ **React Router** - Clean client-side routing  
✅ **Bootstrap Integration** - Professional UI framework  
✅ **Accessible** - Semantic HTML and ARIA labels  

## 🔧 Development Workflow

### Adding a New Component

1. Create folder: `src/components/ComponentName/`
2. Create files:
   - `ComponentName.jsx`
   - `ComponentName.scss`
3. Import in your page component

### Adding a New Page

1. Create folder: `src/pages/PageName/`
2. Create files:
   - `PageName.jsx`
   - `PageName.scss`
3. Add route in `App.jsx`:
   ```jsx
   <Route path="/page-name" element={<PageName />} />
   ```

## 📦 Dependencies

- **React 18** - UI library
- **React Router v6** - Routing
- **Vite** - Build tool
- **Bootstrap 5** - CSS framework
- **SCSS** - Preprocessing

## 🎓 Naming Conventions

- **Components**: PascalCase (`Navigation.jsx`)
- **Pages**: PascalCase (`Home.jsx`)
- **CSS Classes**: kebab-case (`.navigation-bar`)
- **Variables**: camelCase (`isActive`)
- **Constants**: UPPER_SNAKE_CASE

## 🌍 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 📞 Getting Help

- Review component examples in existing folders
- Check SCSS media queries for responsive patterns
- Use React DevTools for debugging

---

**AKHSPA © 2024** - Ayurveda Training & Certification Platform
