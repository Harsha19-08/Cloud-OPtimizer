import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from 'react-query';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import Analysis from './pages/Analysis';
import Optimizations from './pages/Optimizations';
import Login from './pages/Login';
import Register from './pages/Register';
import Layout from './components/Layout';
import { AuthProvider } from './contexts/AuthContext';
import { SocketProvider } from './contexts/SocketContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <SocketProvider>
          <Router>
            <div className="min-h-screen bg-background">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/" element={<Layout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="applications" element={<Applications />} />
                  <Route path="analysis" element={<Analysis />} />
                  <Route path="optimizations" element={<Optimizations />} />
                </Route>
              </Routes>
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: 'hsl(var(--background))',
                    color: 'hsl(var(--foreground))',
                    border: '1px solid hsl(var(--border))',
                  },
                }}
              />
            </div>
          </Router>
        </SocketProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
// Frontend update 1 
// Frontend update 7 
// Frontend update 13 
// Frontend update 19 
// Frontend update 25 
// Frontend update 31 
// Frontend update 37 
// Frontend update 43 
// Frontend update 49 
// Frontend update 55 
// Frontend update 61 
// Frontend update 67 
// Frontend update 73 
// Frontend update 79 
// Frontend update 85 
// Frontend update 91 
// Frontend update 97 
// Frontend update 103 
// Frontend update 109 
// Frontend update 115 
// Frontend update 121 
// Frontend update 127 
// Frontend update 133 
// Frontend update 1 
// Frontend update 7 
// Frontend update 13 
// Frontend update 19 
// Frontend update 25 
// Frontend update 31 
// Frontend update 37 
// Frontend update 43 
// Frontend update 49 
// Frontend update 55 
// Frontend update 61 
// Frontend update 67 
// Frontend update 73 
// Frontend update 79 
// Frontend update 85 
// Frontend update 91 
// Frontend update 97 
// Frontend update 103 
// Frontend update 109 
// Frontend update 115 
// Frontend update 121 
// Frontend update 127 
// Frontend update 133 
// Frontend update 139 
// Frontend update 145 
// Frontend update 151 
// Frontend update 157 
// Frontend update 163 
// Frontend update 169 
// Frontend update 175 
// Frontend update 181 
// Frontend update 187 
// Frontend update 193 
