import { Link } from '@tanstack/react-router';
import { PenSquare, LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import type { ReactNode } from 'react';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = '/auth/login';
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-8">
          <Link to="/" className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity">
            <PenSquare className="h-6 w-6" />
            <span className="text-xl font-bold">Personal Notes</span>
          </Link>

          <nav className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/articles/new" className="cursor-pointer">
                  <Button variant="default" size="sm">
                    <PenSquare className="mr-2 h-4 w-4" />
                    Write
                  </Button>
                </Link>
                <div>
                  <Button variant="ghost" size="sm">
                    <UserIcon className="mr-2 h-4 w-4" />
                    {user.name}
                  </Button>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/auth/login" className="cursor-pointer">
                  <Button variant="ghost" size="sm" className="cursor-pointer">
                    Login
                  </Button>
                </Link>
                <Link to="/auth/register" className="cursor-pointer">
                  <Button variant="default" size="sm" className="cursor-pointer">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mt-auto border-t py-6">
        <div className="container px-4 text-center text-sm text-muted-foreground md:px-8">
          © 2025 Personal Notes. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
