import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ServicesPreview from "@/components/ServicesPreview";
import StrengthsSection from "@/components/StrengthsSection";
import ReviewsSection from "@/components/ReviewsSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import ContactPreview from "@/components/ContactPreview";

const Index = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesPreview />
        <StrengthsSection />
        <ReviewsSection />
        <FAQSection />
        <ContactPreview />
        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
