# Contributing to BASIS Tutorials

Thank you for your interest in contributing! This project thrives on community contributions. Whether you're fixing a typo, adding a new tutorial, creating a lab, or improving the platform, your help is appreciated.

## 🎯 Ways to Contribute

### Content Contributions
- **New Tutorials**: Add missing topics to the curriculum
- **Lab Exercises**: Create hands-on practice scenarios
- **Quiz Questions**: Write scenario-based assessment questions
- **Code Examples**: Provide real-world ABAP, SQL, Bash examples
- **Translations**: Help translate content to other languages

### Code Contributions
- **Components**: Build new interactive components (CodePlayground, QuizClient, LabClient)
- **Features**: Add progress tracking, search, bookmarks, etc.
- **Performance**: Optimize build times, bundle sizes, loading speeds
- **Accessibility**: Improve WCAG compliance, keyboard navigation, screen readers
- **Bug Fixes**: Fix issues in components, layouts, or build process

### Documentation
- Improve README, setup guides, contribution guides
- Add code comments and JSDoc
- Create video tutorials for contributors

## 🚀 Getting Started

### 1. Fork and Clone

```bash
# Fork the repository on GitHub
# Then clone your fork
git clone https://github.com/YOUR_USERNAME/basis-tutorials.git
cd basis-tutorials

# Add upstream remote
git remote add upstream https://github.com/yourusername/basis-tutorials.git
```

### 2. Set Up Development Environment

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

### 3. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/issue-description
# or
git checkout -b content/tutorial-topic-name
```

## 📝 Content Guidelines

### Tutorial Structure

Each tutorial should include:
- Clear learning objectives (3-5 measurable goals)
- Prerequisites from existing curriculum
- Estimated completion time
- Difficulty rating (easy/medium/hard)
- Real-world context and use cases
- Step-by-step procedures with screenshots
- Common pitfalls and troubleshooting
- Verification steps
- Links to related labs/quizzes

### Writing Style

- Use clear, concise language
- Define acronyms on first use (e.g., "SAP BASIS (Business Application Software Integrated Solution)")
- Include transaction codes in monospace: `SM50`, `ST03N`
- Use code blocks for commands with language hints
- Provide expected output for commands
- Link to official SAP documentation where relevant

### Lab Guidelines

Labs should:
- Run in a standard SAP sandbox (CAL developer edition)
- Have clear, numbered steps
- Include copy-pasteable commands
- Show expected output for verification
- Include troubleshooting for common issues
- Be completable in the estimated time

### Quiz Guidelines

Questions should:
- Test understanding, not memorization
- Use scenario-based questions
- Include plausible distractors
- Provide detailed explanations for all options
- Cover different cognitive levels (recall, apply, analyze)
- Be tagged with relevant tutorial IDs

## 🔧 Code Standards

### TypeScript

- Use strict TypeScript (`strict: true` in tsconfig)
- Prefer `interface` over `type` for object shapes
- Use explicit return types for public functions
- Avoid `any` - use proper types or `unknown`

### Astro Components

- Use `.astro` extension
- Separate frontmatter (---) from template
- Use TypeScript in frontmatter
- Prefer `<script>` hoisted for client-side JS
- Use `client:load`, `client:idle`, or `client:visible` for islands

### Styling (Tailwind)

- Use utility classes in templates
- Extract repeated patterns to `@layer components` in global CSS
- Follow mobile-first responsive design
- Use CSS variables for theming (dark mode)
- Maintain consistent spacing scale

### Accessibility

- Semantic HTML elements (`<main>`, `<nav>`, `<article>`, `<section>`)
- Proper heading hierarchy (h1 → h2 → h3)
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast ratios (WCAG AA minimum)
- Focus visible states
- Alt text for images

## 🧪 Testing

```bash
# Run linting
npm run lint

# Format code
npm run format

# Type check
npx astro check

# Build verification
npm run build
```

## 📋 Pull Request Process

### Before Submitting

1. **Sync with upstream**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run checks**
   ```bash
   npm run lint
   npm run format
   npm run build
   ```

3. **Test locally**
   - Verify new pages render correctly
   - Test interactive components
   - Check mobile responsiveness
   - Verify dark mode works

### PR Requirements

- **Clear title**: `feat: Add HANA Cloud lab` or `fix: Quiz timer not resetting`
- **Description**: Explain what, why, and how
- **Related issues**: Link with `Closes #123` or `Relates to #456`
- **Screenshots**: For UI changes, include before/after
- **Content PRs**: Include word count and estimated time

### Review Process

1. Automated checks must pass (lint, build, type-check)
2. At least one maintainer review
3. Content reviewed for technical accuracy
4. Accessibility review for UI changes
5. Merge after approval

## 🏷️ Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting, missing semicolons, etc.
- `refactor`: Code change that neither fixes nor adds feature
- `perf`: Performance improvement
- `test`: Adding tests
- `chore`: Maintenance, dependencies, build config

Examples:
```
feat(lab): Add HANA System Replication lab
fix(quiz): Correct timer reset on retake
docs: Update README with deployment instructions
refactor(components): Extract common button component
```

## 🏆 Recognition

Contributors are recognized in:
- README contributors section
- Release notes
- Annual contributor highlights
- Special badges on profile

## 📞 Getting Help

- **Discord**: [Community Server](https://discord.gg/basistutorials)
- **GitHub Discussions**: For questions and ideas
- **GitHub Issues**: For bugs and feature requests
- **Email**: contributors@basistutorials.dev

## 📄 License

By contributing, you agree that your contributions will be licensed under:
- **Code**: MIT License
- **Content**: Creative Commons Attribution 4.0 International

---

Thank you for making BASIS Tutorials better for everyone! 🙏