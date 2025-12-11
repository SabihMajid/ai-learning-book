# RoboText AI - Robotics Textbook

A modern, accessible, and responsive educational platform for learning robotics with ROS2/Python examples, Gazebo/Isaac simulations, and multilingual content.

## Features

- **Clean, modern UI**: Two-column responsive layout with sticky sidebar and main reading canvas
- **Interactive learning**: RAG-powered AI assistant for content-based questions
- **Multilingual support**: Content available in multiple languages (English, Urdu, etc.)
- **Personalization**: Skill level and learning goal customization
- **Accessibility**: ARIA roles, keyboard navigation, reduced motion support
- **Code integration**: Syntax highlighting and copy functionality for code snippets
- **Progress tracking**: Chapter progress visualization

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS with custom theme tokens
- **Content**: MDX for interactive documentation
- **Icons**: React Icons
- **State Management**: React hooks with localStorage persistence

## Installation

1. Clone or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

## Development

To run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Production Build

To build the application for production:

```bash
npm run build
```

To run the production server:

```bash
npm start
```

## Project Structure

```
├── app/                    # Next.js 13+ app directory (if using app router)
├── components/            # Reusable UI components
│   ├── Header.jsx         # Main application header
│   ├── SidebarTOC.jsx     # Chapter navigation sidebar
│   ├── ChapterHeader.jsx  # Chapter-specific header
│   ├── ReadingCanvas.jsx  # Main content area
│   ├── CodeBlock.jsx      # Syntax-highlighted code blocks
│   ├── ModeSelector.jsx   # Learning mode selector
│   ├── RAGDock.jsx        # AI assistant panel
│   ├── PersonalizeModal.jsx # User preferences modal
│   ├── UrduToggle.jsx     # Language toggle
│   └── Footer.jsx         # Application footer
├── content/               # MDX content files
│   └── chapters/          # Chapter-specific content
│       ├── ch1.en.mdx     # English content
│       └── ch1.ur.mdx     # Urdu content
├── lib/                   # Helper functions
│   └── mdx.js             # MDX content loader
├── pages/                 # Next.js pages
│   ├── api/               # API routes
│   │   └── mock-rag.js    # Mock RAG service
│   ├── index.js           # Home page
│   └── chapter/[slug].js  # Dynamic chapter page
├── public/                # Static assets
├── styles/                # CSS and styling
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── README.md              # This file
```

## Customization

### Adding New Chapters

1. Create a new MDX file in `content/chapters/` with the naming convention `chX.en.mdx` for English content
2. Add corresponding `chX.ur.mdx` for Urdu translation
3. The chapter will automatically appear in the sidebar navigation

### Theming

The application supports both light and dark themes with a theme toggle. The themes are defined in `tailwind.config.js` using color tokens.

### Personalization

The Personalize modal stores user preferences in localStorage. Preferences affect content display by showing/hiding content-specific callouts based on the user's selected skill level.

### Content Editing

Content is written in MDX format in the `content/chapters/` directory. You can edit these files to update the textbook content. The app supports:
- Markdown formatting
- Code blocks with syntax highlighting
- Knowledge checks (interactive quizzes)
- Custom components within content

## Environment Requirements

- Node.js 18 or higher
- npm 8 or higher

## Accessibility Features

- Keyboard navigation support
- ARIA labels for interactive elements
- Proper heading hierarchy
- Reduced motion support
- High contrast in both light and dark modes
- Semantic HTML structure

## Mock RAG Service

The application includes a mock RAG (Retrieval Augmented Generation) service at `/api/mock-rag`. This service simulates an AI response to user queries about the content. In a production environment, this would connect to a real AI service.

## Support

If you encounter any issues with the application, please check the following:

1. Ensure all dependencies are installed via `npm install`
2. Verify Node.js version meets requirements
3. Check browser console for any runtime errors
4. Review the Next.js documentation for server-side rendering issues

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a pull request