import { Outlet, Link, useLocation } from 'react-router-dom';
import { Box, LayoutDashboard, Home, LogIn, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function Layout() {
  const location = useLocation();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-orange-500/30">
      <nav className="sticky top-0 z-50 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <Box className="w-5 h-5 text-black" />
                </div>
                <span className="font-bold text-xl tracking-tight">AR-Deploy</span>
              </Link>
              
              <div className="hidden md:flex items-center gap-1">
                <Link to="/">
                  <Button variant="ghost" className={`gap-2 ${isActive('/') ? 'bg-zinc-800' : ''}`}>
                    <Home className="w-4 h-4" /> Home
                  </Button>
                </Link>
                {user && (
                  <Link to="/dashboard">
                    <Button variant="ghost" className={`gap-2 ${isActive('/dashboard') ? 'bg-zinc-800' : ''}`}>
                      <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </Button>
                  </Link>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-zinc-400 hidden sm:inline">{user.email}</span>
                  <Button variant="outline" size="sm" onClick={() => supabase.auth.signOut()}>
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Link to="/auth">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold gap-2">
                    <LogIn className="w-4 h-4" /> Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-zinc-800/50 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-zinc-500 text-sm">
            © 2026 AR-Scan & QR-Deploy. Built for the future of spatial computing.
          </p>
        </div>
      </footer>
    </div>
  );
}
