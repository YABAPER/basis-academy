# BASIS Tutorials - Complete SAP BASIS Consultant Training

[![Deploy to GitHub Pages](https://github.com/yourusername/basis-tutorials/actions/workflows/deploy.yml/badge.svg)](https://github.com/yourusername/basis-tutorials/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Content License: CC BY 4.0](https://img.shields.io/badge/Content-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

A comprehensive, modern learning platform for SAP BASIS consultants. Progress from beginner to expert through 50+ topics, hands-on labs, interactive quizzes, and real-world scenarios.

## 🌟 Features

- **📚 Complete Curriculum**: 7 levels, 50+ topics from fundamentals to AI/ML operations
- **🧪 Hands-on Labs**: Real SAP sandbox environments with guided exercises
- **🧠 Interactive Quizzes**: Scenario-based questions with detailed explanations
- **💻 Code Playgrounds**: Execute ABAP, SQL, Bash commands in-browser
- **📊 Progress Tracking**: Visual progress, completion certificates, learning analytics
- **🌙 Dark Mode**: Full dark/light theme support with system preference detection
- **📱 Mobile Optimized**: Responsive design for learning on any device
- **🔄 Always Updated**: Content aligned with latest SAP releases (S/4HANA 2023, BTP, HANA Cloud)
- **🎓 Certification Aligned**: Mapped to SAP BASIS certifications (C_TADM_23, C_TADM_21)

## 🎯 Learning Paths

| Level | Focus Area | Topics | Est. Hours |
|-------|------------|--------|------------|
| **Level 1** | BASIS Foundations | 5 | 8-13 |
| **Level 2** | System Operations | 6 | 13-19 |
| **Level 3** | Transport & Change Mgmt | 5 | 13-17 |
| **Level 4** | Performance & Tuning | 5 | 15-20 |
| **Level 5** | Security & Authorization | 5 | 15-20 |
| **Level 6** | High Availability & DR | 5 | 16-21 |
| **Level 7** | Cloud, Automation & Modern BASIS | 8 | 24-31 |

**Total: 50+ topics, ~100+ hours of content**

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/basis-tutorials.git
cd basis-tutorials

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:4321` to see the site.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |

## 🏗️ Tech Stack

- **Framework**: [Astro 4](https://astro.build/) - Static site generation with island architecture
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- **Content**: Markdown/MDX with frontmatter
- **Syntax Highlighting**: Shiki
- **Math**: KaTeX
- **Diagrams**: Mermaid
- **Deployment**: GitHub Pages via GitHub Actions

## 📁 Project Structure

```
basis-tutorials/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable components (CodePlayground, QuizClient, LabClient)
│   ├── content/            # MDX tutorial content (configured via content.config.ts)
│   ├── data/               # Curriculum, labs, quizzes data
│   ├── layouts/            # Page layouts
│   ├── pages/              # Astro pages (file-based routing)
│   │   ├── tutorial/[slug] # Dynamic tutorial pages
│   │   ├── lab/[id]        # Dynamic lab pages
│   │   └── quiz/[id]       # Dynamic quiz pages
│   ├── styles/             # Global styles
│   └── utils/              # Utility functions
├── .github/workflows/      # GitHub Actions for deployment
├── astro.config.mjs        # Astro configuration
├── tailwind.config.mjs     # Tailwind configuration
└── package.json
```

## ✍️ Adding Content

### New Tutorial

1. Add topic to `src/data/curriculum.ts`
2. Create MDX file in `src/content/tutorials/` (when implemented)
3. Add lab to `src/data/labs.ts` (if applicable)
4. Add quiz to `src/data/quizzes.ts` (if applicable)

### New Lab

Add to `src/data/labs.ts` following the `LabData` interface:

```typescript
export const labs: Record<string, LabData> = {
  'lab-new-topic': {
    id: 'lab-new-topic',
    title: 'Lab Title',
    description: 'Brief description',
    estimatedTime: '2-3 hours',
    difficulty: 'medium',
    objectives: ['Objective 1', 'Objective 2'],
    prerequisites: ['l1-01'],
    environment: 'sandbox',
    steps: [
      {
        title: 'Step 1',
        description: 'What to do',
        commands: ['command1', 'command2'],
        expectedOutput: 'Expected result',
        validation: 'How to verify'
      }
    ],
    troubleshooting: [
      { issue: 'Common problem', solution: 'Solution' }
    ]
  }
};
```

### New Quiz

Add to `src/data/quizzes.ts` following the `QuizData` interface.

## 🌐 Deployment

### GitHub Pages (Automatic)

1. Push to `main` branch
2. GitHub Actions builds and deploys automatically
3. Site available at `https://yourusername.github.io/basis-tutorials`

### Manual Deployment

```bash
npm run build
# Deploy dist/ folder to any static hosting
```

### Configuration for GitHub Pages

Update `astro.config.mjs`:

```javascript
export default defineConfig({
  site: 'https://yourusername.github.io',
  base: '/basis-tutorials', // Repository name
  // ...
});
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Ways to Contribute

- 📝 Add new tutorials or improve existing ones
- 🧪 Create hands-on labs
- ❓ Write quiz questions
- 🐛 Report bugs or suggest features
- 🌍 Translate content
- 💻 Improve code/components

## 📄 License

- **Code**: MIT License - see [LICENSE](LICENSE)
- **Content**: Creative Commons Attribution 4.0 International - see [CONTENT_LICENSE](CONTENT_LICENSE)

## 🙏 Acknowledgments

- SAP for the amazing technology platform
- The BASIS community for knowledge sharing
- Astro and Tailwind teams for excellent tools
- All contributors and learners

## 📞 Support

- 📧 Email: support@basistutorials.dev
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/basis-tutorials/discussions)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/basis-tutorials/issues)

---

**Happy Learning!** 🚀

*Built with ❤️ for the SAP BASIS community*