import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TermsPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="container mx-auto px-4 py-12 mt-20 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6 text-foreground">Terms of Service</h1>
      <div className="prose prose-invert max-w-none space-y-4 text-muted-foreground">
        <p>Last updated: March 2026</p>
        <p>Welcome to FixMate. By using our platform, you agree to the following terms and conditions. Please read them carefully.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">1. Acceptance of Terms</h2>
        <p>By accessing or using FixMate, you agree to be bound by these Terms of Service and our Privacy Policy.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">2. Services</h2>
        <p>FixMate connects customers with qualified technicians for home repair and maintenance services. We act as a platform and are not responsible for the work performed by individual technicians.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">3. User Accounts</h2>
        <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">4. Contact</h2>
        <p>For questions about these terms, please contact us at support@fixmate.app.</p>
      </div>
    </main>
    <Footer />
  </div>
);

export default TermsPage;
