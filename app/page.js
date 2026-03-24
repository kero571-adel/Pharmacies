import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import CTASection from "@/components/sections/CTASection";
import FAQ from "@/components/sections/FAQ";
import Testimonials from "@/components/sections/Testimonials";
import Locations from "@/components/sections/Locations";
import Contact from "@/components/sections/Contact";
import Feedback from "@/components/sections/Feedback";
import Footer from "@/components/sections/Footer";
import StickyWhatsApp from "@/components/common/StickyWhatsApp";

export async function generateMetadata() {
  return {
    title: "صيدليات دلتا مصر - رعاية صحية متقدمة في صعيد مصر",
    description:
      "اكتشف خدمات صيدليات دلتا مصر المتميزة. توصيل أدوية سريع 24/7، استشارات صيدلية متخصصة، وخدمة عملاء موثوقة. نقدم رعاية صحية بأعلى معايير الجودة والمصداقية.",
    keywords: [
      "صيدلية مصر",
      "أدوية موثوقة",
      "توصيل أدوية سريع",
      "استشارات صيدلية",
      "صيدليات صعيد مصر",
      "خدمات صحية",
      "pharmacy egypt",
      "delta pharmacy",
    ],
    openGraph: {
      title: "صيدليات دلتا مصر - رعاية صحية متقدمة",
      description: "خدمات صيدلية متميزة مع توصيل سريع واستشارات متخصصة",
      type: "website",
      url: "https://deltapharmacy.eg",
      images: [
        {
          url: "https://deltapharmacy.eg/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "صيدليات دلتا مصر",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "صيدليات دلتا مصر",
      description: "خدمات صيدلية متميزة في صعيد مصر",
    },
  };
}

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "هل توصيل الأدوية آمن؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، نستخدم أفضل الطرق لضمان سلامة الأدوية أثناء التوصيل.",
        },
      },
      {
        "@type": "Question",
        name: "هل خدمة التوصيل متاحة 24/7؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، خدمتنا متاحة على مدار الساعة طوال أيام الأسبوع.",
        },
      },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "الرئيسية",
        item: "https://deltapharmacy.eg",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="w-full min-h-screen bg-white dark:bg-slate-950">
        <main>
          <Hero />
          <About />
          <Services />
          <WhyChooseUs />
          <CTASection />
          <Testimonials />
          <FAQ />
          <Locations />
          <Contact />
          <Feedback />
        </main>
        <Footer />
        <StickyWhatsApp />
      </div>
    </>
  );
}
