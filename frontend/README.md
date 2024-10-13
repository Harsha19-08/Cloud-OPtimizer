# Cloud Optimizer Dashboard - Frontend

A modern React-based frontend for the Cloud Resource Optimization Tool, built with Vite, Shadcn UI, and real-time monitoring capabilities.

## Features

- **Real-time Dashboard**: Live monitoring of cloud resources with interactive charts
- **Application Management**: View and manage cloud applications across multiple providers
- **Code Analysis**: Upload and analyze code for optimization opportunities
- **Optimization Tracking**: Monitor and implement optimization suggestions
- **Modern UI**: Built with Shadcn UI components and Tailwind CSS
- **Real-time Updates**: WebSocket integration for live metric updates
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **React 19**: Latest React with JSX
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Shadcn UI**: Modern component library
- **Recharts**: Interactive charts and visualizations
- **Socket.io Client**: Real-time communication
- **React Router**: Client-side routing
- **React Hook Form**: Form handling and validation
- **Lucide React**: Beautiful icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp env.example .env
```

3. Update the `.env` file with your backend API URL:
```
VITE_API_URL=http://localhost:5000
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx      # Main layout with sidebar and header
│   ├── Sidebar.jsx     # Navigation sidebar
│   └── Header.jsx      # Top header with user info
├── contexts/           # React contexts
│   ├── AuthContext.jsx # Authentication state management
│   └── SocketContext.jsx # WebSocket connection management
├── pages/              # Page components
│   ├── Dashboard.jsx   # Main dashboard with metrics
│   ├── Applications.jsx # Application management
│   ├── Analysis.jsx    # Code analysis interface
│   ├── Optimizations.jsx # Optimization tracking
│   ├── Login.jsx       # Authentication page
│   └── Register.jsx    # User registration
├── lib/                # Utility functions
│   └── utils.js        # Shadcn UI utility functions
├── App.jsx             # Main application component
├── main.jsx            # Application entry point
└── index.css           # Global styles and Tailwind CSS
```

## Key Features

### Real-time Dashboard
- Live CPU, memory, and cost metrics
- Interactive charts with Recharts
- Real-time alerts and notifications
- Performance score tracking

### Application Management
- View all cloud applications
- Monitor resource usage
- Track costs and performance
- Application status indicators

### Code Analysis
- Upload code files for analysis
- View complexity metrics
- Get optimization suggestions
- Track analysis history

### Optimization Tracking
- View optimization suggestions
- Track implementation status
- Monitor cost and performance impact
- Historical optimization data

## Styling

The application uses Tailwind CSS with a custom design system:

- **Colors**: HSL-based color system with dark mode support
- **Components**: Shadcn UI components for consistency
- **Icons**: Lucide React for beautiful, consistent icons
- **Animations**: Smooth transitions and micro-interactions

## State Management

- **Authentication**: React Context for user authentication
- **Real-time Data**: Socket.io for live updates
- **Form State**: React Hook Form for form management
- **UI State**: Local component state for UI interactions

## API Integration

The frontend communicates with the backend through:

- **REST API**: HTTP requests for CRUD operations
- **WebSocket**: Real-time metric updates
- **Authentication**: JWT token-based auth

## Development Guidelines

### Code Style
- Use functional components with hooks
- Follow React best practices
- Use TypeScript-like prop validation
- Maintain consistent naming conventions

### Component Structure
- Keep components focused and reusable
- Use composition over inheritance
- Implement proper error boundaries
- Follow the single responsibility principle

### Performance
- Use React.memo for expensive components
- Implement proper dependency arrays in useEffect
- Optimize re-renders with useMemo and useCallback
- Lazy load routes and components

## Troubleshooting

### Common Issues

1. **Build Errors**: Ensure all dependencies are installed
2. **API Connection**: Check the VITE_API_URL in .env
3. **Socket Connection**: Verify backend WebSocket server is running
4. **Styling Issues**: Ensure Tailwind CSS is properly configured

### Development Tips

- Use React DevTools for debugging
- Monitor network requests in browser dev tools
- Check console for WebSocket connection status
- Use browser storage to inspect authentication tokens

## Contributing

1. Follow the existing code style
2. Add proper error handling
3. Include loading states
4. Test responsive design
5. Update documentation as needed

## License

MIT License - see LICENSE file for details
