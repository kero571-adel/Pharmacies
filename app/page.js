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
      "صيدلية دلتا",
      "أدوية أصلية",
      "خدمة توصيل 24 ساعة",
    ],
    alternates: {
      canonical: "https://deltapharmacy.eg",
    },
    openGraph: {
      title: "صيدليات دلتا مصر - رعاية صحية متقدمة",
      description: "خدمات صيدلية متميزة مع توصيل سريع واستشارات متخصصة",
      type: "website",
      url: "https://deltapharmacy.eg",
      siteName: "صيدليات دلتا مصر",
      locale: "ar_EG",
      images: [
        {
          url: "https://deltapharmacy.eg/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "صيدليات دلتا مصر",
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "صيدليات دلتا مصر",
      description: "خدمات صيدلية متميزة في صعيد مصر",
      images: ["https://deltapharmacy.eg/og-image.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "google-site-verification-code",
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
          text: "نعم، نستخدم أفضل الطرق لضمان سلامة الأدوية أثناء التوصيل والحفاظ على معايير التخزين المطلوبة.",
        },
      },
      {
        "@type": "Question",
        name: "هل خدمة التوصيل متاحة 24/7؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، خدمتنا متاحة على مدار الساعة طوال أيام الأسبوع لضمان راحتك وسهولة الوصول إلى الأدوية.",
        },
      },
      {
        "@type": "Question",
        name: "كيف يمكنني الاستفسار عن دواء معين؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "يمكنك التواصل معنا عبر الهاتف أو WhatsApp أو البريد الإلكتروني، وسيجيبك فريقنا المتخصص على جميع استفساراتك.",
        },
      },
      {
        "@type": "Question",
        name: "هل الأدوية الموجودة لديكم أصلية؟",
        acceptedAnswer: {
          "@type": "Answer",
          text: "نعم، جميع الأدوية التي نقدمها أصلية وموثوقة ومستوردة من مصادر معتمدة رسمياً.",
        },
      },
    ],
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "صيدليات دلتا مصر",
    image: "https://deltapharmacy.eg/og-image.jpg",
    description:
      "سلسلة صيدليات متخصصة في توفير أدوية أصلية وخدمات صيدلانية متقدمة",
    address: {
      "@type": "PostalAddress",
      streetAddress: "صعيد مصر",
      addressLocality: "قريباً",
      addressCountry: "EG",
    },
    telephone: "+20-123-456-7890",
    email: "info@delta-pharmacy.com",
    url: "https://deltapharmacy.eg",
    sameAs: [
      "https://www.facebook.com/deltapharmacy",
      "https://www.instagram.com/deltapharmacy",
      "https://wa.me/201234567890",
    ],
    priceRange: "$$",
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
      {
        "@type": "ListItem",
        position: 2,
        name: "الخدمات",
        item: "https://deltapharmacy.eg/#services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "التواصل",
        item: "https://deltapharmacy.eg/#contact",
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "صيدليات دلتا مصر",
    description: "خدمات صيدلانية متخصصة مع توصيل سريع وآمن",
    url: "https://deltapharmacy.eg",
    offers: [
      {
        "@type": "Offer",
        name: "توصيل الأدوية السريع",
        description: "توصيل آمن وسريع للأدوية إلى باب منزلك",
        priceCurrency: "EGP",
        price: "0",
      },
      {
        "@type": "Offer",
        name: "الاستشارات الصيدلانية",
        description: "استشارات من صيادلة متخصصين على مدار الساعة",
        priceCurrency: "EGP",
        price: "0",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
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
