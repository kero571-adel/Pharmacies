# ⚡ Quick Configuration Guide - Delta Pharmacy Egypt

## 🎯 5-Minute Setup Checklist

Follow these steps to customize the landing page with your actual contact information:

---

## 1️⃣ Phone Number & WhatsApp

### Update Phone Numbers (4 places)

**File 1: `app/components/common/StickyWhatsApp.js`**

```javascript
// Line 7-8: Update WhatsApp number
const whatsappNumber = "201001234567"; // Change this
const message = "مرحباً، أود الاستفسار عن خدماتكم";
```

**File 2: `app/components/sections/Hero.js`**

```javascript
// Line 92: Update phone display
<p className="text-2xl font-bold text-blue-600 font-cairo">+20 100 123 4567</p>
```

**File 3: `app/components/sections/Contact.js`**

```javascript
// Lines 10-28: Update all contact methods
const contactMethods = [
  {
    icon: "📞",
    title: "اتصل بنا",
    value: "+20 100 123 4567", // ← Change this
    action: "tel:+201001234567", // ← Change this
    label: "رقم الهاتف",
  },
  {
    icon: "💬",
    title: "واتساب",
    value: "+20 100 123 4567", // ← Change this
    action: "https://wa.me/201001234567?text=مرحباً", // ← Change this
    label: "راسلنا مباشرة",
  },
  // ...rest of methods
];
```

**File 4: `app/components/sections/Footer.js`**

```javascript
// Line 70: Update footer contact
<p className="flex items-center justify-end gap-2">
  <span>+20 100 123 4567</span> // ← Change this
  <span>📞</span>
</p>
```

---

## 2️⃣ Email Address

**File: `app/components/sections/Contact.js`**

```javascript
// Line 22-28: Update email
{
  icon: '📧',
  title: 'البريد الإلكتروني',
  value: 'your-email@delta-pharmacy.com',  // ← Change this
  action: 'mailto:your-email@delta-pharmacy.com',  // ← Change this
  label: 'أرسل لنا بريد'
},
```

**File: `app/components/sections/Footer.js`**

```javascript
// Line 75: Update footer email
<p className="flex items-center justify-end gap-2">
  <span>your-email@delta-pharmacy.com</span> // ← Change this
  <span>📧</span>
</p>
```

---

## 3️⃣ Social Media Links

**File: `app/components/sections/Footer.js`**

```javascript
// Lines 50-54: Update social media URLs
const socialLinks = [
  {
    icon: "📘",
    name: "Facebook",
    url: "https://facebook.com/delta-pharmacy-egypt", // ← Change this
    color: "hover:text-blue-600",
  },
  {
    icon: "📷",
    name: "Instagram",
    url: "https://instagram.com/delta_pharmacy_egypt", // ← Change this
    color: "hover:text-pink-600",
  },
  {
    icon: "💬",
    name: "WhatsApp",
    url: "https://wa.me/201001234567", // ← Change this
    color: "hover:text-green-600",
  },
];
```

---

## 4️⃣ Location/Address

**File: `app/components/sections/Contact.js`**

```javascript
// Line 30-36: Update location
{
  icon: '📍',
  title: 'الموقع',
  value: 'صعيد مصر - مدينتك',  // ← Change this
  action: null,
  label: 'تابعنا'
},
```

**File: `app/components/sections/Footer.js`**

```javascript
// Line 79: Update footer location
<p className="flex items-center justify-end gap-2">
  <span>صعيد مصر - مدينتك</span> // ← Change this
  <span>📍</span>
</p>
```

---

## 5️⃣ Brand Text Content (Optional)

### Hero Section

**File: `app/components/sections/Hero.js`**

```javascript
// Line 63: Main headline
صيدليات دلتا مصر
رعاية صحية أقرب لك

// Line 72: Subheadline
نحن هنا لنقدم لك خدمات صيدلية متميزة بأعلى معايير الجودة والمصداقية...

// Line 81: Trust message
✓ قريباً نفتتح لخدمتكم في صعيد مصر بأحدث الخدمات والمنتجات
```

### About Section

**File: `app/components/sections/About.js`**

```javascript
// Lines 14-16: Vision, Mission, Values
const features = [
  { icon: "🎯", title: "رؤيتنا", description: "أن نكون الخيار الأول..." },
  { icon: "💼", title: "رسالتنا", description: "تقديم خدمات صيدلية..." },
  { icon: "⭐", title: "قيمنا", description: "الأمانة والشفافية..." },
];
```

### Services Section

**File: `app/components/sections/Services.js`**

```javascript
// Lines 10-23: Update service descriptions
const services = [
  {
    icon: "🚚",
    title: "توصيل الأدوية",
    description: "خدمة توصيل سريعة وآمنة للأدوية مباشرة إلى منزلك",
    features: ["توصيل في نفس اليوم", "آمن وموثوق", "أسعار عادلة"],
  },
  // ... more services
];
```

---

## 🎨 Color Customization

**File: `tailwind.config.js`**

```javascript
colors: {
  primary: {
    50: '#eff6ff',
    600: '#2563eb',    // ← Blue main color
    700: '#1d4ed8',    // ← Blue dark
  },
  secondary: {
    600: '#16a34a',    // ← Green main color
    700: '#15803d',    // ← Green dark
  },
}
```

---

## 📊 SEO Metadata

**File: `app/layout.js`**

```javascript
export const metadata = {
  title: "صيدليات دلتا مصر - رعاية صحية أقرب لك", // ← Page title
  description: "صيدليات دلتا مصر - خدمات صيدلية متميزة...", // ← Meta description
  keywords: "صيدلية، أدوية، صعيد مصر...", // ← Keywords
};
```

---

## 🚀 Testing After Changes

1. **Save all files**
2. **Clear browser cache** (Ctrl+Shift+Del or Cmd+Shift+Del)
3. **Refresh page** (F5 or Cmd+R)
4. **Test all links** - Click phone, WhatsApp, email buttons
5. **Test on mobile** - Use responsive view in DevTools

---

## 📱 Testing Checklist

- [ ] Phone number links work
- [ ] WhatsApp button opens chat
- [ ] Email links open mail client
- [ ] Social media links work
- [ ] All buttons are clickable
- [ ] Smooth scroll works
- [ ] Mobile layout responsive
- [ ] All text displays correctly in Arabic

---

## 🔗 Useful Links

| Item               | Link                  |
| ------------------ | --------------------- |
| Development Server | http://localhost:3001 |
| Build Command      | `npm run build`       |
| Production Start   | `npm start`           |
| Vercel Deploy      | `vercel`              |

---

## 💡 Pro Tips

1. **Use WhatsApp Template Messages**: Pre-fill messages to guide customers
2. **Add Google Analytics**: Track page views and user interactions
3. **Email Integration**: Use SendGrid or Nodemailer for form submissions
4. **Schedule Content**: Plan "Coming Soon" countdown timer
5. **Backup Numbers**: Set up call forwarding if primary number changes

---

## 🐛 Common Issues & Fixes

**Issue**: WhatsApp link not working on desktop

- **Fix**: It works when opened on mobile/WhatsApp Web. Test on phone.

**Issue**: Form not submitting

- **Fix**: Currently shows mock success. Connect to backend API endpoint.

**Issue**: Arabic text appearing reversed

- **Fix**: Ensure RTL is set in HTML: `<html dir="rtl" lang="ar">`

**Issue**: Images/logos not loading

- **Fix**: Place them in `/public` folder and reference with `/filename.png`

---

## 📞 Need Help?

Contact your development team with these details:

- Exact contact numbers (with country code)
- Email address for inquiries
- Social media handles
- Physical address/location
- Any custom branding colors

---

**Last Updated**: March 2026  
**Version**: 1.0 - Production Ready
