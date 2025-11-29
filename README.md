# Propelus AI

A modern, AI-powered landing page built with React, TypeScript, and Vite. This project showcases AI capabilities with an integrated Gemini API demo for generating marketing content.

## 🚀 Features

- **Modern React 19** with TypeScript
- **AI-Powered Demo** - Interactive content generation using Google Gemini API
- **Responsive Design** - Mobile-first approach with seamless UX
- **Fast Development** - Powered by Vite for lightning-fast HMR
- **Component-Based Architecture** - Modular and maintainable codebase
- **Lucide Icons** - Beautiful, consistent iconography

## 📋 Project Structure

```bash
propelusai/
├── components/
│   ├── About.tsx           # About section
│   ├── AIDemo.tsx          # Interactive AI demo component
│   ├── CaseStudies.tsx     # Case studies showcase
│   ├── Customers.tsx       # Customer logos/testimonials
│   ├── FAQ.tsx             # Frequently asked questions
│   ├── Footer.tsx          # Footer component
│   ├── Hero.tsx            # Hero section with animated background
│   ├── Navbar.tsx          # Navigation bar
│   ├── Pricing.tsx         # Pricing plans
│   ├── Services.tsx        # Services offered
│   ├── Skeleton.tsx        # Loading skeleton component
│   └── Testimonials.tsx    # Customer testimonials
├── services/
│   └── geminiService.ts    # Google Gemini API integration
├── App.tsx                 # Main application component
├── constants.tsx           # Application constants
├── index.tsx               # Application entry point
├── types.ts                # TypeScript type definitions
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies

```

## 🛠️ Tech Stack

- **Frontend Framework:** React 19.2.0
- **Language:** TypeScript 5.8.2
- **Build Tool:** Vite 6.2.0
- **AI Integration:** Google Gemini API (@google/genai)
- **Icons:** Lucide React
- **Styling:** Tailwind CSS (inferred from className usage)

## 📦 Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd propelusai
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory:

   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

   Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

## 🚀 Getting Started

### Development Server

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

The server runs on port 3000 and is accessible from `0.0.0.0` for network access.

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## 🔑 Environment Variables

| Variable         | Description                           | Required |
| ---------------- | ------------------------------------- | -------- |
| `GEMINI_API_KEY` | Google Gemini API key for AI features | Yes      |

## 📱 Components Overview

### Core Components

- **Hero** - Eye-catching landing section with animated dotted background
- **AIDemo** - Interactive demo showcasing AI content generation capabilities
- **Services** - Display of services offered
- **Pricing** - Pricing tiers and plans
- **Testimonials** - Customer reviews and feedback
- **CaseStudies** - Real-world implementation examples
- **FAQ** - Common questions and answers
- **About** - Company/product information
- **Footer** - Site footer with links and information

### AI Features

The `geminiService.ts` provides AI-powered content generation with:

- LinkedIn post generation
- Landing page copy creation
- Topic-based content with fallback responses
- Error handling and content validation

## 🎨 Customization

### Colors

The project uses custom colors referenced as `propelus-primary`. Update your Tailwind configuration to customize:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        "propelus-primary": "#635BFF",
        // Add more custom colors
      },
    },
  },
};
```

### Configuration

Vite configuration includes:

- Port 3000 for development
- Path alias `@` pointing to root directory
- Environment variable injection for API keys

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is private and proprietary.

## 🔗 Links

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Google Gemini API](https://ai.google.dev/)
- [Lucide Icons](https://lucide.dev/)

## 💡 Tips

- Make sure to keep your API keys secure and never commit them to version control
- Use `.env.local` for local development to avoid accidentally committing sensitive data
- The AI demo includes fallback content to ensure functionality even if API limits are reached

---

Built with ❤️ using React, TypeScript, and Vite
