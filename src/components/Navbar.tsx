import { Button } from "@/components/ui/button";
import { Wrench, Menu, X, User, LogOut, LayoutDashboard, Briefcase, Calendar } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { user, role, loading, signOut } = useAuth();
  
  const isTechnician = role === 'technician';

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
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
            {!isTechnician && (
              <Link to="/services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
            )}
            {user && (
              <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
                {isTechnician ? 'My Jobs' : 'My Bookings'}
              </Link>
            )}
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
                <Button variant="outline" onClick={handleSignOut} className="gap-2 text-destructive hover:text-destructive">
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => navigate('/auth')}>Sign In</Button>
                <Button variant="outline" onClick={() => navigate('/join-technician')}>Become a Worker</Button>
                <Button variant="gradient" onClick={() => navigate('/book-service')}>Book Service</Button>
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
            <Link to="/" className="block text-sm font-medium px-2" onClick={() => setIsOpen(false)}>Home</Link>
            {!isTechnician && (
              <Link to="/services" className="block text-sm font-medium px-2" onClick={() => setIsOpen(false)}>Services</Link>
            )}
            {user && (
              <Link to="/dashboard" className="block text-sm font-medium px-2" onClick={() => setIsOpen(false)}>
                {isTechnician ? 'My Jobs' : 'My Bookings'}
              </Link>
            )}
            
            <div className="flex flex-col gap-2 pt-4">
              {user ? (
                <>
                  <Button variant="outline" className="w-full justify-start gap-2" onClick={handleSignOut}>
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" className="w-full justify-start" onClick={() => { navigate('/auth'); setIsOpen(false); }}>Sign In</Button>
                  <Button variant="gradient" className="w-full" onClick={() => { navigate('/book-service'); setIsOpen(false); }}>Book Now</Button>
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
