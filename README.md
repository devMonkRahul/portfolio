# 🚀 Rahul's Portfolio Website

A modern, responsive portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. Features smooth animations and a clean, professional design to showcase projects and skills.

## ✨ Features

- **Modern Tech Stack**: Built with Next.js 15, React 19, and TypeScript
- **Responsive Design**: Optimized for all device sizes using Tailwind CSS
- **Smooth Animations**: Interactive Lottie animations for enhanced user experience
- **Fast Performance**: Leverages Next.js Turbopack for lightning-fast builds
- **Dark Mode Support**: Seamless dark/light theme switching
- **SEO Optimized**: Built-in Next.js SEO optimizations

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Lottie React](https://github.com/Gamote/lottie-react)
- **Linting**: [ESLint](https://eslint.org/) with Next.js config
- **Development**: [Turbopack](https://turbo.build/pack) for fast builds

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/devMonkRahul/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📁 Project Structure

```
portfolio/
├── public/                 # Static assets
│   ├── rahul.png          # Profile image
│   ├── Metaverse_Technology.json  # Lottie animation
│   └── ...                # Other static files
├── src/
│   └── app/               # Next.js App Router
│       ├── globals.css    # Global styles
│       ├── layout.tsx     # Root layout
│       └── page.tsx       # Homepage
├── eslint.config.mjs      # ESLint configuration
├── next.config.ts         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server with Turbopack

# Production
npm run build        # Build for production with Turbopack
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## 🎨 Customization

### Adding New Sections
1. Create new components in `src/components/`
2. Import and use them in `src/app/page.tsx`
3. Style with Tailwind CSS classes

### Updating Animations
1. Add new Lottie JSON files to `public/`
2. Import and use with the `lottie-react` library

### Styling
- Global styles: `src/app/globals.css`
- Component styles: Use Tailwind CSS utility classes
- Custom styles: Add to Tailwind config or CSS modules

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically on every push

### Other Platforms
The app can be deployed to any platform that supports Node.js:
- Netlify
- Railway
- Render
- AWS
- DigitalOcean

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Contact

Rahul - [@devMonkRahul](https://github.com/devMonkRahul)

Project Link: [https://github.com/devMonkRahul/portfolio](https://github.com/devMonkRahul/portfolio)

---

⭐ Star this repository if you found it helpful!
