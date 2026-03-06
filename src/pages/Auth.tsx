import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Wrench } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

type FormMode = "buttons" | "email" | "forgot";

const Auth = () => {
  const [formMode, setFormMode] = useState<FormMode>("buttons");
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const { user, signInWithGoogle, signInWithEmail, signUpWithEmail, resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as { from?: string })?.from || '/';
  const lastProvider = localStorage.getItem('lastLoginProvider');

  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Google sign-in failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { toast.error('Please fill in all fields'); return; }
    if (isSignUp && !name) { toast.error('Please enter your name'); return; }

    setLoading(true);
    try {
      if (isSignUp) {
        await signUpWithEmail(email, password, name);
      } else {
        await signInWithEmail(email, password);
      }
      navigate(from, { replace: true });
    } catch {
      // handled in AuthContext
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { toast.error('Please enter your email'); return; }
    setLoading(true);
    try {
      await resetPassword(email);
      setFormMode("buttons");
    } catch {
      // handled in AuthContext
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 animate-gradient" />

      <div className="w-full max-w-[450px] relative z-10 animate-fade-in">
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <Wrench className="h-10 w-10 text-primary" />
            <span className="text-3xl font-bold text-foreground">FixMate</span>
          </Link>
        </div>

        <h1 className="text-center text-lg text-muted-foreground mb-8 px-4 font-medium">
          {formMode === "forgot"
            ? "Enter your email to receive a password reset link"
            : "To use FixMate you must log into an existing account or create one using one of the options below"}
        </h1>

        {formMode === "buttons" && (
          <div className="space-y-4">
            <div className="relative animate-fade-in">
              <Button
                onClick={handleGoogleSignIn}
                disabled={loading}
                variant="default"
                size="lg"
                className="w-full relative group hover:scale-105 transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center justify-center gap-3 w-full">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  <span>Sign in with Google</span>
                </div>
                {lastProvider === 'google' && (
                  <span className="absolute -top-2 -right-2 bg-primary/80 text-primary-foreground text-xs px-2 py-1 rounded-full">
                    Last used
                  </span>
                )}
              </Button>
            </div>

            <Button
              onClick={() => setFormMode("email")}
              disabled={loading}
              variant="default"
              size="lg"
              className="w-full relative group hover:scale-105 transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] active:scale-95 animate-fade-in disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-center gap-3 w-full">
                <Mail className="w-5 h-5" />
                <span>Sign in with email and password</span>
              </div>
              {lastProvider === 'email' && (
                <span className="absolute -top-2 -right-2 bg-primary/80 text-primary-foreground text-xs px-2 py-1 rounded-full">
                  Last used
                </span>
              )}
            </Button>
          </div>
        )}

        {formMode === "email" && (
          <form onSubmit={handleEmailSubmit} className="space-y-4 animate-fade-in">
            {isSignUp && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required className="bg-background/50 border-muted" />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="bg-background/50 border-muted" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {!isSignUp && (
                  <button type="button" className="text-xs text-primary hover:underline" onClick={() => setFormMode("forgot")}>
                    Forgot password?
                  </button>
                )}
              </div>
              <Input id="password" type="password" placeholder={isSignUp ? "Create a password (min. 6 characters)" : "Enter your password"} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} className="bg-background/50 border-muted" />
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" className="flex-1" onClick={() => setFormMode("buttons")} disabled={loading}>Back</Button>
              <Button type="submit" className="flex-1" disabled={loading}>
                {loading ? 'Please wait...' : (isSignUp ? 'Sign Up' : 'Sign In')}
              </Button>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              {isSignUp ? "Already have an account? " : "Don't have an account? "}
              <button type="button" className="text-primary hover:underline" onClick={() => setIsSignUp(!isSignUp)}>
                {isSignUp ? 'Sign in' : 'Create one'}
              </button>
            </p>
          </form>
        )}

        {formMode === "forgot" && (
          <form onSubmit={handleForgotPassword} className="space-y-4 animate-fade-in">
            <div className="space-y-2">
              <Label htmlFor="reset-email">Email</Label>
              <Input id="reset-email" type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="bg-background/50 border-muted" />
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" className="flex-1" onClick={() => setFormMode("email")} disabled={loading}>Back</Button>
              <Button type="submit" className="flex-1" disabled={loading}>
                {loading ? 'Sending...' : 'Send Reset Link'}
              </Button>
            </div>
          </form>
        )}

        <p className="text-center text-xs text-muted-foreground mt-8">
          By continuing, you agree to FixMate's{" "}
          <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link> and{" "}
          <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
        </p>
      </div>
    </div>
  );
};

export default Auth;
