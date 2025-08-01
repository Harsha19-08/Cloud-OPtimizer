# Cloud Optimizer Dashboard

A comprehensive MERN-based cloud resource optimization tool that combines real-time resource allocation with automated code analysis to identify and suggest optimizations for reducing resource usage and costs in cloud applications.

## 🚀 Features

### Real-Time Monitoring
- **Live Resource Tracking**: CPU, memory, network, storage usage
- **Cost Monitoring**: Real-time cost tracking and alerts
- **Performance Metrics**: Response times, throughput, error rates
- **Predictive Analytics**: ML-based resource forecasting

### Code Analysis & Optimization
- **Automated Code Review**: Identifies inefficient code sections
- **Optimization Suggestions**: Provides code improvements and alternatives
- **Cost Impact Analysis**: Shows potential savings from optimizations
- **Implementation Tracking**: Monitors optimization impact

### Cloud Provider Integration
- **Multi-Cloud Support**: AWS, Azure, Google Cloud
- **Dynamic Scaling**: Automatic resource allocation
- **Cost Optimization**: Smart resource management
- **Security**: JWT authentication and role-based access

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **Socket.io** for real-time communication
- **JWT** for authentication
- **Cloud SDKs**: AWS, Azure, Google Cloud

### Frontend
- **React.js** with JSX
- **Vite** for fast development
- **Shadcn UI** for modern components
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Socket.io Client** for real-time updates

## 📁 Project Structure

```
cloud-optimizer-dashboard/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Custom middleware
│   └── server.js        # Main server file
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── contexts/    # React contexts
│   │   ├── pages/       # Application pages
│   │   └── lib/         # Utility functions
│   ├── public/          # Static assets
│   └── package.json     # Frontend dependencies
├── .gitignore          # Git ignore rules
├── package.json        # Backend dependencies
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd cloud-optimizer-dashboard
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Set up environment variables**
   ```bash
   # Copy backend environment template
   cp env.example .env
   
   # Copy frontend environment template
   cd frontend
   cp env.example .env
   cd ..
   ```

5. **Configure your environment variables**
   - Edit `.env` for backend configuration
   - Edit `frontend/.env` for frontend configuration

### Running the Application

1. **Start the backend server**
   ```bash
   npm run server
   ```

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔧 Development

### Available Scripts

**Backend:**
- `npm start` - Start production server
- `npm run server` - Start development server with nodemon
- `npm test` - Run backend tests

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

**Full Stack:**
- `npm run dev` - Start both frontend and backend
- `npm run install-all` - Install all dependencies

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Applications
- `GET /api/applications` - Get user applications
- `POST /api/applications` - Create new application
- `PUT /api/applications/:id` - Update application
- `DELETE /api/applications/:id` - Delete application

### Metrics
- `GET /api/metrics/:applicationId` - Get application metrics
- `POST /api/metrics` - Add new metrics
- `GET /api/metrics/history/:applicationId` - Get historical data

### Analysis
- `POST /api/analysis/analyze` - Analyze code complexity
- `GET /api/analysis/suggestions/:applicationId` - Get optimization suggestions

## 🔐 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cloud-optimizer
JWT_SECRET=your-jwt-secret
CLIENT_URL=http://localhost:3000
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AZURE_SUBSCRIPTION_ID=your-azure-subscription
GOOGLE_CLOUD_PROJECT=your-gcp-project
```

### Frontend (frontend/.env)
```env
VITE_API_URL=http://localhost:5000
```

## 🧪 Testing

```bash
# Run backend tests
npm run test:server

# Run frontend tests
cd frontend && npm test
```

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables
3. Deploy to Heroku, Vercel, or AWS

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy to Vercel, Netlify, or AWS S3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@cloudoptimizer.com or create an issue in the repository.

---

**Built with ❤️ using the MERN stack** # Documentation update 5 
# Documentation update 11 
# Documentation update 17 
# Documentation update 23 
# Documentation update 29 
# Documentation update 35 
# Documentation update 41 
# Documentation update 47 
# Documentation update 53 
# Documentation update 59 
# Documentation update 65 
# Documentation update 71 
# Documentation update 77 
# Documentation update 83 
# Documentation update 89 
# Documentation update 95 
# Documentation update 101 
# Documentation update 107 
# Documentation update 113 
# Documentation update 119 
# Documentation update 125 
# Documentation update 131 
# Documentation update 5 
# Documentation update 11 
# Documentation update 17 
# Documentation update 23 
# Documentation update 29 
# Documentation update 35 
# Documentation update 41 
# Documentation update 47 
# Documentation update 53 
# Documentation update 59 
# Documentation update 65 
# Documentation update 71 
# Documentation update 77 
# Documentation update 83 
# Documentation update 89 
# Documentation update 95 
# Documentation update 101 
# Documentation update 107 
# Documentation update 113 
# Documentation update 119 
# Documentation update 125 
# Documentation update 131 
# Documentation update 137 
# Documentation update 143 
# Documentation update 149 
# Documentation update 155 
# Documentation update 161 
# Documentation update 167 
# Documentation update 173 
# Documentation update 179 
# Documentation update 185 
# Documentation update 191 
# Documentation update 197 
