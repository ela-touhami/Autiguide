import type { ReactNode } from 'react';
import { AdminSidebar } from './AdminSidebar';
import { Search, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();

  // Déconnexion admin : vider la session puis retourner au login
  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('userId');
    localStorage.removeItem('userRole');
    localStorage.removeItem('role');
    navigate('/login', { replace: true });
  };

  // Lire l'utilisateur connecté depuis le localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const prenom = user.prenom || '';
  const nom = user.nom || '';
  const email = user.email || '';
  const displayName = prenom && nom
    ? `${prenom} ${nom}`
    : prenom || nom || 'Admin';
  const initiale = displayName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-white">
      <AdminSidebar />

      {/* Top Navbar*/}
      <div className="h-20 bg-white/80 backdrop-blur-xl border-b border-border/50 fixed top-0 right-0 left-72 z-10 flex items-center justify-between px-8 shadow-sm">
        {/* Barre de recherche*/}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full pl-12 pr-4 py-3 bg-white/50 border border-border rounded-2xl focus:outline-none focus:border-rose-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Profil admin — vrai nom et email, sans icône notification*/}
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right">
            <div className="text-sm text-foreground font-medium">{displayName}</div>
            <div className="text-xs text-muted-foreground">{email}</div>
          </div>
          <div className="w-11 h-11 bg-sky-600 rounded-xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer">
            <span className="text-white font-semibold text-sm">{initiale}</span>
          </div>
          <button
            onClick={handleLogout}
            title="Déconnexion"
            aria-label="Déconnexion"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 border border-rose-100 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium hidden md:inline">Déconnexion</span>
          </button>
        </div>
      </div>

      <main className="ml-72 pt-20">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
