# Personal Notes Frontend

A modern personal notes application built with React, TypeScript, and TanStack Router. This application provides a clean, minimalist interface for creating, reading, updating, and deleting articles with a rich text editor.

## Features

- ✨ **Authentication**: User registration and login with cookie-based sessions
- 📝 **Rich Text Editor**: TipTap-powered editor with formatting options
- 🎨 **Modern UI**: Clean, minimalist design inspired by Medium
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🔄 **CRUD Operations**: Full create, read, update, delete functionality for articles
- 💬 **Comments System**: Comment on articles with like functionality
- ❤️ **Like System**: Like articles and comments
- 📊 **Trending Sidebar**: Shows top articles and most viewed content
- 🎯 **Article Status**: Draft, Published, and Archived states
- 🔍 **Type Safety**: Full TypeScript support throughout

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TanStack Router** - Type-safe routing with directory routes
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn UI** - Beautiful, accessible components
- **TipTap** - Extensible rich text editor
- **Axios** - HTTP client with cookie support
- **Lucide React** - Beautiful icon library

## Project Structure

```
src/
├── assets/          # Static files and images
├── components/      # Reusable UI components
│   ├── ui/         # Shadcn UI components
│   └── Layout/     # Layout components
├── contexts/        # React contexts (Auth, etc.)
├── helper/          # Helper functions (date format, text format)
├── hooks/           # Custom hooks (useArticle, useComment, useAuth)
├── lib/             # Core utilities (API service, utils)
├── routes/          # TanStack Router directory routes
│   ├── __root.tsx
│   ├── index.tsx
│   ├── auth/
│   └── articles/
└── types/           # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend API running (see backend repository)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd personal-notes-fe
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env` with your API URL:
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

5. **Important:** Configure CORS in your NestJS backend:
```typescript
// main.ts
app.enableCors({
  origin: 'http://localhost:5173', // Your frontend URL
  credentials: true, // Required for cookies
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
  exposedHeaders: ['Set-Cookie'],
});
```
> ⚠️ **Note:** Cannot use wildcard `*` with `credentials: true`. See `tmp/CORS-SETUP-GUIDE.md` for detailed configuration.

6. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Details

### Authentication
- User registration with email, username, and password
- Login with username and password
- Cookie-based authentication
- Automatic session management

### Article Management
- Create articles with rich text editor
- Edit and update articles
- Delete articles
- Set article status (Draft/Published/Archived)
- View article details with comments
- Like/unlike articles

### Comments
- Add comments to articles
- Edit and delete own comments
- Like/unlike comments
- Real-time comment count

### UI Components
- **ArticleCard**: Displays article preview with metadata
- **CommentSection**: Manages article comments
- **Sidebar**: Shows trending and most viewed articles
- **RichTextEditor**: WYSIWYG editor with formatting toolbar
- **MainLayout**: Consistent layout with navigation

### Helper Functions
- `formatDate()` - Relative time formatting
- `formatFullDate()` - Full date and time formatting
- `getPreviewText()` - Generate article previews
- `truncateText()` - Text truncation with ellipsis
- `formatNumber()` - Format numbers (K, M notation)

## API Integration

The application connects to a backend API with the following endpoints:

- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /users` - User registration
- `GET /articles` - Get all articles
- `POST /articles` - Create article
- `GET /articles/:id` - Get article by ID
- `PUT /articles/:id` - Update article
- `DELETE /articles/:id` - Delete article
- `POST /articles/:id/like` - Like article
- `GET /comments/article/:id` - Get article comments
- `POST /comments` - Create comment
- `PUT /comments/:id` - Update comment
- `DELETE /comments/:id` - Delete comment

## Development Notes

- Routes are automatically generated using TanStack Router's file-based routing
- The `routeTree.gen.ts` file is auto-generated and should not be edited manually
- All API requests include credentials (cookies) automatically
- TypeScript strict mode is enabled for better type safety
- The application uses semantic HTML for better accessibility

## Contributing

1. Create a feature branch from `dev`
2. Make your changes
3. Commit with descriptive messages
4. Push to your branch
5. Create a Pull Request to `dev`

## License

This project is licensed under the MIT License.
