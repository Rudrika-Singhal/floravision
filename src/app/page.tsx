import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import TrendingPlants from "@/components/TrendingPlants";
import TopSellingPlants from "@/components/TopSellingPlants";
import CustomerReviews from "@/components/CustomerReviews";
import O2Section from "@/components/O2Section";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-forest-900">
      <Navbar />
      <HeroBanner />
      <TrendingPlants />
      <TopSellingPlants />
      <CustomerReviews />
      <O2Section />
      <Footer />
    </main>
  );
}
