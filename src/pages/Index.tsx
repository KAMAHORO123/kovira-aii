import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TargetUsers from "@/components/TargetUsers";
import Features from "@/components/Features";
import JoinSection from "@/components/JoinSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <TargetUsers />
      <Features />
      <JoinSection />
      <Footer />
    </main>
  );
};

export default Index;
