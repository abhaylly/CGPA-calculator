# CGPA Master - Project Structure

## Complete Project Overview

```
cgpa-master/
│
├── 📄 Configuration Files
│   ├── package.json                 # Project dependencies and scripts
│   ├── tsconfig.json               # TypeScript configuration
│   ├── tailwind.config.ts           # Tailwind CSS configuration
│   ├── postcss.config.ts            # PostCSS configuration
│   ├── next.config.ts              # Next.js configuration
│   ├── vercel.json                 # Vercel deployment config
│   ├── docker-compose.yml          # Docker compose setup
│   ├── Dockerfile                  # Production Docker image
│   ├── Dockerfile.dev              # Development Docker image
│   ├── .nvmrc                      # Node version specification
│   ├── .prettierrc                 # Code formatting rules
│   ├── .eslintrc.json              # ESLint configuration
│   ├── .gitignore                  # Git ignore rules
│   └── .env.example                # Environment variables example
│
├── 📁 Source Code (app/)
│   ├── globals.css                 # Global styles and animations
│   ├── layout.tsx                  # Root layout component
│   ├── page.tsx                    # Home page
│   │
│   ├── 📁 (calculators)/           # Grouped calculator routes
│   │   ├── cgpa-calculator/
│   │   │   └── page.tsx            # Current CGPA Calculator
│   │   ├── gpa-calculator/
│   │   │   └── page.tsx            # Semester GPA Calculator
│   │   ├── target-cgpa/
│   │   │   └── page.tsx            # Target CGPA Calculator
│   │   ├── improvement-planner/
│   │   │   └── page.tsx            # Improvement Planner
│   │   └── grade-converter/
│   │       └── page.tsx            # Grade Converter
│   │
│   ├── 📁 about/
│   │   └── page.tsx                # About page
│   │
│   └── 📁 contact/
│       └── page.tsx                # Contact page
│
├── 📁 Components (components/)
│   ├── 📁 ui/                      # Reusable UI components
│   │   ├── button.tsx              # Button component
│   │   ├── input.tsx               # Input field component
│   │   ├── label.tsx               # Label component
│   │   ├── card.tsx                # Card container components
│   │   └── select.tsx              # Select dropdown component
│   │
│   └── 📁 layout/                  # Layout components
│       ├── navigation.tsx          # Top navigation bar
│       └── footer.tsx              # Footer component
│
├── 📁 Hooks (hooks/)
│   └── use-theme.ts                # Theme management hook
│
├── 📁 Library (lib/)
│   ├── calculations.ts             # Core calculation functions
│   ├── constants.ts                # Constants and configuration
│   ├── types.ts                    # TypeScript type definitions
│   ├── config.ts                   # Application configuration
│   └── utils.ts                    # Utility functions
│
├── 📁 Public Assets (public/)
│   ├── robots.txt                  # SEO robots file
│   └── sitemap.xml                 # XML sitemap for SEO
│
├── 📁 GitHub (..github/)
│   └── workflows/
│       └── ci-cd.yml               # CI/CD pipeline configuration
│
├── 📚 Documentation Files
│   ├── README.md                   # Main documentation
│   ├── QUICK_START.md              # Quick start guide
│   ├── DEPLOYMENT.md               # Deployment guide
│   ├── CHANGELOG.md                # Version history
│   ├── CONTRIBUTING.md             # Contributing guidelines
│   ├── LICENSE                     # MIT License
│   └── PROJECT_STRUCTURE.md        # This file
│
└── 📋 Development Files
    ├── .gitignore                  # Git ignore patterns
    ├── .prettierrc                 # Prettier config
    ├── .eslintrc.json              # ESLint config
    └── .nvmrc                      # Node version


## File Descriptions

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Node dependencies, scripts, project metadata |
| `tsconfig.json` | TypeScript compiler options |
| `tailwind.config.ts` | Tailwind CSS theme and plugins |
| `postcss.config.ts` | PostCSS transformations |
| `next.config.ts` | Next.js framework options |
| `vercel.json` | Vercel deployment configuration |
| `docker-compose.yml` | Docker services setup |
| `Dockerfile` | Production Docker image |
| `.nvmrc` | Node version for NVM |
| `.prettierrc` | Code formatting rules |
| `.eslintrc.json` | Linting rules |

### Application Structure

#### Pages (app/)
- **Home (`page.tsx`)**: Landing page with features and CTA
- **CGPA Calculator**: Calculate overall CGPA
- **GPA Calculator**: Calculate semester GPA
- **Target CGPA**: Find required GPA for target
- **Improvement Planner**: Get improvement strategies
- **Grade Converter**: Convert between grades
- **About (`about/page.tsx`)**: Company information
- **Contact (`contact/page.tsx`)**: Contact form

#### Components (components/)
- **UI Components**: Reusable button, input, card, label, select
- **Layout Components**: Navigation and footer
- **Custom Components**: Specialized calculator interfaces

#### Core Logic (lib/)
- **calculations.ts**: All calculation functions
- **constants.ts**: Grading scales, navigation items
- **types.ts**: TypeScript interfaces and types
- **config.ts**: Application configuration
- **utils.ts**: Helper functions for storage, PDF export

### Key Features by File

| Feature | Location |
|---------|----------|
| CGPA Calculation | `lib/calculations.ts` |
| Local Storage | `lib/utils.ts` |
| PDF Export | `lib/utils.ts` |
| Grading Scale | `lib/constants.ts` |
| Theme Toggle | `hooks/use-theme.ts` |
| Navigation | `components/layout/navigation.tsx` |
| Styling | `app/globals.css` |

## Dependencies Overview

### Core
- `next@15` - React framework
- `react@19` - UI library
- `typescript@5` - Type safety

### UI/Styling
- `tailwindcss@3` - Utility-first CSS
- `shadcn/ui` - Component library
- `lucide-react` - Icons

### Animations
- `framer-motion@11` - Motion library

### Data Visualization
- `recharts@2` - Chart library

### Export
- `jspdf@2` - PDF generation
- `html2canvas@1` - HTML to image

## Environment Variables

### Development
```env
NEXT_PUBLIC_APP_NAME=CGPA Master
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Production
```env
NEXT_PUBLIC_APP_NAME=CGPA Master
NEXT_PUBLIC_APP_URL=https://cgpa-master.vercel.app
```

## Build Output

After `npm run build`:
- `.next/` - Optimized production build
- All assets are minified
- Static pages are pre-rendered
- Dynamic pages are optimized for ISR

## File Statistics

- **Total Files**: 60+
- **TypeScript Files**: 30+
- **CSS Files**: 1
- **Config Files**: 12+
- **Documentation**: 6 files
- **Lines of Code**: 5000+

## Deployment Structure

### Vercel
- Automatic deployment on git push
- Environment variables in Vercel dashboard
- Serverless functions for API

### Docker
- Multi-stage build for optimization
- Alpine base image for small size
- Health checks configured

### Traditional VPS
- PM2 process management
- Nginx reverse proxy
- SSL with Let's Encrypt

## Testing & Quality

- ESLint for code quality
- Prettier for formatting
- TypeScript for type safety
- GitHub Actions for CI/CD

---

**Last Updated**: 2024-01-15

For more information, see [README.md](./README.md)
