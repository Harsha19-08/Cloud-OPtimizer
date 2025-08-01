import { Bell, User, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import { cn } from '../lib/utils';

const Header = () => {
  const { user, logout } = useAuth();
  const { isConnected } = useSocket();

  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-semibold text-foreground">
            Cloud Resource Optimizer
          </h2>
          <div className="flex items-center space-x-2">
            <div className={cn(
              "w-2 h-2 rounded-full",
              isConnected ? "bg-green-500" : "bg-red-500"
            )} />
            <span className="text-sm text-muted-foreground">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors">
            <Bell size={20} />
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User size={16} className="text-primary-foreground" />
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-foreground">
                  {user?.name || user?.email}
                </p>
                <p className="text-xs text-muted-foreground">
                  {user?.role || 'User'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-1">
              <button className="p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors">
                <Settings size={16} />
              </button>
              <button 
                onClick={logout}
                className="p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; // Refactor update 4 
// Refactor update 10 
// Refactor update 16 
// Refactor update 22 
// Refactor update 28 
// Refactor update 34 
// Refactor update 40 
// Refactor update 46 
// Refactor update 52 
// Refactor update 58 
// Refactor update 64 
// Refactor update 70 
// Refactor update 76 
// Refactor update 82 
// Refactor update 88 
// Refactor update 94 
// Refactor update 100 
// Refactor update 106 
// Refactor update 112 
// Refactor update 118 
// Refactor update 124 
// Refactor update 130 
// Refactor update 4 
// Refactor update 10 
// Refactor update 16 
// Refactor update 22 
// Refactor update 28 
// Refactor update 34 
// Refactor update 40 
// Refactor update 46 
// Refactor update 52 
// Refactor update 58 
// Refactor update 64 
// Refactor update 70 
// Refactor update 76 
// Refactor update 82 
// Refactor update 88 
// Refactor update 94 
// Refactor update 100 
// Refactor update 106 
// Refactor update 112 
// Refactor update 118 
// Refactor update 124 
// Refactor update 130 
// Refactor update 136 
// Refactor update 142 
// Refactor update 148 
// Refactor update 154 
// Refactor update 160 
// Refactor update 166 
// Refactor update 172 
// Refactor update 178 
// Refactor update 184 
// Refactor update 190 
// Refactor update 196 
