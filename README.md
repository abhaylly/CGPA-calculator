# CGPA Master - Smart College GPA Calculator

A modern, responsive web application for college students to calculate and manage their CGPA, GPA, and academic improvement planning.

## Features

### 🎓 Core Calculators

1. **Current CGPA Calculator**
   - Calculate overall CGPA based on completed semesters and total credits
   - Instant results with detailed breakdown

2. **Semester GPA Calculator**
   - Add unlimited subjects with credits and grades
   - Automatic GPA calculation
   - Subject-wise breakdown visualization

3. **Target CGPA Calculator**
   - Find required GPA for target CGPA
   - Determine achievability of academic goals
   - Semester-by-semester requirements

4. **CGPA Improvement Planner**
   - Multiple improvement strategies (Easy, Moderate, Aggressive)
   - Visual comparison charts
   - Semester-wise targets

5. **Grade Converter**
   - Convert between percentages, GPA, and CGPA
   - Standard grading scale reference
   - Instant conversion

### ✨ User Experience Features

- **Modern Design**: Beautiful glassmorphism UI with smooth animations
- **Dark Mode**: Built-in dark/light theme switcher
- **Mobile Responsive**: Works seamlessly on all devices
- **Local Storage**: All calculations saved locally on your device
- **Export to PDF**: Download your results as PDF
- **Copy Results**: Quick sharing of calculation results
- **Lightning Fast**: Optimized performance with instant calculations

### 🔒 Privacy & Security

- 100% client-side calculations
- No data sent to servers
- All data stored locally on your device
- No tracking or analytics
- Free to use, no registration required

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **PDF Export**: jsPDF + html2canvas

## Installation

### Prerequisites

- Node.js 18+ and npm/yarn installed

### Local Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cgpa-master
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## Development

### Project Structure

```
cgpa-master/
├── app/
│   ├── (calculators)/
│   │   ├── cgpa-calculator/
│   │   ├── gpa-calculator/
│   │   ├── target-cgpa/
│   │   ├── improvement-planner/
│   │   └── grade-converter/
│   ├── about/
│   ├── contact/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── card.tsx
│   │   └── select.tsx
│   └── layout/
│       ├── navigation.tsx
│       └── footer.tsx
├── lib/
│   ├── calculations.ts
│   ├── constants.ts
│   ├── types.ts
│   └── utils.ts
├── public/
│   └── robots.txt
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.ts
└── next.config.ts
```

### Available Scripts

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# TypeScript type checking
npm run type-check

# ESLint
npm run lint
```

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Automatic Deployment**
   - Every push to main will trigger automatic deployment
   - Your app is live at `https://your-project.vercel.app`

### Deploy to Other Platforms

#### Netlify
1. Build: `npm run build`
2. Publish directory: `.next`
3. Connect your repository and deploy

#### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Features Details

### Current CGPA Calculator
- Input: Current CGPA, Completed Semesters, Total Credits
- Output: Overall CGPA with message
- Storage: Saves to localStorage

### Semester GPA Calculator
- Add unlimited subjects
- Input per subject: Name, Credits, Grade
- Automatic GPA calculation
- Subject-wise breakdown
- Storage: Saves all subjects

### Target CGPA Calculator
- Input: Current CGPA, Credits, Target CGPA, Remaining Semesters, Credits/Semester
- Output: Required GPA, Achievability, Message
- Handles edge cases (impossible targets)

### Improvement Planner
- Input: Current CGPA, Desired CGPA
- Output: Three scenarios with semester-wise targets
- Visual chart comparison
- Achievability indicators

### Grade Converter
- Supports 4 conversion types
- Standard grading scale reference
- Instant conversions
- Grade recommendations

## Grading Scale

| Grade | Percentage | GPA |
|-------|-----------|-----|
| O     | 90-100%   | 10  |
| A+    | 85-89%    | 9.5 |
| A     | 80-84%    | 9   |
| B+    | 75-79%    | 8.5 |
| B     | 70-74%    | 8   |
| C     | 60-69%    | 7   |
| D     | 50-59%    | 6   |
| F     | 0-49%     | 0   |

## Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- ✅ Fully optimized for production
- ✅ Zero external API calls
- ✅ Client-side only calculations
- ✅ Minimal bundle size
- ✅ Fast loading times

## SEO

- ✅ Fully SEO optimized
- ✅ Meta tags and descriptions
- ✅ Open Graph tags
- ✅ robots.txt configured
- ✅ Sitemap support
- ✅ Mobile-friendly

## Accessibility

- ✅ WCAG 2.1 compliant
- ✅ Keyboard navigation
- ✅ Screen reader support
- ✅ Semantic HTML
- ✅ Focus indicators

## License

This project is open source and available under the MIT License.

## Support

For support, issues, or suggestions:
- Email: contact@cgpamaster.com
- GitHub: [Submit an issue](https://github.com/yourusername/cgpa-master/issues)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Downloadable results
- [ ] Multi-language support
- [ ] Cloud sync for accounts
- [ ] Comparison with peers
- [ ] Study planner integration
- [ ] Scholarship eligibility checker

## Changelog

### v1.0.0 - Initial Release
- All core calculators
- Dark mode support
- PDF export
- Local storage
- Fully responsive design

## Acknowledgments

- Built with Next.js and TypeScript
- UI Components from shadcn/ui
- Icons from Lucide React
- Charts from Recharts
- Styling with Tailwind CSS

---

**Made with ❤️ by students, for students**
