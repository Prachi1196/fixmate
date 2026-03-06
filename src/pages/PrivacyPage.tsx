import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PrivacyPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="container mx-auto px-4 py-12 mt-20 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6 text-foreground">Privacy Policy</h1>
      <div className="prose prose-invert max-w-none space-y-4 text-muted-foreground">
        <p>Last updated: March 2026</p>
        <p>Your privacy matters to us. This policy explains how FixMate collects, uses, and protects your personal information.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">1. Information We Collect</h2>
        <p>We collect information you provide when creating an account, booking services, and using our platform, including your name, email, and address.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">2. How We Use Your Information</h2>
        <p>We use your information to provide and improve our services, communicate with you, and ensure the safety of our platform.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">3. Data Protection</h2>
        <p>We implement industry-standard security measures to protect your personal information from unauthorized access.</p>
        <h2 className="text-xl font-semibold text-foreground mt-6">4. Contact</h2>
        <p>For privacy-related inquiries, please contact us at privacy@fixmate.app.</p>
      </div>
    </main>
    <Footer />
  </div>
);

export default PrivacyPage;
