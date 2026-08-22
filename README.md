# Mcswazsting Fitness Academy Website

Official website for Mcswazsting Fitness Academy — Swimming, Fitness Training, and Tai Chi in Enugu, Nigeria.

## Project Overview

This is a static HTML/CSS/JavaScript website deployed to Cloudflare Pages. The site showcases the three core disciplines of Mcswazsting Fitness Academy:

- **Swimming**: Water confidence, technique, endurance, and efficient movement
- **Fitness Training**: Strength, mobility, conditioning, and body control
- **Tai Chi**: Controlled movement, balance, breathing, and mental composure

**Note**: Drink/product sales are intentionally excluded from this website.

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Static Site**: No build process required
- **Deployment**: Cloudflare Pages
- **Repository**: GitHub
- **Fonts**: Google Fonts (Manrope, Playfair Display)

## Directory Structure

```
.
├── index.html                      # Main website page
├── styles.css                      # All styling (minified in production)
├── script.js                       # Menu toggle and navigation (expanded for auditability)
├── robots.txt                      # SEO: Search engine crawling rules
├── sitemap.xml                     # SEO: Site structure for search engines
├── .gitignore                      # Git configuration
├── README.md                       # This file
├── assets/
│   └── logo.png                    # Academy logo (557 KB - needs optimization)
└── .github/workflows/
    └── pages-deployment.yml        # GitHub Actions: Deploy to Cloudflare Pages
```

## Local Development

Since this is a static website, no build process is required:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/McswazStingHub-Ltd/mcswazsting-fitness-academy-site.git
   cd mcswazsting-fitness-academy-site
   ```

2. **Serve locally**:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js / npm
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **View in browser**: Open `http://localhost:8000`

4. **Test mobile responsiveness**:
   - Open browser DevTools (F12)
   - Toggle device toolbar (Ctrl+Shift+M or Cmd+Shift+M)
   - Test at 520px, 850px, and desktop widths

## GitHub Workflow

### Branch Strategy

- **main**: Production branch (auto-deploys to Cloudflare Pages)
- All changes should be made on feature branches and merged via pull requests

### Making Changes

1. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes (HTML, CSS, JavaScript)

3. Test locally by serving the site

4. Commit with clear messages:
   ```bash
   git add .
   git commit -m "feat: brief description of change"
   ```

5. Push and create a pull request:
   ```bash
   git push origin feature/your-feature-name
   ```

6. After merge to main, GitHub Actions automatically deploys to Cloudflare Pages

### Deployment Pipeline

The GitHub Actions workflow (`.github/workflows/pages-deployment.yml`) performs:

1. **Checkout** the repository
2. **Validate** required files exist:
   - index.html
   - styles.css
   - script.js
   - assets/logo.png
   - robots.txt
   - sitemap.xml
3. **Verify** asset references in index.html are correct
4. **Scan** for exposed secrets
5. **Deploy** to Cloudflare Pages using Wrangler

## Cloudflare Pages Deployment

### Configuration

**Project Name**: `mcswazsting-fitness-academy`  
**Repository Branch**: `main`  
**Build Command**: (none - static site)  
**Publish Directory**: `.` (repository root)

### Required GitHub Secrets

The GitHub Actions workflow requires two secrets to be configured in the repository settings:

- **`CLOUDFLARE_ACCOUNT_ID`**: Your Cloudflare account ID
- **`CLOUDFLARE_API_TOKEN`**: Your Cloudflare API token with Pages deployment permissions

⚠️ **Never commit these secrets to the repository.**

### Deployment Steps

1. Navigate to: Settings → Secrets and variables → Actions
2. Add `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`
3. Push changes to `main` branch
4. GitHub Actions automatically deploys within 2-5 minutes
5. View live site at: `https://[custom-domain]/` or Cloudflare Pages default URL

## SEO & Site Discovery

### robots.txt

Controls search engine crawling. Currently configured to:
- Allow crawling of all content
- ⚠️ **TODO**: Update sitemap URL with production domain

**Before production**, replace `PRODUCTION-DOMAIN` with the actual domain.

### sitemap.xml

Helps search engines discover and index all pages. 

⚠️ **TODO**: Replace `PRODUCTION-DOMAIN` with the actual production domain before deployment.

**Format**:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
  </url>
</urlset>
```

### Open Graph & Social Meta Tags

The site includes Open Graph metadata for better sharing on social platforms:
- `og:title`
- `og:description`
- `og:type`

⚠️ **TODO**: Add `og:url` and `og:image` once production domain is confirmed.

### Canonical URL

⚠️ **TODO**: Add canonical URL once production domain is confirmed.

## Production Launch Checklist

Before deploying to production, complete the following:

### Domain & URL Configuration
- [ ] **Confirm production domain** (e.g., `mcswazsting-fitness-academy.com`)
- [ ] Update `sitemap.xml` with production domain
- [ ] Update `robots.txt` sitemap URL with production domain
- [ ] Add canonical URL to `index.html` head
- [ ] Add `og:url` to index.html
- [ ] Set up custom domain in Cloudflare Pages dashboard
- [ ] Configure DNS records (CNAME or NS delegation)
- [ ] Verify SSL certificate auto-provisioning

### GitHub Secrets Setup
- [ ] Create Cloudflare API token (Pages deployment scope)
- [ ] Add `CLOUDFLARE_ACCOUNT_ID` to GitHub repo secrets
- [ ] Add `CLOUDFLARE_API_TOKEN` to GitHub repo secrets
- [ ] Run initial deployment via GitHub Actions

### Content Verification
- [ ] Confirm business address: Presidential Road, Independence Layout, Enugu, Nigeria
- [ ] Confirm business phone: +2349032904411 (0903 290 4411)
- [ ] Confirm WhatsApp number: 2349032904411
- [ ] Confirm business hours: "By appointment / scheduled sessions" (or update if different)
- [ ] Verify all WhatsApp links work correctly
- [ ] Verify all phone links work correctly

### Images & Assets
- [ ] Replace logo.png with optimized version (< 100KB recommended)
- [ ] Add academy photos to `assets/` if available
- [ ] Update HTML to reference any new images
- [ ] Test images load correctly on all devices

### Privacy & Legal
- [ ] Add privacy policy page (if collecting personal data)
- [ ] Add terms of service page (if needed)
- [ ] Verify no PII is exposed in HTML/CSS/JS comments
- [ ] Ensure contact forms comply with GDPR if applicable

### Google Business Integration
- [ ] Create or claim Google Business Profile
- [ ] Add website URL: `https://yourdomain.com`
- [ ] Add phone number: +2349032904411
- [ ] Add address: Presidential Road, Independence Layout, Enugu, Nigeria
- [ ] Verify business information
- [ ] Add business hours
- [ ] Add photos/gallery if available

### Testing
- [ ] Test on desktop (Chrome, Firefox, Safari, Edge)
- [ ] Test on tablet (iPad, Android tablet)
- [ ] Test on mobile (iPhone, Android phone)
- [ ] Test at breakpoints: 520px, 850px, 1200px
- [ ] Test keyboard navigation (Tab, Enter, Escape)
- [ ] Test menu toggle on mobile
- [ ] Test all links (internal and external)
- [ ] Test WhatsApp links on mobile
- [ ] Test phone links on mobile
- [ ] Verify page loads within 3 seconds on 4G
- [ ] Run accessibility scan (WAVE, Axe)
- [ ] Test with screen reader (NVDA, JAWS, VoiceOver)

### Performance & Analytics
- [ ] Set up Google Analytics or alternative
- [ ] Monitor Core Web Vitals
- [ ] Set up error monitoring (e.g., Sentry)
- [ ] Enable Cloudflare caching
- [ ] Monitor deployment logs

### Domain Configuration Example

For a domain registered with popular providers:

**Cloudflare:**
1. Add site to Cloudflare
2. Update domain nameservers
3. In Cloudflare DNS, add CNAME: `yourdomain.com` → Cloudflare Pages URL
4. Or use Cloudflare as authoritative nameserver

**GitHub Actions:**
1. Push to `main` branch
2. Workflow runs automatically
3. Deployment appears in Cloudflare Pages dashboard
4. Visit your domain to verify live site

## Asset Optimization

### Logo.png

**Current Status**: 557 KB (oversized for a logo)

**Recommendation**: Optimize to < 100 KB

**Options**:
- Use online tool (TinyPNG, ImageOptim)
- Export as PNG with reduced color depth
- Consider WebP format if supported (requires fallback)
- Place in `assets/` directory
- Reference in HTML as: `<img src="assets/logo.png" alt="..."/>`

## Browser Support

The website uses modern CSS (CSS Grid, Flexbox) and JavaScript (ES6+):
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

Older browsers may not render correctly but will not break.

## Accessibility

The website is designed with WCAG 2.1 AA standards in mind:

- ✅ Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- ✅ ARIA attributes on interactive elements
- ✅ Keyboard navigation support (Tab through links/buttons)
- ✅ Focus states (visible outline on interactive elements)
- ✅ Image alt text
- ✅ Sufficient color contrast
- ✅ Responsive design for mobile users
- ✅ Reduced motion support (CSS `prefers-reduced-motion`)

**Testing**:
- Use keyboard only (Tab, Enter, Escape)
- Use screen reader (NVDA, JAWS, VoiceOver)
- Use browser DevTools accessibility audit (Lighthouse)
- Use online tools (WAVE, Axe DevTools)

## Performance Optimization

**Current Implementation**:
- ✅ No external dependencies or frameworks
- ✅ Minimal JavaScript (menu toggle only)
- ✅ CSS minified for production
- ✅ Smooth scroll behavior
- ✅ Font preconnection
- ✅ Optimized layout (CSS Grid, Flexbox)

**To Improve**:
- [ ] Optimize logo.png (currently 557 KB)
- [ ] Consider lazy loading for future images
- [ ] Add Next-Gen image formats (WebP)
- [ ] Enable Cloudflare caching headers
- [ ] Monitor Core Web Vitals

## Security

**Implemented**:
- ✅ No hardcoded secrets (API tokens in GitHub Secrets only)
- ✅ No external script injections
- ✅ No dangerous inline scripts
- ✅ No cookie tracking (no cookies set)
- ✅ HTTPS via Cloudflare
- ✅ No authentication required (public site)

**Best Practices**:
- Never commit API tokens, passwords, or credentials
- Use GitHub Secrets for sensitive configuration
- Keep dependencies minimal
- Monitor GitHub's security alerts
- Regularly review deployed code

## Troubleshooting

### Deployment Fails

**Check**:
1. GitHub Actions workflow file is valid YAML
2. Required files exist: index.html, styles.css, script.js, assets/logo.png, robots.txt, sitemap.xml
3. GitHub Secrets are configured: `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`
4. Cloudflare Pages project exists: `mcswazsting-fitness-academy`
5. Wrangler action version is v3 or later
6. Workflow triggered on push to `main` branch

**View Logs**:
- GitHub: Actions → latest workflow → Logs
- Cloudflare: Pages → mcswazsting-fitness-academy → Deployments

### Site Not Updating

1. Verify push was to `main` branch
2. Wait 2-5 minutes for GitHub Actions to complete
3. Clear browser cache (Ctrl+Shift+Delete)
4. Verify deployment succeeded in Cloudflare Pages
5. Check if custom domain is configured correctly

### Menu Not Working

1. Verify `script.js` loads without errors (DevTools Console)
2. Check that `.menu-toggle` and `.nav` elements exist in HTML
3. Verify CSS has `.nav.open` styles defined
4. Test in incognito/private mode (rules out extensions)

### Images Not Loading

1. Verify image file exists in `assets/` directory
2. Check file path in HTML matches exactly (case-sensitive)
3. Verify file size isn't too large (watch network tab)
4. Check Cloudflare caching rules

## Contributing

To contribute improvements:

1. Create a descriptive branch: `git checkout -b feature/improve-something`
2. Make changes and test locally
3. Commit with clear messages: `git commit -m "describe your change"`
4. Push branch: `git push origin feature/improve-something`
5. Open Pull Request on GitHub
6. Wait for review and approval
7. Merge to `main` (auto-deploys)

## License

Copyright © 2026 Mcswazsting Fitness Academy. All rights reserved.

## Contact

**Academy**: Mcswazsting Fitness Academy  
**Location**: Presidential Road, Independence Layout, Enugu, Nigeria  
**Phone**: +2349032904411 (0903 290 4411)  
**WhatsApp**: 2349032904411  
**Hours**: By appointment / scheduled sessions

---

**Last Updated**: 2026-08-22  
**Deployment Target**: Cloudflare Pages  
**Repository**: https://github.com/McswazStingHub-Ltd/mcswazsting-fitness-academy-site
