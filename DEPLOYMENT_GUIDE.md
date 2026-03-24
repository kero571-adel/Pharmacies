# 🚀 Deployment Guide - Delta Pharmacy Egypt

## Quick Deployment Options

### Option 1: Deploy to Vercel (Recommended - 2 minutes)

**Prerequisites:**

- GitHub account (optional but recommended)
- Vercel account (free)

**Steps:**

1. **Push to GitHub** (if you want to)

   ```bash
   git init
   git add .
   git commit -m "Initial commit: Delta Pharmacy Egypt landing page"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/delta-pharmacy.git
   git push -u origin main
   ```

2. **Deploy to Vercel**

   ```bash
   npm install -g vercel
   vercel
   ```

   - Follow the prompts
   - Select your project
   - Accept all defaults
   - Your site will be live in seconds!

3. **Custom Domain** (Optional)
   - Go to Vercel Dashboard → Project Settings → Domains
   - Add your custom domain
   - Update DNS records at your domain provider

---

### Option 2: Deploy to Netlify

1. **Build the project**

   ```bash
   npm run build
   ```

2. **Deploy folder contents**
   - Drag and drop the `.next` folder to Netlify
   - Or use Netlify CLI:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=.next
   ```

---

### Option 3: Self-Hosted (VPS/Dedicated Server)

**Requirements:**

- Node.js 18+ installed
- Linux/Windows/Mac server with SSH access
- Domain name

**Steps:**

1. **SSH into your server**

   ```bash
   ssh user@your-server-ip
   ```

2. **Install Node.js**

   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Clone and setup**

   ```bash
   git clone https://github.com/YOUR_USERNAME/delta-pharmacy.git
   cd delta-pharmacy
   npm install
   npm run build
   ```

4. **Use PM2 to run the app**

   ```bash
   npm install -g pm2
   pm2 start npm --name "delta-pharmacy" -- start
   pm2 startup
   pm2 save
   ```

5. **Setup Nginx reverse proxy**

   ```bash
   sudo apt-get install nginx
   sudo nano /etc/nginx/sites-available/default
   ```

   Add:

   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   Then:

   ```bash
   sudo systemctl restart nginx
   ```

6. **Setup SSL Certificate** (Let's Encrypt)
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

### Option 4: Docker Deployment

**1. Create Dockerfile**

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY .next ./. next
COPY public ./public

EXPOSE 3000

CMD ["npm", "start"]
```

**2. Build Docker image**

```bash
docker build -t delta-pharmacy:latest .
```

**3. Run container**

```bash
docker run -d -p 3000:3000 --name delta-pharmacy delta-pharmacy:latest
```

**4. Deploy to Docker Hub or any container registry**

```bash
docker tag delta-pharmacy:latest your-username/delta-pharmacy:latest
docker push your-username/delta-pharmacy:latest
```

---

## Environment Configuration

Create `.env.production` for production environment:

```
NEXT_PUBLIC_PHONE=+201001234567
NEXT_PUBLIC_EMAIL=info@delta-pharmacy.com
NEXT_PUBLIC_WHATSAPP=201001234567
```

---

## Pre-Deployment Checklist

- [ ] Update all contact numbers and email addresses
- [ ] Configure social media links
- [ ] Add custom domain (if available)
- [ ] Test all buttons and links
- [ ] Verify mobile responsiveness
- [ ] Check form submission handling
- [ ] Add Google Analytics (optional)
- [ ] Setup contact form backend (if needed)
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices
- [ ] Verify page load speed
- [ ] Check SEO metadata in browser DevTools
- [ ] Test WhatsApp links on mobile
- [ ] Verify RTL layout on mobile

---

## Post-Deployment Steps

### 1. Add Google Analytics

In `app/layout.js`, add:

```javascript
import Script from "next/script";

export default function RootLayout({ children }) {
  return (
    <html>
      {/* ...existing head content... */}
      <Script
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtag/js?id=GA_ID"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_ID');
          `,
        }}
      />
      <body>{children}</body>
    </html>
  );
}
```

### 2. Connect Contact Form to Email Service

**Using SendGrid:**

```bash
npm install @sendgrid/mail
```

Create `app/api/feedback/route.js`:

```javascript
import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function POST(request) {
  const { name, phone, message } = await request.json();

  try {
    await sgMail.send({
      to: "info@delta-pharmacy.com",
      from: "noreply@delta-pharmacy.com",
      subject: `رسالة جديدة من ${name}`,
      html: `
        <h2>رسالة جديدة من صيدليات دلتا</h2>
        <p><strong>الاسم:</strong> ${name}</p>
        <p><strong>الهاتف:</strong> ${phone}</p>
        <p><strong>الرسالة:</strong></p>
        <p>${message}</p>
      `,
    });

    return Response.json({ success: true }, { status: 200 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}
```

Then update the form in `Feedback.js`:

```javascript
const response = await fetch("/api/feedback", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(formData),
});
```

### 3. Setup Monitoring & Alerts

For Vercel deployments:

- Enable "Analytics" in Vercel Dashboard
- Setup error monitoring with Sentry
- Configure uptime monitoring

---

## Performance Optimization Tips

### 1. Image Optimization

Replace SVG placeholders with optimized images:

```bash
npm install next-image-export-optimizer
```

### 2. Enable Caching

In `next.config.mjs`:

```javascript
export default {
  headers: async () => {
    return [
      {
        source: "/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};
```

### 3. Add Compression

Vercel/Netlify handle this automatically, but for self-hosted:

```bash
npm install compression
```

### 4. Monitor Core Web Vitals

- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

Check with Vercel Analytics or PageSpeed Insights

---

## Domain Setup

### Using GoDaddy/Namecheap:

1. Go to your domain provider
2. Find "DNS Settings"
3. Update Name Servers or add DNS records:
   - **For Vercel:** Add CNAME record
   - **For Netlify:** Update NS records
4. Wait 24-48 hours for DNS propagation

### Using Cloudflare (Recommended):

1. Create Cloudflare account
2. Add domain
3. Update registrar's name servers
4. Point to Vercel/Netlify via Cloudflare
5. Enable SSL/TLS in Cloudflare settings

---

## SSL/TLS Certificate

**For Vercel/Netlify:** Automatic (free)

**For Self-Hosted:**

```bash
sudo certbot certonly --standalone -d your-domain.com
```

Renew every 90 days:

```bash
sudo certbot renew --quiet
```

---

## Backup & Version Control

### Setup Git

```bash
git init
git add .
git commit -m "v1.0: Initial landing page"
git tag -a v1.0 -m "Version 1.0"
git push origin main
```

### Regular Backups

```bash
# Backup to cloud storage
tar -czf delta-pharmacy-backup.tar.gz *
# Upload to cloud (AWS S3, Google Cloud, etc.)
```

---

## Monitoring & Maintenance

### Weekly Tasks

- [ ] Check page loading speed
- [ ] Monitor contact form submissions
- [ ] Review analytics
- [ ] Check for broken links

### Monthly Tasks

- [ ] Update Next.js dependencies
- [ ] Review security advisories
- [ ] Backup database (if applicable)
- [ ] Review analytics trends

### Quarterly Tasks

- [ ] Update content
- [ ] Review SEO performance
- [ ] Analyze user behavior
- [ ] Plan feature updates

---

## Troubleshooting

| Issue                | Solution                                                              |
| -------------------- | --------------------------------------------------------------------- |
| Site not loading     | Check if server is running; restart with `pm2 restart delta-pharmacy` |
| Form not sending     | Verify API key; check email service configuration                     |
| Images not loading   | Check if images are in `/public` folder; verify paths                 |
| Slow performance     | Enable caching; optimize images; check CDN settings                   |
| SSL errors           | Renew certificate; check DNS configuration                            |
| Mobile layout broken | Clear cache; test in incognito mode; check viewport settings          |

---

## Security Best Practices

1. **Never commit secrets**

   ```bash
   echo ".env.local" >> .gitignore
   ```

2. **Use HTTPS only**

   - Enable HSTS headers
   - Redirect HTTP to HTTPS

3. **Content Security Policy**
   Add to `next.config.mjs`:

   ```javascript
   headers: async () => [
     {
       key: 'Content-Security-Policy',
       value: "default-src 'self'",
     },
   ],
   ```

4. **Regular Updates**

   ```bash
   npm audit
   npm audit fix
   npm update
   ```

5. **Monitor Dependencies**
   ```bash
   npm install -g snyk
   snyk test
   ```

---

## Support & Resources

| Resource      | Link                          |
| ------------- | ----------------------------- |
| Next.js Docs  | https://nextjs.org/docs       |
| Tailwind CSS  | https://tailwindcss.com/docs  |
| Framer Motion | https://www.framer.com/motion |
| Vercel Docs   | https://vercel.com/docs       |
| Netlify Docs  | https://docs.netlify.com      |

---

**Last Updated**: March 2026  
**Status**: Production Ready ✅
