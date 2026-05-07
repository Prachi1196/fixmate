import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  LogOut, 
  Calendar, 
  User as UserIcon, 
  Clock, 
  Wrench, 
  MapPin, 
  Plus, 
  CheckCircle2, 
  Clock3,
  CheckCircle,
  Briefcase,
  Loader2,
  TrendingUp,
  Star,
  Wallet
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';

interface Booking {
  _id: string;
  serviceType: string;
  description: string | null;
  scheduledDate: string;
  scheduledTime: string;
  status: string;
  paymentStatus: string;
  address: {
    street?: string;
    city?: string;
    state?: string;
    name?: string;
  };
  createdAt: string;
  technician: any;
  user: any;
}

const API_URL = import.meta.env.VITE_API_URL;

const Dashboard = () => {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user]);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('fixmate_token');
      const response = await fetch(`${API_URL}/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const result = await response.json();
      if (result.success) setBookings(result.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (bookingId: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('fixmate_token');
      const response = await fetch(`${API_URL}/bookings/${bookingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      const result = await response.json();
      if (result.success) {
        toast({ title: `Booking ${newStatus}` });
        fetchBookings();
      }
    } catch (error: any) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    }
  };

  const isTechnician = role === 'technician';

  // Stats for Worker
  const stats = {
    totalEarnings: bookings.filter(b => b.status === 'completed').length * 500,
    activeJobs: bookings.filter(b => ['pending', 'confirmed', 'in-progress'].includes(b.status)).length,
    completedJobs: bookings.filter(b => b.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 mt-20">
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin h-10 w-10 text-primary" /></div>
        ) : (
          <div className="space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-card p-8 rounded-2xl border shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  {isTechnician ? <Briefcase className="w-8 h-8 text-primary" /> : <UserIcon className="w-8 h-8 text-primary" />}
                </div>
                <div>
                  <h1 className="text-3xl font-bold">{user?.fullName}</h1>
                  <p className="text-muted-foreground flex items-center gap-2">
                    <Badge variant={isTechnician ? "default" : "secondary"}>
                      {isTechnician ? 'Professional Worker' : 'Customer'}
                    </Badge>
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                {!isTechnician && (
                  <Button onClick={() => navigate('/book-service')} className="gap-2">
                    <Plus className="w-4 h-4" /> New Booking
                  </Button>
                )}
                <Button variant="outline" onClick={() => { signOut(); navigate('/'); }}>Logout</Button>
              </div>
            </div>

            {/* Worker Specific Stats */}
            {isTechnician && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Estimated Earnings</CardTitle>
                    <Wallet className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹{stats.totalEarnings}</div>
                    <p className="text-xs text-muted-foreground">From completed jobs</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
                    <TrendingUp className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stats.activeJobs}</div>
                    <p className="text-xs text-muted-foreground">Ongoing or pending</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
                    <Star className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">100%</div>
                    <p className="text-xs text-muted-foreground">Based on {stats.completedJobs} jobs</p>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Bookings/Jobs List */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                {isTechnician ? 'Job Management' : 'My Service History'}
              </h2>

              {bookings.length === 0 ? (
                <div className="text-center py-20 bg-muted/20 rounded-2xl border-2 border-dashed">
                  <p className="text-muted-foreground mb-4">No {isTechnician ? 'jobs' : 'bookings'} found.</p>
                  {!isTechnician && <Button onClick={() => navigate('/book-service')}>Request a Service</Button>}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  {bookings.map(booking => (
                    <Card key={booking._id} className="group hover:border-primary/50 transition-colors">
                      <CardContent className="p-0">
                        <div className="flex flex-col md:flex-row">
                          <div className={`w-full md:w-2 ${
                            booking.status === 'completed' ? 'bg-green-500' : 
                            booking.status === 'pending' ? 'bg-yellow-500' : 'bg-primary'
                          }`} />
                          <div className="flex-1 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div className="space-y-3">
                              <div className="flex items-center gap-3">
                                <Badge variant={booking.status === 'completed' ? 'secondary' : 'default'}>
                                  {booking.status.toUpperCase()}
                                </Badge>
                                <span className="text-sm text-muted-foreground">ID: {booking._id.slice(-6)}</span>
                              </div>
                              <h3 className="text-xl font-bold">{booking.serviceType}</h3>
                              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {new Date(booking.scheduledDate).toLocaleDateString()}</span>
                                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {booking.scheduledTime}</span>
                                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {booking.address.city}</span>
                                <span className="flex items-center gap-1"><UserIcon className="w-4 h-4" /> {isTechnician ? booking.user?.fullName : (booking.technician?.businessName || 'Assigning...')}</span>
                              </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                              {isTechnician ? (
                                <>
                                  {booking.status === 'pending' && (
                                    <Button onClick={() => handleUpdateStatus(booking._id, 'confirmed')} className="w-full sm:w-auto">Accept Job</Button>
                                  )}
                                  {booking.status === 'confirmed' && (
                                    <Button onClick={() => handleUpdateStatus(booking._id, 'in-progress')} variant="secondary">Start Working</Button>
                                  )}
                                  {booking.status === 'in-progress' && (
                                    <Button onClick={() => handleUpdateStatus(booking._id, 'completed')} className="bg-green-600 hover:bg-green-700">Mark Completed</Button>
                                  )}
                                </>
                              ) : (
                                <Button variant="outline" onClick={() => navigate(`/book-service`)} disabled={booking.status !== 'completed'}>Rebook</Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
