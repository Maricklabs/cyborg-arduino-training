# CybOrg Arduino Training Website

A comprehensive Next.js website for Arduino training sessions featuring step-by-step tutorials, code snippets, and installation guides.

## 🚀 Features

- **Interactive Tutorials**: Detailed guides for two Arduino projects
  - Project 1: Interactive Push-Button Light Switch
  - Project 2: Autonomous Obstacle Light (Traffic Light System)
- **Code Snippets**: Copy-ready Arduino code with syntax highlighting
- **Setup Guide**: Complete Arduino IDE installation instructions for Windows, macOS, and Linux
- **Mobile Responsive**: Fully optimized for desktop, tablet, and mobile devices
- **Dark Mode Support**: Automatic dark/light theme based on system preferences

## 📚 Projects Covered

### Project 1: Interactive Push-Button Light Switch
Learn basic digital I/O by controlling an LED with a push button. Master concepts like:
- Digital input/output
- Button debouncing
- State management
- Toggle functionality

### Project 2: Autonomous Obstacle Light
Build an automated traffic control system with multiple variations:
- **Version 1**: Button-controlled traffic light
- **Version 2**: Automatic timed cycling
- **Version 3**: Light sensor-based automation

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Turbopack

## 📦 Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd ArduinoWebsite
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
ArduinoWebsite/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── project1/
│   │   └── page.tsx        # Project 1 tutorial
│   ├── project2/
│   │   └── page.tsx        # Project 2 tutorial
│   └── setup/
│       └── page.tsx        # Setup guide
├── components/
│   └── CodeBlock.tsx       # Reusable code block component
├── public/                 # Static assets
├── package.json            # Dependencies
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.ts          # Next.js configuration
```

## 🎨 Pages

- **Home** (`/`): Overview and navigation to all resources
- **Setup Guide** (`/setup`): Arduino IDE installation and configuration
- **Project 1** (`/project1`): Push-button LED switch tutorial
- **Project 2** (`/project2`): Traffic light system tutorial

## 📱 Features

### Code Block Component
- Syntax-highlighted code display
- One-click copy to clipboard
- Support for Arduino C/C++ syntax
- Responsive design

### Mobile Optimization
- Responsive navigation
- Touch-friendly buttons
- Optimized layouts for small screens
- Collapsible sections for better mobile UX

### Accessibility
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast dark mode

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push code to GitHub
2. Import project in Vercel
3. Deploy with one click

### Deploy to Other Platforms
- **Netlify**: Connect GitHub repo and deploy
- **GitHub Pages**: Use static export with `next export`
- **Custom Server**: Build and run on any Node.js hosting

## 🎓 For Presenters

This website is designed to support Arduino training sessions. Participants can:
1. Access installation guides before the session
2. Follow along with step-by-step tutorials during the session
3. Copy code snippets directly without typing
4. Reference troubleshooting guides when issues arise
5. Access the site on mobile devices during hands-on activities

## 📝 Customization

### Adding New Projects
1. Create a new folder in `app/` (e.g., `app/project3/`)
2. Add a `page.tsx` file with your tutorial
3. Import and use the `CodeBlock` component for code snippets
4. Add navigation links on the home page

### Modifying Styles
- Edit `tailwind.config.ts` for theme customization
- Modify `app/globals.css` for global styles
- Use Tailwind utility classes for component styling

### Adding Components
- Create new components in the `components/` folder
- Import with `@/components/ComponentName`

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 👨‍💻 Author

**Fritz Marick A. Fernandez**
- Training: Microcontroller Fundamentals
- Organization: CybOrg

## 📄 License

This project is created for educational purposes as part of the CybOrg Arduino Training program.

## 🙏 Credits

- **Arduino**: For the amazing open-source platform
- **Next.js**: For the powerful React framework
- **Tailwind CSS**: For the utility-first CSS framework

## 📞 Support

For questions or issues during the training session:
1. Check the troubleshooting sections in each tutorial
2. Open the Serial Monitor to debug your Arduino code
3. Consult the official Arduino documentation: https://www.arduino.cc/reference/en/

---

**Happy Making! 🚀**

*Exploring Possibilities • Feeding Curiosity • Nothing is out of reach*
