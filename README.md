# CodeCanvas

## Project Description

CodeCanvas is an AI-powered code visualization and analysis platform that helps developers understand and improve their codebase. It provides interactive architecture diagrams, AI-driven code quality recommendations, and real-time insights into code structure and dependencies.

### Key Features

- **Interactive Code Visualization**: Visual representation of code architecture using React Flow
- **AI-Powered Code Scanning**: Automated analysis of entire codebase with specific improvement recommendations
- **Repository Management**: Connect and manage multiple GitHub repositories
- **Code Quality Insights**: Detailed metrics including lines of code, complexity scores, and tech debt analysis
- **Authentication System**: Secure user authentication with email/password
- **Real-time Updates**: Live data synchronization across the platform

## Project Structure

```
codecanvas/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── ui/             # shadcn-ui components
│   │   ├── AIInsightsPanel.tsx
│   │   ├── CodeRecommendations.tsx
│   │   ├── CodeVisualization.tsx
│   │   ├── ConnectRepoDialog.tsx
│   │   └── RepositoryCard.tsx
│   ├── hooks/              # Custom React hooks
│   ├── integrations/       # Third-party integrations
│   │   └── supabase/       # Supabase client and types
│   ├── lib/                # Utility functions
│   ├── pages/              # Page components
│   │   ├── Auth.tsx        # Authentication page
│   │   ├── Dashboard.tsx   # User dashboard
│   │   ├── Index.tsx       # Landing page
│   │   ├── NotFound.tsx    # 404 page
│   │   └── RepositoryView.tsx  # Repository details
│   ├── App.tsx             # Main app component
│   ├── index.css           # Global styles and design system
│   └── main.tsx            # App entry point
├── supabase/
│   ├── functions/          # Edge functions
│   │   └── analyze-code/   # AI code analysis function
│   ├── migrations/         # Database migrations
│   └── config.toml         # Supabase configuration
├── public/                 # Static assets
├── index.html             # HTML entry point
├── package.json           # Project dependencies
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── vite.config.ts         # Vite configuration
```

## Technologies Used

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn-ui components
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router v6
- **Visualization**: React Flow (@xyflow/react)
- **Backend**: Supabase (Cloud)
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth
- **Edge Functions**: Deno (Supabase Functions)
- **AI Integration**: AI API

## Setup and Installation

### Prerequisites

- Node.js 18+ and npm (recommend using [nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- Git

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd codecanvas
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   
   The project uses Supabase for backend services. The `.env` file is automatically configured with:
   ```
   VITE_SUPABASE_URL=https://zjfubnhnoyyssxbcsodv.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=<key>
   VITE_SUPABASE_PROJECT_ID=zjfubnhnoyyssxbcsodv
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:8080`

### Database Setup

The database schema is automatically managed through Supabase migrations in the `supabase/migrations/` directory. The schema includes:

- **profiles**: User profile information
- **repositories**: Connected GitHub repositories
- **code_analysis**: Code metrics and insights
- **architecture_diagrams**: Visual diagram data
- **code_recommendations**: AI-generated improvement suggestions

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Running the Project Locally

1. **Start the dev server**: `npm run dev`
2. **Navigate to**: `http://localhost:8080`
3. **Create an account**: Use the Sign Up form on the `/auth` page
4. **Access dashboard**: After signing in, you'll be redirected to the dashboard
5. **Connect a repository**: Click "Connect Repository" to add a repository
6. **View insights**: Click on any repository to see code visualization and AI insights
7. **Run AI Scan**: Go to the "AI Scan" tab and click "Scan Codebase" for recommendations

## Key Features Usage

### AI Code Scanning

1. Navigate to any repository view
2. Click the "AI Scan" tab
3. Click "Scan Codebase"
4. The AI will analyze the code and provide specific recommendations with:
   - File path and line numbers
   - Issue description and severity
   - Current code snippet
   - Suggested improvements
   - Reasoning for the change

### Code Visualization

The visualization tab shows an interactive graph of your code architecture using React Flow:
- Nodes represent code components
- Edges show dependencies
- Interactive pan and zoom

## Edge Functions

The project includes a serverless function for AI code analysis:

- **analyze-code**: Analyzes repository code and generates quality recommendations using AI

Edge functions are automatically deployed when you push changes.

## Contributing

This project was built with CodeCanvas. You can edit the code locally.

### Development

- **URL**: [Project URL]
- Changes made are automatically committed to the repository
- Changes pushed to the repository are reflected in the project

## Deployment

### Deployment

1. Open your deployment platform
2. Click Share → Publish
3. Frontend updates require clicking "Update" in the publish dialog
4. Backend changes (edge functions, database) deploy automatically

### Custom Domain

Connect a custom domain in Project > Settings > Domains.

[Learn more about custom domains](#)

## Troubleshooting

- **Port already in use**: Change the port in `vite.config.ts`
- **Database connection issues**: Verify the `.env` file has correct Supabase credentials
- **Build errors**: Clear `node_modules` and run `npm install` again
- **Authentication issues**: Check that email auto-confirm is enabled in Supabase Auth settings

## License

This project is created with CodeCanvas.
