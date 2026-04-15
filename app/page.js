import ModernHeroSection from "@/components/modern-hero-section";
import ProfessionalStatsSection from "@/components/professional-stats-section";
import ModernProductsGrid from "@/components/modern-products-grid";
import FancyProductsShowcase from "@/components/fancy-products-showcase";
import RevolutionaryProcessSection from "@/components/revolutionary-process-section";
import CompactTestimonials from "@/components/compact-testimonials";
import ModernMobileAppSection from "@/components/modern-mobile-app-section";
import ModernCTABanner from "@/components/modern-cta-banner";

export const metadata = {
  title: "مياه أحد - من أحد ... تبدأ الحكاية",
  description:
    "اكتشف أجود أنواع المياه المعبأة من مياه أحد. رائدون في الصناعة منذ 1991 بالمدينة المنورة. توصيل سريع وجودة عالية لجميع أنحاء المملكة.",
  openGraph: {
    title: "مياه أحد - من أحد ... تبدأ الحكاية",
    description:
      "اكتشف أجود أنواع المياه المعبأة من مياه أحد. رائدون في الصناعة منذ 1991 بالمدينة المنورة.",
    url: "https://ohodwater.com", // Replace with your actual domain
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "مياه أحد - من أحد ... تبدأ الحكاية",
    description:
      "اكتشف أجود أنواع المياه المعبأة من مياه أحد. رائدون في الصناعة منذ 1991 بالمدينة المنورة.",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <ModernHeroSection />
      <ProfessionalStatsSection />
      <ModernProductsGrid />
      <FancyProductsShowcase />
      <RevolutionaryProcessSection />
      <CompactTestimonials />
      <ModernMobileAppSection />
      <ModernCTABanner />
    </div>
  );
}
