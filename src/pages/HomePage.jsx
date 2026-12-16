import HeroSection from "../features/home/components/HeroSection";
import CategorySection from "../features/home/components/CategorySection";
import FeaturedProducts from "../features/home/components/FeaturedProducts";
import PromoBanner from "../features/home/components/PromoBanner";

function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <PromoBanner />
    </>
  );
}

export default HomePage;
