# 🏥 Delta Pharmacy Egypt - Landing Page

A modern, professional, and high-converting landing page for Delta Pharmacy Egypt built with Next.js, React, Tailwind CSS, and Framer Motion.

## 🎯 Features

✅ **Arabic-First Design** - Full RTL support with Cairo font  
✅ **Responsive & Mobile-First** - Works seamlessly on all devices  
✅ **Smooth Animations** - Framer Motion for professional scroll effects  
✅ **High Converting** - Strategic CTAs and trust-building elements  
✅ **SEO Optimized** - Proper metadata and structured content  
✅ **Production Ready** - Clean code architecture and reusable components  
✅ **Fast Performance** - Optimized with Next.js and Turbopack

## 📋 Sections

1. **Hero Section** - Eye-catching headline with CTA buttons and coming soon badge
2. **About Section** - Vision, mission, and company values
3. **Services Section** - 4 service cards (delivery, consultations, products, support)
4. **Why Choose Us** - 4 trust pillars (speed, credibility, quality, 24/7)
5. **Contact Section** - Multiple contact methods (phone, WhatsApp, email, location)
6. **Feedback Form** - Customer feedback and suggestion form
7. **Footer** - Brand info, quick links, social media, copyright
8. **Sticky WhatsApp Button** - Always-visible WhatsApp contact button

## 🛠️ Tech Stack

- **Framework**: Next.js 16.2.1 with App Router
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Language**: React 19
- **Font**: Google Fonts - Cairo (Arabic), Geist (Latin)

## 📦 Installation & Setup

### 1. Clone and Navigate

```bash
cd pharmacy
npm install
```

### 2. Configure Contact Information

Edit the following files to add your actual contact details:

**`app/components/common/StickyWhatsApp.js`** (line 7-8):

```javascript
const whatsappNumber = "201234567890"; // Replace with your WhatsApp number
const message = "مرحباً، أود الاستفسار عن خدماتكم";
```

**`app/components/sections/Contact.js`** (line 10-28):

```javascript
const contactMethods = [
  {
    value: "+20 123 456 7890", // Replace with your phone
    action: "tel:+201234567890",
  },
  {
    value: "+20 123 456 7890", // Replace with your WhatsApp number
    action: "https://wa.me/201234567890?text=...",
  },
  {
    value: "info@delta-pharmacy.com", // Replace with your email
    action: "mailto:info@delta-pharmacy.com",
  },
  // ... more methods
];
```

**`app/components/sections/Footer.js`** (line 70-80):

```javascript
const socialLinks = [
  {
    icon: "📘",
    name: "Facebook",
    url: "https://facebook.com/...",
    color: "hover:text-blue-600",
  },
  {
    icon: "📷",
    name: "Instagram",
    url: "https://instagram.com/...",
    color: "hover:text-pink-600",
  },
  {
    icon: "💬",
    name: "WhatsApp",
    url: "https://wa.me/...",
    color: "hover:text-green-600",
  },
];
```

### 3. Start Development Server

```bash
npm run dev
```

Visit **http://localhost:3001** in your browser.

## 🎨 Customization Guide

### Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    600: '#2563eb',    // Blue
    700: '#1d4ed8',
  },
  secondary: {
    600: '#16a34a',    // Green
    700: '#15803d',
  },
}
```

### Text Content

All text is in Arabic and can be easily edited in each component:

- Hero.js - Main headline and CTA
- About.js - Vision, mission, values
- Services.js - Service descriptions
- WhyChooseUs.js - Trust points
- Contact.js - Contact methods
- Footer.js - Footer links and info

### Animations

Modify animation speeds in `app/components/ui/animations.js`:

```javascript
const fadeInUp = {
  transition: { duration: 0.6 }, // Adjust speed
};
```

### Form Handling

The feedback form in `Feedback.js` currently shows a success message. To integrate with a backend:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    // Handle response
  } catch (error) {
    console.error("Error:", error);
  } finally {
    setLoading(false);
  }
};
```

## 📁 Project Structure

```
pharmacy/
├── app/
│   ├── components/
│   │   ├── common/
│   │   │   └── StickyWhatsApp.js          # Sticky WhatsApp button
│   │   ├── sections/
│   │   │   ├── Hero.js                    # Hero section
│   │   │   ├── About.js                   # About section
│   │   │   ├── Services.js                # Services section
│   │   │   ├── WhyChooseUs.js             # Trust points
│   │   │   ├── Contact.js                 # Contact methods
│   │   │   ├── Feedback.js                # Feedback form
│   │   │   └── Footer.js                  # Footer
│   │   └── ui/
│   │       ├── animations.js              # Animation utilities
│   │       ├── Button.js                  # Reusable button
│   │       └── Card.js                    # Reusable card
│   ├── globals.css                        # Global styles
│   ├── layout.js                          # Root layout
│   └── page.js                            # Home page
├── public/                                # Static assets
├── tailwind.config.js                     # Tailwind config
├── jsconfig.json                          # Path aliases
└── package.json
```

## 🚀 Build & Deploy

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## 📱 Responsive Design

The landing page is fully responsive with breakpoints:

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔍 SEO Features

✅ Proper metadata (title, description, keywords)  
✅ Open Graph tags for social sharing  
✅ Arabic language declaration  
✅ Semantic HTML structure  
✅ Mobile viewport configuration

## ⚡ Performance Tips

1. **Images**: Replace placeholder SVGs with optimized images
2. **API Calls**: Add API route handlers in `app/api/`
3. **Analytics**: Integrate Google Analytics or similar
4. **Forms**: Connect to email service (Nodemailer, SendGrid, etc.)

## 🎭 Component Variants

### Button Component

```jsx
<Button variant="primary">اتصل الآن</Button>
<Button variant="secondary">واتساب</Button>
<Button variant="outline">تواصل معنا</Button>
<Button variant="white">زر إضافي</Button>
```

### Card Component

```jsx
<Card hover={true} className="custom-class">
  Content here
</Card>
```

## 🔧 Environment Variables

Currently not required, but you can add them for future features:

Create `.env.local`:

```
NEXT_PUBLIC_PHONE=+201234567890
NEXT_PUBLIC_EMAIL=info@delta-pharmacy.com
NEXT_PUBLIC_WHATSAPP=201234567890
```

## 📞 Support

For customization or feature requests, contact your development team.

---

**Built with ❤️ for Delta Pharmacy Egypt**

**Status**: ✅ Production Ready | **Last Updated**: March 2026
