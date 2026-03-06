import { Button } from "@/components/ui/button";
import { Wrench, Menu, X, User, LogOut, LayoutDashboard } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading, signOut } = useAuth();
  const isHomePage = location.pathname === '/';

  const scrollToSection = (sectionId: string) => {
    if (isHomePage) {
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    } else {
      navigate('/', { state: { scrollTo: sectionId } });
    }
    setIsOpen(false);
  };

  const handleNavClick = (path: string, sectionId?: string) => {
    if (sectionId) {
      scrollToSection(sectionId);
    } else {
      navigate(path);
      setIsOpen(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary">
              <Wrench className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">FixMate</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => handleNavClick('/services', 'services')} className="text-sm font-medium hover:text-primary transition-colors">Services</button>
            <button onClick={() => handleNavClick('/how-it-works', 'how-it-works')} className="text-sm font-medium hover:text-primary transition-colors">How It Works</button>
            <button onClick={() => handleNavClick('/features', 'features')} className="text-sm font-medium hover:text-primary transition-colors">Features</button>
            <button onClick={() => handleNavClick('/about')} className="text-sm font-medium hover:text-primary transition-colors">About</button>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            {loading ? (
              <div className="h-9 w-20 animate-pulse rounded-md bg-muted" />
            ) : user ? (
              <>
                <Button variant="ghost" onClick={() => navigate('/dashboard')} className="gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Button>
                <div className="flex items-center gap-2">
                  {user.user_metadata?.avatar_url ? (
                    <img src={user.user_metadata.avatar_url} alt="" className="w-8 h-8 rounded-full border border-border" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                  )}
                </div>
                <Button variant="outline" onClick={handleSignOut} className="gap-2">
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => navigate('/auth')}>Sign In</Button>
                <Button variant="outline" onClick={() => navigate('/join-technician')}>Join as Technician</Button>
                <Link to="/book-service">
                  <Button variant="gradient">Get Started</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-border animate-fade-in">
            <button onClick={() => handleNavClick('/services', 'services')} className="block w-full text-left text-sm font-medium hover:text-primary transition-colors">Services</button>
            <button onClick={() => handleNavClick('/how-it-works', 'how-it-works')} className="block w-full text-left text-sm font-medium hover:text-primary transition-colors">How It Works</button>
            <button onClick={() => handleNavClick('/features', 'features')} className="block w-full text-left text-sm font-medium hover:text-primary transition-colors">Features</button>
            <button onClick={() => handleNavClick('/about')} className="block w-full text-left text-sm font-medium hover:text-primary transition-colors">About</button>
            <div className="flex flex-col gap-2 pt-4">
              {loading ? (
                <div className="h-9 w-full animate-pulse rounded-md bg-muted" />
              ) : user ? (
                <>
                  <Button variant="ghost" className="w-full justify-start gap-2" onClick={() => { navigate('/dashboard'); setIsOpen(false); }}>
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2" onClick={handleSignOut}>
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" className="w-full" onClick={() => { navigate('/auth'); setIsOpen(false); }}>Sign In</Button>
                  <Button variant="outline" className="w-full" onClick={() => { navigate('/join-technician'); setIsOpen(false); }}>Join as Technician</Button>
                  <Link to="/book-service" className="w-full" onClick={() => setIsOpen(false)}>
                    <Button variant="gradient" className="w-full">Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
